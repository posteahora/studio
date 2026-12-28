'use client';

import { ActionIcon, Button, Card, Group, SimpleGrid, Skeleton, Stack, Text, Title, Tooltip } from '@/ui';
import { useDisclosure } from '@/ui';
import { notifications } from '@/ui';
import { useQuery } from '@tanstack/react-query';
import type { ProjectSummary } from '@contentskills/api-schema';
import Link from 'next/link';
import { useState } from 'react';
import { Icon } from '@/components/icons';
import { NewVideoDialog } from '@/components/new-video';
import { LoadError } from '@/components/query-state';
import { SayToClaude } from '@/components/say-to-claude';
import { StudioStopped } from '@/components/studio-stopped';
import { Segment } from '@/components/segment';
import { api, ApiError, unwrap } from '@/lib/api';
import { when } from '@/lib/clock';
import { useInClaude } from '@/lib/in-claude';
import { finishedVideo } from '@/lib/finished-video';
import { projectsQuery } from '@/lib/queries/projects';
import { saveLink } from '@/lib/save-link';
import { ago, videoState, type VideoState } from '@/lib/video-state';
import { publishVideo } from './[name]/agent-request';
import { useT, type Translate } from '@/lib/i18n';

const TONE: Record<VideoState, string> = { working: 'run', failed: 'fail', ask: 'todo', done: 'ok', idle: 'plain' };
type Filter = 'all' | 'progress' | 'final' | 'archived';

/** Saves the finished file from a card: its link is made when asked for, since it works for an hour. */
export async function downloadVideo(project: Pick<ProjectSummary, 'name'>, t: Translate) {
  try {
    const file = await finishedVideo(project.name);
    if (!file) throw new Error(t('This video has no finished file yet.'));
    const name = `${project.name}.mp4`;
    const link = document.createElement('a');
    link.href = saveLink(file.url, name);
    link.download = name;
    link.click();
  } catch (error) {
    notifications.show({ color: 'red', message: (error as Error).message });
  }
}

function VideoCard({ project }: { project: ProjectSummary }) {
  const t = useT();
  const { state, label } = videoState(project, t);
  const title = project.title ?? project.name;
  return (
    <Card p={0} className="cs-video-card">
      <Link href={`/projects/${project.name}`} aria-label={title}>
        <div className="cs-preview">
          {project.preview?.kind === 'video' ? (
            // Plays, silently, while the pointer is on the card.
            <video src={`${project.preview.url}#t=0.5`} muted loop playsInline preload="metadata" onMouseEnter={(event) => void event.currentTarget.play().catch(() => undefined)} onMouseLeave={(event) => event.currentTarget.pause()} />
          ) : project.preview ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={project.preview.url} alt="" loading="lazy" />
          ) : (
            <span>
              <Icon.Film size={22} />
              {project.title ? t('Not drawn yet') : t('Just started')}
            </span>
          )}
        </div>
      </Link>
      <div className="cs-video-card-body">
        <Text component={Link} href={`/projects/${project.name}`} fw={700} lineClamp={2} title={project.name}>
          {title}
        </Text>
        <Group justify="space-between" wrap="nowrap" gap={6}>
          <span className="cs-pill" data-tone={TONE[state]} style={{ minWidth: 0 }}>
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{label}</span>
          </span>
          {project.madeAt ? (
            <Group gap={2} wrap="nowrap">
              <Tooltip label={t('Download')}>
                <ActionIcon variant="subtle" size="md" aria-label={t('Download {title}', { title })} onClick={() => void downloadVideo(project, t)}>
                  <Icon.Download size={17} />
                </ActionIcon>
              </Tooltip>
              <Tooltip label={t('Publish')}>
                <ActionIcon variant="subtle" size="md" aria-label={t('Publish {title}', { title })} onClick={() => void publishVideo(project.name, title, t)}>
                  <Icon.Send size={17} />
                </ActionIcon>
              </Tooltip>
            </Group>
          ) : (
            <Text size="xs" c="dimmed" title={when(project.updatedAt, t.locale)} style={{ whiteSpace: 'nowrap' }}>
              {ago(project.updatedAt, t)}
            </Text>
          )}
        </Group>
      </div>
    </Card>
  );
}

export function Projects() {
  const t = useT();
  const projects = useQuery({ ...projectsQuery, refetchInterval: 8000 });
  const [creating, create] = useDisclosure(false);
  const [filter, setFilter] = useState<Filter>('all');
  const inClaude = useInClaude();
  // What is put away shows only under "Archived".
  const live = (projects.data ?? []).filter((project) => !project.archivedAt);
  const archived = (projects.data ?? []).filter((project) => project.archivedAt);
  const final = live.filter((project) => project.finishedAt);
  const shown = filter === 'archived' ? archived : filter === 'final' ? final : filter === 'progress' ? live.filter((project) => !project.finishedAt) : live;
  if (inClaude && projects.isError && projects.error instanceof ApiError && projects.error.status === 0) return <StudioStopped onRetry={() => void projects.refetch()} />;
  // Beside the chat the first video starts in the chat: the page says so and waits for it.
  if (inClaude && projects.data?.length === 0) {
    return (
      <div className="cs-panel cs-panel-card">
        <Stack gap="md" align="flex-start">
          <Title order={1}>{t('Tell Claude what your video is about')}</Title>
          <Text>{t('Write it in the chat, or add a clip of you talking there. Your storyboard will appear here.')}</Text>
          <Text size="sm" c="dimmed">
            {t('Tap one to copy it:')}
          </Text>
          <SayToClaude words={t('Make a video from my clip')} />
          <SayToClaude words={t('Make a video about my bakery')} />
        </Stack>
      </div>
    );
  }
  const grid = { base: 2, sm: 3, md: 4, lg: 5, xl: 6 };

  return (
    <Stack gap="lg">
      <header className="cs-page-head">
        <div>
          <Title order={1}>{t('My videos')}</Title>
          <p>{t('Claude writes the storyboard, you approve it here.')}</p>
        </div>
        <Button className="cs-create" leftSection={<Icon.Plus size={16} />} onClick={create.open}>
          {t('New video')}
        </Button>
      </header>
      {projects.isPending ? (
        <SimpleGrid cols={grid}>
          {Array.from({ length: 6 }, (_, index) => (
            <Skeleton key={index} style={{ aspectRatio: '9 / 19' }} />
          ))}
        </SimpleGrid>
      ) : projects.isError ? (
        <LoadError title={t('Could not load your videos')} error={projects.error} onRetry={() => projects.refetch()} />
      ) : projects.data.length === 0 ? (
        <>
          <div className="cs-empty">
            <span>
              <Icon.Videos size={26} />
            </span>
            <h2>{t('Make your first video')}</h2>
            <p>{t('Give it a topic. Claude writes the script and draws every shot, and nothing is made until you say it looks right.')}</p>
            <Group gap="sm" mt="md" justify="center">
              <Button className="cs-create" leftSection={<Icon.Plus size={16} />} onClick={create.open}>
                {t('New video')}
              </Button>
            </Group>
          </div>
          <ol className="cs-flow">
            {[
              [t('Topic'), t('You say what the video is about and how long it runs.')],
              [t('Storyboard'), t('Claude splits it into shots. Leave a note on any of them.')],
              [t('Video'), t('Approve it and it is made on this computer, with voice, music and sounds.')],
              [t('Publish'), t('Download the file or send it to your networks with PosteAhora.')],
            ].map(([name, line]) => (
              <li key={name}>
                <b>{name}</b>
                <span>{line}</span>
              </li>
            ))}
          </ol>
        </>
      ) : (
        <>
          <Group justify="space-between">
            <Segment
              as="filter"
              label={t('Which videos to show')}
              value={filter}
              onChange={setFilter}
              items={[
                { value: 'all', label: t('All#videos'), count: live.length },
                { value: 'progress', label: t('In progress'), count: live.length - final.length },
                { value: 'final', label: t('Finished#videos'), count: final.length },
                ...(archived.length ? [{ value: 'archived' as const, label: t('Archived'), count: archived.length }] : []),
              ]}
            />
          </Group>
          {shown.length === 0 ? (
            <div className="cs-empty">
              <span>
                <Icon.Videos size={26} />
              </span>
              <h2>{filter === 'final' ? t('Nothing finished yet') : filter === 'progress' ? t('Nothing in progress') : t('All of them are archived')}</h2>
              <p>{filter === 'final' ? t('Press “Finish” on a video you are happy with and it moves here.') : filter === 'progress' ? t('Start a new one and it shows up here while Claude works on it.') : t('Open “Archived” to bring one back.')}</p>
            </div>
          ) : (
            <SimpleGrid cols={grid}>
              {shown.map((project) => (
                <VideoCard key={project.name} project={project} />
              ))}
            </SimpleGrid>
          )}
        </>
      )}
      <NewVideoDialog opened={creating} onClose={create.close} />
    </Stack>
  );
}
