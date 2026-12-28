'use client';

import type { Project } from '@contentskills/api-schema';
import { ActionIcon, Anchor, Group, Loader, Skeleton, Slider, Stack, Text } from '@/ui';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useImperativeHandle, useRef, useState, type ReactNode, type Ref } from 'react';
import { Icon } from '@/components/icons';
import { api, ApiError, unwrap } from '@/lib/api';
import { env } from '@/lib/env';
import { previewFrame } from '@/lib/preview-frame';
import { useT, type TextKey } from '@/lib/i18n';

export interface PlayerHandle {
  /** Play from where a scene starts: "click a scene to watch it". `fallback` is used until the preview knows the scene. */
  watch(sceneId: string, fallback: number): void;
  /** Show one moment, without playing. */
  seek(seconds: number): void;
  /** Stop where it is. */
  pause(): void;
}
type Voice = 'none' | 'draft' | 'own' | 'recording';
const VOICE: Record<Voice, TextKey> = {
  none: 'No voice yet · timing is estimated',
  draft: '● Built-in voice (free)',
  own: '● Your voice',
  recording: '● Your recording',
};
const SAFE_KEY = 'storyboard.safe';
const secs = (seconds: number) => seconds.toFixed(1);

/**
 * The storyboard played live, as on the open-source storyboard page: the picture the video is drawn from, with
 * the voice, the sound effects and the music, a scrubber, the scenes as a strip, and the app safe zones. The
 * picture and its sound run on the preview origin (static/storyboard-player.html); this draws what is around it.
 */
export function StoryboardPlayer({
  project,
  fallback,
  cover,
  onMove,
  onTime,
  bare,
  onPlay,
  still,
  ref,
}: {
  project: Project;
  fallback: ReactNode;
  /** Drawn over the live picture: one chosen moment, until the video is played or moved. */
  cover?: ReactNode;
  /** The user has played the video or moved in it. */
  onMove?: () => void;
  onTime?: (seconds: number, sceneId: string | null) => void;
  /** Only the picture, with one round button on it: beside the chat the moments under it are the way around. */
  bare?: boolean;
  /** What the round button does while the cover is on. */
  onPlay?: () => void;
  /** The moment the picture stands on when it opens, in seconds. */
  still?: number | null;
  ref?: Ref<PlayerHandle>;
}) {
  const t = useT();
  const frame = useRef<HTMLIFrameElement>(null);
  const [ready, setReady] = useState<{ duration: number; voice: Voice; shots: { id: string; start: number; end: number }[] } | null>(null);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);
  const [safe, setSafe] = useState(false);
  // A fresh link per revision: the player reads the storyboard once, when it loads.
  const link = useQuery({
    queryKey: ['projects', 'one', project.name, 'preview', project.revision],
    queryFn: () => unwrap(api.projects.preview({ params: { name: project.name } })),
    staleTime: 50 * 60 * 1000,
    retry: false,
    // Beside the chat the video stays in view while its next version opens.
    placeholderData: bare ? (previous) => previous : undefined,
  });
  // A page for each version of the storyboard. The one before it stays on top until the new one can be seen. Beside the
  // chat a fresh link to the same version opens nothing again.
  const version = link.data && !link.isPlaceholderData ? (bare ? String(project.revision) : `${project.revision} ${link.data.url}`) : null;
  const [page, setPage] = useState<{ key: string; url: string } | null>(null);
  const [last, setLast] = useState<{ key: string; url: string } | null>(null);
  if (version && link.data && page?.key !== version) {
    if (bare && ready) setLast(page);
    setPage({ key: version, url: link.data.url });
    setReady(null);
  }
  const stand = useRef(still);
  stand.current = still;
  const tell = (message: Record<string, unknown>) => {
    if ('play' in message || 'seek' in message) onMove?.();
    previewFrame.tell(frame.current, message);
  };
  const notify = useRef(onTime);
  notify.current = onTime;
  const shotsNow = useRef<{ id: string; start: number; end: number }[]>([]);

  useEffect(() => {
    setReady(null);
    setFailed(null);
    setPlaying(false);
    const onMessage = (event: MessageEvent) => {
      if (!previewFrame.sent(event, frame.current)) return;
      const data = event.data as { storyboard?: boolean; ready?: boolean; duration?: number; voice?: Voice; shots?: { id: string; start: number; end: number }[]; t?: number; playing?: boolean; failed?: string } | null;
      if (!data?.storyboard) return;
      if (data.failed) setFailed(data.failed);
      if (data.ready && typeof data.duration === 'number') {
        if (typeof stand.current === 'number') previewFrame.tell(frame.current, { seek: Math.min(stand.current, data.duration) });
        setReady({ duration: data.duration, voice: data.voice ?? 'none', shots: Array.isArray(data.shots) ? data.shots : [] });
        const remembered = globalThis.localStorage?.getItem(SAFE_KEY) === '1';
        setSafe(remembered);
        previewFrame.tell(frame.current, { safe: remembered });
      }
      if (typeof data.t === 'number') {
        setTime(data.t);
        setPlaying(Boolean(data.playing));
        notify.current?.(data.t, shotsNow.current.find((shot) => data.t! >= shot.start - 0.001 && data.t! < shot.end)?.id ?? null);
      }
    };
    globalThis.addEventListener('message', onMessage);
    return () => globalThis.removeEventListener('message', onMessage);
  }, [page?.key]);
  // The new page draws the moment it was told to; then the one over it goes.
  useEffect(() => {
    if (!last || (!ready && !failed)) return;
    const timer = setTimeout(() => setLast(null), 250);
    return () => clearTimeout(timer);
  }, [last, ready, failed]);

  shotsNow.current = ready?.shots ?? [];
  const duration = ready?.duration ?? 0;
  const toggle = () => tell(playing ? { pause: true } : { play: true });
  useImperativeHandle(ref, () => ({ pause: () => tell({ pause: true }), seek: (seconds) => tell({ seek: seconds }), watch: (sceneId, fallback) => tell({ seek: ready?.shots.find((shot) => shot.id === sceneId)?.start ?? fallback, play: true }) }));

  // Space plays, the arrows step: as on the open-source page.
  const keys = useRef<(event: KeyboardEvent) => void>(() => undefined);
  keys.current = (event) => {
    const target = event.target as HTMLElement | null;
    if (!ready || event.metaKey || event.ctrlKey || event.altKey || (target && (/^(TEXTAREA|SELECT|INPUT)$/.test(target.tagName) || target.isContentEditable))) return;
    if (event.key === ' ' && target?.tagName !== 'BUTTON') {
      event.preventDefault();
      toggle();
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      tell({ seek: Math.max(0, Math.min(duration, time + (event.key === 'ArrowLeft' ? -1 : 1) * (event.shiftKey ? 1 : 1 / 30))) });
    }
  };
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => keys.current(event);
    globalThis.addEventListener('keydown', onKey);
    return () => globalThis.removeEventListener('keydown', onKey);
  }, []);

  // No preview service, it could not sign the browser in, the live picture did not load, or there is nothing to play
  // yet (no option of any scene is chosen): the still pictures are what there is.
  const nothingToPlay = ready !== null && ready.duration <= 0;
  if (link.isError || !env.previewUrl || failed || nothingToPlay) {
    const unavailable = !failed && (nothingToPlay || !env.previewUrl || (link.error instanceof ApiError && link.error.code === 'preview_unavailable'));
    return (
      <Stack gap="xs">
        {fallback}
        {!unavailable && (
          <Group gap="xs">
            <Text size="xs" c="red">
              {failed ?? t('The live preview could not be opened.')}
            </Text>
            {/* Clearing the failure draws the live picture again, from the start. */}
            <Anchor component="button" type="button" size="xs" onClick={() => (failed ? setFailed(null) : void link.refetch())}>
              {t('Try again')}
            </Anchor>
          </Group>
        )}
      </Stack>
    );
  }
  const current = project.sections.find((section) => time >= section.start - 0.001 && time < section.end) ?? null;
  const screen = (
      <div className="cs-phone">
        {!page && <Skeleton h="100%" />}
        {[last, page].map(
          (entry) =>
            entry && (
              <iframe
                ref={entry === page ? frame : undefined}
                key={entry.key}
                src={`${entry.url}&view=storyboard`}
                title={t('Live preview of the storyboard')}
                aria-hidden={entry !== page || undefined}
                allow={previewFrame.autoplay}
                {...previewFrame.attributes}
                style={{ position: 'absolute', inset: 0, zIndex: entry === page ? 0 : 1, width: '100%', height: '100%', border: 0 }}
              />
            ),
        )}
        {bare && !cover && page && !ready && (
          <span className="cs-moment-busy">
            <Loader size={24} color="#fff" />
          </span>
        )}
        {cover}
        {bare && (
          <ActionIcon size={46} radius="xl" className="cs-moment-play" aria-label={playing ? t('Pause') : t('Watch this moment')} disabled={!ready} onClick={cover && onPlay ? onPlay : toggle}>
            {playing ? <Icon.Pause size={20} /> : <Icon.Play size={20} />}
          </ActionIcon>
        )}
      </div>
  );
  if (bare) return screen;
  return (
    <Stack gap="xs">
      {screen}
      <Group gap="xs" wrap="nowrap">
        <ActionIcon size={40} radius="xl" variant="filled" color="dark" className="cs-play" aria-label={playing ? t('Pause') : t('Play')} disabled={!ready} onClick={toggle}>
          {playing ? <Icon.Pause size={18} /> : <Icon.Play size={18} />}
        </ActionIcon>
        <Slider aria-label={t('Move through the video')} style={{ flex: 1 }} size="sm" min={0} max={Math.max(0.1, duration)} step={0.05} value={Math.min(time, duration)} label={null} disabled={!ready} onChange={(value) => tell({ seek: value })} />
      </Group>
      {ready && project.sections.length > 1 && (
        <div className="cs-strip" role="group" aria-label={t('The scenes, in order')}>
          {project.sections.map((section, index) => (
            <button
              key={section.id}
              type="button"
              style={{ flex: `${Math.max(0.01, section.end - section.start)} 0 0` }}
              data-current={section.id === current?.id || undefined}
              title={t('Scene {index}: {title}', { index: index + 1, title: section.title })}
              onClick={() => tell({ seek: section.start, play: true })}
            >
              {index + 1}
            </button>
          ))}
          <i style={{ left: `${duration ? Math.min(100, (time / duration) * 100) : 0}%` }} />
        </div>
      )}
      <Group justify="space-between" gap="xs">
        <Text className="cs-count" size="xs">
          {secs(time)} / {secs(duration)} s
        </Text>
        {ready && (
          <Text size="xs" c="dimmed">
            {t(VOICE[ready.voice])}
          </Text>
        )}
      </Group>
      <Group gap="xs">
        <Anchor
          component="button"
          type="button"
          size="xs"
          aria-pressed={safe}
          onClick={() => {
            tell({ safe: !safe });
            globalThis.localStorage?.setItem(SAFE_KEY, safe ? '' : '1');
            setSafe(!safe);
          }}
        >
          {safe ? t('Hide the app buttons') : t('Show what Instagram and TikTok cover')}
        </Anchor>
      </Group>
    </Stack>
  );
}
