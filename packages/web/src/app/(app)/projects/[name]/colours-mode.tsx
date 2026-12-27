'use client';

import type { Project } from '@contentskills/api-schema';
import { coloursOf, HEX, isReadable, matchPalette, paletteOf, ROLES, setsOf, type Palette, type Role } from '@contentskills/engine/palette';
import { Alert, Button, Card, Checkbox, FileButton, Group, Skeleton, Stack, Text, TextInput, Title, notifications } from '@/ui';
import { queryOptions, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Icon, V2Icon } from '@/components/icons';
import { api, unwrap } from '@/lib/api';
import { env } from '@/lib/env';
import { useT, type TextKey } from '@/lib/i18n';
import { themeQuery } from '@/lib/queries/library';
import { projectKeys } from '@/lib/queries/projects';
import { readPaletteSpec, type PaletteSpec } from './palette-spec';

/** A set of the user's own, as their settings keep it. */
type OwnPalette = Palette & { name: string };
/** One card of the list. */
interface Choice {
  key: string;
  name: string;
  colours: Palette;
  spec: PaletteSpec;
  /** A set the user has saved: it can be changed and deleted. */
  saved?: boolean;
  /** Colours of the user's own, saved or only in this video. */
  own?: boolean;
}

const ROLE_TEXT: Record<Role, { name: TextKey; hint: TextKey }> = {
  main: { name: 'Main colour', hint: 'Titles and big blocks' },
  dark: { name: 'Dark#colour', hint: 'Dark backgrounds and text' },
  light: { name: 'Light#colour', hint: 'Light backgrounds and text' },
  second: { name: 'Second colour', hint: 'Names and small details' },
};
/** What "Make your own" opens with. */
const FIRST_COLOUR = '#824CFF';
/** Below this the preview is the phone's single row, which has a height of its own (see `static/palette.html`). */
const ROW_HEIGHT = 420;

const settingsQuery = queryOptions({ queryKey: ['settings'], queryFn: () => unwrap(api.settings.get()) });
const rolesOf = (colours: Palette): Palette => ({ main: colours.main, dark: colours.dark, light: colours.light, second: colours.second });
const sameColours = (a: Palette, b: Palette) => ROLES.every((role) => a[role].toUpperCase() === b[role].toUpperCase());

/** The theme's colour sets, and the ones this video can choose from. Empty while it loads, and for a theme that has none. */
export function usePalettes(project: Project) {
  const t = useT();
  const theme = useQuery({ ...themeQuery(project.theme ?? ''), enabled: project.theme !== null });
  const settings = useQuery(settingsQuery);
  const sets = setsOf((theme.data?.manifest as { palettes?: unknown } | undefined)?.palettes);
  const saved = ((settings.data?.own as { palettes?: OwnPalette[] } | undefined)?.palettes ?? []) as OwnPalette[];
  const spec = readPaletteSpec(project.storyboard.palette);
  const first = sets[0];
  if (!first) return { choices: [] as Choice[], current: null, saved };

  const mine = saved.map((set): Choice => ({ key: `own:${set.name}`, name: set.name, colours: rolesOf(set), spec: { name: set.name, ...rolesOf(set) }, saved: true, own: true }));
  const ready = sets.map((set): Choice => ({ key: set.id, name: t.server(set.title ?? set.id), colours: rolesOf(set), spec: set.id }));
  const worn = paletteOf(spec, sets) ?? rolesOf(first);
  let current = typeof spec === 'object' ? mine.find((choice) => sameColours(choice.colours, worn) && (spec.name === undefined || spec.name === choice.name)) : ready.find((choice) => choice.key === spec);
  // The video has colours that are in no list: they get a card of their own, so that what is chosen can be seen.
  if (!current && typeof spec === 'object') {
    current = { key: 'video', name: spec.name ?? t('Your own colours'), colours: worn, spec, own: true };
    mine.unshift(current);
  }
  return { choices: [...mine, ...ready], current: current ?? ready[0]!, saved };
}

function Strip({ colours }: { colours: Palette }) {
  return (
    <span className="cs-palette" aria-hidden="true">
      {[...new Set(ROLES.map((role) => colours[role].toUpperCase()))].map((hex) => (
        <i key={hex} style={{ background: hex }} />
      ))}
    </span>
  );
}

/** The colours a video is in now; opens the screen that changes them. */
export function ColoursButton({ project, onClick }: { project: Project; onClick: () => void }) {
  const t = useT();
  const { current } = usePalettes(project);
  if (!current) return null;
  return (
    <button type="button" className="cs-colours-open" onClick={onClick} aria-label={t('Colours of this video: {name}. Change', { name: current.name })}>
      <Strip colours={current.colours} />
      <span>{current.name}</span>
      <V2Icon.ChevronDown size={14} />
    </button>
  );
}

/**
 * The theme's blocks over the user's own clip, in the colours being tried. Drawn on the preview origin
 * (static/palette.html), with the same pieces the video is made with.
 */
function Frames({ project, colours, onFound }: { project: Project; colours: Palette; onFound: (colours: string[]) => void }) {
  const t = useT();
  const frame = useRef<HTMLIFrameElement>(null);
  const [state, setState] = useState<'waiting' | 'listening' | 'ready' | 'failed'>('waiting');
  const [height, setHeight] = useState<number | null>(null);
  const link = useQuery({
    queryKey: ['projects', 'one', project.name, 'preview', 'colours'],
    queryFn: () => unwrap(api.projects.preview({ params: { name: project.name } })),
    staleTime: 50 * 60 * 1000,
    retry: false,
  });
  const origin = env.previewUrl ? new URL(env.previewUrl).origin : '';
  const found = useRef(onFound);
  found.current = onFound;

  useEffect(() => {
    setState('waiting');
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== origin || event.source !== frame.current?.contentWindow) return;
      const data = event.data as { colours?: boolean; loaded?: boolean; ready?: boolean; failed?: boolean; height?: number; found?: unknown } | null;
      if (!data?.colours) return;
      if (data.failed) setState('failed');
      if (data.loaded) setState((now) => (now === 'waiting' ? 'listening' : now));
      if (data.ready) setState('ready');
      if (typeof data.height === 'number' && data.height > ROW_HEIGHT) setHeight(Math.min(data.height, 2000));
      if (Array.isArray(data.found)) found.current(data.found.filter((hex): hex is string => typeof hex === 'string' && HEX.test(hex)).slice(0, 5));
    };
    globalThis.addEventListener('message', onMessage);
    return () => globalThis.removeEventListener('message', onMessage);
  }, [origin, link.data?.url]);

  const listening = state === 'listening' || state === 'ready';
  const { main, dark, light, second } = colours;
  useEffect(() => {
    if (listening) frame.current?.contentWindow?.postMessage({ palette: { main, dark, light, second }, lang: t.locale }, origin);
  }, [listening, main, dark, light, second, t.locale, origin]);

  if (link.isError || !env.previewUrl || state === 'failed') {
    return (
      <div className="cs-colours-stage" data-failed="">
        <Text size="sm" c="dimmed">
          {t('The preview could not be shown. You can choose the colours all the same.')}
        </Text>
        {env.previewUrl && (
          <Button size="xs" variant="default" leftSection={<V2Icon.Refresh size={15} />} loading={link.isFetching} onClick={() => link.refetch()}>
            {t('Try again')}
          </Button>
        )}
      </div>
    );
  }
  return (
    <div className="cs-colours-stage">
      <div className="cs-colours-frames" style={height ? ({ '--frames': `${height}px` } as CSSProperties) : undefined} aria-busy={state !== 'ready'}>
        {link.data && <iframe ref={frame} src={`${link.data.url}&view=colours`} title={t('Your video in these colours')} data-ready={state === 'ready' || undefined} />}
        {state !== 'ready' && (
          <div className="cs-colours-drawing" role="status" aria-label={t('Drawing your frames')}>
            {[0, 1, 2, 3, 4].map((index) => (
              <Skeleton key={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/** The four colours being made: the text in each box, which is a colour only once it is written whole. */
type Draft = { text: Palette; touched: boolean; name: string; was: OwnPalette | null };
const complete = (text: Palette) => ROLES.every((role) => HEX.test(text[role]));
const startFrom = (colours: Palette, was: OwnPalette | null = null, name = ''): Draft => ({ text: rolesOf(colours), touched: was !== null, name, was });

/** The strongest colours of a picture the user picks. It is read here, in the browser, and sent nowhere. */
async function coloursOfFile(file: File): Promise<string[]> {
  const url = URL.createObjectURL(file);
  try {
    const picture = new Image();
    picture.src = url;
    await picture.decode();
    const canvas = document.createElement('canvas');
    const scale = 96 / Math.max(picture.naturalWidth || 96, picture.naturalHeight || 96);
    canvas.width = Math.max(1, Math.round((picture.naturalWidth || 96) * scale));
    canvas.height = Math.max(1, Math.round((picture.naturalHeight || 96) * scale));
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) return [];
    context.drawImage(picture, 0, 0, canvas.width, canvas.height);
    return coloursOf(context.getImageData(0, 0, canvas.width, canvas.height).data);
  } finally {
    URL.revokeObjectURL(url);
  }
}

function Suggested({ label, colours, chosen, onPick }: { label: string; colours: string[]; chosen: string; onPick: (hex: string) => void }) {
  const t = useT();
  if (colours.length === 0) return null;
  return (
    <div className="cs-colours-suggested" role="group" aria-label={label}>
      <span className="ui-InputWrapper-label">{label}</span>
      <div>
        {colours.map((hex) => (
          <button key={hex} type="button" style={{ background: hex }} aria-label={t('Build the set around {hex}', { hex })} aria-pressed={hex === chosen.toUpperCase()} onClick={() => onPick(hex)} />
        ))}
      </div>
    </div>
  );
}

function Editor({ draft, onChange, fromVideo, onSave, saving, taken }: { draft: Draft; onChange: (draft: Draft) => void; fromVideo: string[]; onSave: () => void; saving: boolean; taken: boolean }) {
  const t = useT();
  const [fromLogo, setFromLogo] = useState<string[]>([]);
  const [logoFailed, setLogoFailed] = useState(false);
  const { text } = draft;
  const whole = complete(text);
  const around = (hex: string) => onChange({ ...draft, text: matchPalette(hex), touched: false });
  const set = (role: Role, value: string) => {
    const next = value.trim().toUpperCase();
    // Until another colour is chosen by hand, the rest follow the main one.
    if (role === 'main' && !draft.touched && HEX.test(next)) return around(next);
    onChange({ ...draft, text: { ...text, [role]: next }, touched: draft.touched || role !== 'main' });
  };
  const readLogo = async (file: File | null) => {
    if (!file) return;
    const colours = await coloursOfFile(file).catch(() => []);
    setFromLogo(colours);
    setLogoFailed(colours.length === 0);
    if (colours[0]) around(colours[0]);
  };

  return (
    <Stack gap="md">
      <Stack gap="sm" align="flex-start">
        <Suggested label={t('From your video')} colours={fromVideo} chosen={text.main} onPick={around} />
        <Suggested label={t('From your logo')} colours={fromLogo} chosen={text.main} onPick={around} />
        <FileButton accept="image/png,image/jpeg,image/webp,image/svg+xml" onChange={readLogo}>
          {(open) => (
            <Button {...open} size="xs" variant="default" leftSection={<V2Icon.Media size={16} />}>
              {t('Take it from my logo')}
            </Button>
          )}
        </FileButton>
        {logoFailed && (
          <Text size="sm" c="red" role="alert">
            {t('No colours could be read from this file. Try a PNG or JPG of the logo.')}
          </Text>
        )}
      </Stack>
      {ROLES.map((role) => {
        const { name, hint } = ROLE_TEXT[role];
        const ok = HEX.test(text[role]);
        return (
          <div key={role} className="cs-colours-role">
            <label className="cs-colours-well" style={{ background: ok ? text[role] : undefined }}>
              <input type="color" value={ok ? text[role].toLowerCase() : '#000000'} onChange={(event) => set(role, event.target.value)} aria-label={t('Pick a colour')} />
            </label>
            <div>
              <b>{t(name)}</b>
              <span>{t(hint)}</span>
            </div>
            <TextInput aria-label={t(name)} value={text[role]} maxLength={7} spellCheck={false} aria-invalid={!ok} onChange={(event) => set(role, event.currentTarget.value)} />
            {!ok && <em role="alert">{t('A colour code looks like this: {example}', { example: FIRST_COLOUR })}</em>}
          </div>
        );
      })}
      <Button size="xs" variant="default" leftSection={<Icon.Wand size={16} />} disabled={!HEX.test(text.main)} onClick={() => around(text.main)} style={{ alignSelf: 'flex-start' }}>
        {t('Match the rest to the main colour')}
      </Button>
      {whole && (
        <div className="cs-colours-note" data-ok={isReadable(text) || undefined} role="status">
          {isReadable(text) ? <Icon.Tick size={18} /> : <V2Icon.Warning size={18} />}
          {isReadable(text) ? (
            <span>{t('Text is easy to read in every block.')}</span>
          ) : (
            <span>
              {t('The dark and light colours are too close, so some text is hard to read.')}
              <Button
                size="xs"
                variant="default"
                onClick={() => {
                  const { dark, light } = matchPalette(text.main);
                  onChange({ ...draft, text: { ...text, dark, light } });
                }}
              >
                {t('Fix it for me')}
              </Button>
            </span>
          )}
        </div>
      )}
      <form
        className="cs-colours-name"
        onSubmit={(event) => {
          event.preventDefault();
          if (whole && draft.name.trim() && !taken) onSave();
        }}
      >
        <TextInput
          label={t('Name of the set')}
          placeholder={t('My brand')}
          value={draft.name}
          maxLength={40}
          onChange={(event) => onChange({ ...draft, name: event.currentTarget.value })}
          error={taken ? t('You already have a set with this name.') : undefined}
        />
        <Button type="submit" variant="default" size="md" loading={saving} disabled={!whole || !draft.name.trim() || taken}>
          {t('Save the set')}
        </Button>
      </form>
    </Stack>
  );
}

/** Colours of this video: the theme's sets and the user's own beside live frames of the video. Nothing changes until "Use these colours". */
export function ColoursMode({ project, onClose }: { project: Project; onClose: (saved: boolean) => void }) {
  const t = useT();
  const queryClient = useQueryClient();
  const { choices, current, saved } = usePalettes(project);
  const [picked, setPicked] = useState<string | null>(null);
  const [over, setOver] = useState<string | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [next, setNext] = useState(false);
  const [asking, setAsking] = useState(false);
  const [fromVideo, setFromVideo] = useState<string[]>([]);
  // What a half-written colour code leaves on the frames: the last whole set.
  const lastWhole = useRef<Palette | null>(null);

  const by = (key: string | null) => choices.find((choice) => choice.key === key);
  const chosen = by(picked) ?? current;
  if (draft && complete(draft.text)) lastWhole.current = draft.text;
  const shown = draft ? (lastWhole.current ?? chosen?.colours) : (by(over) ?? chosen)?.colours;

  const store = async (change: (own: Record<string, unknown>) => Record<string, unknown>) => {
    // The settings as they are now: another tab, or an agent, may have changed them since.
    const { own } = await unwrap(api.settings.get());
    queryClient.setQueryData(settingsQuery.queryKey, await unwrap(api.settings.update({ body: { own: change(own as Record<string, unknown>) } })));
  };
  const setsIn = (own: Record<string, unknown>) => (own.palettes ?? []) as OwnPalette[];

  const saveSet = useMutation({
    mutationFn: async ({ text, name, was }: Draft) => {
      const set: OwnPalette = { name: name.trim(), ...rolesOf(text) };
      await store((own) => {
        const sets = setsIn(own);
        const at = was ? sets.findIndex((entry) => entry.name === was.name) : -1;
        return { ...own, palettes: at < 0 ? [set, ...sets] : sets.map((entry, index) => (index === at ? set : entry)) };
      });
      return set;
    },
    onSuccess: (set) => {
      setPicked(`own:${set.name}`);
      setDraft(null);
      notifications.show({ message: t('Set saved. It is there for every video.') });
    },
    onError: (error) => notifications.show({ color: 'red', message: t.server(error.message) }),
  });
  const deleteSet = useMutation({
    mutationFn: (name: string) => store((own) => ({ ...own, palettes: setsIn(own).filter((entry) => entry.name !== name) })),
    onSuccess: () => {
      setPicked(null);
      setAsking(false);
    },
    onError: (error) => notifications.show({ color: 'red', message: t.server(error.message) }),
  });

  const use = useMutation({
    mutationFn: async () => {
      const spec: PaletteSpec = draft ? { ...(draft.name.trim() ? { name: draft.name.trim() } : {}), ...rolesOf(draft.text) } : chosen!.spec;
      // The storyboard as it is now: an agent may be writing to it.
      const now = await unwrap(api.projects.get({ params: { name: project.name } }));
      let saved = now;
      if (JSON.stringify(now.storyboard.palette) !== JSON.stringify(spec)) {
        saved = await unwrap(api.projects.saveStoryboard({ params: { name: project.name }, body: { storyboard: { ...now.storyboard, palette: spec }, expectedRevision: now.revision, source: 'web' } }));
        queryClient.setQueryData(projectKeys.one(project.name), saved);
      }
      if (next) await store((own) => ({ ...own, palette: spec }));
      return saved;
    },
    onSuccess: (saved) => {
      notifications.show({ message: saved.madeAt ? t('Colours saved. Make the video again to see them in it.') : t('Colours saved.') });
      onClose(true);
    },
  });

  if (!chosen || !shown) return <Skeleton h={480} />;
  const pick = (key: string) => {
    setPicked(key);
    setAsking(false);
    use.reset();
  };
  const savedSet = chosen.saved ? saved.find((set) => set.name === chosen.name) : undefined;
  const taken = draft !== null && saved.some((set) => set.name === draft.name.trim() && set.name !== draft.was?.name);
  const edit = (from: Draft) => {
    lastWhole.current = null;
    setOver(null);
    setDraft(from);
    use.reset();
  };

  return (
    <div className="cs-colours">
      <Frames project={project} colours={shown} onFound={setFromVideo} />
      <Card component="aside" className="cs-colours-panel">
        {draft ? (
          <>
            <div>
              <Button size="xs" variant="subtle" className="cs-colours-back" leftSection={<V2Icon.ArrowLeft size={16} />} onClick={() => setDraft(null)}>
                {t('All sets')}
              </Button>
              <Title order={2}>{t('Your own colours')}</Title>
              <Text size="sm" c="dimmed">
                {t('Choose one colour. We match the rest, and you can change any of them.')}
              </Text>
            </div>
            <Editor draft={draft} onChange={setDraft} fromVideo={fromVideo} onSave={() => saveSet.mutate(draft)} saving={saveSet.isPending} taken={taken} />
          </>
        ) : (
          <>
            <div>
              <Title order={2}>{t('Colours of this video')}</Title>
              <Text size="sm" c="dimmed">
                {t('Pick a set and see it on your own video at once.')}
              </Text>
            </div>
            <div className="cs-colours-sets">
              {choices.map((choice) => (
                <button
                  key={choice.key}
                  type="button"
                  className="cs-colours-set"
                  aria-pressed={choice.key === chosen.key}
                  onClick={() => pick(choice.key)}
                  onPointerEnter={(event) => event.pointerType === 'mouse' && setOver(choice.key)}
                  onPointerLeave={() => setOver(null)}
                >
                  <Strip colours={choice.colours} />
                  <b>{choice.name}</b>
                  {choice.key === chosen.key && (
                    <span className="cs-colours-check">
                      <Icon.Tick size={15} />
                    </span>
                  )}
                </button>
              ))}
            </div>
            {chosen.own &&
              (asking && savedSet ? (
                <Group gap={8}>
                  <Text size="sm">{t('Delete “{name}”? Videos that use it keep their colours.', { name: savedSet.name })}</Text>
                  <Button size="xs" color="red" loading={deleteSet.isPending} onClick={() => deleteSet.mutate(savedSet.name)}>
                    {t('Delete')}
                  </Button>
                  <Button size="xs" variant="default" onClick={() => setAsking(false)}>
                    {t('Keep')}
                  </Button>
                </Group>
              ) : (
                <Group gap={8}>
                  <Button size="xs" variant="default" leftSection={<Icon.Edit size={15} />} onClick={() => edit(startFrom(chosen.colours, savedSet ?? null, savedSet?.name ?? ''))}>
                    {t('Change')}
                  </Button>
                  {savedSet && (
                    <Button size="xs" variant="subtle" leftSection={<Icon.Delete size={15} />} onClick={() => setAsking(true)}>
                      {t('Delete')}
                    </Button>
                  )}
                </Group>
              ))}
            <button type="button" className="cs-colours-new" onClick={() => edit(startFrom(matchPalette(FIRST_COLOUR)))}>
              <span>
                <V2Icon.Plus size={20} />
              </span>
              <span>
                <b>{t('Make your own#set')}</b>
                <span>{t('Choose one colour. We match the rest, and you can change any of them.')}</span>
              </span>
            </button>
          </>
        )}
        <div className="cs-colours-foot">
          {use.isError && (
            <Alert color="red" title={t('The colours could not be saved.')}>
              <Stack gap="xs" align="flex-start">
                <Text size="sm">{t.server(use.error.message)}</Text>
                <Button size="xs" variant="default" onClick={() => use.mutate()}>
                  {t('Try again')}
                </Button>
              </Stack>
            </Alert>
          )}
          <Checkbox label={t('Use for my next videos too')} checked={next} onChange={setNext} />
          <div>
            <Button size="md" variant="default" onClick={() => onClose(false)}>
              {t('Cancel')}
            </Button>
            <Button size="md" loading={use.isPending} disabled={draft !== null && !complete(draft.text)} onClick={() => use.mutate()}>
              {t('Use these colours')}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
