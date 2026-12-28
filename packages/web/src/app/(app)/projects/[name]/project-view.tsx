'use client';

import { when } from '@/lib/clock';
import type { Project } from '@contentskills/api-schema';
import { ActionIcon, Anchor, Button, Code, Group, Menu, Modal, ScrollArea, Skeleton, Stack, Tabs, Text, TextInput, Title, Tooltip } from '@/ui';
import { useDisclosure } from '@/ui';
import { notifications } from '@/ui';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ApprovalBadge } from '@/components/approval-badge';
import { Icon, V2Icon } from '@/components/icons';
import { Segment } from '@/components/segment';
import { LoadError } from '@/components/query-state';
import { api, ApiError, unwrap } from '@/lib/api';
import { themeHref } from '@/lib/queries/library';
import { projectKeys, projectQuery, revisionsQuery } from '@/lib/queries/projects';
import { Notes } from './notes';
import { Renders } from './renders';
import { ColoursButton, ColoursMode, usePalettes } from './colours-mode';
import { ProjectFiles } from './project-files';
import { ReviewMode } from './review-mode';
import { useReviewFocus } from '@/lib/review-focus';
import { StoryboardMode } from './storyboard-mode';
import { PanelLoading, VideoReady } from './moments';
import { StudioStopped } from '@/components/studio-stopped';
import { useInClaude } from '@/lib/in-claude';
import { AgentRunPanel } from './agent-run-panel';
import { useJobs } from './use-jobs';
import { useT } from '@/lib/i18n';

function History({ name, revision }: { name: string; revision: number }) {
  const t = useT();
  const queryClient = useQueryClient();
  const revisions = useQuery(revisionsQuery(name));
  const restore = useMutation({
    mutationFn: (target: number) => unwrap(api.projects.restoreRevision({ params: { name, revision: target } })),
    onSuccess: async (project) => {
      setAsking(null);
      queryClient.setQueryData(projectKeys.one(name), project);
      await queryClient.invalidateQueries({ queryKey: projectKeys.revisions(name) });
      notifications.show({ message: t('Storyboard restored.') });
    },
    onError: (error) => notifications.show({ color: 'red', message: error.message }),
  });
  // Restoring replaces the storyboard on the page: ask first, in place.
  const [asking, setAsking] = useState<number | null>(null);
  if (revisions.isPending) return <Skeleton h={120} />;
  if (revisions.isError) return <LoadError title={t('Could not load the history')} error={revisions.error} onRetry={() => revisions.refetch()} />;
  const who = (source: string) => (source === 'web' ? t('by you') : source === 'worker' ? t('by a change to the video') : t('by Claude'));
  return (
    <Stack gap="xs" maw={640}>
      {revisions.data.map((entry) => (
        <Group key={entry.revision} justify="space-between">
          <Text size="sm">
            <span className="cs-count">{t('Version {revision}', { revision: entry.revision })}</span> {when(entry.createdAt, t.locale)} · {who(entry.source)}
          </Text>
          {entry.revision === revision ? (
            <span className="cs-pill" data-tone="plain">
              {t('Current')}
            </span>
          ) : asking === entry.revision ? (
            <Group gap={6}>
              <Text size="sm">{t('Replace the current storyboard with version {revision}?', { revision: entry.revision })}</Text>
              <Button size="compact-sm" loading={restore.isPending && restore.variables === entry.revision} onClick={() => restore.mutate(entry.revision)}>
                {t('Restore')}
              </Button>
              <Button size="compact-sm" variant="default" onClick={() => setAsking(null)}>
                {t('Keep')}
              </Button>
            </Group>
          ) : (
            <Button size="compact-sm" variant="default" onClick={() => setAsking(entry.revision)}>
              {t('Restore')}
            </Button>
          )}
        </Group>
      ))}
    </Stack>
  );
}

/** Everything behind the two main screens: the user's files, what was made, all notes, the history, and what the agent reads. */
function Details({ project }: { project: Project }) {
  const t = useT();
  return (
    <Tabs defaultValue="renders" keepMounted={false}>
      <Tabs.List mb="md" className="cs-subtabs">
        <Tabs.Tab value="files">{t('Your files')}</Tabs.Tab>
        <Tabs.Tab value="renders">{t('What was made')}</Tabs.Tab>
        <Tabs.Tab value="notes">{t('All notes')}</Tabs.Tab>
        <Tabs.Tab value="history">{t('Earlier storyboards')}</Tabs.Tab>
        <Tabs.Tab value="agent">{t('For Claude')}</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="renders">
        <Renders project={project} />
      </Tabs.Panel>
      <Tabs.Panel value="files">
        <ProjectFiles project={project} />
      </Tabs.Panel>
      <Tabs.Panel value="notes">
        <Notes project={project} />
      </Tabs.Panel>
      <Tabs.Panel value="history">
        <History name={project.name} revision={project.revision} />
      </Tabs.Panel>
      <Tabs.Panel value="agent">
        <Stack gap="md">
          {project.check.summary && (
            <div>
              <div className="cs-kicker">{t('Scene by scene')}</div>
              <Code block mt={6}>
                {project.check.summary}
              </Code>
            </div>
          )}
          <div>
            <div className="cs-kicker">{t('Storyboard file')}</div>
            <ScrollArea.Autosize mah={640} mt={6}>
              <Code block>{JSON.stringify(project.storyboard, null, 2)}</Code>
            </ScrollArea.Autosize>
          </div>
        </Stack>
      </Tabs.Panel>
    </Tabs>
  );
}

type View = 'storyboard' | 'review' | 'details';

/** The menu's way to the colours, for the review editor, whose slim header has no room for the button. */
function ColoursItem({ project, onClick }: { project: Project; onClick: () => void }) {
  const t = useT();
  if (!usePalettes(project).current) return null;
  return (
    <Menu.Item leftSection={<Icon.Colors />} onClick={onClick}>
      {t('Colours of this video')}
    </Menu.Item>
  );
}

export function ProjectView({ name }: { name: string }) {
  const t = useT();
  const router = useRouter();
  const queryClient = useQueryClient();
  const project = useQuery(projectQuery(name));
  const jobs = useJobs(name);
  const [confirming, confirm] = useDisclosure(false);
  const [chosen, setChosen] = useState<View | null>(null);
  const [seenVideo, setSeenVideo] = useState<string | null>();
  const [colouring, setColouring] = useState(false);
  const focus = useReviewFocus();
  const inClaude = useInClaude();

  const remove = useMutation({
    mutationFn: () => unwrap(api.projects.delete({ params: { name } })),
    onSuccess: async () => {
      notifications.show({ message: t('Video deleted.') });
      router.replace('/');
      queryClient.removeQueries({ queryKey: projectKeys.one(name) });
      await queryClient.invalidateQueries({ queryKey: projectKeys.list });
    },
    onError: (error) => notifications.show({ color: 'red', message: error.message }),
  });

  // Rename and "make a copy" ask for a name; archive just happens and can be taken back.
  const [naming, setNaming] = useState<'rename' | 'copy' | null>(null);
  const [newName, setNewName] = useState('');
  const nameOk = /^[a-z0-9][a-z0-9-]{0,59}$/.test(newName);
  const done = async (next: { name: string }, message: string) => {
    notifications.show({ message });
    setNaming(null);
    await queryClient.invalidateQueries({ queryKey: projectKeys.list });
    if (next.name !== name) router.replace(`/projects/${next.name}`);
    else await queryClient.invalidateQueries({ queryKey: projectKeys.one(name) });
  };
  const change = useMutation({
    mutationFn: (body: { name?: string; archived?: boolean }) => unwrap(api.projects.update({ params: { name }, body })),
    onSuccess: (next, body) => done(next, body.name ? t('Renamed.') : next.archivedAt ? t('Put away. Find it under “Archived” in My videos.') : t('Back in My videos.')),
    onError: (error) => notifications.show({ color: 'red', message: error.message }),
  });
  const copy = useMutation({
    mutationFn: () => unwrap(api.projects.duplicate({ params: { name }, body: { name: newName } })),
    onSuccess: (next) => done(next, t('Copied. This is the copy: its storyboard and uploads, ready to change.')),
    onError: (error) => notifications.show({ color: 'red', message: error.message }),
  });

  if (project.isPending) return inClaude ? <PanelLoading /> : <Skeleton h={300} />;
  if (project.isError) {
    if (inClaude && project.error instanceof ApiError && project.error.status === 0) return <StudioStopped onRetry={() => void project.refetch()} />;
    return (
      <Stack align="flex-start">
        <LoadError title={t('Could not load this video')} error={project.error} onRetry={() => project.refetch()} />
        <Anchor component={Link} href="/" size="sm">
          {t('Back to my videos')}
        </Anchor>
      </Stack>
    );
  }

  const data = project.data;
  const made = data.madeAt !== null;
  // A new video has just been made beside the chat: show it, whatever was open to change it.
  const lastVideo = jobs.loaded ? (jobs.list.find((job) => job.kind === 'make' && job.status === 'succeeded')?.id ?? null) : undefined;
  if (lastVideo !== undefined && lastVideo !== seenVideo) {
    setSeenVideo(lastVideo);
    if (inClaude && seenVideo !== undefined && chosen === 'storyboard') setChosen(null);
  }
  // Before there is a video the storyboard is the page; after, the review is.
  const view: View = chosen ?? (made ? 'review' : 'storyboard');
  const reviewing = view === 'review' && !colouring;
  const valid = data.check.problems.length === 0;

  // Beside the chat, the storyboard and the finished video are screens of their own; the rest is reached from the menu.
  const panel = inClaude && !colouring && (view === 'storyboard' || (view === 'review' && chosen === null));

  // What the video is: beside the title, except in the review editor, where the header is one slim row.
  const meta = (
          <Group gap="xs" wrap="nowrap">
            {data.finishedAt ? (
              <span className="cs-pill" data-tone="ok">
                {t('Finished')}
              </span>
            ) : (
              <ApprovalBadge approval={data.approval} valid={valid} made={made} />
            )}
            <Text size="sm" c="dimmed" truncate>
              {/* With no scenes written there is no telling which kind it will be. */}
              {data.duration ? `${data.kind === 'footage' ? t('Talking head') : t('Faceless')} · ${Math.round(data.duration)} s` : ''}
              {data.theme && (
                <>
                  {data.duration ? ' · ' : ''}
                  <Anchor component={Link} href={themeHref(data.theme)} c="dimmed">
                    {data.theme}
                  </Anchor>
                </>
              )}
            </Text>
          </Group>
  );
  const menu = (
        <Menu position="bottom-end" withinPortal>
          <Menu.Target>
            <ActionIcon variant="default" size={40} radius="xl" aria-label={t('More')}>
              <V2Icon.More size={18} />
            </ActionIcon>
          </Menu.Target>
          <Menu.Dropdown>
            {/* What the review editor offers for the whole video, kept out of its slim header. */}
            {focus?.sheet && (
              <Menu.Item component="a" href={focus.sheet} target="_blank" rel="noreferrer">
                {t('Quality check picture')}
              </Menu.Item>
            )}
            {focus?.sheet && <Menu.Divider />}
            {panel && (
              <>
                {made && view !== 'review' && <Menu.Item leftSection={<Icon.Video />} onClick={() => setChosen(null)}>{t('Video')}</Menu.Item>}
                {made && view === 'review' && <Menu.Item leftSection={<Icon.Grid />} onClick={() => setChosen('storyboard')}>{t('Storyboard')}</Menu.Item>}
                {view === 'storyboard' && <ColoursItem project={data} onClick={() => setColouring(true)} />}
                <Menu.Item leftSection={<Icon.Library />} onClick={() => setChosen('details')}>{t('Files and history')}</Menu.Item>
                <Menu.Divider />
              </>
            )}
            {reviewing && <ColoursItem project={data} onClick={() => setColouring(true)} />}
            <Menu.Item
              leftSection={<Icon.Edit />}
              onClick={() => {
                setNewName(name);
                setNaming('rename');
              }}
            >
              {t('Rename')}
            </Menu.Item>
            <Menu.Item
              leftSection={<Icon.Copy />}
              onClick={() => {
                setNewName(`${name}-copy`.slice(0, 60));
                setNaming('copy');
              }}
            >
              {t('Make a copy')}
            </Menu.Item>
            {/* Putting a video away is offered on its Storyboard and Details views, not in the review editor's menu. One already put away can be brought back from anywhere. */}
            {project.data.archivedAt ? (
              <Menu.Item leftSection={<Icon.Undo />} onClick={() => change.mutate({ archived: false })}>{t('Bring back from the archive')}</Menu.Item>
            ) : (
              view !== 'review' && <Menu.Item leftSection={<Icon.Archive />} onClick={() => change.mutate({ archived: true })}>{t('Archive')}</Menu.Item>
            )}
            <Menu.Divider />
            <Menu.Item data-danger leftSection={<Icon.Delete />} onClick={confirm.open}>
              {t('Delete this video')}
            </Menu.Item>
          </Menu.Dropdown>
        </Menu>
  );
  const tabs = (
    <Segment
      label={t('This video')}
      value={view}
      onChange={(value) => {
        setChosen(value);
        setColouring(false);
      }}
      items={[
        { value: 'storyboard', label: t('Storyboard') },
        { value: 'review', label: t('Video'), disabled: !made, title: made ? undefined : t('Available once the video is made') },
        { value: 'details', label: t('Files and history') },
      ]}
    />
  );

  const dialogs = (
    <>
      <Modal opened={naming !== null} onClose={() => setNaming(null)} title={naming === 'copy' ? t('Make a copy of this video') : t('Rename this video')}>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (!nameOk) return;
            if (naming === 'copy') copy.mutate();
            else change.mutate({ name: newName });
          }}
        >
          <Stack>
            <TextInput
              label={naming === 'copy' ? t('Name of the copy') : t('New name')}
              description={t('Lowercase letters, numbers and hyphens. Claude refers to the video by this name; its title comes from the storyboard.')}
              value={newName}
              onChange={(event) => setNewName(event.currentTarget.value.toLowerCase())}
              error={newName && !nameOk ? t('Use lowercase letters, numbers and hyphens, starting with a letter or number.') : undefined}
              data-autofocus
            />
            {naming === 'copy' && (
              <Text size="sm" c="dimmed">
                {t('The copy gets the storyboard and the files you uploaded. Videos already made, notes and your approval stay with the original.')}
              </Text>
            )}
            <Group justify="flex-end">
              <Button variant="default" onClick={() => setNaming(null)}>
                {t('Cancel')}
              </Button>
              <Button type="submit" disabled={!nameOk || (naming === 'rename' && newName === name)} loading={change.isPending || copy.isPending}>
                {naming === 'copy' ? t('Make the copy') : t('Rename')}
              </Button>
            </Group>
          </Stack>
        </form>
      </Modal>

      <Modal opened={confirming} onClose={confirm.close} title={t('Delete {title}?', { title: data.title ?? data.name })}>
        <Stack>
          <Text size="sm">{t('The storyboard, its history and its videos will be deleted. This cannot be undone.')}</Text>
          <Group justify="flex-end">
            <Button variant="default" onClick={confirm.close}>
              {t('Keep it')}
            </Button>
            <Button color="red" data-danger loading={remove.isPending} onClick={() => remove.mutate()}>
              {t('Delete video')}
            </Button>
          </Group>
        </Stack>
      </Modal>
    </>
  );
  if (panel) {
    return (
      <>
        {view === 'storyboard' ? <StoryboardMode project={data} panel={{ menu }} /> : <VideoReady project={data} menu={menu} onChange={() => setChosen('storyboard')} />}
        {dialogs}
      </>
    );
  }
  return (
    <Stack gap={reviewing ? 'sm' : 'lg'}>
      {/* One header for every view: back, the title, the views, then the open view's own actions and the menu. */}
      <header className="cs-page-head cs-project-head" data-slim={reviewing || undefined}>
        <div className="cs-project-title">
          <Tooltip label={t('My videos')}>
            <ActionIcon component={Link} href="/" variant="default" size={40} radius="xl" aria-label={t('Back to my videos')}>
              <V2Icon.ArrowLeft size={18} />
            </ActionIcon>
          </Tooltip>
          <div style={{ minWidth: 0 }}>
            <Title order={1} title={data.title ?? data.name}>
              {data.title ?? data.name}
            </Title>
            {meta}
            {!reviewing && !colouring && <ColoursButton project={data} onClick={() => setColouring(true)} />}
          </div>
        </div>
        {tabs}
        <div className="cs-project-actions">
          <div id="cs-project-actions" />
          {menu}
        </div>
      </header>

      <AgentRunPanel name={name} />
      {colouring ? (
        <ColoursMode
          project={data}
          onClose={(saved) => {
            setColouring(false);
            // New colours are seen on the storyboard first, where the video is made again.
            if (saved) setChosen('storyboard');
          }}
        />
      ) : (
        <>
          {view === 'storyboard' && <StoryboardMode project={data} />}
          {view === 'review' && <ReviewMode project={data} />}
          {view === 'details' && <Details project={data} />}
        </>
      )}

      {dialogs}
    </Stack>
  );
}
