'use client';

import type { LibraryItem } from '@contentskills/api-schema';
import { CopyButton, Text } from '@/ui';
import { Icon } from '@/components/icons';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { env } from '@/lib/env';
import { useT } from '@/lib/i18n';

/**
 * True while the element is on screen (or about to be). The open-source dashboard
 * draws a card's live preview only then, and frees it when it scrolls away: a
 * page of eighty WebGL scenes would not survive otherwise.
 */
function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => setInView(Boolean(entry?.isIntersecting)), { rootMargin: '200px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return [ref, inView] as const;
}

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

/** A video that plays only while it is on screen; paused, it shows a frame from its middle rather than black. */
function LoopVideo({ src, play }: { src: string; play: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (play) void element.play().catch(() => undefined);
    else element.pause();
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
        if (element.paused && element.currentTime === 0) element.currentTime = Math.min(0.8, (element.duration || 1.6) / 2);
      }}
    />
  );
}

/** Whether this screen has a pointer that hovers: there, clips play under it; on a phone they play while in view. */
const canHover = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches;

/** A catalog name as a title: "text_behind slice" reads "Text behind slice". Names already capitalised are kept. */
export const titleOf = (name: string) => {
  const spaced = name.replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
  return /^[a-z]/.test(spaced) ? spaced[0]!.toUpperCase() + spaced.slice(1) : spaced;
};

function Body({ item, tag }: { item: LibraryItem; tag?: string | null }) {
  const label = tag ?? item.group;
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
 * An effect, a transition or a set piece: a still from its preview clip, which plays while the pointer is over the
 * card (or, on a phone, while the card is on screen). A grid of clips all moving at once is noise.
 */
export function ClipCard({ item, onOpen }: { item: LibraryItem; onOpen: () => void }) {
  const t = useT();
  const [ref, inView] = useInView<HTMLButtonElement & HTMLDivElement>();
  const [hovered, setHovered] = useState(false);
  const [hover] = useState(canHover);
  const playing = inView && (hover ? hovered : true);
  return (
    <div className="cs-clip-wrap" onPointerEnter={() => setHovered(true)} onPointerLeave={() => setHovered(false)} onFocus={() => setHovered(true)} onBlur={() => setHovered(false)}>
      <Clickable onOpen={onOpen} innerRef={ref}>
        {/* Every preview clip is a whole vertical short: shown at 9:16, never cropped. */}
        <Frame ratio="9 / 16" dark>
          {item.previewUrl ? (
            <>
              {inView && <LoopVideo src={item.previewUrl} play={playing} />}
              {hover && (
                <span className="cs-clip-badge" data-playing={playing ? '' : undefined} aria-hidden="true">
                  {playing ? <Icon.Pause size={12} /> : <Icon.Play size={12} />}
                </span>
              )}
            </>
          ) : (
            <Text size="xs" c="dimmed" style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', padding: 12, textAlign: 'center' }}>
              {item.group === 'Yours' ? t('No preview: it shows in a video that uses it') : t('Preview unavailable')}
            </Text>
          )}
        </Frame>
        <Body item={item} />
      </Clickable>
    </div>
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

/** A piece drawn live by the open-source stage page, in the short's own 9:16 frame; an overlay is shown over the sample footage, as it would be used. */
export function PieceCard({ theme, item, onOpen }: { theme: string; item: LibraryItem; onOpen: () => void }) {
  const t = useT();
  const [ref, inView] = useInView<HTMLButtonElement & HTMLDivElement>();
  const over = item.extra?.over === true;
  const live = Boolean(env.previewUrl && item.ref);
  const page = useLivePage();
  return (
    <Clickable onOpen={onOpen} innerRef={ref}>
      {live && (
        <Frame ratio="9 / 16" dark={over}>
          {over && <LoopVideo src={SAMPLE()} play={inView} />}
          {inView && (
            <iframe
              src={page(`/library/_shared/stage.html?theme=${encodeURIComponent(theme)}&piece=${encodeURIComponent(item.ref!)}${over ? '&clear=1' : ''}`)}
              title={t('{name} preview', { name: item.name })}
              tabIndex={-1}
              style={framed}
            />
          )}
        </Frame>
      )}
      <Body item={item} tag={item.extra?.shared ? `${item.group ?? 'Shared'} · shared` : null} />
    </Clickable>
  );
}

/** A caption style, live over the whole vertical sample video (9:16), as it sits in a finished short. */
export function CaptionCard({ theme, item, onOpen }: { theme: string; item: LibraryItem; onOpen: () => void }) {
  const t = useT();
  const [ref, inView] = useInView<HTMLButtonElement & HTMLDivElement>();
  const page = useLivePage();
  return (
    <Clickable onOpen={onOpen} innerRef={ref}>
      {env.previewUrl && (
        <Frame ratio="9 / 16" dark>
          {inView && (
            <iframe
              src={page(`/embed/caption.html?theme=${encodeURIComponent(theme)}&style=${encodeURIComponent(item.id)}`)}
              title={t('{name} caption style', { name: item.name })}
              tabIndex={-1}
              allow="autoplay"
              style={framed}
            />
          )}
        </Frame>
      )}
      <Body item={item} />
    </Clickable>
  );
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
  if (/\.(mp4|webm|mov)$/.test(path) || ['effects', 'transitions', 'moments', 'signature', 'element-fx', 'overlay-fx', 'edit-fx'].includes(category)) return 'clip';
  if (/\.(wav|mp3|ogg|m4a)$/.test(path)) return 'sound';
  if (/\.(jpe?g|png|webp|gif)$/.test(path)) return 'picture';
  return 'piece';
}
