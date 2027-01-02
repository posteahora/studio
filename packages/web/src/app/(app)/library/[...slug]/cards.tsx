'use client';

import type { LibraryItem } from '@contentskills/api-schema';
import { CopyButton, Text } from '@/ui';
import { Icon } from '@/components/icons';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { env } from '@/lib/env';
import { previewFrame } from '@/lib/preview-frame';
import { useT } from '@/lib/i18n';
import { useInView, usePointed } from '@/lib/pointer-play';

const SAMPLE = () => `${env.previewUrl}/library/_shared/sample/clip.mp4`;

function Frame({ ratio, dark, children, innerRef }: { ratio: string; dark?: boolean; children?: ReactNode; innerRef?: React.Ref<HTMLDivElement> }) {
  return (
    <div ref={innerRef} className="cs-item-media" style={{ aspectRatio: ratio, background: dark ? 'var(--cs-stage)' : 'var(--cs-media)' }}>
      {children}
    </div>
  );
}
const fill = { position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, objectFit: 'cover' } as const;
// A transparent page in an iframe shows what is under it only while both use the same colour scheme; a dark card around a
// page with no scheme of its own would get an opaque white backdrop, hiding the sample footage under an overlay.
const framed = { ...fill, pointerEvents: 'none', colorScheme: 'normal' } as const;

/** Where a clip's cover is taken: early, but past a fade-in, rather than its first frame, which is often black. */
const coverAt = (video: HTMLVideoElement) => Math.min(0.8, (video.duration || 1.6) / 2);

/** A video that shows its cover, a still, and plays from the start only while told to. */
function LoopVideo({ src, play }: { src: string; play: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const element = video.current;
    if (!element || !play) return;
    element.currentTime = 0;
    void element.play().catch(() => undefined);
    return () => {
      element.pause();
      element.currentTime = coverAt(element);
    };
  }, [play]);
  return (
    <video
      ref={video}
      src={src}
      muted
      loop
      playsInline
      preload="metadata"
      style={fill}
      // Seeking makes the browser fetch and paint that frame; a video only given metadata shows black.
      onLoadedMetadata={(event) => {
        const element = event.currentTarget;
        if (element.paused) element.currentTime = coverAt(element);
      }}
    />
  );
}

/** A catalog name as a title: "text_behind slice" reads "Text behind slice". Names already capitalised are kept. */
export const titleOf = (name: string) => {
  const spaced = name.replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
  return /^[a-z]/.test(spaced) ? spaced[0]!.toUpperCase() + spaced.slice(1) : spaced;
};

function Body({ item }: { item: LibraryItem }) {
  const label = item.group;
  return (
    <div className="cs-item-body">
      {label && <span className="cs-item-kind">{label}</span>}
      <span className="cs-item-name" title={titleOf(item.name)}>
        {titleOf(item.name)}
      </span>
      {item.description && <span className="cs-item-desc">{item.description}</span>}
    </div>
  );
}

const Clickable = ({ onOpen, children, innerRef }: { onOpen?: () => void; children: ReactNode; innerRef?: React.Ref<HTMLButtonElement & HTMLDivElement> }) =>
  onOpen ? (
    <button ref={innerRef} type="button" className="cs-item-card" onClick={onOpen}>
      {children}
    </button>
  ) : (
    <div ref={innerRef} className="cs-item-card">
      {children}
    </div>
  );

/**
 * A page of the preview service that draws one item. It shows its cover, a still, and does no work until `play`; then
 * it plays from the start, and goes back to the cover after (`still=1`: the page takes {play} and {rest} messages).
 */
function LiveFrame({ src, title, play, onReady }: { src: string; title: string; play: boolean; onReady?: () => void }) {
  const frame = useRef<HTMLIFrameElement>(null);
  // Told only once the page says it is ready: what is sent while it loads can be lost.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (!previewFrame.sent(event, frame.current) || !(event.data as { ready?: boolean } | null)?.ready) return;
      setReady(true);
      onReady?.();
    };
    globalThis.addEventListener('message', onMessage);
    return () => globalThis.removeEventListener('message', onMessage);
  }, [onReady, src]);
  useEffect(() => {
    if (ready) previewFrame.tell(frame.current, play ? { play: true } : { rest: true });
  }, [ready, play, src]);
  return <iframe {...previewFrame.attributes} ref={frame} src={src} title={title} tabIndex={-1} style={framed} />;
}

/** How long the pointer rests on a card before its page is opened: a pointer on its way across the grid opens none. */
const REST_MS = 120;

/**
 * What an item drawn live shows: its cover, a small picture made beforehand, with the live page opened over it only
 * while it plays. An item with no cover (one of the user's own theme) has the live page draw one, near the screen only.
 */
export function Drawn({ cover, src, title, over, play, near }: { cover: string | null; src: string; title: string; over?: boolean; play: boolean; near: boolean }) {
  const [broken, setBroken] = useState(false);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const still = broken ? null : cover;
  useEffect(() => {
    if (!play) return;
    const timer = setTimeout(() => setOpen(true), REST_MS);
    return () => {
      clearTimeout(timer);
      setOpen(false);
      setReady(false);
    };
  }, [play]);
  const [onReady] = useState(() => () => setReady(true));
  const live = (
    <>
      {over && <LoopVideo src={SAMPLE()} play={play} />}
      <LiveFrame src={src} title={title} play={play} onReady={onReady} />
    </>
  );
  if (!still) return near ? live : null;
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={still} alt="" loading="lazy" decoding="async" style={fill} onError={() => setBroken(true)} />
      {open && <div style={{ ...fill, opacity: ready ? 1 : 0 }}>{live}</div>}
    </>
  );
}

/**
 * A card with something that moves: its cover, which plays while the pointer or the keyboard is on the card. A grid of
 * them all moving at once is noise, and more than a computer can draw. `media` hears whether it plays, and whether the card is on screen.
 */
function PlayCard({ item, dark, onOpen, media }: { item: LibraryItem; dark?: boolean; onOpen: () => void; media: ((playing: boolean, inView: boolean) => ReactNode) | null }) {
  const [ref, inView] = useInView<HTMLButtonElement & HTMLDivElement>();
  const [pointed, pointing] = usePointed();
  const playing = inView && pointed;
  return (
    <div className="cs-clip-wrap" {...pointing}>
      <Clickable onOpen={onOpen} innerRef={ref}>
        {media && (
          <Frame ratio="9 / 16" dark={dark}>
            {media(playing, inView)}
            <span className="cs-clip-badge" data-playing={playing ? '' : undefined} aria-hidden="true">
              {playing ? <Icon.Pause size={12} /> : <Icon.Play size={12} />}
            </span>
          </Frame>
        )}
        <Body item={item} />
      </Clickable>
    </div>
  );
}

/** An effect, a transition or a set piece: its preview clip. Every one is a whole vertical short, shown at 9:16, never cropped. */
export function ClipCard({ item, onOpen }: { item: LibraryItem; onOpen: () => void }) {
  const t = useT();
  const src = item.previewUrl;
  if (src) return <PlayCard item={item} dark onOpen={onOpen} media={(playing, inView) => inView && <LoopVideo src={src} play={playing} />} />;
  return (
    <Clickable onOpen={onOpen}>
      <Frame ratio="9 / 16" dark>
        <Text size="xs" c="dimmed" style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', padding: 12, textAlign: 'center' }}>
          {item.group === 'Yours' ? t('No preview: it shows in a video that uses it') : t('Preview unavailable')}
        </Text>
      </Frame>
      <Body item={item} />
    </Clickable>
  );
}

/**
 * Where a live preview page is opened. A built-in theme's pages are public. A user's own theme is served only to
 * them, so its pages are opened through a link that first tells the preview service who is looking.
 */
export const PreviewStart = createContext<string | null>(null);
export function useLivePage() {
  const start = useContext(PreviewStart);
  return (path: string) => (start ? `${start}&to=${encodeURIComponent(path)}` : `${env.previewUrl}${path}`);
}

/** A piece drawn by the open-source stage page, in the short's own 9:16 frame; an overlay is shown over the sample footage, as it would be used. */
export function PieceCard({ theme, look, item, onOpen }: { theme: string; look: string | null; item: LibraryItem; onOpen: () => void }) {
  const t = useT();
  const page = useLivePage();
  const over = item.extra?.over === true;
  const src = env.previewUrl && item.ref ? page(`/library/_shared/stage.html?theme=${encodeURIComponent(theme)}&piece=${encodeURIComponent(item.ref)}&still=1${look ? `&variant=${encodeURIComponent(look)}` : ''}${over ? '&clear=1' : ''}`) : null;
  return (
    <PlayCard
      item={item}
      dark={over}
      onOpen={onOpen}
      media={
        src
          ? (playing, inView) => <Drawn key={src} cover={item.coverUrl} src={src} title={t('{name} preview', { name: item.name })} over={over} play={playing} near={inView} />
          : null
      }
    />
  );
}

/** The theme's own piece that shows it best, in one of its looks and in the letters chosen. */
export function LookPicture({ theme, piece, look, font = null, cover = null, play, near }: { theme: string; piece: string; look: string | null; font?: LibraryItem | null; cover?: string | null; play: boolean; near: boolean }) {
  const t = useT();
  const page = useLivePage();
  // A text piece lies over the video: without the sample clip under it, as on its still, there would be only words on a dark ground.
  const over = piece.startsWith('text/');
  const query = new URLSearchParams({ theme, piece, still: '1', ...(look ? { variant: look } : {}), ...(font ? { display: font.name, text: String(font.extra?.with) } : {}), ...(over ? { clear: '1' } : {}) });
  if (!env.previewUrl) return null;
  const src = page(`/library/_shared/stage.html?${query.toString()}`);
  return <Drawn key={src} cover={over ? null : cover} src={src} title={t('Preview')} over={over} play={play} near={near} />;
}

/** A caption style over the whole vertical sample video (9:16), as it sits in a finished short. */
export function CaptionCard({ theme, item, onOpen }: { theme: string; item: LibraryItem; onOpen: () => void }) {
  const t = useT();
  const page = useLivePage();
  const src = env.previewUrl ? page(`/embed/caption.html?theme=${encodeURIComponent(theme)}&style=${encodeURIComponent(item.id)}&still=1`) : null;
  return <PlayCard item={item} dark onOpen={onOpen} media={src ? (playing, inView) => <Drawn cover={item.coverUrl} src={src} title={t('{name} caption style', { name: item.name })} play={playing} near={inView} /> : null} />;
}

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

/** The same bar heights every time for one voice: a picture of a waveform, not a measurement. */
const barsOf = (id: string) => {
  let seed = [...id].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) >>> 0, 7);
  return Array.from({ length: 40 }, (_, index) => {
    seed = (seed * 1103515245 + 12345) >>> 0;
    const envelope = Math.sin((Math.PI * (index + 0.5)) / 40);
    return Math.round(6 + envelope * (8 + (seed % 16)));
  });
};

/** What a storyboard writes to be narrated by this voice. */
const voiceSnippet = (extra: Record<string, unknown>) =>
  JSON.stringify({ voice: { provider: 'kokoro', ...(extra.language && extra.language !== 'en' ? { language: extra.language } : {}), voice: extra.voice, ...(typeof extra.speed === 'number' && extra.speed !== 1 ? { speed: extra.speed } : {}) } }).slice(1, -1);

/** Only one sample plays at a time across the page. */
let playingNow: HTMLAudioElement | null = null;

/** A voice: one button to hear it, who it is, and the line to give Claude. */
export function VoiceCard({ item }: { item: LibraryItem }) {
  const t = useT();
  const extra = (item.extra ?? {}) as Record<string, unknown>;
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const bars = barsOf(item.id);
  const seconds = typeof extra.seconds === 'number' ? extra.seconds : null;
  const toggle = () => {
    const element = audio.current;
    if (!element) return;
    if (!element.paused) return element.pause();
    if (playingNow && playingNow !== element) playingNow.pause();
    playingNow = element;
    void element.play().catch(() => setPlaying(false));
  };
  return (
    <article className="cs-voice-card" data-playing={playing ? '' : undefined}>
      <div className="cs-voice-top">
        <button type="button" className="cs-voice-play" onClick={toggle} disabled={!item.previewUrl} aria-label={`${playing ? 'Pause' : 'Play'} ${item.name}`}>
          {playing ? <Icon.Pause size={18} /> : <Icon.Play size={18} />}
        </button>
        <div className="cs-voice-who">
          <div>
            <b>{item.name}</b>
            {extra.default === true && <span className="cs-voice-default">{t('Default')}</span>}
          </div>
          {typeof extra.kind === 'string' && <span>{extra.kind}</span>}
        </div>
        {seconds !== null && <span className="cs-voice-time">{clock(playing || progress > 0 ? (seconds * progress) : seconds)}</span>}
      </div>
      <div className="cs-voice-wave" aria-hidden="true">
        {bars.map((height, index) => (
          <i key={index} style={{ height }} data-done={index / bars.length < progress ? '' : undefined} />
        ))}
      </div>
      {typeof extra.script === 'string' && <p className="cs-voice-script">“{extra.script}”</p>}
      <div className="cs-voice-foot">
        <code>{String(extra.voice ?? item.id)}</code>
        <CopyButton value={voiceSnippet(extra)}>
          {({ copied, copy }) => (
            <button type="button" className="cs-voice-copy" onClick={copy}>
              {copied ? t('Copied') : t('Copy for Claude')}
            </button>
          )}
        </CopyButton>
      </div>
      {item.previewUrl && (
        <audio
          ref={audio}
          src={item.previewUrl}
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => {
            setPlaying(false);
            setProgress(0);
          }}
          onTimeUpdate={(event) => {
            const element = event.currentTarget;
            if (element.duration > 0) setProgress(element.currentTime / element.duration);
          }}
        />
      )}
    </article>
  );
}

/** A sound effect or a music bed: something to listen to. */
export function SoundCard({ item }: { item: LibraryItem }) {
  return (
    <div className="cs-item-card">
      <Body item={item} />
      {item.previewUrl && <audio src={item.previewUrl} controls preload="none" aria-label={`${item.name}`} className="cs-item-audio" />}
    </div>
  );
}

/** A painted picture a theme uses. */
export function PictureCard({ item }: { item: LibraryItem }) {
  return (
    <div className="cs-item-card">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {item.previewUrl && <img src={item.previewUrl} alt={item.name} loading="lazy" className="cs-item-media" />}
      <Body item={item} />
    </div>
  );
}

/** Which card draws an item: by what there is to show for it. */
export function kindOf(category: string, item: LibraryItem): 'caption' | 'font' | 'voice' | 'clip' | 'sound' | 'picture' | 'piece' {
  if (category === 'captions') return 'caption';
  if (category === 'fonts') return 'font';
  if (category === 'voiceover') return 'voice';
  const path = (item.previewUrl ?? '').split('?')[0]!.toLowerCase();
  if (/\.(mp4|webm|mov)$/.test(path) || ['effects', 'transitions', 'signature', 'element-fx', 'overlay-fx', 'edit-fx'].includes(category)) return 'clip';
  if (/\.(wav|mp3|ogg|m4a)$/.test(path)) return 'sound';
  if (/\.(jpe?g|png|webp|gif)$/.test(path)) return 'picture';
  return 'piece';
}
