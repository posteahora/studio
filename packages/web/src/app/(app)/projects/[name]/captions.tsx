'use client';

import type { LibraryItem, Project } from '@contentskills/api-schema';
import { Anchor, Button, Skeleton, Stack, Text, Title, Tooltip, notifications } from '@/ui';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { Icon, V2Icon } from '@/components/icons';
import { SayToClaude } from '@/components/say-to-claude';
import { api, unwrap } from '@/lib/api';
import { env } from '@/lib/env';
import { useT } from '@/lib/i18n';
import { useInView, usePointed } from '@/lib/pointer-play';
import { itemsQuery, previewLinkQuery, themeQuery } from '@/lib/queries/library';
import { projectKeys } from '@/lib/queries/projects';
import { Drawn, PreviewStart, titleOf, useLivePage } from '../../library/[...slug]/cards';
import { captionParts, firstStyles, stylesFor, wearCaptions, withCaptionParts, type CaptionParts } from './caption-pick';

type Loose = Record<string, unknown>;

/** What the storyboard's "style" stands for: the user's saved look, one kept by name, or one written in place. */
async function lookOf(style: unknown): Promise<Loose | null> {
  if (!style) return null;
  if (typeof style === 'object') return style as Loose;
  if (style === 'profile') return (await unwrap(api.settings.getStyle())).style as Loose | null;
  return ((await unwrap(api.settings.listStyles())).styles[String(style)] as Loose | undefined) ?? null;
}

/** The caption styles this video can wear and the one it wears. A pick is the user's own change: it is saved at once, without Claude. */
export function useCaptions(project: Project, words: string, enabled: boolean) {
  const t = useT();
  const queryClient = useQueryClient();
  const theme = project.theme ?? '';
  const list = useQuery({ ...itemsQuery(theme, 'captions', ''), placeholderData: undefined, enabled: enabled && theme !== '' });
  // A theme with several looks has captions for each; without "variant" the video wears the first.
  const about = useQuery({ ...themeQuery(theme), enabled: enabled && theme !== '' });
  const looks = ((about.data?.manifest as Loose | undefined)?.variants ?? []) as { id: string }[];
  const look = (looks.find(({ id }) => id === project.storyboard.variant) ?? looks[0])?.id ?? null;
  const items = about.data ? stylesFor(list.data?.items ?? [], look, words) : [];
  const [before, setBefore] = useState<CaptionParts | null>(null);

  const save = useMutation({
    // One at a time: a second tap waits for the first to be saved, and then wins.
    scope: { id: `captions:${project.name}` },
    mutationFn: async (change: { id: string } | { back: CaptionParts }) => {
      // The storyboard as it is now: an agent may be writing to it.
      const now = await unwrap(api.projects.get({ params: { name: project.name } }));
      const put = (storyboard: Loose, revision: number) => unwrap(api.projects.saveStoryboard({ params: { name: project.name }, body: { storyboard, expectedRevision: revision, source: 'web' } }));
      if ('back' in change) return { saved: await put(withCaptionParts(now.storyboard, change.back), now.revision), before: null };
      const parts = captionParts(now.storyboard);
      const saved = await put(wearCaptions(now.storyboard, change.id, await lookOf(now.storyboard.style)), now.revision);
      // The checker may not allow a style on this picture. A video that was fine is never left broken by a tap.
      if (now.check.problems.length === 0 && saved.check.problems.length > 0) {
        queryClient.setQueryData(projectKeys.one(project.name), await put(withCaptionParts(saved.storyboard, parts), saved.revision));
        throw new Error(t('These captions would be hard to read on your video. Try another style.'));
      }
      return { saved, before: parts };
    },
    onSuccess: (done) => {
      queryClient.setQueryData(projectKeys.one(project.name), done.saved);
      setBefore(done.before);
    },
    onError: (error) => notifications.show({ color: 'red', message: t.server(error.message) }),
  });

  const worn = typeof project.storyboard.captions === 'string' ? project.storyboard.captions : null;
  const asked = save.isPending && save.variables && 'id' in save.variables ? save.variables.id : null;
  const current = asked ?? worn;
  const named = list.data?.items.find((item) => item.id === current);
  return {
    theme,
    /** The user's own theme, which the preview shows only to them. */
    own: about.data?.source === 'custom',
    items,
    current,
    name: named ? titleOf(named.name) : null,
    loading: (list.isPending || about.isPending) && !list.isError && !about.isError,
    failed: list.isError || about.isError,
    retry: () => {
      if (list.isError) void list.refetch();
      if (about.isError) void about.refetch();
    },
    saving: save.isPending,
    /** They have changed the captions while this page is open, and not taken it back. */
    changed: before !== null,
    pick: (id: string) => {
      if (id !== current) save.mutate({ id });
    },
    undo: () => {
      if (before) save.mutate({ back: before });
    },
  };
}
export type Captions = ReturnType<typeof useCaptions>;

/** One style: its captions close up, on the sample clip. It plays under the pointer; a tap puts it on the video. */
function Tile({ theme, item, chosen, onPick }: { theme: string; item: LibraryItem; chosen: boolean; onPick: () => void }) {
  const t = useT();
  const page = useLivePage();
  const [ref, inView] = useInView<HTMLButtonElement>();
  const [pointed, pointing] = usePointed();
  const src = `/embed/caption.html?theme=${encodeURIComponent(theme)}&style=${encodeURIComponent(item.id)}&still=1&frame=band`;
  return (
    <Tooltip label={item.description} multiline w={240} openDelay={500}>
      <button ref={ref} type="button" className="cs-caption" aria-pressed={chosen} onClick={onPick} {...pointing}>
        <span>{env.previewUrl && <Drawn cover={item.coverUrl} src={page(src)} title={t('{name} caption style', { name: item.name })} play={inView && pointed} near={inView} />}</span>
        {chosen && (
          <i aria-hidden>
            <Icon.Tick size={15} />
          </i>
        )}
        <b>{titleOf(item.name)}</b>
      </button>
    </Tooltip>
  );
}

/** Beside the video: how its captions look, a few styles at once and all of them one tap away. */
export function CaptionStyles({ captions, spoken }: { captions: Captions; /** Somebody speaks in the video. */ spoken: boolean }) {
  const t = useT();
  const { items, current } = captions;
  const [all, setAll] = useState(false);
  const link = useQuery({ ...previewLinkQuery, enabled: captions.own });
  // The few stay where they are while they are being tried: what comes first is settled once, when the list arrives.
  const [few, setFew] = useState<LibraryItem[] | null>(null);
  if (!few && items.length > 0) setFew(firstStyles(items, current));

  if (!spoken) {
    return (
      <Stack gap={10} align="flex-start">
        <Title order={2}>{t('No words to show yet')}</Title>
        <Text>{t('Captions appear when somebody speaks in the video. Ask Claude to add a voice.')}</Text>
        <SayToClaude words={t('Add a voice to my video')} />
      </Stack>
    );
  }
  if (captions.failed) {
    return (
      <Stack gap={10} align="flex-start">
        <Title order={2}>{t('The captions did not open')}</Title>
        <Text>{t('Your video is safe. Try once more.')}</Text>
        <Button variant="default" leftSection={<V2Icon.Refresh size={17} />} onClick={captions.retry}>
          {t('Try again')}
        </Button>
      </Stack>
    );
  }
  const shown = all ? items : (few ?? []);
  return (
    <>
      <div className="cs-captions-head">
        <div>
          <Text size="sm" c="dimmed">
            {t('Captions, the whole video')}
          </Text>
          <Title order={2}>{t('How should your words look?')}</Title>
        </div>
        {few && items.length > few.length && (
          <Anchor component="button" type="button" onClick={() => setAll(!all)}>
            {all ? t('Show fewer') : t('All {n}', { n: items.length })}
          </Anchor>
        )}
      </div>
      <PreviewStart.Provider value={captions.own ? (link.data?.url ?? null) : null}>
        <div className="cs-captions" data-all={all || undefined} role="group" aria-label={t('Caption styles')} aria-busy={captions.loading}>
          {captions.loading
            ? [0, 1, 2, 3, 4, 5].map((index) => <Skeleton key={index} radius={14} style={{ aspectRatio: '16 / 10' }} />)
            : shown.map((item) => <Tile key={item.id} theme={captions.theme} item={item} chosen={item.id === current} onPick={() => captions.pick(item.id)} />)}
        </div>
      </PreviewStart.Provider>
      {captions.loading && (
        <Text size="sm" c="dimmed" role="status">
          {t('Opening your captions')}
        </Text>
      )}
    </>
  );
}
