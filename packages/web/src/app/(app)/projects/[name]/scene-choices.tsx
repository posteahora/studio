'use client';

import type { Job, Mark, Project } from '@contentskills/api-schema';
import { BEFORE, ideasOf, movesWith, type Idea } from '@contentskills/engine/sections';
import { ActionIcon, Button, Card, Group, Skeleton, Stack, Text, TextInput, Tooltip, notifications, useLocalStorage } from '@/ui';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Icon, V2Icon } from '@/components/icons';
import { api, unwrap } from '@/lib/api';
import { handToAgent, ideasRequest } from './agent-request';
import { noteWords, SENT_CHOICE } from './note-words';
import { marksQuery } from './notes';
import type { useJobs } from './use-jobs';
import { useT, type TextKey } from '@/lib/i18n';

/** The tile that changes nothing. */
const NOW = 'now';

/** What the user has chosen for one scene and not sent yet. It stays in this browser until they press "Redraw with my choices". */
interface Draft {
  /** An idea's id, or `now`. Left out: they have not touched the pictures. */
  pick?: string;
  /** One of the idea's colours. Left out: the one it is drawn in. */
  hex?: string;
  comment?: string;
}
type Drafts = Record<string, Draft>;
const NO_DRAFTS: Drafts = {};

/** A scene as this list needs it: its place in the video, its name and its words. */
export interface ChoiceScene {
  id: string;
  title?: string;
  line: string;
  start: number;
  end: number;
}

interface Drawn {
  picture: string;
  loop: string | null;
}

const refOf = (idea: string) => `idea:${idea}`;
/** What a sent choice says beside the idea itself: the colour, and the user's own words (see `send`). */
const sentParts = (note: string) => {
  const [, , , hex, words = ''] = SENT_CHOICE.exec(note) ?? [];
  return { hex, words };
};
const byScene = <T extends { section: { id: string }; idea: Idea }>(list: T[]) => {
  const map = new Map<string, Idea[]>();
  for (const { section, idea } of list) map.set(section.id, [...(map.get(section.id) ?? []), idea]);
  return map;
};
const NUMBERS: TextKey[] = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];

/**
 * The ready choices of a talking-head storyboard: the ideas Claude wrote for each scene, the pictures of them drawn on
 * the user's own video, and what the user has picked. The picks are sent as one note a scene, all at once.
 */
export function useChoices(project: Project, scenes: ChoiceScene[], jobs: ReturnType<typeof useJobs>, enabled: boolean, scenesDrawn: boolean, sent: () => Promise<void>) {
  const t = useT();
  const queryClient = useQueryClient();
  const marks = useQuery(marksQuery(project.name));
  const [drafts, setDrafts] = useLocalStorage<Drafts>({ key: `sb:${project.name}:choices`, defaultValue: NO_DRAFTS });
  const [keepAll, setKeepAll] = useLocalStorage<string>({ key: `sb:${project.name}:keep-all`, defaultValue: '' });

  const valid = project.check.problems.length === 0;
  const all = useMemo(() => (enabled && valid ? ideasOf(project.storyboard) : []), [enabled, valid, project.storyboard]);
  const ideas = useMemo(() => byScene(all), [all]);

  // The pictures of this version of the storyboard: drawn by a job that wrote their list anew.
  const drewIdeas = (job: Job) => job.outputs.some((file) => file.path === 'out/review/ideas/ideas.json');
  const ofIdeas = jobs.list.find((job) => job.kind === 'frames' && job.status === 'succeeded' && drewIdeas(job)) ?? null;
  const fresh = ofIdeas?.revision === project.revision;
  const pictures = useQuery({
    queryKey: ['projects', 'one', project.name, 'ideas', ofIdeas?.id],
    enabled: enabled && all.length > 0 && fresh,
    // The links to the files last about an hour.
    staleTime: 20 * 60 * 1000,
    queryFn: async () => {
      const { files } = await unwrap(api.files.list({ params: { name: project.name }, query: { prefix: 'out/review/ideas/' } }));
      const url = (name: string) => files.find((file) => file.path === `out/review/ideas/${name}`)?.url ?? null;
      const index = url('ideas.json');
      if (!index) throw new Error(t('The list of ideas is missing.'));
      const answer = await fetch(index);
      if (!answer.ok) throw new Error(t('The list of ideas could not be read.'));
      const list = (await answer.json()) as { ideas?: { section: string; id: string; picture: string; loop?: string }[] };
      const drawn: Record<string, Drawn> = {};
      for (const entry of list.ideas ?? []) {
        const picture = url(entry.picture);
        if (picture) drawn[`${entry.section}/${entry.id}`] = { picture, loop: entry.loop ? url(entry.loop) : null };
      }
      return drawn;
    },
  });

  // Drawn without being asked, once for each version, after the scenes themselves.
  const [asked, setAsked] = useState<number | null>(null);
  const wanted = all.length > 0 && jobs.loaded && !fresh;
  const { mutate: startJob } = jobs.start;
  // Newest first: a failure is not tried again by itself, it would only stop the same way.
  const stopped = jobs.list.find((job) => job.kind === 'frames' && job.revision === project.revision)?.status === 'failed';
  const failed = wanted && !jobs.busy && (asked === project.revision || stopped);
  useEffect(() => {
    if (!wanted || !scenesDrawn || jobs.busy || stopped || asked === project.revision) return;
    setAsked(project.revision);
    startJob({ kind: 'frames', mode: 'ideas' });
  }, [wanted, scenesDrawn, jobs.busy, stopped, asked, project.revision, startJob]);

  const openPick = (sceneId: string): Mark | null =>
    marks.data?.find((mark) => mark.stage === 'storyboard' && mark.section === sceneId && mark.status !== 'done' && mark.ref.startsWith('idea:')) ?? null;
  /** The idea chosen for a scene: picked now, or sent and not applied yet. */
  const chosenOf = (sceneId: string): Idea | null => {
    const pick = drafts[sceneId]?.pick ?? openPick(sceneId)?.ref.slice('idea:'.length);
    return ideas.get(sceneId)?.find((idea) => idea.id === pick) ?? null;
  };
  const isChange = (sceneId: string) => {
    const draft = drafts[sceneId];
    const picked = draft?.pick && draft.pick !== NOW && ideas.get(sceneId)?.some((idea) => idea.id === draft.pick);
    return Boolean(picked || draft?.comment?.trim());
  };
  const changed = scenes.filter((scene) => isChange(scene.id));
  const edit = (sceneId: string, more: Draft) => setDrafts((now) => ({ ...now, [sceneId]: { ...now[sceneId], ...more } }));
  const forget = (sceneId: string) => setDrafts((now) => Object.fromEntries(Object.entries(now).filter(([id]) => id !== sceneId)));

  const refreshNotes = () => queryClient.invalidateQueries({ queryKey: marksQuery(project.name).queryKey });
  const showError = (error: Error) => notifications.show({ color: 'red', message: error.message });
  const takeBack = useMutation({
    mutationFn: (id: string) => unwrap(api.marks.remove({ params: { name: project.name, id } })),
    onSettled: refreshNotes,
    onError: showError,
  });
  const keep = useMutation({
    mutationFn: (scene: ChoiceScene) =>
      unwrap(api.marks.add({ params: { name: project.name }, body: { note: 'Keep the new one', kind: 'keep', stage: 'storyboard', section: scene.id, start: scene.start, end: Math.max(scene.end, scene.start + 0.1) } })),
    onSettled: refreshNotes,
    onError: showError,
  });
  const pick = (scene: ChoiceScene, id: string) => {
    const sent = openPick(scene.id);
    // "As it is now" after an idea was sent: the note is taken back, so Claude does not apply it.
    if (id === NOW && sent) takeBack.mutate(sent.id);
    // Another idea takes the place of the one sent: what the user wrote with it is kept.
    const words = sent && !drafts[scene.id]?.comment ? sentParts(sent.note).words : '';
    edit(scene.id, { pick: id, hex: undefined, ...(words ? { comment: words } : {}) });
  };
  const paint = (scene: ChoiceScene, idea: Idea, hex: string) => {
    pick(scene, idea.id);
    edit(scene.id, { hex });
  };

  const send = useMutation({
    mutationFn: async () => {
      // One scene at a time: what was saved leaves the drafts, and what was not is still there to send again.
      for (const scene of changed) {
        const draft = drafts[scene.id] ?? {};
        const idea = ideas.get(scene.id)?.find((entry) => entry.id === draft.pick);
        const colour = idea?.colors?.find((entry) => entry.hex === draft.hex);
        const words = draft.comment?.trim() ?? '';
        const note = [
          idea && (idea.id === BEFORE ? 'Put it back as it was before.' : `Use the idea “${idea.title}”.`),
          colour && `Colour of the words: ${colour.name} (${colour.hex}).`,
          words,
        ]
          .filter(Boolean)
          .join(' ');
        const earlier = idea ? openPick(scene.id) : null;
        await unwrap(
          api.marks.add({ params: { name: project.name }, body: { note, stage: 'storyboard', section: scene.id, start: scene.start, end: Math.max(scene.end, scene.start + 0.1), ...(idea ? { ref: refOf(idea.id) } : {}) } }),
        );
        if (earlier) await unwrap(api.marks.remove({ params: { name: project.name, id: earlier.id } }));
        forget(scene.id);
      }
    },
    onSuccess: sent,
    onSettled: refreshNotes,
    onError: showError,
  });

  // A hint when the picks together are more than the video has room for. It never stops anyone.
  const chosen = scenes.flatMap((scene) => {
    const idea = chosenOf(scene.id);
    return idea ? [{ section: { start: scene.start, end: scene.end }, idea, scene }] : [];
  });
  const { moves, most } = chosen.length > 0 ? movesWith(project.storyboard, chosen) : { moves: 0, most: 0 };
  const signature = chosen.map(({ scene, idea }) => `${scene.id}/${idea.id}`).join(' ');
  const crowded = moves > most && keepAll !== signature ? { moves, suggested: chosen.find(({ idea }) => idea.suggested)?.scene.id ?? null, last: chosen.at(-1)!.scene.id } : null;

  return {
    ideas,
    none: enabled && valid && !(Array.isArray(project.storyboard.ideas) && project.storyboard.ideas.length > 0),
    pictureOf: (sceneId: string, idea: string) => (fresh ? (pictures.data?.[`${sceneId}/${idea}`] ?? null) : null),
    /** The scenes' own pictures are of this version: until then "New" would show the old one. */
    scenesDrawn,
    failed: failed || pictures.isError,
    retry: () => (pictures.isError ? void pictures.refetch() : startJob({ kind: 'frames', mode: 'ideas' })),
    drafts,
    edit,
    pick,
    paint,
    /** The colour the user chose for the scene's idea: now, or in the note already sent. */
    colourOf: (sceneId: string) => drafts[sceneId]?.hex ?? (drafts[sceneId]?.pick ? undefined : sentParts(openPick(sceneId)?.note ?? '').hex),
    chosenOf,
    changed: changed.length,
    isChange,
    send,
    keep,
    marks,
    crowded,
    keepAll: () => setKeepAll(signature),
  };
}
export type Choices = ReturnType<typeof useChoices>;

const still = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** One picture to choose: it plays in place while it is pointed at (or held down on a phone) and says why it fits. */
function Tile({ name, why, picture, loop, chosen, suggested, onChoose }: { name: string; why: string; picture: string | null; loop: string | null; chosen: boolean; suggested?: boolean; onChoose: () => void }) {
  const t = useT();
  const [playing, setPlaying] = useState(false);
  const held = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wasHeld = useRef(false);
  const play = () => loop && !still() && setPlaying(true);
  const letGo = () => {
    if (held.current) clearTimeout(held.current);
    held.current = null;
    setPlaying(false);
  };
  useEffect(() => () => void (held.current && clearTimeout(held.current)), []);
  return (
    <Tooltip label={why} multiline w={190}>
      <button
        type="button"
        className="cs-choice"
        aria-pressed={chosen}
        onPointerEnter={(event) => event.pointerType === 'mouse' && play()}
        onPointerLeave={letGo}
        onPointerDown={(event) => {
          wasHeld.current = false;
          if (event.pointerType === 'mouse') return;
          held.current = setTimeout(() => {
            wasHeld.current = true;
            play();
          }, 400);
        }}
        onPointerUp={(event) => event.pointerType !== 'mouse' && letGo()}
        onPointerCancel={letGo}
        onContextMenu={(event) => wasHeld.current && event.preventDefault()}
        // Holding a picture down looks at it; only a tap chooses it.
        onClick={() => (wasHeld.current ? (wasHeld.current = false) : onChoose())}
      >
        <span className="cs-choice-pic">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {picture && <img src={picture} alt="" loading="lazy" draggable={false} />}
          {playing && loop && <video src={loop} muted loop autoPlay playsInline />}
          {playing && (
            <em aria-hidden>
              <Icon.Play size={13} />
              {t('Playing')}
            </em>
          )}
          {chosen && (
            <i>
              <Icon.Tick size={18} />
            </i>
          )}
        </span>
        <b>{name}</b>
        {suggested && (
          <span className="cs-pill" data-tone="run">
            {t('Suggested')}
          </span>
        )}
      </button>
    </Tooltip>
  );
}

/** The storyboard's scenes, each with its pictures to choose from and a line for the user's own words. */
export function SceneChoices({
  project,
  scenes,
  choices,
  current,
  onCurrent,
  stillOf,
  clipOf,
}: {
  project: Project;
  scenes: ChoiceScene[];
  choices: Choices;
  current: number;
  onCurrent: (index: number) => void;
  stillOf: (sceneId: string) => string | null;
  clipOf: (sceneId: string) => string | null;
}) {
  const t = useT();
  const cards = useRef(new Map<string, HTMLDivElement>());
  const { crowded } = choices;
  const countWord = (count: number) => {
    const word = NUMBERS[count];
    return word ? t(word) : count;
  };
  const currentId = scenes[current]?.id;
  // The hint sits on the scene being chosen for, where the user is looking.
  const crowdedAt = crowded && (currentId && choices.chosenOf(currentId) ? currentId : crowded.last);
  const show = (sceneId: string) => {
    onCurrent(scenes.findIndex((scene) => scene.id === sceneId));
    cards.current.get(sceneId)?.scrollIntoView({ behavior: still() ? 'auto' : 'smooth', block: 'center' });
  };
  return (
    <>
      {choices.none && (
        <Card>
          <Group justify="space-between" wrap="wrap" gap="sm">
            <div style={{ flex: '1 1 260px' }}>
              <Text fw={700}>{t('No ideas yet')}</Text>
              <Text size="sm" c="dimmed" className="cs-pretty">
                {t('Claude can show a few ways each moment could look, drawn on your own video. You choose by tapping a picture.')}
              </Text>
            </div>
            <Button variant="default" leftSection={<Icon.Sparkles size={16} />} onClick={() => void handToAgent(ideasRequest(project.name), t('Get ideas'), undefined, project.name)}>
              {t('Get ideas')}
            </Button>
          </Group>
        </Card>
      )}
      {scenes.map((scene, index) => (
        <Card
          key={scene.id}
          ref={(node: HTMLDivElement | null) => void (node ? cards.current.set(scene.id, node) : cards.current.delete(scene.id))}
          className="cs-choose"
          data-current={index === current || undefined}
        >
          <button type="button" className="cs-choose-head" title={t('Click to see this frame')} onClick={() => onCurrent(index)}>
            <b>{index + 1}</b>
            <span>
              {scene.title && <small>{scene.title}</small>}
              <strong>{scene.line ? `“${scene.line}”` : t('No words in this scene')}</strong>
            </span>
          </button>
          <Choose project={project} scene={scene} choices={choices} still={stillOf(scene.id)} clip={clipOf(scene.id)} onTouch={() => onCurrent(index)} />
          {crowded && crowdedAt === scene.id && (
            <div className="cs-hint" role="status">
              <Text fw={700} size="sm" c="inherit" className="cs-pretty">
                {t('{count} effects in {seconds} seconds may feel busy. Leave the one that matters most?', { count: countWord(crowded.moves), seconds: Math.round(project.duration ?? 0) })}
              </Text>
              <Group gap="xs">
                {crowded.suggested && (
                  <Button size="compact-sm" variant="default" onClick={() => show(crowded.suggested!)}>
                    {t('Show me which')}
                  </Button>
                )}
                <Button size="compact-sm" variant="default" onClick={choices.keepAll}>
                  {t('Keep all')}
                </Button>
              </Group>
            </div>
          )}
        </Card>
      ))}
    </>
  );
}

/** One scene's pictures to choose from and the user's own words. `panel`: beside the chat, without what the pictures already say. */
export function Choose({ project, scene, choices, still: now, clip, onTouch, panel }: { project: Project; scene: ChoiceScene; choices: Choices; still: string | null; clip: string | null; onTouch: () => void; panel?: boolean }) {
  const t = useT();
  const [confirming, setConfirming] = useState<string | null>(null);
  const queryClient = useQueryClient();
  const remove = useMutation({
    mutationFn: (id: string) => unwrap(api.marks.remove({ params: { name: project.name, id } })),
    onSettled: () => queryClient.invalidateQueries({ queryKey: marksQuery(project.name).queryKey }),
    onError: (error) => notifications.show({ color: 'red', message: error.message }),
  });

  const ideas = choices.ideas.get(scene.id) ?? [];
  const draft = choices.drafts[scene.id] ?? {};
  const chosen = choices.chosenOf(scene.id);
  const all = choices.marks.data?.filter((mark) => mark.stage === 'storyboard' && mark.section === scene.id) ?? [];
  const notes = all.filter((mark) => mark.kind !== 'keep');
  const time = (mark: Mark | undefined) => (mark ? new Date(mark.updatedAt).getTime() : 0);
  const latest = (list: Mark[]) => list.reduce<Mark | undefined>((last, mark) => (time(mark) > time(last) ? mark : last), undefined);

  // Claude has applied a choice here and left the way back: what was and what is, until the user says which stays.
  const before = ideas.find((idea) => idea.id === BEFORE);
  const open = notes.some((mark) => mark.status !== 'done');
  const redrawn = Boolean(before) && choices.scenesDrawn && !open && !choices.failed && time(latest(notes)) > time(latest(all.filter((mark) => mark.kind === 'keep')));

  const tile = (idea: Idea, name = idea.title) => {
    const drawn = choices.pictureOf(scene.id, idea.id);
    if (!drawn) return <SkeletonTile key={idea.id} name={name} />;
    return (
      <Tile
        key={idea.id}
        name={name}
        why={idea.why}
        picture={drawn.picture}
        loop={drawn.loop}
        chosen={chosen?.id === idea.id}
        suggested={idea.suggested}
        onChoose={() => {
          choices.pick(scene, idea.id);
          onTouch();
        }}
      />
    );
  };
  const nowTile = (name: string, why: string) => (
    <Tile
      name={name}
      why={why}
      picture={now}
      loop={clip}
      chosen={!chosen}
      onChoose={() => {
        choices.pick(scene, NOW);
        onTouch();
      }}
    />
  );
  const drawing = ideas.some((idea) => !choices.pictureOf(scene.id, idea.id));
  const alone = ideas.length === 0;
  const colours = chosen?.colors ?? [];
  const colour = choices.colourOf(scene.id) ?? colours[0]?.hex;

  return (
    <div className="cs-choose-in" data-few={alone || redrawn || choices.failed || undefined} data-panel={panel || undefined}>
      <div className="cs-choices" role="group" aria-label={t('How this moment could look')}>
        {redrawn && before ? (
          <>
            {tile(before, t('Before'))}
            {nowTile(t('New'), t('How this moment looks after your change.'))}
          </>
        ) : (
          <>
            {nowTile(t('As it is now'), t('This moment stays exactly as it is.'))}
            {!choices.failed && ideas.map((idea) => tile(idea))}
          </>
        )}
      </div>
      <Stack gap={12} style={{ minWidth: 0 }}>
        {redrawn ? (
          <Group gap="xs">
            <span className="cs-pill" data-tone="ok">
              <Icon.Tick size={14} />
              {t('Updated')}
            </span>
            {chosen?.id !== BEFORE && (
              <>
                <Button size="compact-sm" variant="default" loading={choices.keep.isPending && choices.keep.variables?.id === scene.id} onClick={() => choices.keep.mutate(scene)}>
                  {t('Keep the new one')}
                </Button>
                <Button
                  size="compact-sm"
                  variant="subtle"
                  color="gray"
                  onClick={() => {
                    choices.pick(scene, BEFORE);
                    onTouch();
                  }}
                >
                  {t('Put it back')}
                </Button>
              </>
            )}
          </Group>
        ) : panel ? null : (
          <div>
            <Text fw={700}>{chosen ? chosen.title : alone && !choices.none ? t('This moment works as it is') : t('As it is now')}</Text>
            <Text size="sm" c="dimmed" className="cs-pretty">
              {chosen ? chosen.why : alone && !choices.none ? t('Nothing needs to be added here. Leaving it alone is a good choice too.') : t('This moment stays exactly as it is.')}
            </Text>
          </div>
        )}
        {choices.failed && ideas.length > 0 ? (
          <div className="cs-hint" data-tone="fail" role="alert">
            <Text fw={700} size="sm" c="inherit">
              {t('The ideas for this frame could not be loaded.')}
            </Text>
            <Button size="compact-sm" variant="default" leftSection={<V2Icon.Refresh size={14} />} onClick={choices.retry}>
              {t('Try again')}
            </Button>
          </div>
        ) : (
          drawing && (
            <Text size="sm" c="dimmed" className="cs-pretty">
              {t('Drawing ideas on your own video. It takes about a minute.')}
            </Text>
          )
        )}
        {colours.length > 0 && (
          <Group gap={10}>
            <Text size="sm" c="dimmed">
              {t('Colour of the words')}
            </Text>
            <Group gap={10} role="group" aria-label={t('Colour of the words')}>
              {colours.map((entry) => (
                <Tooltip key={entry.hex} label={entry.name}>
                  <button
                    type="button"
                    className="cs-swatch"
                    aria-label={entry.name}
                    aria-pressed={entry.hex === colour}
                    style={{ background: entry.hex }}
                    onClick={() => choices.paint(scene, chosen!, entry.hex)}
                  />
                </Tooltip>
              ))}
            </Group>
          </Group>
        )}
        {notes.map((mark) => (
          <div key={mark.id} className="cs-reply">
            <Group gap={6} wrap="nowrap" align="flex-start">
              <Text size="sm" style={{ overflowWrap: 'anywhere', flex: 1 }} td={mark.status === 'done' ? 'line-through' : undefined} c={mark.status === 'done' ? 'dimmed' : undefined}>
                {noteWords(mark.note, t)}
              </Text>
              {confirming === mark.id ? (
                <Group gap={4} wrap="nowrap">
                  <Button size="compact-xs" color="red" data-danger loading={remove.isPending && remove.variables === mark.id} onClick={() => remove.mutate(mark.id)}>
                    {t('Remove')}
                  </Button>
                  <Button size="compact-xs" variant="default" onClick={() => setConfirming(null)}>
                    {t('Keep')}
                  </Button>
                </Group>
              ) : (
                <ActionIcon size="sm" variant="subtle" color="gray" aria-label={t('Remove this note')} onClick={() => setConfirming(mark.id)}>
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
        <TextInput
          aria-label={t('Your own words about frame “{title}”', { title: scene.title ?? scene.id })}
          placeholder={panel || (choices.failed && ideas.length > 0) ? t('Or say it in your own words') : chosen ? t('For example: smaller letters') : t('Something else? Say it here')}
          maxLength={1500}
          value={draft.comment ?? ''}
          onChange={(event) => choices.edit(scene.id, { comment: event.currentTarget.value })}
        />
        {!choices.none && !panel && (
          <Button
            size="compact-sm"
            variant="subtle"
            color="gray"
            leftSection={<Icon.Grid size={16} />}
            style={{ alignSelf: 'flex-start', marginLeft: -10 }}
            onClick={() => void handToAgent(ideasRequest(project.name, scene.id), t('More ideas'), undefined, project.name)}
          >
            {t('More ideas')}
          </Button>
        )}
      </Stack>
    </div>
  );
}

/** A picture that is still being drawn, with the name of the idea it will show. */
function SkeletonTile({ name }: { name: string }) {
  return (
    <div className="cs-choice" aria-hidden>
      <span className="cs-choice-pic">
        <Skeleton h="100%" radius={14} />
      </span>
      <b>{name}</b>
    </div>
  );
}
