'use client';

import type { ThemeSummary } from '@contentskills/api-schema';
import { Button, Card, Group, SimpleGrid, Skeleton, Stack, Text, Title } from '@/ui';
import { useDisclosure } from '@/ui';
import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { useState } from 'react';
import { Icon } from '@/components/icons';
import { LoadError } from '@/components/query-state';
import { Swatches } from '@/components/swatches';
import { themeHref, themesQuery } from '@/lib/queries/library';
import { ThemeFormModal } from './theme-form';
import { useT } from '@/lib/i18n';
import { canHover, useInView } from '@/lib/pointer-play';

/** The clip of a style at work, over its cover: fetched only when it is wanted, and seen only once it is playing. */
export function CoverClip({ src }: { src: string }) {
  const [playing, setPlaying] = useState(false);
  return <video src={src} muted loop autoPlay playsInline aria-hidden="true" className="cs-cover-clip" data-playing={playing ? '' : undefined} onPlaying={() => setPlaying(true)} />;
}

function ThemeCard({ theme }: { theme: ThemeSummary }) {
  const t = useT();
  const [ref, inView] = useInView<HTMLDivElement>();
  const [pointed, setPointed] = useState(false);
  const [hover] = useState(canHover);
  // A card plays while the pointer or the keyboard is on it; on a touch screen, while it is in view.
  const playing = inView && (hover ? pointed : !matchMedia('(prefers-reduced-motion: reduce)').matches);
  return (
    <Card component={Link} href={themeHref(theme.slug)} h="100%" p={0} style={{ overflow: 'hidden' }} onMouseEnter={() => setPointed(true)} onMouseLeave={() => setPointed(false)} onFocus={() => setPointed(true)} onBlur={() => setPointed(false)}>
      <div ref={ref} className="cs-cover-box">
        {theme.previewUrl && /\.(mp4|webm)$/i.test(theme.previewUrl.split('?')[0]!) ? (
          <video src={`${theme.previewUrl}#t=0.5`} muted loop playsInline preload="metadata" className="cs-cover" onMouseEnter={(event) => void event.currentTarget.play().catch(() => undefined)} onMouseLeave={(event) => event.currentTarget.pause()} />
        ) : theme.previewUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={theme.previewUrl} alt="" loading="lazy" className="cs-cover" />
        ) : (
          // No picture of its own (a kit of app screens): its palette stands in.
          <div className="cs-cover" style={{ background: Object.values(theme.colors).length > 1 ? `linear-gradient(135deg, ${Object.values(theme.colors).slice(0, 4).join(', ')})` : 'var(--cs-media)' }} />
        )}
        {playing && theme.clipUrl && <CoverClip src={theme.clipUrl} />}
      </div>
      <Stack gap="xs" p="md" style={{ flex: 1 }}>
        <Group justify="space-between" wrap="nowrap" align="flex-start">
          <Text fw={700} truncate title={theme.summary ?? undefined}>
            {theme.title}
          </Text>
          {theme.source === 'custom' && (
            <span className="cs-pill" data-tone="todo" style={{ flexShrink: 0 }}>
              {t('Yours')}
            </span>
          )}
        </Group>
        <Swatches colors={theme.colors} size={16} max={6} />
      </Stack>
    </Card>
  );
}

function Section({ title, hint, themes }: { title: string; hint: string; themes: ThemeSummary[] }) {
  if (themes.length === 0) return null;
  return (
    <Stack gap="sm">
      <div>
        <Title order={4}>{title}</Title>
        <Text size="sm" c="dimmed">
          {hint}
        </Text>
      </div>
      <SimpleGrid cols={{ base: 2, sm: 3, md: 4, lg: 5, xl: 6 }}>
        {themes.map((theme) => (
          <ThemeCard key={theme.slug} theme={theme} />
        ))}
      </SimpleGrid>
    </Stack>
  );
}

export function Library() {
  const t = useT();
  const themes = useQuery(themesQuery);
  const [creating, { open, close }] = useDisclosure(false);

  if (themes.isPending) {
    return (
      <SimpleGrid cols={{ base: 2, sm: 3, md: 4, lg: 5, xl: 6 }}>
        {Array.from({ length: 8 }, (_, index) => (
          <Skeleton key={index} style={{ aspectRatio: '9 / 19' }} />
        ))}
      </SimpleGrid>
    );
  }
  if (themes.isError) {
    return <LoadError title={t('Could not load the library')} error={themes.error} onRetry={() => themes.refetch()} />;
  }

  const of = (filter: (theme: ThemeSummary) => boolean) => themes.data.filter(filter);
  const own = of((theme) => theme.source === 'custom');
  const bases = of((theme) => theme.source === 'builtin' && theme.kind === 'theme');
  // The empty theme is only a place to start your own from: it has nothing to show and nothing to make a video with.
  const builtin = bases.filter((theme) => theme.slug !== 'blank');

  return (
    <Stack gap="xl">
      <header className="cs-page-head">
        <div>
          <Title order={1}>{t('Styles')}</Title>
          <p>{t('Every style is a full look: graphics, text, effects, transitions, sounds and captions.')}</p>
        </div>
        <Button leftSection={<Icon.Colors size={17} />} onClick={open}>
          {t('Make your own')}
        </Button>
      </header>

      <Section title={t('Your styles')} hint={t('Built-in styles with your colours and fonts.')} themes={own} />

      <Section title={t('Built in#styles')} hint={t('Pick one when you start a video, or let Claude choose.')} themes={builtin} />
      <Section title={t('App screens')} hint={t('Interfaces to show in a video, in any style.')} themes={of((theme) => theme.kind === 'kit')} />
      <Section title={t('For every style')} hint={t('Scenes, overlays, sounds and voices that work everywhere.')} themes={of((theme) => theme.kind === 'shared')} />

      <ThemeFormModal opened={creating} onClose={close} bases={bases} />
    </Stack>
  );
}
