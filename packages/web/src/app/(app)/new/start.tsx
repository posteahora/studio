'use client';

import type { LibraryItem, ThemeSummary } from '@contentskills/api-schema';
import { ActionIcon, Anchor, Button, FileButton, Skeleton, Text, Title, Tooltip, notifications, useDisclosure } from '@/ui';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Icon, V2Icon } from '@/components/icons';
import { NewVideoDialog } from '@/components/new-video';
import { LoadError } from '@/components/query-state';
import { agentAvailableQuery, agentKeys, canRunHere, startAgentRun } from '@/lib/agent-run';
import { api, unwrap } from '@/lib/api';
import { env } from '@/lib/env';
import { handToAgent, inLanguage, useAgentApp } from '@/lib/hand-to-agent';
import { Rich, useT, type TextKey } from '@/lib/i18n';
import { useInView, usePointed } from '@/lib/pointer-play';
import { itemsQuery, previewLinkQuery, themeQuery, themesQuery } from '@/lib/queries/library';
import { useInClaude } from '@/lib/in-claude';
import { projectKeys } from '@/lib/queries/projects';
import { CoverClip } from '../library/library';
import { Drawn, PreviewStart, titleOf, useLivePage } from '../library/[...slug]/cards';
import { firstStyles, stylesFor } from '../projects/[name]/caption-pick';
import { dropDraft, EMPTY, firstVersionRequest, keepDraft, labelOf, lettersFor, loadDraft, lookOfVideo, stepsOf, type Draft, type Look, type Step, type Take } from './start-plan';
import { ACCEPT, takeStands, useTake, type TakeProblem } from './use-take';

/** The styles shown first: six that differ from one another as much as they can. */
const FIRST = ['game', 'inked', 'signs', 'magazine', 'gloss', 'notes'];
/** What "Choose for me" goes through: calm styles that suit almost any talk. */
const SAFE = ['magazine', 'modern', 'planner'];
const FEW = 6;

const NAMES: Record<Step, TextKey> = { style: 'Style', kind: 'Kind', video: 'Your video', letters: 'Letters', captions: 'Captions', ready: 'Ready#start' };
const WAITS: Record<Step, TextKey> = {
  style: 'Choose a style first',
  kind: 'Choose one first',
  video: 'Add your video first',
  letters: 'Choose the letters first',
  captions: 'Choose the captions first',
  ready: 'Add your video first',
};
const PROBLEMS: Record<TakeProblem, { title: TextKey; line: TextKey; button: TextKey }> = {
  'not-video': { title: 'This file is not a video', line: 'Choose the video you filmed on your phone. It usually ends in .mov or .mp4.', button: 'Choose another file' },
  silent: { title: 'We cannot hear you in this video', line: 'Captions and cuts follow your voice. Check that the sound was on when you filmed.', button: 'Choose another video' },
  large: { title: 'This video is too large', line: 'It can be up to 1.5 GB. Choose a shorter one.', button: 'Choose another video' },
  failed: { title: 'Your video was not added', line: 'Something got in the way. Your choices are safe, try once more.', button: 'Choose the video again' },
};

/** One thing to choose: a vertical picture that comes alive under the pointer, and its name. */
function Tile({ name, about, chosen, onPick, children }: { name: string; about?: string | null; chosen: boolean; onPick: () => void; children: (play: boolean, near: boolean) => ReactNode }) {
  const [ref, near] = useInView<HTMLButtonElement>();
  const [pointed, pointing] = usePointed();
  const tile = (
    <button ref={ref} type="button" className="cs-tile" aria-pressed={chosen} onClick={onPick} {...pointing}>
      <span>{children(near && pointed, near)}</span>
      {chosen && (
        <i aria-hidden>
          <Icon.Tick size={15} />
        </i>
      )}
      <b>{name}</b>
    </button>
  );
  return about ? (
    <Tooltip label={about} multiline w={240} openDelay={500}>
      {tile}
    </Tooltip>
  ) : (
    tile
  );
}

/** A tile with no picture: another way to go on. */
const Other = ({ icon, says, name, onPick }: { icon: ReactNode; says: string; name: string; onPick: () => void }) => (
  <button type="button" className="cs-tile" data-other onClick={onPick}>
    <span>
      {icon}
      {says}
    </span>
    <b>{name}</b>
  </button>
);

function StylePicture({ theme, play }: { theme: ThemeSummary; play: boolean }) {
  const colors = Object.values(theme.colors).slice(0, 4);
  return (
    <>
      {theme.previewUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={theme.previewUrl} alt="" loading="lazy" className="cs-cover" />
      ) : (
        <span className="cs-cover" style={{ background: colors.length > 1 ? `linear-gradient(135deg, ${colors.join(', ')})` : 'var(--cs-media)' }} />
      )}
      {play && theme.clipUrl && <CoverClip src={theme.clipUrl} />}
    </>
  );
}

/** The theme's own piece that shows it best, in one of its looks and in the letters chosen. */
function LookPicture({ theme, piece, look, font, play, near }: { theme: string; piece: string; look: string | null; font: LibraryItem | null; play: boolean; near: boolean }) {
  const t = useT();
  const page = useLivePage();
  // A text piece lies over the video: without the sample clip under it there would be only words on a dark ground.
  const over = piece.startsWith('text/');
  const query = new URLSearchParams({ theme, piece, still: '1', ...(look ? { variant: look } : {}), ...(font ? { display: font.name, text: String(font.extra?.with) } : {}), ...(over ? { clear: '1' } : {}) });
  if (!env.previewUrl) return null;
  const src = page(`/library/_shared/stage.html?${query.toString()}`);
  return <Drawn key={src} cover={null} src={src} title={t('Preview')} over={over} play={play} near={near} />;
}

function CaptionPicture({ theme, item, play, near }: { theme: string; item: LibraryItem; play: boolean; near: boolean }) {
  const t = useT();
  const page = useLivePage();
  if (!env.previewUrl) return null;
  const src = page(`/embed/caption.html?theme=${encodeURIComponent(theme)}&style=${encodeURIComponent(item.id)}&still=1`);
  return <Drawn key={src} cover={item.coverUrl} src={src} title={t('{name} caption style', { name: titleOf(item.name) })} play={play} near={near} />;
}

/** The recording: a place to drop it, how far it is, what is wrong with it, or that it is in. */
function AddVideo({ draft, take, onTopic }: { draft: Draft; take: ReturnType<typeof useTake>; onTopic: () => void }) {
  const t = useT();
  const [over, setOver] = useState(false);
  const { state } = take;
  const choose = (label: string) => (
    <FileButton accept={ACCEPT} onChange={(file) => file && void take.add(file)}>
      {({ onClick }) => (
        <Button variant="default" onClick={onClick}>
          {label}
        </Button>
      )}
    </FileButton>
  );
  if (state.t === 'none' && draft.take) {
    return (
      <div className="cs-take">
        <span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {draft.take.picture ? <img src={draft.take.picture} alt={t('First frame of your video')} /> : <Icon.Film size={24} />}
        </span>
        <div>
          <span className="cs-pill" data-tone="ok">
            <Icon.Tick size={13} />
            {t('Ready#start')}
          </span>
          <Title order={3}>{t('Your video is in')}</Title>
          {draft.take.seconds !== null && <Text c="dimmed">{t('{n} second | {n} seconds', { n: Math.max(1, Math.round(draft.take.seconds)) })}</Text>}
          <FileButton accept={ACCEPT} onChange={(file) => file && void take.add(file)}>
            {({ onClick }) => (
              <Anchor component="button" type="button" className="cs-start-link" onClick={onClick}>
                {t('Use another video')}
              </Anchor>
            )}
          </FileButton>
        </div>
      </div>
    );
  }
  const drop = {
    onDragOver: (event: React.DragEvent) => {
      event.preventDefault();
      setOver(true);
    },
    onDragLeave: () => setOver(false),
    onDrop: (event: React.DragEvent) => {
      event.preventDefault();
      setOver(false);
      const file = event.dataTransfer.files[0];
      if (file) void take.add(file);
    },
  };
  if (state.t === 'sending') {
    const percent = Math.round(state.share * 100);
    return (
      <div className="cs-drop">
        <Title order={3}>{t('Adding your video')}</Title>
        <div className="cs-drop-bar" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} aria-label={t('Adding your video')}>
          <i style={{ width: `${Math.max(3, percent)}%` }} />
        </div>
        <Text c="dimmed">{t('{percent}%. You can already go on and choose the rest.', { percent })}</Text>
        <Anchor component="button" type="button" className="cs-start-link" onClick={take.stop}>
          {t('Cancel')}
        </Anchor>
      </div>
    );
  }
  if (state.t === 'problem') {
    const problem = PROBLEMS[state.what];
    return (
      <div className="cs-drop" data-problem data-over={over || undefined} role="alert" {...drop}>
        <V2Icon.Warning size={28} />
        <Title order={3}>{t(problem.title)}</Title>
        <Text c="dimmed">{state.said ? t.server(state.said) : t(problem.line)}</Text>
        {choose(t(problem.button))}
      </div>
    );
  }
  return (
    <>
      <div className="cs-drop" data-over={over || undefined} {...drop}>
        <span>
          <Icon.Video size={26} />
        </span>
        <Title order={3}>{t('Drop your video here')}</Title>
        <Text c="dimmed">{canRunHere() ? t('A clip of you talking to the camera. The file stays on this computer.') : t('A clip of you talking to the camera.')}</Text>
        {choose(t('Choose a video'))}
      </div>
      <Text c="dimmed" mt={14}>
        <Rich
          text="No video yet? {topic}"
          topic={
            <Anchor component="button" type="button" className="cs-start-link" onClick={onTopic}>
              {t('Start from a topic')}
            </Anchor>
          }
        />
      </Text>
    </>
  );
}

/** A new video, one question on a screen: its style, the kind of it, the recording, the letters and the captions. Then Claude makes the first version. */
export function Start({ style }: { /** The style already chosen, when the page is opened from one. */ style: string | null }) {
  // The draft lives in this browser: the page is drawn once it has been read.
  const [kept, setKept] = useState<Draft | null>(null);
  useEffect(() => {
    const found = loadDraft();
    const open = (take: Take | null) => setKept(style && style !== found.theme ? { ...EMPTY, take, theme: style, step: 'kind' } : { ...found, take });
    if (!found.take) return open(null);
    let gone = false;
    // If that cannot be asked now, it is asked again before anything is saved.
    void takeStands(found.take)
      .catch(() => true)
      .then((stands) => !gone && open(stands ? found.take : null));
    return () => {
      gone = true;
    };
  }, [style]);
  return kept ? <Questions key={style} first={kept} /> : null;
}

function Questions({ first }: { first: Draft }) {
  const t = useT();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [draft, setDraft] = useState(first);
  const [allStyles, setAllStyles] = useState(false);
  const [all, setAll] = useState(false);
  const [topic, asking] = useDisclosure(false);
  const made = useRef(false);
  useEffect(() => {
    if (!made.current) keepDraft(draft);
  }, [draft]);
  const change = (next: Partial<Draft>) => setDraft((before) => ({ ...before, ...next }));
  const take = useTake(draft.take, (added) => change({ take: added }));
  const sending = take.state.t === 'sending';

  const themes = useQuery(themesQuery);
  const theme = themes.data?.find((entry) => entry.slug === draft.theme) ?? null;
  const slug = theme?.slug ?? '';
  const about = useQuery({ ...themeQuery(slug), enabled: slug !== '' });
  const fonts = useQuery({ ...itemsQuery(slug, 'fonts', ''), placeholderData: undefined, enabled: slug !== '' });
  const captionStyles = useQuery({ ...itemsQuery(slug, 'captions', ''), placeholderData: undefined, enabled: slug !== '' });
  const link = useQuery({ ...previewLinkQuery, enabled: theme?.source === 'custom' });
  const inClaude = useInClaude();
  const agent = useQuery(agentAvailableQuery);
  const [agentApp] = useAgentApp();
  const parts = [about, fonts, captionStyles];
  const loading = slug !== '' && parts.some((part) => part.isPending);
  const failed = parts.find((part) => part.isError);

  // What is offered follows from the choices before it, and a choice counts only while it is among what is offered.
  const manifest = (about.data?.manifest ?? {}) as { variants?: Look[]; specimen?: string };
  const looks = manifest.variants ?? [];
  const look = looks.length > 1 ? (looks.find((entry) => entry.id === draft.look) ?? null) : (looks[0] ?? null);
  const letters = lettersFor(fonts.data?.items ?? [], look?.id ?? null);
  const font = letters.find((item) => item.id === draft.letters) ?? null;
  const captions = stylesFor(captionStyles.data?.items ?? [], look?.id ?? null, '');
  const caption = captions.find((item) => item.id === draft.captions) ?? null;
  const specimen = look?.specimen ?? manifest.specimen ?? 'moments/cover-page';

  const order = stepsOf(about.data && fonts.data ? { looks: looks.length, letters: letters.length } : { looks: 2, letters: 2 });
  const step = order.includes(draft.step) ? draft.step : draft.step === 'kind' ? 'video' : 'captions';
  const at = order.indexOf(step);
  const done: Record<Step, boolean> = { style: theme !== null, kind: look !== null, video: draft.take !== null || sending, letters: font !== null, captions: caption !== null, ready: false };
  const missing = order.find((entry) => entry !== 'ready' && !done[entry]);
  const go = (to: Step) => {
    setAll(false);
    change({ step: to });
  };

  // Each question starts at its top, and a screen reader hears it.
  const heading = useRef<HTMLHeadingElement>(null);
  const shown = useRef(step);
  useEffect(() => {
    if (shown.current === step) return;
    shown.current = step;
    heading.current?.focus({ preventScroll: true });
    heading.current?.closest('.cs-start-body')?.scrollTo({ top: 0 });
  }, [step]);

  const make = useMutation({
    mutationFn: async () => {
      if (!theme || !caption || !draft.take) return;
      const { project, path } = draft.take;
      if (!(await takeStands(draft.take))) {
        change({ take: null, step: 'video' });
        throw new Error(t('Your recording is no longer there. Add it again.'));
      }
      const chosen = lookOfVideo({ theme: theme.slug, look: look?.id ?? null, font, captions: caption.id });
      const now = await unwrap(api.projects.get({ params: { name: project } }));
      const saved = await unwrap(api.projects.saveStoryboard({ params: { name: project }, body: { storyboard: { ...now.storyboard, ...chosen }, expectedRevision: now.revision, source: 'web' } }));
      queryClient.setQueryData(projectKeys.one(project), saved);
      const request = firstVersionRequest(project, path, chosen);
      // Beside the chat the work goes on in that chat, where the person sees it and can answer.
      // Whoever last chose Codex is offered it again, not given Claude Code unasked.
      if (agent.data?.signedIn && !inClaude && agentApp !== 'codex') queryClient.setQueryData(agentKeys.run(project), await startAgentRun(project, inLanguage(request, t.locale)));
      else await handToAgent(request, t('Make my first version'), t('Claude makes the first version from your choices. It opens with the request typed in: press Enter there to start.'), project);
      made.current = true;
      dropDraft();
      await queryClient.invalidateQueries({ queryKey: projectKeys.list });
      router.push(`/projects/${project}`);
    },
    onError: (error) => notifications.show({ color: 'red', message: t.server(error.message) }),
  });

  const styles = (themes.data ?? []).filter((entry) => (entry.kind === 'theme' && entry.slug !== 'blank') || entry.source === 'custom');
  const six = FIRST.flatMap((id) => styles.find((entry) => entry.slug === id) ?? []);
  const fewStyles = theme && !six.includes(theme) ? [theme, ...six.slice(0, -1)] : six;
  const pickStyle = (id: string) => id !== draft.theme && change({ theme: id, look: null, letters: null, captions: null });
  const chooseForMe = () => {
    const safe = SAFE.filter((id) => styles.some((entry) => entry.slug === id));
    const next = safe[(safe.indexOf(slug) + 1) % safe.length];
    if (next) pickStyle(next);
  };

  // The few captions stay where they are while they are tried: a pick must not move the tiles.
  const [few, setFew] = useState<{ of: string; items: LibraryItem[] } | null>(null);
  const captionSet = `${slug}/${look?.id ?? ''}`;
  if (captions.length > 0 && few?.of !== captionSet) setFew({ of: captionSet, items: firstStyles(captions, caption?.id ?? null, FEW) });
  const fewLetters = letters.slice(0, FEW);
  if (font && !fewLetters.includes(font)) fewLetters.splice(-1, 1, font);

  const asks: Record<Step, [string, string]> = {
    style: [t('What should it feel like?'), t('Tap the picture you like most. You can change it later.')],
    kind: [t('Which kind of {style}?', { style: theme?.title ?? '' }), t('Same style, different mood. Everything after this will match it.')],
    video: [t('Add your video'), t('Talk to the camera like you would to a friend. We do the rest.')],
    letters: [t('Choose the letters'), t('For the big words on screen. All of these suit your style.')],
    captions: [t('Choose the captions'), t('They appear while you talk, so people understand you without sound.')],
    ready: missing ? [t('Almost ready'), t('One thing is missing before we make the first version.')] : [t('Everything is chosen'), t('Look once more, then we make the first version.')],
  };
  const values: Record<Step, string> = {
    style: theme?.title ?? '',
    kind: look?.title ?? '',
    video: sending ? t('Adding your video') : draft.take ? (draft.take.seconds !== null ? t('{n} second | {n} seconds', { n: Math.max(1, Math.round(draft.take.seconds)) }) : t('Your video is in')) : t('Not added yet'),
    letters: font ? labelOf(font) : '',
    captions: caption ? titleOf(caption.name) : '',
    ready: '',
  };
  const picture = (play: boolean) =>
    step === 'captions' && caption ? (
      <CaptionPicture theme={slug} item={caption} play={play} near />
    ) : (font || (look && looks.length > 1)) && !loading ? (
      <LookPicture theme={slug} piece={specimen} look={look?.id ?? null} font={font} play={play} near />
    ) : theme ? (
      <StylePicture theme={theme} play={play} />
    ) : null;
  const [pointed, pointing] = usePointed();
  const waiting = <div className="cs-tiles" data-three={step !== 'style' || undefined}>{Array.from({ length: FEW }, (_, index) => <Skeleton key={index} radius={14} style={{ aspectRatio: '9 / 16' }} />)}</div>;
  const more = (count: number, label: string) =>
    count > FEW && (
      <Anchor component="button" type="button" className="cs-start-link" mt={18} onClick={() => setAll(!all)}>
        {all ? t('Show fewer') : label}
      </Anchor>
    );

  const question = () => {
    if (step === 'video') return <AddVideo draft={draft} take={take} onTopic={asking.open} />;
    if (step === 'style') {
      if (themes.isPending) return waiting;
      if (themes.isError) return <LoadError title={t('Could not load the styles')} error={themes.error} onRetry={() => void themes.refetch()} />;
      return (
        <div className="cs-tiles" role="group" aria-label={asks.style[0]}>
          {(allStyles ? styles : fewStyles).map((entry) => (
            <Tile key={entry.slug} name={entry.title} chosen={entry.slug === slug} onPick={() => pickStyle(entry.slug)}>
              {(play) => <StylePicture theme={entry} play={play} />}
            </Tile>
          ))}
          {!allStyles && <Other icon={<Icon.Wand size={26} />} says={t('Choose for me')} name={t('Not sure yet')} onPick={chooseForMe} />}
          {!allStyles && <Other icon={<Icon.Grid size={26} />} says={t('See the rest')} name={t('All styles')} onPick={() => setAllStyles(true)} />}
        </div>
      );
    }
    if (step === 'ready') {
      return (
        <>
          <div className="cs-start-final">{picture(false)}</div>
          <dl className="cs-start-sum">
            {order.slice(0, -1).map((entry) => (
              <div key={entry}>
                <dt>{t(NAMES[entry])}</dt>
                <dd>{values[entry]}</dd>
                <Anchor component="button" type="button" className="cs-start-link" onClick={() => go(entry)} aria-label={`${t('Change')}: ${t(NAMES[entry])}`}>
                  {entry === 'video' && !done.video ? t('Add') : t('Change')}
                </Anchor>
              </div>
            ))}
          </dl>
          <Text c="dimmed" mt={16}>
            {t('When it is ready, you go through it moment by moment and change what you like.')}
          </Text>
        </>
      );
    }
    if (failed?.error) return <LoadError title={t('Could not load the styles')} error={failed.error} onRetry={() => parts.forEach((part) => part.isError && void part.refetch())} />;
    if (loading) return waiting;
    if (step === 'kind') {
      return (
        <div className="cs-tiles" data-three role="group" aria-label={asks.kind[0]}>
          {looks.map((entry) => (
            <Tile key={entry.id} name={entry.title} about={entry.description} chosen={entry.id === look?.id} onPick={() => change({ look: entry.id })}>
              {(play, near) => <LookPicture theme={slug} piece={entry.specimen ?? manifest.specimen ?? specimen} look={entry.id} font={null} play={play} near={near} />}
            </Tile>
          ))}
        </div>
      );
    }
    if (step === 'letters') {
      return (
        <>
          <div className="cs-tiles" data-three role="group" aria-label={asks.letters[0]}>
            {(all ? letters : fewLetters).map((item) => (
              <Tile key={item.id} name={labelOf(item)} chosen={item.id === font?.id} onPick={() => change({ letters: item.id })}>
                {(play, near) => <LookPicture theme={slug} piece={specimen} look={look?.id ?? null} font={item} play={play} near={near} />}
              </Tile>
            ))}
          </div>
          {more(letters.length, t('See all the letters'))}
        </>
      );
    }
    return (
      <>
        <div className="cs-tiles" data-three role="group" aria-label={asks.captions[0]}>
          {(all ? captions : (few?.items ?? [])).map((item) => (
            <Tile key={item.id} name={titleOf(item.name)} about={item.description} chosen={item.id === caption?.id} onPick={() => change({ captions: item.id })}>
              {(play, near) => <CaptionPicture theme={slug} item={item} play={play} near={near} />}
            </Tile>
          ))}
        </div>
        {more(captions.length, looks.length > 1 ? t('See every caption style of this kind') : t('See every caption style of {style}', { style: theme?.title ?? '' }))}
      </>
    );
  };

  const next = missing ? order[at + 1] : 'ready';
  return (
    <PreviewStart.Provider value={theme?.source === 'custom' ? (link.data?.url ?? null) : null}>
      <div className="cs-start">
        <header className="cs-start-head">
          <ActionIcon component={Link} href="/" variant="default" radius="xl" size={44} aria-label={t('Back to my videos')}>
            <V2Icon.ArrowLeft size={18} />
          </ActionIcon>
          <h1>{t('New video')}</h1>
          {at > 0 && (
            <Anchor component="button" type="button" className="cs-start-link" onClick={() => setDraft({ ...EMPTY, take: draft.take })}>
              {t('Start again')}
            </Anchor>
          )}
          <Text c="dimmed">{t('Step {at} of {n}', { at: at + 1, n: order.length })}</Text>
        </header>
        <div className="cs-start-body">
          <div>
            <ol className="cs-start-steps">
              {order.map((entry, index) => (
                <li key={entry} data-state={index === at ? 'now' : index < at ? 'done' : undefined} aria-current={index === at ? 'step' : undefined}>
                  <span>{t(NAMES[entry])}</span>
                </li>
              ))}
            </ol>
            <div className="cs-start-two">
              <section>
                <Title order={2} ref={heading} tabIndex={-1}>
                  {asks[step][0]}
                </Title>
                <Text c="dimmed" mt={6} mb={22}>
                  {asks[step][1]}
                </Text>
                {question()}
              </section>
              <aside aria-label={t('Your video so far')} {...pointing}>
                <div>{picture(pointed) ?? <span>{t('Your video will take shape here')}</span>}</div>
                {theme && <Text c="dimmed">{t('Your video so far')}</Text>}
              </aside>
            </div>
          </div>
        </div>
        <footer className="cs-start-bar">
          {at > 0 && (
            <Button variant="default" size="md" onClick={() => go(order[at - 1]!)}>
              {t('Back')}
            </Button>
          )}
          <span />
          {step === 'ready' ? (
            <Button className="cs-create" size="md" leftSection={<Icon.Wand size={18} />} disabled={Boolean(missing) || sending} loading={make.isPending} onClick={() => make.mutate()}>
              {missing ? t(WAITS[missing]) : sending ? t('Your video is still being added') : t('Make my first version')}
            </Button>
          ) : done[step] ? (
            <Button size="md" loading={step === 'style' && loading} rightSection={<V2Icon.ArrowRight size={18} />} onClick={() => go(next!)}>
              {t('Next')}
            </Button>
          ) : (
            <Button size="md" disabled>
              {t(WAITS[step])}
            </Button>
          )}
        </footer>
        <NewVideoDialog key={slug} opened={topic} onClose={asking.close} style={theme?.slug ?? null} />
      </div>
    </PreviewStart.Provider>
  );
}
