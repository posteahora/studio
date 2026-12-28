'use client';

import { ActionIcon, Anchor, Button, Group, ScrollArea, Stack, Text, Tooltip, useColorScheme, useDisclosure, useLocalStorage, useMounted } from '@/ui';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { meQuery } from '@/lib/queries/me';
import { ago, videoState } from '@/lib/video-state';
import { projectsQuery } from '@/lib/queries/projects';
import { env } from '@/lib/env';
import { authClient } from '@/lib/supabase/browser';
import { useReviewFocus } from '@/lib/review-focus';
import { BrandLogo } from './brand-logo';
import { HandDialog } from './hand-dialog';
import { dropDraft, isBegun, loadDraft } from '@/app/(app)/new/start-plan';
import { Icon, V2Icon } from './icons';
import { PosteAhoraBanner } from './posteahora-banner';
import { LanguageButton } from './language-button';
import { useT } from '@/lib/i18n';

const MAKE = [
  { href: '/', label: 'My videos' as const, icon: Icon.Videos },
  { href: '/library', label: 'Styles' as const, icon: Icon.Library },
  { href: '/studio', label: 'Brand and posts' as const, icon: Icon.Brand },
];
const SETUP = [
  { href: '/connections', label: 'Connections' as const, icon: V2Icon.Accounts },
  { href: '/settings', label: 'Settings' as const, icon: V2Icon.Settings },
];
const WIDTH = 260;

/** Light or dark, as one small button: the studio follows the computer until it is pressed. */
function ThemeButton() {
  const t = useT();
  const { setColorScheme, computedColorScheme: scheme } = useColorScheme();
  const mounted = useMounted();
  const dark = mounted && scheme === 'dark';
  const label = dark ? t('Light theme') : t('Dark theme');
  return (
    <Tooltip label={label}>
      <ActionIcon variant="subtle" color="gray" size="md" aria-label={label} onClick={() => setColorScheme(dark ? 'light' : 'dark')}>
        {dark ? <Icon.Sun /> : <Icon.Moon />}
      </ActionIcon>
    </Tooltip>
  );
}

/** PosteAhora's app layout: the menu, the latest videos under it, and setup at the foot. */
export function Shell({ children }: { children: ReactNode }) {
  const t = useT();
  const [opened, { toggle, close }] = useDisclosure();
  // On a wide screen the sidebar can be put away, and stays away until it is brought back.
  const [hiddenElsewhere, setHiddenElsewhere] = useLocalStorage({ key: 'cs-sidebar-hidden', defaultValue: false });
  // The review editor needs the width: there the sidebar starts put away, and that choice is remembered on its own.
  const [hiddenInReview, setHiddenInReview] = useLocalStorage({ key: 'cs-sidebar-hidden-review', defaultValue: true });
  const reviewing = useReviewFocus() !== null;
  const hidden = reviewing ? hiddenInReview : hiddenElsewhere;
  const setHidden = reviewing ? setHiddenInReview : setHiddenElsewhere;
  const pathname = usePathname();
  const router = useRouter();
  const queryClient = useQueryClient();
  const me = useQuery(meQuery);
  const projects = useQuery({ ...projectsQuery, refetchInterval: 8000 });

  async function signOut() {
    await authClient().auth.signOut();
    queryClient.clear();
    dropDraft();
    router.replace('/login');
    router.refresh();
  }

  // A video begun in the guided start is no video yet: My videos offers to go on with it.
  const begun = projects.data && loadDraft();
  const mine = projects.data?.filter((project) => !project.archivedAt && !isBegun(project, begun)).slice(0, 8) ?? [];
  const active = (href: string) => (href === '/' ? pathname === '/' || pathname.startsWith('/projects') : pathname.startsWith(href));
  const menu = (links: typeof MAKE | typeof SETUP, label: string) => (
    <nav className="cs-nav" aria-label={label}>
      {links.map((link) => (
        <Link key={link.href} href={link.href} data-active={active(link.href) || undefined} aria-current={active(link.href) ? 'page' : undefined} onClick={close}>
          <link.icon size={20} />
          {t(link.label)}
        </Link>
      ))}
    </nav>
  );
  return (
    <div className="ui-shell" data-nav-open={opened || undefined} data-nav-hidden={hidden || undefined}>
      <header className="ui-shell-header">
        <Group h="100%" px="md" gap="sm" justify="space-between" wrap="nowrap">
          <Link href="/" onClick={close} style={{ textDecoration: 'none' }}>
            <BrandLogo />
          </Link>
          <Group gap={6} wrap="nowrap">
            <Link href="/new" className="cs-new" aria-label={t('New video')} onClick={close}>
              <Icon.Plus size={18} />
            </Link>
            <button type="button" className="ui-burger" data-opened={opened || undefined} aria-label={t('Menu')} aria-expanded={opened} onClick={toggle}>
              <span />
            </button>
          </Group>
        </Group>
      </header>

      <aside className="ui-shell-navbar">
        <div className="cs-side">
          <Group justify="space-between" wrap="nowrap" gap={8} pl={6} visibleFrom="sm">
            <Link href="/" onClick={close} style={{ textDecoration: 'none' }}>
              <BrandLogo />
            </Link>
            <Tooltip label={t('New video')}>
              <Link href="/new" className="cs-new" aria-label={t('New video')} onClick={close}>
                <Icon.Plus size={18} />
              </Link>
            </Tooltip>
          </Group>

          {menu(MAKE, t('Main'))}

          {/* The pages stay put; only the list of videos under them scrolls. */}
          <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
            {(mine.length > 0 || projects.isError) && <h2 className="cs-side-h">{t('Latest videos')}</h2>}
            <ScrollArea scrollbars="y" style={{ flex: 1 }}>
              {projects.isError ? (
                <Text size="sm" c="dimmed" px={12}>
                  {t('Your videos could not be loaded.')}{' '}
                  <Anchor component="button" type="button" size="sm" onClick={() => void projects.refetch()}>
                    {t('Try again')}
                  </Anchor>
                </Text>
              ) : (
                <Stack gap={2}>
                  {mine.map((project) => {
                    const { state, label } = videoState(project, t);
                    return (
                      <Link key={project.name} href={`/projects/${project.name}`} className="cs-vid" data-state={state} data-active={pathname === `/projects/${project.name}` || undefined} title={`${project.title ?? project.name} (${project.name})`} onClick={close}>
                        <span aria-hidden>
                          {project.preview?.kind === 'video' ? (
                            <video src={`${project.preview.url}#t=0.5`} muted playsInline preload="metadata" tabIndex={-1} />
                          ) : project.preview ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={project.preview.url} alt="" loading="lazy" />
                          ) : null}
                        </span>
                        <div>
                          <b>{project.title ?? project.name}</b>
                          <small>
                            <i />
                            <span>{label}</span>
                            <time dateTime={project.updatedAt}>{ago(project.updatedAt, t)}</time>
                          </small>
                        </div>
                      </Link>
                    );
                  })}
                </Stack>
              )}
            </ScrollArea>
          </div>

          <PosteAhoraBanner />

          {menu(SETUP, t('Setup'))}

          {/* A long name takes a row of its own, with the two buttons under it. */}
          <Group justify="space-between" gap={6} pl={12} pr={4} wrap={env.localToken ? 'nowrap' : 'wrap'}>
            {env.localToken ? (
              // Running on the user's own computer: no account, so nothing to sign out of.
              <Text size="xs" c="dimmed">
                {t('On this computer')}
              </Text>
            ) : (
              <Group gap="xs" wrap="nowrap" style={{ minWidth: 0 }}>
                <Text size="xs" c="dimmed" truncate>
                  {me.data?.displayName ?? me.data?.email ?? ''}
                </Text>
                <Button variant="default" size="compact-xs" onClick={signOut}>
                  {t('Sign out')}
                </Button>
              </Group>
            )}
            <Group gap={2} wrap="nowrap" ml="auto" style={{ flex: 'none' }}>
              <LanguageButton />
              <ThemeButton />
            </Group>
          </Group>
        </div>
      </aside>
      <main className="ui-shell-main">
        <Tooltip label={hidden ? t('Show the menu') : t('Hide the menu')} position="right">
          <button type="button" className="cs-collapse" aria-label={hidden ? t('Show the menu') : t('Hide the menu')} aria-expanded={!hidden} style={{ left: hidden ? 14 : WIDTH }} onClick={() => setHidden(!hidden)}>
            {hidden ? <V2Icon.ChevronRight size={14} /> : <V2Icon.ChevronLeft size={14} />}
          </button>
        </Tooltip>
        {children}
      </main>
      <HandDialog />
    </div>
  );
}
