// Publishing a finished video from the studio, on the person's own computer: their networks, the text, now or on a day,
// through their own PosteAhora account (posteahora.ts).
//
// Nothing goes out on a press in the page alone. The page can be open beside an agent that is able to press its
// buttons, so every publication, and every change of its time, is asked once more in a window of the computer
// (computer.ts). That window names the project, the accounts and the time as they are known here, and shows every word that
// goes out (publish-words.ts). The file the person was shown is the file that is sent: one made again meanwhile is refused.
import { postLength } from '@contentskills/api-schema';
import type { Db } from '@contentskills/db';
import { randomUUID } from 'node:crypto';
import { existsSync, openAsBlob, readFileSync, renameSync, statSync, writeFileSync } from 'node:fs';
import type { Answer, Ask, Question } from './computer';
import { PosteAhoraError, type PosteAhora } from './posteahora';
import { honest, visible, windowWords, type Language } from './publish-words';

/**
 * The networks that take a video and a text and ask nothing the studio does not ask, and the longest text each
 * takes, as PosteAhora's own list has it (https://posteahora.com/docs/platform/networks, read on 2026-12-28). How each network
 * counts is in postLength. X takes more from paid accounts, which PosteAhora does not tell here.
 */
export const NETWORKS: Record<string, { name: string; text: number }> = {
  instagram: { name: 'Instagram', text: 2200 },
  tiktok: { name: 'TikTok', text: 2200 },
  youtube: { name: 'YouTube', text: 5000 },
  facebook: { name: 'Facebook', text: 63_206 },
  linkedin: { name: 'LinkedIn', text: 3000 },
  threads: { name: 'Threads', text: 500 },
  twitter: { name: 'X', text: 280 },
  bluesky: { name: 'Bluesky', text: 300 },
};
export const LONGEST_TITLE = 100;
const MOST_ACCOUNTS = 30;
/** PosteAhora takes files up to this size in one piece. */
const LARGEST = 512 * 1024 * 1024;
const YEAR = 366 * 24 * 3600_000;

export interface Account {
  id: string;
  platform: string;
  name: string;
  handle: string;
  /** The network wants the person to sign in again, on PosteAhora. */
  signInAgain: boolean;
  longest: number;
}
export interface Workspace {
  id: string;
  name: string;
}
export interface NetworkResult {
  accountId: string;
  platform: string;
  name: string;
  handle: string;
  state: 'waiting' | 'published' | 'failed';
  link: string | null;
  /** Why it failed, in the network's words; `signInAgain` when signing in on PosteAhora is the way out. */
  why: string | null;
  signInAgain: boolean;
}
/** Why nothing (or, for `unsure`, perhaps something) went out. */
export type Problem = 'offline' | 'unsure' | 'signed_out' | 'refused' | 'changed' | 'no_window' | 'stopped';
export interface Publication {
  id: string;
  /** `asking`: the window is open. `sending`: the file is on its way. `approval`: the person's team looks at it first. */
  stage: 'asking' | 'sending' | 'publishing' | 'done' | 'scheduled' | 'approval' | 'declined' | 'cancelled' | 'failed';
  networks: NetworkResult[];
  at: string | null;
  problem: Problem | null;
  why: string | null;
  startedAt: string;
}
interface Kept extends Publication {
  workspace: string | null;
  postIds: string[];
}

export interface PublishInput {
  workspace?: string;
  accounts: string[];
  /** The version of the video the person was shown (`version` of networks()). */
  version: string;
  text: string;
  /** A text of its own for a network, by network. */
  texts?: Record<string, string>;
  title?: string;
  /** Null: now. */
  at: string | null;
  everyone: boolean;
  forChildren: boolean;
  language: Language;
}

export type NetworksResult = { t: 'ok'; workspaces: Workspace[]; workspace: string | null; accounts: Account[]; others: string[] } | { t: 'signed_out' } | { t: 'offline' };
export type StartResult = { t: 'ok'; publication: Publication } | { t: 'not_found' } | { t: 'no_video' } | { t: 'remade' } | { t: 'busy' } | { t: 'signed_out' } | { t: 'offline' } | { t: 'invalid'; message: string };

export interface PublishService {
  /** `version` names the video as it is now; empty when there is none. */
  networks(project: string, workspace?: string): Promise<(NetworksResult & { version?: string }) | { t: 'not_found' }>;
  start(project: string, input: PublishInput): Promise<StartResult>;
  current(project: string): Promise<{ t: 'ok'; publication: Publication | null } | { t: 'not_found' }>;
  move(project: string, at: string, language: Language): Promise<StartResult>;
  /** Takes a scheduled post off the calendar. It stays in PosteAhora as a draft. */
  cancel(project: string): Promise<StartResult>;
}

interface RawAccount {
  id: string;
  platform: string;
  platform_username?: string | null;
  is_connected?: boolean;
  requires_reauth?: boolean;
}
interface RawPost {
  status?: string;
  platform_results?: { platform?: string; account_id?: string; connected_account_id?: string; success?: boolean; remote_permalink?: string | null; error?: string | null }[] | null;
}

const plain = (value: string, longest: number) => {
  const line = visible(value);
  return [...line].length > longest ? `${[...line].slice(0, longest - 1).join('')}…` : line;
};
const webLink = (value: string | null | undefined) => (value && /^https:\/\//.test(value) ? value : null);
/** A post whose networks have not answered for this long no longer keeps the video from being published again. */
const PATIENCE = 30 * 60_000;

export function makePublishService(deps: {
  db: Db;
  ownerId: string;
  posteahora: PosteAhora;
  ask: Ask;
  fileOf: (storageKey: string) => string;
  /** Where the publications are remembered between runs. */
  file: string;
  mayUploadTo: (address: string) => boolean;
  fetch?: typeof fetch;
  now?: () => number;
}): PublishService {
  const { db, ownerId, posteahora } = deps;
  const send = deps.fetch ?? fetch;
  const now = deps.now ?? Date.now;

  const kept = new Map<string, Kept>();
  /** Which of the person's brands each video was published for. */
  const brands = new Map<string, string>();
  if (existsSync(deps.file)) {
    try {
      const saved = JSON.parse(readFileSync(deps.file, 'utf8')) as { publications?: Record<string, Kept>; brands?: Record<string, string> };
      for (const [id, one] of Object.entries(saved.publications ?? {})) {
        // The studio was closed in the middle. A post may have been made just before, so that case is not called "nothing".
        if (one.stage === 'asking') Object.assign(one, { stage: 'failed', problem: 'stopped' });
        else if (one.stage === 'sending') Object.assign(one, { stage: 'failed', problem: 'unsure' });
        kept.set(id, one);
      }
      for (const [id, brand] of Object.entries(saved.brands ?? {})) brands.set(id, brand);
    } catch {
      // A damaged file only loses what was remembered: the posts themselves are in PosteAhora.
    }
  }
  const remember = () => {
    writeFileSync(`${deps.file}.new`, JSON.stringify({ publications: Object.fromEntries(kept), brands: Object.fromEntries(brands) }), { mode: 0o600 });
    renameSync(`${deps.file}.new`, deps.file);
  };
  const change = (one: Kept, next: Partial<Kept>) => {
    Object.assign(one, next);
    remember();
  };
  const shown = ({ workspace: _workspace, postIds: _postIds, ...publication }: Kept): Publication => structuredClone(publication);

  /** Another publication of the same video would be the same post twice. */
  const underWay = (one: Kept) =>
    one.stage === 'asking' || one.stage === 'sending' || ((one.stage === 'publishing' || one.stage === 'scheduled') && Date.parse(one.at ?? one.startedAt) + PATIENCE > now());

  let windowOpen = false;
  const checkedAt = new Map<string, number>();

  const projectOf = (name: string) => db.selectFrom('projects').select(['id', 'name', 'storyboard']).where('owner_id', '=', ownerId).where('name', '=', name).executeTakeFirst();

  const nameOf = (project: { name: string; storyboard: unknown }) => {
    const { title } = (project.storyboard ?? {}) as { title?: unknown };
    return typeof title === 'string' && title.trim() ? title : project.name;
  };

  /** The file to publish: the version marked as finished, else the latest one made (as the page's Download). */
  const videoOf = async (projectId: string) => {
    const files = await db.selectFrom('files').select(['path', 'storage_key', 'updated_at']).where('owner_id', '=', ownerId).where('project_id', '=', projectId).where('status', '=', 'ready').where('path', 'in', ['out/final.mp4', 'out/cut.mp4']).execute();
    const row = files.find((file) => file.path === 'out/final.mp4') ?? files[0];
    if (!row || !existsSync(deps.fileOf(row.storage_key))) return null;
    // The file's own size and time too: it is put in place a moment before its row says so.
    const madeAt = new Date(row.updated_at);
    const { size, mtimeMs } = statSync(deps.fileOf(row.storage_key));
    return { file: deps.fileOf(row.storage_key), madeAt, version: `${row.path}/${madeAt.getTime()}/${size}/${Math.round(mtimeMs)}` };
  };

  const inWorkspace = (workspace: string | null) => (workspace ? { workspace } : {});

  const load = async (projectId: string, wanted?: string): Promise<NetworksResult> => {
    try {
      const all = (await posteahora.call<{ workspaces?: { id: string; name: string; active?: boolean }[] }>('list_workspaces', {})).workspaces ?? [];
      const workspaces = all.filter((one) => one.active !== false).map(({ id, name }) => ({ id, name: plain(name, 80) }));
      const known = (id: string | undefined) => workspaces.find((one) => one.id === id)?.id;
      const workspace = workspaces.length > 1 ? (known(wanted) ?? known(brands.get(projectId)) ?? null) : null;
      if (workspaces.length > 1 && !workspace) return { t: 'ok', workspaces, workspace: null, accounts: [], others: [] };
      const accounts = (await posteahora.call<{ accounts?: RawAccount[] }>('list_accounts', inWorkspace(workspace))).accounts ?? [];
      return {
        t: 'ok',
        workspaces,
        workspace,
        accounts: accounts.flatMap((account) => {
          const network = Object.hasOwn(NETWORKS, account.platform) ? NETWORKS[account.platform] : undefined;
          if (!network) return [];
          return [{ id: account.id, platform: account.platform, name: network.name, handle: plain(account.platform_username ?? '', 60), signInAgain: account.requires_reauth === true || account.is_connected === false, longest: network.text }];
        }),
        others: [...new Set(accounts.filter((account) => !Object.hasOwn(NETWORKS, account.platform)).map((account) => plain(account.platform, 30)))],
      };
    } catch (error) {
      if (error instanceof PosteAhoraError) return { t: error.reason === 'signed_out' ? 'signed_out' : 'offline' };
      throw error;
    }
  };

  const problemOf = (error: unknown, afterPosting: boolean): Partial<Kept> => {
    if (error instanceof PosteAhoraError) {
      if (error.reason === 'refused') return { stage: 'failed', problem: 'refused', why: error.message };
      if (error.reason === 'signed_out') return { stage: 'failed', problem: 'signed_out' };
    }
    return { stage: 'failed', problem: afterPosting ? 'unsure' : 'offline' };
  };

  /** Asks all of it in order: the first that is not a yes is the answer. */
  const askOnce = async (questions: Question[]): Promise<Answer> => {
    windowOpen = true;
    try {
      for (const question of questions) {
        const answer = await deps.ask(question);
        if (answer !== 'yes') return answer;
      }
      return 'yes';
    } finally {
      windowOpen = false;
    }
  };

  const run = async (one: Kept, input: PublishInput, chosen: Account[], project: string, video: { madeAt: Date; blob: Blob }, title: string | null) => {
    let posting = false;
    try {
      const { blob } = video;
      const has = (platform: string) => chosen.some((account) => account.platform === platform);
      const texts = input.texts ?? {};
      const answer = await askOnce(windowWords(input.language).publish({ project, madeAt: video.madeAt, accounts: chosen, text: input.text, texts, title, at: input.at, everyone: input.everyone, forChildren: input.forChildren }));
      if (answer !== 'yes') return change(one, answer === 'no' ? { stage: 'declined' } : { stage: 'failed', problem: 'no_window' });
      if (input.at && Date.parse(input.at) < now()) return change(one, { stage: 'failed', problem: 'stopped' });
      change(one, { stage: 'sending' });

      const place = await posteahora.call<{ uploadUrl?: string; publicUrl?: string }>('create_upload_url', { filename: 'video.mp4', contentType: 'video/mp4', sizeBytes: blob.size, ...inWorkspace(one.workspace) });
      if (!place.uploadUrl || !place.publicUrl || !deps.mayUploadTo(place.uploadUrl)) return change(one, { stage: 'failed', problem: 'offline' });
      try {
        await blob.slice(0, 1).arrayBuffer();
      } catch {
        return change(one, { stage: 'failed', problem: 'changed' });
      }
      const sent = await send(place.uploadUrl, { method: 'PUT', headers: { 'content-type': 'video/mp4' }, body: blob, redirect: 'error' });
      if (!sent.ok) return change(one, { stage: 'failed', problem: 'offline' });

      // A shared text no network uses was not in the window, so it is not sent.
      const shared = chosen.find((account) => texts[account.platform] === undefined);
      posting = true;
      const made = await posteahora.call<{ postIds?: string[]; status?: string }>(input.at ? 'schedule_post' : 'create_post', {
        caption: shared ? input.text : texts[chosen[0]!.platform],
        ...(title === null ? {} : { title }),
        accountMappings: chosen.map((account) => ({ platform: account.platform, accountId: account.id })),
        mediaUrls: [place.publicUrl],
        mediaType: 'video',
        postType: 'reel',
        ...(Object.keys(texts).length > 0 ? { platformCaptions: texts } : {}),
        platformOptions: {
          ...(has('tiktok') ? { tiktok: { privacyLevel: input.everyone ? 'PUBLIC_TO_EVERYONE' : 'SELF_ONLY' } } : {}),
          ...(has('youtube') ? { youtube: { title: title!, categoryId: '22', madeForKids: input.forChildren, privacyStatus: input.everyone ? 'public' : 'private' } } : {}),
        },
        ...(input.at ? { scheduledAt: input.at } : { status: 'published' }),
        ...inWorkspace(one.workspace),
      });
      const stage = made.status === 'pending_approval' ? 'approval' : input.at ? 'scheduled' : 'publishing';
      change(one, { stage, postIds: made.postIds ?? [] });
    } catch (error) {
      change(one, problemOf(error, posting));
    }
  };

  /** Asks PosteAhora how each network took it, now and then while somebody is looking. */
  const refresh = async (projectId: string, one: Kept) => {
    if (!['publishing', 'scheduled', 'approval'].includes(one.stage) || one.postIds.length === 0) return;
    const pause = one.stage === 'publishing' || (one.at && Date.parse(one.at) < now()) ? 4000 : 60_000;
    if (now() - (checkedAt.get(projectId) ?? 0) < pause) return;
    checkedAt.set(projectId, now());
    const posts: RawPost[] = [];
    try {
      for (const id of one.postIds) posts.push((await posteahora.call<{ post: RawPost }>('get_post_status', { id, ...inWorkspace(one.workspace) })).post);
    } catch {
      return;                                            // it will be asked again
    }
    if (kept.get(projectId) !== one) return;
    const results = posts.flatMap((post) => post.platform_results ?? []);
    const statuses = posts.map((post) => post.status);
    const networks = one.networks.map((network) => {
      const mine = results.findIndex((result) => (result.account_id ?? result.connected_account_id) === network.accountId);
      const at = mine >= 0 ? mine : results.findIndex((result) => result.platform === network.platform && !result.account_id && !result.connected_account_id);
      const [result] = at >= 0 ? results.splice(at, 1) : [];
      if (result?.success === true) return { ...network, state: 'published' as const, link: webLink(result.remote_permalink), why: null };
      if (result?.success === false) return { ...network, state: 'failed' as const, why: result.error ? plain(result.error, 300) : null };
      return network;
    });
    const ended = statuses.every((status) => status === 'published' || status === 'partial_published' || status === 'failed');
    if (ended) {
      const worked = statuses.every((status) => status === 'published');
      for (const network of networks) if (network.state === 'waiting') network.state = worked ? 'published' : 'failed';
      if (networks.some((network) => network.state === 'failed')) {
        const accounts = await load(projectId, one.workspace ?? undefined);
        if (accounts.t === 'ok') for (const network of networks) network.signInAgain = network.state === 'failed' && accounts.accounts.some((account) => account.id === network.accountId && account.signInAgain);
      }
      return change(one, { networks, stage: 'done' });
    }
    if (statuses.includes('pending_approval')) return change(one, { networks, stage: 'approval' });
    if (statuses.every((status) => status === 'scheduled')) return change(one, { networks, stage: 'scheduled' });
    if (statuses.every((status) => status === 'draft')) return change(one, { networks, stage: 'cancelled' });
    change(one, { networks, stage: 'publishing' });
  };

  const wrongTime = (at: string) => {
    const when = Date.parse(at);
    if (!Number.isFinite(when) || when < now() + 60_000) return 'Pick a time that has not passed yet.';
    return when > now() + YEAR ? 'Pick a day within a year.' : null;
  };

  const saidNo = (error: unknown): StartResult => {
    if (error instanceof PosteAhoraError) return error.reason === 'refused' ? { t: 'invalid', message: error.message } : { t: error.reason };
    throw error;
  };

  /** Null while PosteAhora itself still has the post on its calendar. Otherwise what became of it is taken over. */
  const notScheduled = async (projectId: string, one: Kept): Promise<StartResult | null> => {
    try {
      const posts = [];
      for (const id of one.postIds) posts.push((await posteahora.call<{ post: RawPost }>('get_post_status', { id, ...inWorkspace(one.workspace) })).post);
      if (kept.get(projectId) === one && one.stage === 'scheduled' && posts.length > 0 && posts.every((post) => post.status === 'scheduled')) return null;
    } catch (error) {
      return saidNo(error);
    }
    checkedAt.delete(projectId);
    await refresh(projectId, one);
    return { t: 'ok', publication: shown(one) };
  };

  const service: PublishService = {
    async networks(name, workspace) {
      const project = await projectOf(name);
      if (!project) return { t: 'not_found' };
      const video = await videoOf(project.id);
      const result = await load(project.id, workspace);
      if (result.t === 'ok' && result.workspace && brands.get(project.id) !== result.workspace) {
        brands.set(project.id, result.workspace);
        remember();
      }
      return { ...result, version: video?.version ?? '' };
    },

    async start(name, asked) {
      const project = await projectOf(name);
      if (!project) return { t: 'not_found' };
      const last = kept.get(project.id);
      if (windowOpen || (last && underWay(last))) return { t: 'busy' };
      const video = await videoOf(project.id);
      if (!video) return { t: 'no_video' };
      if (video.version !== asked.version) return { t: 'remade' };
      if (asked.accounts.length === 0) return { t: 'invalid', message: 'Choose at least one network.' };
      if (asked.accounts.length > MOST_ACCOUNTS) return { t: 'invalid', message: `Choose up to ${MOST_ACCOUNTS} accounts.` };
      if (asked.at !== null) {
        const wrong = wrongTime(asked.at);
        if (wrong) return { t: 'invalid', message: wrong };
      }
      const found = await load(project.id, asked.workspace);
      if (found.t !== 'ok') return found;
      if (found.workspaces.length > 1 && !found.workspace) return { t: 'invalid', message: 'Choose which brand this video is for.' };
      const chosen = found.accounts.filter((account) => asked.accounts.includes(account.id));
      // An empty text of its own is no text of its own. What turns a text around or hides in it is not sent.
      const texts = Object.fromEntries(Object.entries(asked.texts ?? {}).filter(([platform, text]) => visible(text) && chosen.some((account) => account.platform === platform)).map(([platform, text]) => [platform, honest(text)]));
      const input = { ...asked, text: honest(asked.text), texts };
      if (chosen.length !== new Set(input.accounts).size) return { t: 'invalid', message: 'One of these accounts is no longer in PosteAhora. Choose again.' };
      for (const account of chosen) {
        if (account.signInAgain) return { t: 'invalid', message: `Your ${account.name} needs you to sign in again.` };
        const extra = postLength(account.platform, texts[account.platform] ?? input.text) - account.longest;
        if (extra > 0) return { t: 'invalid', message: `${account.name} takes a shorter text. Cut ${extra} letters.` };
      }
      const title = chosen.some((account) => account.platform === 'youtube') ? plain(input.title?.trim() || nameOf(project), LONGEST_TITLE) : null;
      // Opened first and compared after: once opened, a file that changes can no longer be read through this.
      const blob = await openAsBlob(video.file, { type: 'video/mp4' }).catch(() => null);
      if (!blob || (await videoOf(project.id))?.version !== asked.version) return { t: 'remade' };
      if (blob.size > LARGEST) return { t: 'invalid', message: 'This video is over 512 MB. Download it and publish it from PosteAhora.' };
      // Looked at again: the answers above took a moment, and there is one window.
      const meanwhile = kept.get(project.id);
      if (windowOpen || (meanwhile && underWay(meanwhile))) return { t: 'busy' };

      const one: Kept = {
        id: randomUUID(),
        stage: 'asking',
        networks: chosen.map(({ id, platform, name: network, handle }) => ({ accountId: id, platform, name: network, handle, state: 'waiting', link: null, why: null, signInAgain: false })),
        at: input.at === null ? null : new Date(input.at).toISOString(),
        problem: null,
        why: null,
        startedAt: new Date(now()).toISOString(),
        workspace: found.workspace,
        postIds: [],
      };
      kept.set(project.id, one);
      checkedAt.delete(project.id);
      remember();
      windowOpen = true;
      void run(one, { ...input, at: one.at }, chosen, project.name, { madeAt: video.madeAt, blob }, title);
      return { t: 'ok', publication: shown(one) };
    },

    async current(name) {
      const project = await projectOf(name);
      if (!project) return { t: 'not_found' };
      const one = kept.get(project.id);
      if (!one) return { t: 'ok', publication: null };
      await refresh(project.id, one);
      return { t: 'ok', publication: shown(one) };
    },

    async move(name, at, language) {
      const project = await projectOf(name);
      const one = project && kept.get(project.id);
      if (!project || !one) return { t: 'not_found' };
      if (windowOpen || one.stage !== 'scheduled') return { t: 'busy' };
      const wrong = wrongTime(at);
      if (wrong) return { t: 'invalid', message: wrong };
      const video = await videoOf(project.id);
      const accounts = one.networks.map((network) => ({ platform: network.platform, name: network.name, handle: network.handle }));
      const answer = await askOnce([windowWords(language).move({ project: project.name, madeAt: video?.madeAt ?? new Date(one.startedAt), accounts, from: one.at, at })]);
      if (answer === 'unavailable') return { t: 'invalid', message: 'This computer could not show the window that asks you to confirm.' };
      if (answer === 'yes') {
        // The window can stay open for a while, and the post may have gone out meanwhile.
        const late = wrongTime(at);
        if (late) return { t: 'invalid', message: late };
        const no = await notScheduled(project.id, one);
        if (no) return no;
        try {
          for (const id of one.postIds) await posteahora.call('update_post', { id, status: 'scheduled', scheduledAt: new Date(at).toISOString(), ...inWorkspace(one.workspace) });
        } catch (error) {
          return saidNo(error);
        }
        change(one, { at: new Date(at).toISOString() });
      }
      return { t: 'ok', publication: shown(one) };
    },

    async cancel(name) {
      const project = await projectOf(name);
      const one = project && kept.get(project.id);
      if (!project || !one) return { t: 'not_found' };
      if (windowOpen || one.stage !== 'scheduled') return { t: 'busy' };
      const no = await notScheduled(project.id, one);
      if (no) return no;
      try {
        for (const id of one.postIds) await posteahora.call('update_post', { id, status: 'draft', ...inWorkspace(one.workspace) });
      } catch (error) {
        return saidNo(error);
      }
      change(one, { stage: 'cancelled' });
      return { t: 'ok', publication: shown(one) };
    },
  };
  return service;
}
