'use client';

import type { LibraryItem, ThemeDetail } from '@contentskills/api-schema';
import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import { Anchor, Button, Code, CopyButton, Group, Modal, ScrollArea, SegmentedControl, Skeleton, Slider, Stack, Text, TextInput, Title, Tooltip } from '@/ui';
import { useDebouncedValue, useDisclosure } from '@/ui';
import { notifications } from '@/ui';
import { useMutation, useQueries, useQuery, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import { Icon, V2Icon } from '@/components/icons';
import { LoadError } from '@/components/query-state';
import { Swatches } from '@/components/swatches';
import { api, unwrap } from '@/lib/api';
import { env } from '@/lib/env';
import { previewFrame } from '@/lib/preview-frame';
import { itemsQuery, libraryKeys, previewLinkQuery, themeHref, themeQuery, themesQuery } from '@/lib/queries/library';
import { ThemeFormModal } from '../theme-form';
import { CaptionCard, ClipCard, kindOf, LookPicture, PictureCard, PieceCard, PreviewStart, SoundCard, titleOf, useLivePage, VoiceCard } from './cards';
import { useInView, usePointed } from '@/lib/pointer-play';
import { ThemeFiles } from './theme-files';
import { Rich, useT, type TextKey } from '@/lib/i18n';

function Preview({ url, name }: { url: string; name: string }) {
  const t = useT();
  const path = url.split('?')[0]!.toLowerCase();
  if (/\.(mp4|webm|mov)$/.test(path)) {
    return (
      // Starts muted, as everything on the dashboard does: unmute with the player's own controls.
      <video src={url} muted loop autoPlay controls playsInline aria-label={t('{name} preview', { name })} style={{ width: '100%', aspectRatio: '9 / 16', objectFit: 'cover', background: 'var(--cs-stage)', borderRadius: 8 }} />
    );
  }
  if (/\.(wav|mp3|ogg|m4a)$/.test(path)) {
    return <audio src={url} controls preload="none" aria-label={t('{name} preview', { name })} style={{ width: '100%' }} />;
  }
  if (/\.(jpe?g|png|webp|gif)$/.test(path)) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={url} alt={name} loading="lazy" style={{ width: '100%', borderRadius: 8 }} />;
  }
  return null;
}

/**
 * A piece drawn live by the open-source stage page on the preview origin, with the dashboard's own controls:
 * play or pause, and a slider to look at any moment (the stage page takes {seek} and {play} messages).
 */
function LivePiece({ theme, look, item }: { theme: string; look: string | null; item: LibraryItem }) {
  const t = useT();
  const frame = useRef<HTMLIFrameElement>(null);
  const page = useLivePage();
  const [playing, setPlaying] = useState(true);
  const [at, setAt] = useState(0);
  const [length, setLength] = useState(1);
  const live = useRef(true);
  live.current = playing;
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (!previewFrame.sent(event, frame.current)) return;
      const data = event.data as { ready?: boolean; duration?: number; t?: number } | null;
      if (data?.ready && typeof data.duration === 'number' && data.duration > 0) setLength(data.duration);
      if (typeof data?.t === 'number' && live.current) setAt(data.t);
    };
    globalThis.addEventListener('message', onMessage);
  return () => globalThis.removeEventListener('message', onMessage);
  }, []);
  if (!env.previewUrl || !item.ref) return null;
  const over = item.extra?.over === true;
  const tell = (message: { play: true } | { seek: number }) => previewFrame.tell(frame.current, message);
  return (
    <Stack gap="xs">
      <div style={{ position: 'relative', width: '100%', aspectRatio: '9 / 16', background: over ? 'var(--cs-stage)' : 'var(--cs-media)', borderRadius: 12, overflow: 'hidden' }}>
        {over && <video src={`${env.previewUrl}/library/_shared/sample/clip.mp4`} muted loop autoPlay playsInline style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />}
        <iframe
          {...previewFrame.attributes}
          ref={frame}
          src={page(`/library/_shared/stage.html?theme=${encodeURIComponent(theme)}&piece=${encodeURIComponent(item.ref)}${look ? `&variant=${encodeURIComponent(look)}` : ''}${over ? '&clear=1' : ''}`)}
          title={t('{name} preview', { name: item.name })}
          tabIndex={-1}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, pointerEvents: 'none' }}
        />
      </div>
      <Group gap="xs" wrap="nowrap">
        <Button
          size="compact-sm"
          variant="default"
          w={64}
          onClick={() => {
            tell(playing ? { seek: at } : { play: true });
            setPlaying(!playing);
          }}
        >
          {playing ? t('Pause') : t('Play')}
        </Button>
        <Slider
          aria-label={t('Look at a moment')}
          style={{ flex: 1 }}
          size="sm"
          min={0}
          max={length}
          step={0.01}
          value={Math.min(at, length)}
          label={null}
          onChange={(value) => {
            setPlaying(false);
            setAt(value);
            tell({ seek: value });
          }}
        />
        <Text className="cs-count" size="xs" w={44} ta="right">
          {at.toFixed(2)}s
        </Text>
      </Group>
    </Stack>
  );
}

/** What to write in a storyboard to use an item: the same snippets the open-source dashboard copies. */
function snippetOf(category: string, item: LibraryItem): string {
  if (category === 'effects') return `{"effect": {"name": "${item.id}", "amount": 0.4, "where": "in"}}`;
  if (category === 'transitions') return `{"transition": {"name": "${item.id}", "seconds": 0.5}}`;
  if (['signature', 'element-fx', 'overlay-fx', 'edit-fx'].includes(category)) return `{"name": "${item.id}", "at": 0, "seconds": 3, "where": "all", "amount": 1, "props": {}}`;
  if (category === 'moments') return `{"piece": "${item.ref}", "start": 0, "end": ${item.extra?.seconds ?? 4}, "cutaway": true, "props": {}}`;
  if (category === 'captions') return `{"captions": "${item.id}"}`;
  if (category === 'sfx') return `{"name": "${item.id}", "at": 0}`;
  return item.ref ? `{"piece": "${item.ref}"}` : `"${item.id}"`;
}

/** Loads a font file under its own family name, so a specimen can be set in it. */
function useFont(family: string | null, url: string | null) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!family || !url || typeof FontFace === 'undefined') return;
    let live = true;
    const face = new FontFace(`cs-specimen-${family}`, `url(${JSON.stringify(url)})`, { weight: '100 900' });
    void face
      .load()
      .then((loaded) => {
        document.fonts.add(loaded);
        if (live) setReady(true);
      })
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, [family, url]);
  return ready;
}

/** Up to four weights a font has, spread from its lightest to its heaviest, for its weight scale. */
const scaleOf = (weights: number[]) => {
  const low = Math.min(...weights), high = Math.max(...weights);
  if (weights.length <= 4) return [...new Set(weights)].sort((x, y) => x - y);
  return [...new Set([low, Math.round((low * 2 + high) / 300) * 100, Math.round((low + high * 2) / 300) * 100, high])];
};

/** A font card: a specimen of the same height on every card, its weight scale, then what it is for. */
function FontCard({ item, sample }: { item: LibraryItem; sample: string }) {
  const t = useT();
  const family = typeof item.extra?.family === 'string' ? item.extra.family : item.name;
  const weights = Array.isArray(item.extra?.weights) && item.extra.weights.length > 0 ? (item.extra.weights as number[]) : [400];
  const ready = useFont(family, item.previewUrl);
  const face = ready ? `"cs-specimen-${family}"` : 'inherit';
  const scale = scaleOf(weights);
  const low = Math.min(...weights), high = Math.max(...weights);
  const facts = [low === high ? t('Weight {low}', { low }) : t('Weights {low}–{high}', { low, high }), typeof item.extra?.license === 'string' ? item.extra.license : null].filter(Boolean).join(' · ');
  return (
    <div className="cs-item-card cs-font-card">
      <div className="cs-font-stage" style={{ fontFamily: face, opacity: ready || !item.previewUrl ? 1 : 0.35 }}>
        <div className="cs-font-sample" style={{ fontWeight: high }}>
          {sample || family}
        </div>
        {scale.length > 1 && (
          <div className="cs-font-scale" aria-label={t('Weights {scale}', { scale: scale.join(', ') })}>
            {scale.map((weight) => (
              <span key={weight}>
                <b style={{ fontWeight: weight }}>Aa</b>
                <small>{weight}</small>
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="cs-item-body">
        {item.group && <span className="cs-item-kind">{item.group}</span>}
        <span className="cs-item-name">{family}</span>
        <span className="cs-font-facts">{facts}</span>
        {item.description && <span className="cs-item-desc">{item.description}</span>}
      </div>
    </div>
  );
}

/**
 * Shared pieces have no look of their own: every theme wears them. On the shared page they are drawn in the
 * plain theme that new videos start with.
 */
const SHARED_PREVIEW_THEME = 'modern';

/** How many items of a category match the filter: the number on its tab while something is typed. */
function MatchCount({ slug, categories, search, look, total }: { slug: string; categories: string[]; search: string; look: string | null; total: number }) {
  const items = useQueries({ queries: categories.map((category) => ({ ...itemsQuery(slug, category, search, look), enabled: search !== '' })) });
  // When the count cannot be had, the total is truer than a "…" that never ends.
  const count =
    search === '' || items.some((one) => one.isError)
      ? total
      : items.every((one) => one.data)
        ? items.reduce((sum, one) => sum + (one.data?.items.length ?? 0), 0)
        : undefined;
  return (
    <Text size="xs" className="cs-tab-count" fw={search !== '' && count ? 700 : undefined}>
      {count ?? '…'}
    </Text>
  );
}

/**
 * Categories shown inside another one's tab. The shared collection keeps its effects in three categories (the older
 * set pieces, now off the menu, the element effects and the edit effects), each with its own id for agents and the checker; on this page
 * they are one "Effects" tab, with the set pieces' own text and every group as a filter.
 */
const MERGED: Record<string, Record<string, string[]>> = { shared: { signature: ['element-fx', 'edit-fx'] } };
const hostOf = (slug: string, category: string) =>
  Object.entries(MERGED[slug] ?? {}).find(([, guests]) => guests.includes(category))?.[0];

/** The filter's own value for no filter: a group can be called anything except this. */
const ALL = '\u0000all';

type Look = ThemeDetail['looks'][number];

function Items({ slug, title, previewTheme, category, search, look, onAllLooks }: { slug: string; title: string; previewTheme: string; category: string; search: string; look: Look | null; onAllLooks: () => void }) {
  const t = useT();
  const page = useLivePage();
  const [group, setGroup] = useState<string>(ALL);
  const [open, setOpen] = useState<LibraryItem | null>(null);
  const [usage, showUsage] = useDisclosure(false);
  const [sample, setSample] = useState<string>(() => t('The quick brown fox'));
  const items = useQuery(itemsQuery(slug, category, search, look?.id));
  // The merged categories are all clips with the same storyboard snippet, so they are drawn as the host's items.
  const guests = useQueries({ queries: (MERGED[slug]?.[category] ?? []).map((guest) => itemsQuery(slug, guest, search)) });
  const all = [...(items.data?.items ?? []), ...guests.flatMap((guest) => guest.data?.items ?? [])];
  const groups = [...new Set(all.map((item) => item.group).filter((name): name is string => Boolean(name)))];
  // Voices are laid out by language instead of being filtered by it.
  const byLanguage = category === 'voiceover';
  const picked = groups.includes(group) ? group : ALL;
  const shown = all.filter((item) => byLanguage || picked === ALL || item.group === picked);
  const kind = kindOf(category, all[0] ?? ({ id: '', name: '' } as LibraryItem));
  const grid = (list: LibraryItem[]) => (
    <div className="cs-item-grid" data-kind={kind}>
      {list.map((item) => {
        const open = () => setOpen(item);
        switch (kindOf(category, item)) {
          case 'font':
            return <FontCard key={item.id} item={item} sample={sample} />;
          case 'caption':
            return <CaptionCard key={item.id} theme={previewTheme} item={item} onOpen={open} />;
          case 'voice':
            return <VoiceCard key={item.id} item={item} />;
          case 'sound':
            return <SoundCard key={item.id} item={item} />;
          case 'picture':
            return <PictureCard key={item.id} item={item} />;
          case 'clip':
            return <ClipCard key={item.id} item={item} onOpen={open} />;
          case 'piece':
            return <PieceCard key={item.id} theme={previewTheme} look={look?.id ?? null} item={item} onOpen={open} />;
        }
      })}
    </div>
  );

  return (
    <Stack gap={18}>
      <div className="cs-section-head">
        <div>
          <h2>{title}</h2>
          {items.data?.category.summary && <p>{items.data.category.summary}</p>}
        </div>
        {items.data?.category.usage && (
          <Button variant="default" leftSection={<V2Icon.Help size={16} />} onClick={showUsage.open}>
            {t('How Claude uses these')}
          </Button>
        )}
      </div>
      {category === 'fonts' && <TextInput label={t('Sample text')} maw={480} maxLength={80} value={sample} onChange={(event) => setSample(event.currentTarget.value)} />}
      {!byLanguage && groups.length > 1 && (
        <ScrollArea scrollbars="x" className="cs-section-filter">
        <SegmentedControl
          aria-label={t('Kind of {title}', { title: t.server(title).toLowerCase() })}
          value={picked}
          onChange={setGroup}
          data={[
            { value: ALL, label: <>{t('All')} <span className="cs-filter-count">{all.length}</span></> },
            ...groups.map((name) => ({ value: name, label: <>{t.server(name)} <span className="cs-filter-count">{all.filter((item) => item.group === name).length}</span></> })),
          ]}
        />
        </ScrollArea>
      )}
      {items.isPending || guests.some((guest) => guest.isPending) ? (
        <div className="cs-item-grid" data-kind="clip">
          {Array.from({ length: 8 }, (_, index) => (
            <Skeleton key={index} style={{ aspectRatio: '9 / 19' }} radius={22} />
          ))}
        </div>
      ) : items.isError || guests.some((guest) => guest.isError) ? (
        <LoadError
          title={t('Could not load these items')}
          error={items.error ?? guests.find((guest) => guest.isError)?.error ?? new Error(t('Some of these items did not load.'))}
          onRetry={() => {
            void items.refetch();
            for (const guest of guests) void guest.refetch();
          }}
        />
      ) : shown.length === 0 && search && look ? (
        <Stack align="flex-start" gap="sm">
          <Text size="sm" fw={700}>
            {t('Nothing in {look} matches "{search}".', { look: look.title, search })}
          </Text>
          <Button variant="default" onClick={onAllLooks}>
            {t('Search all looks')}
          </Button>
        </Stack>
      ) : shown.length === 0 ? (
        <Text c="dimmed" size="sm">
          {search ? t('Nothing here matches "{search}".', { search }) : t('Nothing in this category yet.')}
        </Text>
      ) : byLanguage ? (
        groups.length > 0 ? (
          groups.map((name) => {
            const voices = shown.filter((item) => item.group === name);
            const note = voices.find((item) => typeof item.extra?.accent === 'string')?.extra?.accent as string | undefined;
            return (
              <div key={name} className="cs-voice-group">
                <div className="cs-voice-group-head">
                  <h3>{name}</h3>
                  <span>{[note, t('{n} voice | {n} voices', { n: voices.length })].filter(Boolean).join(' · ')}</span>
                </div>
                {grid(voices)}
              </div>
            );
          })
        ) : (
          grid(shown)
        )
      ) : (
        grid(shown)
      )}
      {byLanguage && (
        <div className="cs-voice-more">
          <span className="cs-voice-more-icon" aria-hidden="true">
            <Icon.Voice size={20} />
          </span>
          <div>
            <b>{t('Want a more natural voice?')}</b>
            <span>{t('Connect ElevenLabs with your own key, or record the script yourself.')}</span>
          </div>
          <Button component={Link} href="/connections" variant="filled">
            {t('Open connections')}
          </Button>
        </div>
      )}

      <Modal opened={usage} onClose={showUsage.close} title={t('How Claude uses {title}', { title: t.server(title).toLowerCase() })} size="lg">
        <Stack gap="sm">
          <Text size="sm">{t('Claude picks these for you. To have one used, name it in a note on a shot, or give Claude the line from its card.')}</Text>
          <Code block style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
            {items.data?.category.usage}
          </Code>
        </Stack>
      </Modal>

      <Modal opened={open !== null} onClose={() => setOpen(null)} title={(open ? titleOf(open.name) : undefined)} size="lg">
        {open && (
          <Group align="flex-start" gap="lg" wrap="nowrap" style={{ flexWrap: 'wrap' }}>
            {category === 'captions' && env.previewUrl ? (
              <div style={{ width: 240, flex: 'none', aspectRatio: '9 / 16', position: 'relative', borderRadius: 12, overflow: 'hidden', background: 'var(--cs-stage)' }}>
                <iframe
                  src={page(`/embed/caption.html?theme=${encodeURIComponent(previewTheme)}&style=${encodeURIComponent(open.id)}`)}
                  title={t('{name} caption style', { name: titleOf(open.name) })}
                  {...previewFrame.attributes}
                  allow={previewFrame.autoplay}
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
                />
              </div>
            ) : (
              (open.ref || open.previewUrl) && (
                <div style={{ width: 240, flex: 'none' }}>{open.previewUrl ? <Preview url={open.previewUrl} name={titleOf(open.name)} /> : <LivePiece theme={previewTheme} look={look?.id ?? null} item={open} />}</div>
              )
            )}
            <Stack gap="sm" style={{ flex: 1, minWidth: 220 }}>
              {open.group && (
                <span className="cs-pill" data-tone="plain" style={{ alignSelf: 'flex-start' }}>
                  {open.group}
                </span>
              )}
              {open.description && <Text size="sm">{open.description}</Text>}
              <Text size="sm">{t('Claude picks pieces for you. To have this one used, name it in a note, or give Claude the line below.')}</Text>
              <div>
                <Text size="xs" c="dimmed" mb={4}>
                  {t('For Claude')}
                </Text>
                <Group gap="xs">
                  <Code style={{ overflowWrap: 'anywhere' }}>{snippetOf(category, open)}</Code>
                  <CopyButton value={snippetOf(category, open)}>
                    {({ copied, copy }) => (
                      <Button size="compact-sm" variant="default" onClick={copy}>
                        {copied ? t('Copied') : t('Copy')}
                      </Button>
                    )}
                  </CopyButton>
                </Group>
              </div>
            </Stack>
          </Group>
        )}
      </Modal>
    </Stack>
  );
}

/** The rail's sections: every category of a style sits under one of these, in this order. */
const RAIL: { title: TextKey; ids: string[] }[] = [
  { title: 'Text#kind', ids: ['captions', 'text', 'fonts'] },
  { title: 'Motion', ids: ['transitions', 'moments', 'signature', 'effects', 'element-fx', 'edit-fx', 'overlay-fx'] },
  { title: 'Graphics', ids: ['scenes', 'overlays', 'panels', 'hud', 'd3', 'lottie', 'three', 'art', 'presenters'] },
  { title: 'Sound', ids: ['voiceover', 'music', 'sfx'] },
];
const railOf = <T extends { id: string }>(tabs: T[]): { title: TextKey; tabs: T[] }[] => {
  const placed = new Set(RAIL.flatMap((section) => section.ids));
  return [
    ...RAIL.map((section) => ({ title: section.title, tabs: section.ids.flatMap((id) => tabs.filter((tab) => tab.id === id)) })),
    { title: 'More#rest' as const, tabs: tabs.filter((tab) => !placed.has(tab.id)) },
  ].filter((section) => section.tabs.length > 0);
};

/** The style's own cover: the same clip or picture as its card on the Styles page. A clip plays under the pointer, as there. */
function Cover({ url, colors }: { url: string | null; colors: Record<string, string> }) {
  const path = (url ?? '').split('?')[0]!;
  if (url && /\.(mp4|webm)$/i.test(path)) return <video src={`${url}#t=0.5`} muted loop playsInline preload="metadata" className="cs-style-cover" aria-hidden="true" onMouseEnter={(event) => void event.currentTarget.play().catch(() => undefined)} onMouseLeave={(event) => event.currentTarget.pause()} />;
  // eslint-disable-next-line @next/next/no-img-element
  if (url) return <img src={url} alt="" className="cs-style-cover" />;
  const tones = Object.values(colors);
  return <div className="cs-style-cover" aria-hidden="true" style={{ background: tones.length > 1 ? `linear-gradient(135deg, ${tones.slice(0, 4).join(', ')})` : undefined }} />;
}

/** The cover while one look is picked: its own picture, which plays under the pointer. */
function LookCover({ theme, look, near }: { theme: string; look: Look; near: boolean }) {
  const [pointed, pointing] = usePointed();
  if (!look.specimen) return null;
  return (
    <div className="cs-style-cover" aria-hidden="true" {...pointing}>
      <LookPicture theme={theme} piece={look.specimen} look={look.id} cover={look.coverUrl} play={near && pointed} near={near} />
    </div>
  );
}

/** What a look is, in a few words: its description up to the first stop. The whole of it is in the tooltip and, once picked, in the header. */
const shortOf = (description: string | null) => description?.split(/[.:;]/)[0] ?? '';

/** One choice in the row of looks: pictures, a name, a few words. */
function LookCard({ name, line, about, chosen, onPick, pictures }: { name: string; line: string; about: string | null; chosen: boolean; onPick: () => void; pictures: (play: boolean, near: boolean) => ReactNode[] }) {
  const [ref, near] = useInView<HTMLButtonElement>();
  const [pointed, pointing] = usePointed();
  const shown = pictures(near && pointed, near);
  const card = (
    <button ref={ref} type="button" className="cs-look" aria-pressed={chosen} onClick={onPick} {...pointing}>
      <span className="cs-look-pictures" data-fan={shown.length > 1 ? '' : undefined}>
        {shown.map((picture, index) => (
          <span key={index}>{picture}</span>
        ))}
      </span>
      <span className="cs-look-text">
        <b>{name}</b>
        <small>{line}</small>
      </span>
      {chosen && (
        <i aria-hidden="true">
          <Icon.Tick size={14} />
        </i>
      )}
    </button>
  );
  return about ? (
    <Tooltip label={about} multiline w={260} openDelay={500}>
      {card}
    </Tooltip>
  ) : (
    card
  );
}

/** The looks a style is drawn in, and all of them together: what is picked here narrows the whole page below. */
function Looks({ theme, looks, picked, ready, fan, onPick }: { theme: string; looks: Look[]; picked: Look | null; ready: boolean; /** Pictures on "All looks". */ fan: number; onPick: (look: string | null) => void }) {
  const t = useT();
  const row = useRef<HTMLDivElement>(null);
  // On a phone the row scrolls sideways: the one picked is brought into it, without moving the page.
  useEffect(() => {
    const card = row.current?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (row.current && card) row.current.scrollTo({ left: card.offsetLeft - (row.current.clientWidth - card.offsetWidth) / 2 });
  }, [picked?.id]);
  const picture = (look: Look, play: boolean, near: boolean) => look.specimen && <LookPicture theme={theme} piece={look.specimen} look={look.id} cover={look.coverUrl} play={play} near={ready && near} />;
  return (
    <div ref={row} className="cs-looks" data-count={looks.length + 1} role="group" aria-label={t('Looks of this style')}>
      <LookCard name={t('All looks')} line={t('Everything together')} about={null} chosen={picked === null} onPick={() => onPick(null)} pictures={(_, near) => looks.slice(0, fan).map((look) => picture(look, false, near))} />
      {looks.map((look) => (
        <LookCard key={look.id} name={look.title} line={shortOf(look.description)} about={look.description} chosen={picked?.id === look.id} onPick={() => onPick(look.id)} pictures={(play, near) => [picture(look, play, near)]} />
      ))}
    </div>
  );
}

/** A brief longer than this opens with "Read the full brief"; shorter ones are shown whole. */
const LONG_BRIEF = 220;

export function ThemeView({ slug }: { slug: string }) {
  const t = useT();
  const router = useRouter();
  const queryClient = useQueryClient();
  const theme = useQuery(themeQuery(slug));
  const themes = useQuery(themesQuery);
  // Only a theme of the user's own needs it: built-in themes are public on the preview service.
  const link = useQuery({ ...previewLinkQuery, enabled: theme.data?.source === 'custom' });
  const params = useSearchParams();
  const asked = params.get('category');
  const [editing, edit] = useDisclosure(false);
  const [confirming, confirm] = useDisclosure(false);
  const [briefOpen, setBriefOpen] = useState(false);

  const [search, setSearch] = useState('');
  const [debounced] = useDebouncedValue(search.trim(), 250);
  const remove = useMutation({
    mutationFn: () => unwrap(api.library.deleteTheme({ params: { slug } })),
    onSuccess: async () => {
      notifications.show({ message: t('Theme deleted.') });
      router.replace('/library');
      queryClient.removeQueries({ queryKey: libraryKeys.theme(slug) });
      await queryClient.invalidateQueries({ queryKey: libraryKeys.themes });
    },
    onError: (error) => notifications.show({ color: 'red', message: error.message }),
  });

  if (theme.isPending) {
    return (
      <Stack gap="lg">
        <Skeleton h={306} radius={28} />
        <Skeleton h={480} radius={24} />
      </Stack>
    );
  }
  if (theme.isError) {
    return (
      <Stack align="flex-start">
        <LoadError title={t('Could not load this theme')} error={theme.error} onRetry={() => theme.refetch()} />
        <Anchor component={Link} href="/library" size="sm">
          {t('Back to the library')}
        </Anchor>
      </Stack>
    );
  }

  const data = theme.data;
  const look = data.looks.find((entry) => entry.id === params.get('look')) ?? null;
  // One tab per category, except those shown inside another's tab (MERGED): that tab takes the place of the first of
  // them and counts all their items.
  const merged = MERGED[slug] ?? {};
  const present = (id: string) => data.categories.some((candidate) => candidate.id === id);
  const tabs = data.categories.flatMap((entry) => {
    const host = hostOf(slug, entry.id) ?? (merged[entry.id] ? entry.id : undefined);
    if (!host || !present(host)) return [{ ...entry, count: look?.counts[entry.id] ?? entry.count, members: [entry.id] }];
    const members = [host, ...(merged[host] ?? []).filter(present)];
    if (data.categories.find((candidate) => members.includes(candidate.id))?.id !== entry.id) return [];
    const own = data.categories.find((candidate) => candidate.id === host)!;
    const total = data.categories.filter((candidate) => members.includes(candidate.id)).reduce((sum, candidate) => sum + candidate.count, 0);
    return [{ ...own, count: total, members }];
  });
  // A shared category whose every item is off the menu has nothing to show.
  const rail = railOf(slug === 'shared' ? tabs.filter((tab) => tab.count > 0) : tabs);
  const ordered = rail.flatMap((section) => section.tabs);
  const wanted = asked ? (hostOf(slug, asked) ?? asked) : null;
  const category = ordered.find((candidate) => candidate.id === wanted)?.id ?? ordered[0]?.id;
  const custom = data.source === 'custom';
  const summary = themes.data?.find((candidate) => candidate.slug === slug);
  const colors = data.manifest.colors ?? {};
  const fonts = [...new Set(Object.values(data.manifest.fonts ?? {}))].slice(0, 3);
  const total = tabs.reduce((sum, entry) => sum + entry.count, 0);
  const countOf = (id: string) => tabs.find((entry) => entry.id === id)?.count;
  const facts = (
    [
      [total, '{n} pieces'],
      [countOf('captions'), '{n} caption styles'],
      [countOf('transitions'), '{n} transitions'],
      [countOf('voiceover'), '{n} voices'],
    ] satisfies [number | undefined, TextKey][]
  ).filter((fact) => fact[0] !== undefined);
  const brief = look?.description ?? data.summary;
  const long = (brief ?? '').length > LONG_BRIEF;
  const show = (next: { category?: string | undefined; look: string | null }) => {
    const query = new URLSearchParams({ ...(next.category ? { category: next.category } : {}), ...(next.look ? { look: next.look } : {}) });
    router.replace(`${themeHref(slug)}?${query.toString()}`, { scroll: false });
  };
  const pick = (next: string | null) => show({ category, look: next });
  // A theme of your own is drawn as itself (its colours, fonts and pieces) once the preview service knows who is
  // looking; if that link cannot be had, as its parent, which at least shows the shared pieces.
  const previewTheme = custom ? (link.data ? slug : (data.extends ?? slug)) : slug === 'shared' ? SHARED_PREVIEW_THEME : slug;
  const drawable = !custom || !link.isPending;

  return (
    <PreviewStart.Provider value={custom ? (link.data?.url ?? null) : null}>
    <Stack gap={20}>
      <section className="cs-style-head">
        {look?.specimen ? <LookCover key={look.id} theme={previewTheme} look={look} near={drawable} /> : <Cover url={summary?.previewUrl ?? null} colors={colors} />}
        <div className="cs-style-head-body">
          <div className="cs-style-head-top">
            <Link href="/library" className="cs-style-back">
              <V2Icon.ArrowLeft size={16} />
              {t('All styles')}
            </Link>
            <Group gap="xs">
              {custom && (
                <>
                  <Button variant="default" onClick={edit.open}>
                    {t('Edit')}
                  </Button>
                  <Button variant="default" c="red" onClick={confirm.open}>
                    {t('Delete')}
                  </Button>
                </>
              )}
              {/* App screens and the shared things go into a video of any style; they are not a style themselves. */}
              {data.kind === 'theme' && (
                <Button component={Link} href={`/new?style=${encodeURIComponent(data.slug)}${look ? `&look=${encodeURIComponent(look.id)}` : ''}`} className="cs-create" leftSection={<Icon.Plus size={16} />}>
                  {look ? t('New video in this look') : t('New video in this style')}
                </Button>
              )}
            </Group>
          </div>
          <div className="cs-style-title">
            <Title order={1}>{data.title}</Title>
            <span className="cs-pill" data-tone={custom ? 'todo' : 'plain'}>
              {custom ? t('Yours') : t('Built in')}
            </span>
            {data.extends && (
              <Text size="sm" c="dimmed">
                <Rich
                  text="based on {theme}"
                  theme={
                    <Anchor component={Link} href={themeHref(data.extends)}>
                      {data.extends}
                    </Anchor>
                  }
                />
              </Text>
            )}
          </div>
          {brief && (
            <p className="cs-style-brief" data-open={briefOpen || !long ? '' : undefined}>
              {brief}
            </p>
          )}
          <div className="cs-style-meta">
            <Swatches colors={colors} size={22} max={8} />
            {fonts.length > 0 && <span className="cs-style-fonts">{fonts.join(' · ')}</span>}
            {long && (
              <button type="button" className="cs-style-more" onClick={() => setBriefOpen(!briefOpen)} aria-expanded={briefOpen}>
                {briefOpen ? t('Show less') : t('Read the full brief')}
              </button>
            )}
          </div>
          <div className="cs-style-facts">
            {facts.map(([count, text]) => (
              <span key={text}>
                <Rich text={text} values={{ n: count }} n={<b>{count}</b>} />
              </span>
            ))}
          </div>
        </div>
      </section>

      {data.looks.length > 1 && <Looks theme={previewTheme} looks={data.looks} picked={look} ready={drawable} fan={custom ? 1 : 3} onPick={pick} />}

      {custom && <ThemeFiles slug={slug} />}

      {category ? (
        <BaseTabs.Root orientation="vertical" value={category} onValueChange={(value) => value && show({ category: String(value), look: look?.id ?? null })} className="cs-style-browse">
          <aside className="cs-style-rail" aria-label={t('Sections of this style')}>
            <label className="cs-style-search">
              <V2Icon.Search size={16} />
              <input placeholder={t('Search {total} pieces', { total })} aria-label={t('Search this style')} value={search} onChange={(event) => setSearch(event.currentTarget.value)} />
            </label>
            <ScrollArea scrollbars="x" className="cs-rail-scroll">
            <BaseTabs.List className="cs-rail-list">
              {rail.map((section) => (
                <Fragment key={section.title}>
                  <div className="cs-rail-group" aria-hidden="true">
                    {t(section.title)}
                  </div>
                  {section.tabs.map((entry) => (
                    <BaseTabs.Tab key={entry.id} value={entry.id} className="cs-rail-tab">
                      <span>{t.server(entry.title)}</span>
                      <MatchCount slug={slug} categories={entry.members} search={debounced} look={look?.id ?? null} total={entry.count} />
                    </BaseTabs.Tab>
                  ))}
                </Fragment>
              ))}
              <BaseTabs.Indicator className="cs-rail-indicator" />
            </BaseTabs.List>
            </ScrollArea>
          </aside>
          {ordered.map((entry) => (
            <BaseTabs.Panel key={entry.id} value={entry.id} className="cs-style-panel">
              {entry.id !== category ? null : !drawable ? (
                <Skeleton h={220} radius="md" />
              ) : (
                <Items slug={slug} title={t.server(entry.title)} previewTheme={previewTheme} category={entry.id} search={debounced} look={look} onAllLooks={() => pick(null)} />
              )}
            </BaseTabs.Panel>
          ))}
        </BaseTabs.Root>
      ) : (
        <Text c="dimmed">{t('This theme has no items.')}</Text>
      )}

      {custom && <ThemeFormModal opened={editing} onClose={edit.close} editing={data} />}
      <Modal opened={confirming} onClose={confirm.close} title={t('Delete {title}?', { title: data.title })}>
        <Stack>
          <Text size="sm">{t('Storyboards that use this theme will stop rendering until they name another one. This cannot be undone.')}</Text>
          <Group justify="flex-end">
            <Button variant="default" onClick={confirm.close}>
              {t('Keep it')}
            </Button>
            <Button color="red" data-danger loading={remove.isPending} onClick={() => remove.mutate()}>
              {t('Delete theme')}
            </Button>
          </Group>
        </Stack>
      </Modal>
    </Stack>
    </PreviewStart.Provider>
  );
}
