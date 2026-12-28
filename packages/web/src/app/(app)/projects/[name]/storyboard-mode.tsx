'use client';

import type { Job, Project } from '@contentskills/api-schema';
import { ActionIcon, Alert, Anchor, Button, Card, Group, List, ScrollArea, Stack, Text, TextInput, Title } from '@/ui';
import { notifications } from '@/ui';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { agentRunQuery } from '@/lib/agent-run';
import { api, unwrap } from '@/lib/api';
import { Icon, V2Icon } from '@/components/icons';
import { SayToClaude } from '@/components/say-to-claude';
import { Segment } from '@/components/segment';
import { env } from '@/lib/env';
import { projectKeys } from '@/lib/queries/projects';
import { handToAgent, storyboardNotesRequest } from './agent-request';
import { captionMoment } from './caption-pick';
import { useCaptions } from './captions';
import { Moments } from './moments';
import { noteWords } from './note-words';
import { marksQuery } from './notes';
import { SceneChoices, useChoices } from './scene-choices';
import { StoryboardPlayer, type PlayerHandle } from './storyboard-player';
import { jobName, jobWords, useJobs } from './use-jobs';
import { useT, type Translate } from '@/lib/i18n';

/* eslint-disable @typescript-eslint/no-explicit-any */
type Loose = Record<string, any>;

interface Scene {
  id: string;
  /** What is said in it. */
  line: string;
  /** For a talking-head video: the section's name, shown above the words. */
  title?: string;
  pieces: string[];
  /** For a talking-head video: the effects on the clip that start in it. */
  effects: string[];
  /** Where it falls in the video, when that is known. */
  start: number;
  end: number;
  /** For a video from a script: how many options the scene's picture holds side by side, and which one is chosen. */
  options?: number;
  pick?: number;
}

/** A scene's picture shows every option side by side: where to hold it so the chosen one is what shows. */
const chosenOption = (scene: Scene | undefined) => (scene?.options && scene.options > 1 ? { objectPosition: `${((scene.pick ?? 0) / (scene.options - 1)) * 100}% 50%` } : undefined);

/** The scenes a person reviews: each shot of a faceless video, or each section of a talking-head one. */
function scenesOf(project: Project): Scene[] {
  const storyboard = project.storyboard as Loose;
  if (project.kind === 'shots') {
    // Authored JSON: anything may be missing or the wrong shape, and this page is where that gets fixed.
    return (Array.isArray(storyboard.shots) ? storyboard.shots : []).map((entry: unknown, index: number) => {
      const shot: Loose = entry && typeof entry === 'object' ? (entry as Loose) : {};
      const candidates: unknown[] = Array.isArray(shot.candidates) ? shot.candidates : [];
      const pick = typeof shot.pick === 'number' && shot.pick >= 0 && shot.pick < candidates.length ? shot.pick : 0;
      const picked = candidates[pick];
      const candidate: Loose = picked && typeof picked === 'object' ? (picked as Loose) : {};
      const pieces = [candidate.background, candidate.visual, ...[candidate.overlay].flat()].map((slot: Loose | undefined) => slot?.piece).filter((piece): piece is string => typeof piece === 'string');
      const id = String(shot.id ?? index + 1);
      const section = project.sections.find((entry) => entry.shots?.includes(id));
      return { id, line: String(shot.narration ?? ''), pieces, effects: [], start: section?.start ?? 0, end: section?.end ?? 1, options: candidates.length, pick };
    });
  }
  const words = project.lanes.find((lane) => lane.id === 'words')?.items ?? [];
  return project.sections.map((section) => ({
    id: section.id,
    title: section.title,
    // The words spoken in the section, as the open-source page shows them.
    line: words
      .filter((word) => word.start >= section.start - 0.01 && word.start < section.end)
      .map((word) => word.label)
      .join(' '),
    start: section.start,
    end: section.end,
    pieces: (Array.isArray(storyboard.overlays) ? storyboard.overlays : [])
      .filter((overlay: Loose | null) => overlay && typeof overlay.piece === 'string' && overlay.start >= section.start - 0.01 && overlay.start < section.end)
      .map((overlay: Loose) => overlay.piece),
    effects: (Array.isArray(storyboard.effects) ? storyboard.effects : [])
      .filter((effect: Loose | null) => effect && typeof effect.name === 'string' && effect.at >= section.start - 0.01 && effect.at < section.end)
      .map((effect: Loose) => effect.name),
  }));
}

/** What a scene adds to the picture, in plain words: its graphics, then its effects, each once. */
const editsOf = (scene: Scene) => [...new Set([...scene.pieces.map((piece) => piece.split('/').pop() ?? piece), ...scene.effects])].map((name) => name.replace(/[-_]/g, ' '));

/** 0:07 for a moment in the video. */
const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

/** What went wrong, sent to Claude with the video it is about. */
const askToFix = (project: string, problem: string, t: Translate) =>
  handToAgent(`On the PosteAhora Studio project "${project}", fix this and save the storyboard again (contentskills_get_project, contentskills_save_storyboard). Then stop and wait for my approval.\n\n${problem}`, t('Fix the storyboard'), undefined, project);

function SceneNote({ project, scene, start, end }: { project: string; scene: string; start: number; end: number }) {
  const t = useT();
  const queryClient = useQueryClient();
  const [note, setNote] = useState('');
  const add = useMutation({
    mutationFn: () => unwrap(api.marks.add({ params: { name: project }, body: { note, stage: 'storyboard', section: scene, start, end: Math.max(end, start + 0.1) } })),
    onSuccess: async () => {
      setNote('');
      notifications.show({ message: t('Noted. Claude will see it.') });
      await queryClient.invalidateQueries({ queryKey: marksQuery(project).queryKey });
    },
    onError: (error) => notifications.show({ color: 'red', message: error.message }),
  });
  function submit(event: FormEvent) {
    event.preventDefault();
    if (note.trim()) add.mutate();
  }
  return (
    <form onSubmit={submit}>
      <Group gap="xs" wrap="wrap">
        <TextInput aria-label={t('Note on scene {scene}', { scene })} placeholder={t('Type what should change…')} maxLength={2000} value={note} onChange={(event) => setNote(event.currentTarget.value)} style={{ flex: 1, minWidth: 160 }} />
        {note.trim() && (
          <Button type="submit" variant="default" loading={add.isPending}>
            {t('Add note')}
          </Button>
        )}
      </Group>
    </form>
  );
}

/**
 * The storyboard page: every scene with its picture and its line, a note box on
 * each, a phone-sized look at the one selected, and one bar at the bottom that
 * always says what happens next.
 */
export function StoryboardMode({ project, panel }: { project: Project; /** Beside the chat: the header's menu. The page is then the video, one moment at a time (moments.tsx). */ panel?: { menu: ReactNode } }) {
  const t = useT();
  const queryClient = useQueryClient();
  const jobs = useJobs(project.name);
  const [current, setCurrent] = useState(0);
  const player = useRef<PlayerHandle>(null);
  const scenes = scenesOf(project);
  const marks = useQuery(marksQuery(project.name));
  const stills = useQuery({
    queryKey: ['projects', 'one', project.name, 'stills'],
    queryFn: async () => (await unwrap(api.files.list({ params: { name: project.name }, query: { prefix: 'out/review/' } }))).files,
    refetchInterval: jobs.active ? 4000 : 20_000,
  });
  // out/review/03-skip.jpg is the still of shot "skip".
  const stillOf = (sceneId: string) => stills.data?.find((file) => new RegExp(`/\\d+-${sceneId.replace(/[^a-z0-9-]/gi, '')}\\.jpg$`).test(file.path))?.url ?? null;
  // Scenes made as clips of their own (a section preview or change): they play on hover, as they will look.
  const clips = useQuery({
    queryKey: ['projects', 'one', project.name, 'sections', jobs.latest('patch')?.id, jobs.latest('preview')?.id],
    queryFn: async () => (await unwrap(api.files.list({ params: { name: project.name }, query: { prefix: 'out/sections/' } }))).files,
    enabled: project.kind === 'footage',
    staleTime: 20 * 60 * 1000,
  });
  const clipOf = (sceneId: string) => clips.data?.find((file) => file.path === `out/sections/${sceneId}.mp4`)?.url ?? null;
  const [hovered, setHovered] = useState<string | null>(null);
  const [layout, setLayout] = useState<'list' | 'grid'>('list');

  // "Your video at a glance": one drawn picture every few seconds (the frames job in strip mode), for a talking-head video.
  const glance = useQuery({
    queryKey: ['projects', 'one', project.name, 'glance', jobs.latest('frames')?.id],
    enabled: project.kind === 'footage',
    staleTime: 20 * 60 * 1000,
    queryFn: async () => {
      const files = (await unwrap(api.files.list({ params: { name: project.name }, query: { prefix: 'out/review/strip/' } }))).files;
      const index = files.find((file) => file.path === 'out/review/strip/strip.json');
      if (!index?.url) return null;
      const strip = (await (await fetch(index.url)).json()) as { made?: number; step?: number; frames?: { t: number; file: string }[] };
      const frames = (strip.frames ?? []).flatMap((frame) => {
        const url = files.find((file) => file.path === `out/review/strip/${frame.file}`)?.url;
        return url && typeof frame.t === 'number' ? [{ t: frame.t, url }] : [];
      });
      return frames.length > 0 ? { made: strip.made ?? 0, step: strip.step ?? 0, frames } : null;
    },
  });
  const glanceOld = Boolean(glance.data && glance.data.made < new Date(project.updatedAt).getTime() - 2000);

  // What the user has already seen of each scene, to mark one "Updated" when the agent has answered a note since.
  const seenKey = `sb:${project.name}:seen`;
  const [seen, setSeen] = useState<number | null>(null);
  useEffect(() => {
    setSeen(Number(globalThis.localStorage?.getItem(seenKey)) || 0);
    // Having had the page open a little while counts as having seen it.
    const timer = setTimeout(() => globalThis.localStorage?.setItem(seenKey, String(Date.now())), 5000);
    return () => clearTimeout(timer);
  }, [seenKey]);
  const like = useMutation({
    mutationFn: (scene: Scene) => unwrap(api.marks.add({ params: { name: project.name }, body: { note: 'Looks good', kind: 'keep', stage: 'storyboard', section: scene.id, start: scene.start, end: Math.max(scene.end, scene.start + 0.1) } })),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: marksQuery(project.name).queryKey }),
    onError: (error) => notifications.show({ color: 'red', message: error.message }),
  });

  const notesOn = (sceneId: string) => marks.data?.filter((mark) => mark.stage === 'storyboard' && mark.section === sceneId) ?? [];
  const waiting = marks.data?.filter((mark) => mark.stage === 'storyboard' && mark.status !== 'done' && mark.kind !== 'keep').length ?? 0;
  // Removing a note asks first, in place: the id of the one being asked about.
  const [confirmingNote, setConfirmingNote] = useState<string | null>(null);
  const removeNote = useMutation({
    mutationFn: (id: string) => unwrap(api.marks.remove({ params: { name: project.name, id } })),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: marksQuery(project.name).queryKey }),
    onError: (error) => notifications.show({ color: 'red', message: error.message }),
  });

  // The video can be asked for while the scenes are only waiting to be drawn or being drawn: it takes its turn after them.
  const makeBlocked = jobs.start.isPending || Boolean(jobs.active && !['frames', 'stills', 'sketch'].includes(jobs.active.kind));
  const approveAndMake = useMutation({
    mutationFn: async (draft: boolean) => {
      if (!project.approval.approved) {
        const approved = await unwrap(api.projects.approve({ params: { name: project.name }, body: { revision: project.revision } }));
        queryClient.setQueryData(projectKeys.one(project.name), approved);
      }
      await jobs.start.mutateAsync(draft ? { kind: 'make', scale: 0.5 } : { kind: 'make' });
      // Claude, if it is waiting in the chat, follows the video from here. If it is not, the video is made all the same.
      await api.projects.press({ params: { name: project.name }, body: { what: 'video' } });
    },
    onError: (error) => {
      notifications.show({ color: 'red', message: error.message });
      void queryClient.invalidateQueries({ queryKey: projectKeys.one(project.name) });
    },
  });

  // Whether Claude, waiting in the chat, was told to look at the notes. It says so on each note soon after; if it does
  // not, it was not there after all, and the user is asked to tell it.
  const [heard, setHeard] = useState(false);
  useEffect(() => {
    if (!heard) return;
    const timer = setTimeout(() => setHeard(false), 3 * 60_000);
    return () => clearTimeout(timer);
  }, [heard]);
  const sendNotes = async (what: string) => {
    const told = await api.projects.press({ params: { name: project.name }, body: { what: 'changes' } });
    if (told.ok && told.data.heard) {
      setHeard(true);
      if (!panel) notifications.show({ message: t('Sent. Claude is on it, in your chat.') });
    } else if (!panel) await handToAgent(storyboardNotesRequest(project.name), what, undefined, project.name);
  };

  const withdraw = useMutation({
    mutationFn: () => unwrap(api.projects.revokeApproval({ params: { name: project.name } })),
    onSuccess: (next) => queryClient.setQueryData(projectKeys.one(project.name), next),
    onError: (error) => notifications.show({ color: 'red', message: error.message }),
  });

  const writing = useQuery(agentRunQuery(project.name)).data?.status === 'running';
  const { problems } = project.check;
  const valid = problems.length === 0;
  const made = project.madeAt !== null;
  const selected = scenes[current];
  const picture = selected ? stillOf(selected.id) : null;

  // The pictures are part of the storyboard: a valid one draws them without being asked, once for each version of it,
  // when it has none yet or when the ones it has were drawn from an older version (the agent saved a change).
  const drawKind = project.kind === 'shots' ? 'stills' : 'frames';
  const undrawn = valid && scenes.length > 0 && stills.isSuccess && !scenes.some((scene) => stillOf(scene.id));
  // The scene pictures are the files out/review/NN-<scene>.jpg; a frames job of chosen moments writes others.
  const drewScenes = (job: Job) => job.status === 'succeeded' && job.outputs.some((file) => /^out\/review\/\d+-[^/]+\.jpg$/.test(file.path));
  const drawnAt = jobs.list.find((job) => job.kind === drawKind && drewScenes(job))?.revision ?? null;
  const outdated = valid && scenes.length > 0 && stills.isSuccess && !undrawn && drawnAt !== null && drawnAt < project.revision;
  // Tried already for this version: it drew them, or it failed (asking again would only stop the same way). A failed
  // frames job of chosen moments does not count: it still leaves its frames in out/frames/, and draws no scenes.
  const tried = jobs.list.some(
    (job) =>
      job.kind === drawKind &&
      job.revision === project.revision &&
      (drewScenes(job) || (job.status === 'failed' && !job.outputs.some((file) => file.path.startsWith('out/frames/')))),
  );
  const asked = useRef<number | null>(null);
  const { mutate: startJob } = jobs.start;
  useEffect(() => {
    if (!(undrawn || outdated) || !jobs.loaded || jobs.busy || tried || asked.current === project.revision) return;
    asked.current = project.revision;
    startJob(drawKind === 'stills' ? { kind: 'stills' } : { kind: 'frames', mode: 'scenes' });
  }, [undrawn, outdated, jobs.loaded, jobs.busy, tried, project.revision, drawKind, startJob]);
  // A talking-head video has ready choices under each scene; a video from a script has a note box on each.
  const footage = project.kind === 'footage';
  const choices = useChoices(project, scenes, jobs, footage, stills.isSuccess && !undrawn && !outdated, () => sendNotes(t('Redraw with my choices')));
  const { changed } = choices;
  // The phone holds the moment being chosen, as a picture, until the video is played.
  const [covered, setCovered] = useState(true);
  const [watching, setWatching] = useState(false);
  const choose = (index: number) => {
    player.current?.pause();
    setCurrent(index);
    setCovered(true);
    setWatching(false);
  };
  // Beside the chat the captions come first: a newcomer does not know that they can be changed.
  const [onCaptions, setOnCaptions] = useState(Boolean(panel));
  const captions = useCaptions(project, scenes.map((scene) => scene.line).join(' '), Boolean(panel));
  const words = project.lanes.find((lane) => lane.id === 'words')?.items ?? [];
  const idea = selected ? choices.chosenOf(selected.id) : null;
  const drawnIdea = selected && idea ? choices.pictureOf(selected.id, idea.id) : null;
  const shown = drawnIdea?.picture ?? picture;
  const watch = () => {
    if (!selected) return;
    // An idea is not in the video yet: its own short loop is what there is to watch.
    if (drawnIdea?.loop) setWatching(true);
    else player.current?.watch(selected.id, selected.start);
  };
  const cover =
    (footage || panel) && covered && shown && !onCaptions ? (
      <div className="cs-live-cover">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={shown} alt={`${t('Frame {index}', { index: current + 1 })}${idea ? `: ${idea.title}` : ''}`} style={footage ? undefined : chosenOption(selected)} />
        {watching && drawnIdea?.loop ? (
          <video src={drawnIdea.loop} muted loop autoPlay playsInline />
        ) : panel ? null : (
          <Button size="compact-sm" variant="default" leftSection={<Icon.Play size={16} />} onClick={watch}>
            {t('Watch this moment')}
          </Button>
        )}
      </div>
    ) : null;
  // Where this video is on its way: Story → Pictures → Preview → Your video.
  const done = [scenes.length > 0 && valid, Boolean(stills.data?.length), project.approval.approved || made, made];
  const step = done.indexOf(false);
  const voice = (project.storyboard as Loose).voice as Loose | undefined;
  const voiceTag =
    project.kind === 'footage'
      ? t('Your voice, from your recording')
      : voice?.recording || voice?.provider === 'recorded'
        ? t('Your voice')
        : voice?.provider === 'elevenlabs'
          ? t('ElevenLabs voice')
          : made
            ? t('Built-in voice')
            : t('Built-in voice · timing is estimated until the video is made');
  // The live player says which voice it plays; this line is for when it is not there.
  const playerShown = valid && scenes.length > 0 && Boolean(env.previewUrl);
  const failed = jobs.latest('make');
  const failure = !jobs.active && failed?.status === 'failed' ? ((failed.error ?? '').split('\n').find((line) => /FAIL|Error|failed/i.test(line)) ?? t('It stopped before finishing.')).trim().slice(0, 220) : null;

  if (panel) {
    // The moment the captions are shown on: words are being said.
    const still = captionMoment(words);
    const open = marks.data?.filter((mark) => mark.stage === 'storyboard' && mark.status !== 'done' && mark.kind !== 'keep') ?? [];
    const working = heard || open.some((mark) => mark.status === 'in-progress');
    const making = jobs.active && !['frames', 'stills', 'sketch'].includes(jobs.active.kind) ? jobs.active : null;
    const line = (text: string) => (
      <Text fw={700} className="cs-pretty" aria-live="polite">
        {text}
      </Text>
    );
    return (
      <Moments
        project={project}
        menu={panel.menu}
        scenes={scenes}
        current={current}
        onCurrent={(index) => {
          setOnCaptions(false);
          choose(index);
        }}
        choices={choices}
        captions={captions}
        onCaptions={{
          open: onCaptions,
          show: () => {
            player.current?.pause();
            if (still !== null) player.current?.seek(still);
            setOnCaptions(true);
          },
        }}
        stillOf={stillOf}
        clipOf={clipOf}
        isBusy={(sceneId) => working && open.some((mark) => mark.section === sceneId)}
        player={
          <StoryboardPlayer
            ref={player}
            bare
            still={onCaptions ? still : null}
            project={project}
            cover={cover}
            onPlay={() => (watching ? setWatching(false) : watch())}
            onMove={() => setCovered(false)}
            onTime={(seconds, sceneId) => {
              if (cover || onCaptions) return;
              const at = sceneId ? scenes.findIndex((scene) => scene.id === sceneId) : scenes.findIndex((scene) => seconds >= scene.start - 0.001 && seconds < scene.end);
              if (at >= 0 && (sceneId || footage)) setCurrent(at);
            }}
            fallback={
              <div className="cs-phone">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {shown && <img src={shown} alt={t('Frame {index}', { index: current + 1 })} style={footage ? undefined : chosenOption(selected)} />}
              </div>
            }
          />
        }
        bar={
          making ? (
            <Stack gap={8} style={{ flex: 1 }}>
              {line(jobName(making, t))}
              <div className="cs-progress">
                <i />
              </div>
            </Stack>
          ) : changed > 0 ? (
            <>
              {line(t('{n} moment to change | {n} moments to change', { n: changed }))}
              <Button size="md" leftSection={<Icon.Send size={17} />} disabled={!valid} loading={choices.send.isPending} onClick={() => choices.send.mutate()}>
                {t('Send to Claude')}
              </Button>
            </>
          ) : working ? (
            line(t('Claude is redrawing them. It takes a few minutes, and you can keep looking around.'))
          ) : open.length > 0 ? (
            <Stack gap={10} align="flex-start">
              <div>
                {line(t('Your changes are saved'))}
                <Text size="sm">{t('One last step: tell Claude to look at them. Tap to copy, then paste it into the chat.')}</Text>
              </div>
              <SayToClaude words={t('Look at my changes in Studio')} />
            </Stack>
          ) : !valid && scenes.length > 0 ? (
            <Stack gap={10} align="flex-start">
              {line(t('Claude has to fix something in the storyboard first.'))}
              <SayToClaude words={t('Fix the storyboard in Studio')} />
            </Stack>
          ) : failure ? (
            <Stack gap={10} align="flex-start">
              {line(t('The video could not be made.'))}
              <SayToClaude words={t('The video in Studio could not be made. Fix it')} />
            </Stack>
          ) : scenes.length > 0 ? (
            <>
              {captions.changed ? (
                <div className="cs-captions-saved">
                  {line(made ? t('Your new captions are not in the video yet') : t('Your captions are saved'))}
                  <Text size="sm">
                    {made && t('Make it again and they will be. It takes about a minute.')}{' '}
                    <Anchor component="button" type="button" disabled={captions.saving} onClick={captions.undo}>
                      {t('Undo')}
                    </Anchor>
                  </Text>
                </div>
              ) : (
                line(t('Happy with everything?'))
              )}
              <Button size="md" className="cs-create" leftSection={<Icon.Wand size={18} />} disabled={makeBlocked || marks.isError || captions.saving} loading={approveAndMake.isPending} onClick={() => approveAndMake.mutate(false)}>
                {made ? t('Make it again') : t('Make the video')}
              </Button>
            </>
          ) : null
        }
      />
    );
  }

  // Nothing is written yet: what an empty storyboard lacks is no news to a person who has just started.
  if (scenes.length === 0) {
    return (
      <div className="cs-empty">
        <span>
          <Icon.Wand size={26} />
        </span>
        <h2>{writing ? t('Your first version is on its way') : t('This storyboard is empty')}</h2>
        <p>{writing ? t('Claude is cutting your clip and putting it together. It will appear here, and you look it over before the video is made.') : t('Ask Claude to write it. It will appear here as it saves.')}</p>
      </div>
    );
  }

  return (
    <>
      {!valid && (
        <Alert color="yellow" title={t('{n} thing to fix before this can be approved | {n} things to fix before this can be approved', { n: problems.length })} mb="lg">
          <List size="sm" spacing={6}>
            {problems.map((problem, index) => (
              <List.Item key={index} style={{ overflowWrap: 'anywhere' }}>
                {problem}
              </List.Item>
            ))}
          </List>
          <Text size="sm" mt="sm" c="dimmed">
            {t('This page updates when they are fixed.')}
          </Text>
          <Button size="compact-sm" variant="default" mt="xs" onClick={() => void askToFix(project.name, problems.join('\n'), t)}>
            {t('Ask Claude to fix them')}
          </Button>
        </Alert>
      )}

      <Group gap="md" wrap="wrap">
        <ScrollArea scrollbars="x" className="cs-steps-scroll">
        <ol className="cs-steps" aria-label={t('Where this video is')}>
          {[t('Script'), t('Frames'), t('Your approval'), t('Video')].map((name, index) => (
            <li key={name} data-done={done[index] || undefined} data-current={index === step || undefined} aria-current={index === step ? 'step' : undefined}>
              <i>{done[index] ? <Icon.Tick size={14} /> : index + 1}</i>
              {name}
            </li>
          ))}
        </ol>
        </ScrollArea>
        {!playerShown && (
          <Text size="xs" c="dimmed" ml="xs">
            {voiceTag}
          </Text>
        )}
      </Group>

      <Group align="flex-start" gap={28} wrap="nowrap" style={{ flexWrap: 'wrap' }}>
        <Stack gap="sm" w={{ base: '100%', sm: footage ? 260 : 280 }} className={footage ? 'cs-sticky-sm cs-wide-only' : 'cs-sticky-sm'} style={{ flex: 'none' }}>
          {valid && scenes.length > 0 ? (
            <StoryboardPlayer
              ref={player}
              project={project}
              cover={cover}
              onMove={() => setCovered(false)}
              // While it plays, the scene on screen is the one marked in the list.
              onTime={(seconds, sceneId) => {
                if (cover) return;
                const at = sceneId ? scenes.findIndex((scene) => scene.id === sceneId) : scenes.findIndex((scene) => seconds >= scene.start - 0.001 && seconds < scene.end);
                if (at >= 0 && (sceneId || project.kind === 'footage')) setCurrent(at);
              }}
              fallback={
                <div className="cs-phone">
                  {picture ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={picture} alt={t('Scene {current}', { current: current + 1 })} style={chosenOption(selected)} />
                  ) : (
                    <Stack align="center" justify="center" h="100%" p="lg" gap="xs" style={{ position: 'absolute', inset: 0 }}>
                      <Text c="var(--cs-on-stage)" size="sm" ta="center">
                        {stills.isError ? t('The pictures could not be loaded.') : t('This scene has not been drawn yet. Press “Draw the frames”.')}
                      </Text>
                      {stills.isError && (
                        <Button size="compact-sm" variant="default" onClick={() => void stills.refetch()}>
                          {t('Try again')}
                        </Button>
                      )}
                    </Stack>
                  )}
                </div>
              }
            />
          ) : (
            <div className="cs-phone">
              {picture ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={picture} alt={t('Scene {current}', { current: current + 1 })} style={chosenOption(selected)} />
              ) : (
                <Stack align="center" justify="center" h="100%" p="lg" gap="xs" style={{ position: 'absolute', inset: 0 }}>
                  <Text c="var(--cs-on-stage)" size="sm" ta="center">
                    {stills.isError ? t('The pictures could not be loaded.') : t('This scene has not been drawn yet. Press “Draw the frames”.')}
                  </Text>
                  {stills.isError && (
                    <Button size="compact-sm" variant="default" onClick={() => void stills.refetch()}>
                      {t('Try again')}
                    </Button>
                  )}
                </Stack>
              )}
            </div>
          )}
          {footage && selected && (
            <div>
              <Text fw={700}>
                {t('Frame {current} of {n}', { current: current + 1, n: scenes.length })}
              </Text>
              <Text size="sm" c="dimmed" className="cs-pretty">
                {selected.line ? `“${selected.line}”` : selected.title}
              </Text>
            </div>
          )}
        </Stack>

        <Stack gap="sm" style={{ flex: 1 }} miw="min(320px, 100%)">
            <Group justify="space-between" align="flex-start" wrap="wrap">
              <div style={{ flex: '1 1 240px' }}>
                <Title order={4}>
                  {footage ? t('Choose how each moment looks') : t('{n} shot | {n} shots', { n: scenes.length })}
                </Title>
                <Text size="sm" c="dimmed" className="cs-pretty">
                  {stills.isError
                    ? t('The pictures could not be loaded.')
                    : undrawn
                      ? jobs.active
                        ? t('Drawing one frame per scene…')
                        : t('Not drawn yet.')
                      : outdated
                        ? jobs.active
                          ? t('The storyboard has changed since these were drawn. Drawing them again…')
                          : t('The storyboard has changed since these were drawn. Press “Draw again” to refresh them.')
                        : footage
                          ? t('Tap a picture you like, or leave it as it is. Nothing is made until you approve.')
                          : t('Leave a note on any shot. Nothing is made until you approve.')}
                </Text>
              </div>
              <Group gap="xs">
                <Segment
                  as="filter"
                  label={t('How to show the shots')}
                  value={layout}
                  onChange={setLayout}
                  items={[
                    { value: 'list', label: <Icon.List size={16} />, title: footage ? t('One by one, with ideas') : t('One by one, with notes') },
                    { value: 'grid', label: <Icon.Grid size={16} />, title: t('All at a glance') },
                  ]}
                />
              {stills.isError ? (
                <Button size="compact-sm" variant="default" onClick={() => void stills.refetch()}>
                  {t('Try again')}
                </Button>
              ) : (
                <Button
                  size="compact-sm"
                  variant="default"
                  disabled={!valid || jobs.busy}
                  loading={jobs.start.isPending && (jobs.start.variables?.kind === 'stills' || (jobs.start.variables?.kind === 'frames' && jobs.start.variables.mode === 'scenes'))}
                  onClick={() => jobs.start.mutate(project.kind === 'shots' ? { kind: 'stills' } : { kind: 'frames', mode: 'scenes' })}
                >
                  {undrawn ? t('Draw the frames') : t('Draw again')}
                </Button>
              )}
              </Group>
            </Group>
            {layout === 'grid' ? (
            <div className="cs-frames" aria-label={t('The storyboard, frame by frame')}>
              {scenes.map((scene, index) => {
                const still = stillOf(scene.id);
                const edits = editsOf(scene);
                return (
                  <button
                    key={scene.id}
                    type="button"
                    data-current={index === current || undefined}
                    title={t('Click to see this scene')}
                    onClick={() => {
                      setCurrent(index);
                      player.current?.watch(scene.id, scene.start);
                    }}
                  >
                    <span className="cs-frames-pic">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {still && <img src={still} alt={t('Frame {index}', { index: index + 1 })} loading="lazy" style={chosenOption(scene)} />}
                      <b>{index + 1}</b>
                      {project.kind === 'footage' && <i>{clock(scene.start)}</i>}
                    </span>
                    <span className="cs-frames-line">{scene.line ? `“${scene.line}”` : (scene.title ?? t('No words'))}</span>
                    {edits.length > 0 ? <span className="cs-frames-edit">+ {edits.join(' · ')}</span> : <span className="cs-frames-edit">{t('Just talking')}</span>}
                  </button>
                );
              })}
            </div>
            ) : footage ? (
              <SceneChoices project={project} scenes={scenes} choices={choices} current={current} onCurrent={choose} stillOf={stillOf} clipOf={clipOf} />
            ) : (
            scenes.map((scene, index) => {
              const still = stillOf(scene.id);
              const all = notesOn(scene.id);
              const liked = all.find((mark) => mark.kind === 'keep');
              const notes = all.filter((mark) => mark.kind !== 'keep');
              const asked = notes.filter((mark) => mark.status !== 'done').length;
              const fresh = seen !== null && seen > 0 && notes.some((mark) => mark.status === 'done' && mark.reply && new Date(mark.updatedAt).getTime() > seen);
              const clip = clipOf(scene.id);
              return (
                <Card key={scene.id} className="cs-scene" data-current={index === current || undefined}>
                  <button
                    type="button"
                    className="cs-scene-pic"
                    aria-label={t('Watch scene {index}', { index: index + 1 })}
                    title={t('Click to watch this scene')}
                    onMouseEnter={() => clip && setHovered(scene.id)}
                    onMouseLeave={() => setHovered(null)}
                    onClick={() => {
                      setCurrent(index);
                      player.current?.watch(scene.id, scene.start);
                    }}
                  >
                    {clip && hovered === scene.id && <video src={clip} muted loop autoPlay playsInline />}
                    {(asked > 0 || fresh || liked) && (
                      <em data-tone={asked > 0 ? 'ask' : fresh ? 'new' : 'ok'}>{asked > 0 ? t('{n} note to do | {n} notes to do', { n: asked }) : fresh ? t('Updated') : t('Looks good')}</em>
                    )}
                    <b>{index + 1}</b>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {still && <img src={still} alt="" loading="lazy" style={chosenOption(scene)} />}
                  </button>
                  <Stack gap={8} py="md" pr="md" style={{ flex: 1, minWidth: 0 }} justify="center">
                    {scene.title && <div className="cs-kicker">{scene.title}</div>}
                    <Text fw={600} style={{ overflowWrap: 'anywhere' }}>
                      {scene.line ? `“${scene.line}”` : <Text span c="dimmed">{t('No words in this scene')}</Text>}
                    </Text>
                    {scene.pieces.length > 0 && (
                      <Group gap={6}>
                        {scene.pieces.slice(0, 4).map((piece, n) => (
                          <span key={n} className="cs-pill" data-tone="plain" title={t('The graphic drawn in this scene')}>
                            {piece.split('/').pop()?.replace(/-/g, ' ')}
                          </span>
                        ))}
                      </Group>
                    )}
                    {notes.map((mark) => (
                      <div key={mark.id} className="cs-reply">
                        <Group gap={6} wrap="nowrap" align="flex-start">
                          <Text size="sm" style={{ overflowWrap: 'anywhere', flex: 1 }} td={mark.status === 'done' ? 'line-through' : undefined} c={mark.status === 'done' ? 'dimmed' : undefined}>
                            {noteWords(mark.note, t)}
                          </Text>
                          {confirmingNote === mark.id ? (
                            <Group gap={4} wrap="nowrap">
                              <Button size="compact-xs" color="red" data-danger loading={removeNote.isPending && removeNote.variables === mark.id} onClick={() => removeNote.mutate(mark.id)}>
                                {t('Remove')}
                              </Button>
                              <Button size="compact-xs" variant="default" onClick={() => setConfirmingNote(null)}>
                                {t('Keep')}
                              </Button>
                            </Group>
                          ) : (
                            <ActionIcon size="sm" variant="subtle" color="gray" aria-label={t('Remove this note')} onClick={() => setConfirmingNote(mark.id)}>
                              <V2Icon.Close size={14} />
                            </ActionIcon>
                          )}
                        </Group>
                        {(mark.reply || mark.status === 'done') && (
                          <Text size="sm" c="dimmed" style={{ overflowWrap: 'anywhere' }}>
                            {mark.reply || t('Done')}
                          </Text>
                        )}
                      </div>
                    ))}
                    <Group gap="xs" wrap="wrap" align="flex-start">
                      <div style={{ flex: 1, minWidth: 180 }}>
                        <SceneNote project={project.name} scene={scene.id} start={scene.start} end={scene.end} />
                      </div>
                      {liked ? (
                        <Button variant="default" aria-pressed title={t('Take back “looks good”')} loading={removeNote.isPending && removeNote.variables === liked.id} leftSection={<Icon.Like size={16} />} onClick={() => removeNote.mutate(liked.id)}>
                          {t('Looks good')}
                        </Button>
                      ) : (
                        <Button variant="default" aria-label={t('This scene looks good')} title={asked > 0 ? t('Deal with the notes on this scene first') : undefined} disabled={asked > 0} loading={like.isPending && like.variables?.id === scene.id} leftSection={<Icon.Like size={16} />} onClick={() => like.mutate(scene)}>
                          {t('Looks good')}
                        </Button>
                      )}
                    </Group>
                  </Stack>
                </Card>
              );
            })
            )}
        </Stack>
      </Group>

      {project.kind === 'footage' && valid && (
        <Card mt="lg">
          <Stack gap="sm">
            <Group justify="space-between" align="flex-start">
              <div>
                <Text fw={700}>{t('Your video at a glance')}</Text>
                <Text size="sm" c={glanceOld ? 'var(--cs-yellow)' : 'dimmed'}>
                  {!glance.data
                    ? t('One picture every few seconds, as the video will look.')
                    : glanceOld
                      ? t('These pictures are from an older version of the storyboard. Draw them again to refresh them.')
                      : t('One picture every {step} s, as the video will look. Click one to jump there.', { step: glance.data.step })}
                </Text>
              </div>
              <Button size="compact-sm" variant="default" disabled={jobs.busy} loading={jobs.start.isPending && jobs.start.variables?.mode === 'strip'} onClick={() => jobs.start.mutate({ kind: 'frames', mode: 'strip' })}>
                {glance.data ? t('Draw again') : t('Draw it')}
              </Button>
            </Group>
            {glance.isError && (
              <Text size="sm" c="red">
                {t('The pictures could not be loaded.')}{' '}
                <Anchor component="button" type="button" size="sm" onClick={() => void glance.refetch()}>
                  {t('Try again')}
                </Anchor>
              </Text>
            )}
            {glance.data && (
              <ScrollArea scrollbars="x">
              <div className="cs-glance">
                {glance.data.frames.map((frame) => (
                  <button key={frame.t} type="button" title={`${frame.t.toFixed(1)} s`} onClick={() => player.current?.seek(frame.t)}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={frame.url} alt={t('The video at {t} s', { t: frame.t.toFixed(1) })} loading="lazy" />
                    <span>{frame.t.toFixed(1)} s</span>
                  </button>
                ))}
              </div>
              </ScrollArea>
            )}
          </Stack>
        </Card>
      )}

      <div className="cs-bar">
        <Group justify="space-between" wrap="wrap">
          <div style={{ minWidth: 0, flex: '1 1 260px' }}>
            {jobs.active ? (
              <Stack gap={6} maw={420}>
                <Text fw={600} truncate>
                  {jobWords(jobs.active, t)}
                </Text>
                <div className="cs-progress">
                  <i />
                </div>
                <Text size="xs" c="dimmed">
                  {t('This can take a few minutes. You can leave this page; it keeps going.')}
                </Text>
              </Stack>
            ) : marks.isError ? (
              <Group gap="sm">
                <Text fw={600}>{t('Your notes could not be loaded.')}</Text>
                <Button size="compact-sm" variant="default" onClick={() => void marks.refetch()}>
                  {t('Try again')}
                </Button>
              </Group>
            ) : !valid ? (
              <Text fw={600}>{t('Waiting for Claude to fix the storyboard.')}</Text>
            ) : failure ? (
              <Group gap="sm">
                <Text fw={600}>{t('The video could not be made.')}</Text>
                <Button size="compact-sm" variant="default" onClick={() => void askToFix(project.name, failure, t)}>
                  {t('Ask Claude to fix it')}
                </Button>
              </Group>
            ) : changed > 0 ? (
              <Text fw={600} className="cs-pretty">
                {changed === 1 ? t('1 frame to change. Claude will redraw only this one.') : t('{changed} frames to change. Claude will redraw only these.', { changed })}
              </Text>
            ) : waiting > 0 ? (
              <Text fw={600}>
                {t('{n} note waiting. Send it to Claude, then approve once it is done. | {n} notes waiting. Send them to Claude, then approve once they are done.', { n: waiting })}
              </Text>
            ) : made ? (
              <Text fw={600}>{t('Your video is ready.')}</Text>
            ) : project.approval.approved ? (
              <Text fw={600}>
                {t('Approved and ready to make.')}{' '}
                <Anchor component="button" type="button" size="sm" c="dimmed" underline="always" onClick={() => withdraw.mutate()}>
                  {t('Withdraw approval')}
                </Anchor>
              </Text>
            ) : (
              <Text fw={600}>{project.approval.state === 'changed' ? t('This changed after you approved it. Happy with it now?') : footage ? t('Happy with every frame?') : t('Happy with every scene?')}</Text>
            )}
          </div>
          {changed > 0 ? (
            <Button size="md" w={{ base: '100%', sm: 'auto' }} leftSection={<Icon.Send size={17} />} disabled={!valid} loading={choices.send.isPending} onClick={() => choices.send.mutate()}>
              {t('Redraw with my choices')}
            </Button>
          ) : waiting > 0 && !made ? (
            <Button size="md" w={{ base: '100%', sm: 'auto' }} leftSection={<Icon.Send size={17} />} onClick={() => void sendNotes(t('Send my notes'))}>
              {t('Send notes to Claude')}
            </Button>
          ) : (
            <Group gap="xs" wrap="nowrap" w={{ base: '100%', sm: 'auto' }}>
              <Button
                size="md"
                variant="default"
                visibleFrom="sm"
                disabled={!valid || makeBlocked || marks.isError}
                loading={approveAndMake.isPending && approveAndMake.variables === true}
                title={t('A half-size video, quicker to make: for a first look.')}
                onClick={() => approveAndMake.mutate(true)}
              >
                {project.approval.approved ? t('Quick draft') : t('Approve and make a draft')}
              </Button>
              <Button size="md" className="cs-create" leftSection={<Icon.Wand size={18} />} w={{ base: '100%', sm: 'auto' }} disabled={!valid || makeBlocked || marks.isError} loading={approveAndMake.isPending && approveAndMake.variables === false} onClick={() => approveAndMake.mutate(false)}>
                {made ? t('Make it again') : project.approval.approved ? t('Make the video') : t('Approve and make the video')}
              </Button>
            </Group>
          )}
        </Group>
      </div>

    </>
  );
}
