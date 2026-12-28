'use client';

import type { Project } from '@contentskills/api-schema';
import { ActionIcon, Button, Group, Loader, Skeleton, Stack, Text, TextInput, Title } from '@/ui';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Icon, V2Icon } from '@/components/icons';
import { SayToClaude } from '@/components/say-to-claude';
import { usePublish } from './agent-request';
import { CaptionStyles, type Captions } from './captions';
import { Choose, type Choices, type ChoiceScene } from './scene-choices';
import { downloadVideo } from '../projects';
import { useT } from '@/lib/i18n';

/** The panel beside the chat: a slim header that stays, what the screen is about, and one bar at the bottom. */
export function Panel({ title, line, back, menu, bar, children }: { title: ReactNode; line?: ReactNode; /** Where the arrow leads; to the list of videos when it is left out. */ back?: { href: string; label: string }; menu?: ReactNode; bar?: ReactNode; children: ReactNode }) {
  const t = useT();
  return (
    <div className="cs-panel">
      <header className="cs-panel-head">
        <ActionIcon component={Link} href={back?.href ?? '/'} variant="default" size={40} radius="xl" aria-label={back?.label ?? t('Back to my videos')}>
          <V2Icon.ArrowLeft size={18} />
        </ActionIcon>
        <div>
          <Title order={1}>{title}</Title>
          {line && (
            <Text size="sm" c="dimmed">
              {line}
            </Text>
          )}
        </div>
        {menu}
      </header>
      <div className="cs-panel-body">{children}</div>
      {bar && <div className="cs-panel-bar">{bar}</div>}
    </div>
  );
}

/** The panel while the video is being fetched. */
export function PanelLoading() {
  const t = useT();
  return (
    <Panel title={<Skeleton w={180} h={20} />}>
      <div className="cs-moment" aria-label={t('Opening')}>
        <Skeleton className="cs-moment-video" style={{ aspectRatio: '9 / 16' }} radius={22} />
        <div className="cs-moment-said">
          <Skeleton h={18} w="40%" mb={10} />
          <Skeleton h={22} />
        </div>
        <Skeleton className="cs-moment-how" h={160} radius={14} />
      </div>
    </Panel>
  );
}

const Busy = () => (
  <span className="cs-moment-busy">
    <Loader size={24} color="#fff" />
  </span>
);

/**
 * The storyboard beside the chat: the video always in view, one moment at a time, how it could look, and every moment
 * in a strip. It decides nothing itself: `StoryboardMode` holds what is chosen, drawn and sent.
 */
export function Moments({
  project,
  menu,
  scenes,
  current,
  onCurrent,
  choices,
  captions,
  onCaptions,
  player,
  stillOf,
  clipOf,
  isBusy,
  notice,
  bar,
}: {
  project: Project;
  menu: ReactNode;
  scenes: ChoiceScene[];
  current: number;
  onCurrent: (index: number) => void;
  choices: Choices;
  captions: Captions;
  /** The captions are open rather than a moment; called to open them. */
  onCaptions: { open: boolean; show: () => void };
  player: ReactNode;
  stillOf: (sceneId: string) => string | null;
  clipOf: (sceneId: string) => string | null;
  /** Claude is changing this moment now. */
  isBusy: (sceneId: string) => boolean;
  notice?: ReactNode;
  bar: ReactNode;
}) {
  const t = useT();
  const scene = scenes[current];
  const footage = project.kind === 'footage';
  return (
    <Panel title={project.title ?? project.name} line={onCaptions.open ? t('Tap a style to see it on your video') : t('Tap a moment and say what to change')} menu={menu} bar={bar}>
      {notice}
      {!scene ? (
        <Stack gap="xs">
          <Title order={2}>{t('Claude is writing your storyboard')}</Title>
          <Text>{t('It appears here by itself, moment by moment.')}</Text>
        </Stack>
      ) : (
        <>
          <div className="cs-moment" data-captions={onCaptions.open || undefined}>
            <div className="cs-moment-video">
              {player}
              {!onCaptions.open && isBusy(scene.id) && <Busy />}
            </div>
            {onCaptions.open ? (
              <div className="cs-moment-how">
                <CaptionStyles captions={captions} spoken={scenes.some((entry) => entry.line)} />
              </div>
            ) : (
              <>
                <div className="cs-moment-said">
                  <Text size="sm" c="dimmed">
                    {t('Moment {current} of {n}', { current: current + 1, n: scenes.length })}
                  </Text>
                  <Text fw={700} fz={17} lineClamp={4}>
                    {scene.line ? `“${scene.line}”` : (scene.title ?? t('No words in this scene'))}
                  </Text>
                </div>
                <div className="cs-moment-how">
                  <Title order={2}>{footage ? t('How should it look?') : t('What should change?')}</Title>
                  {footage ? (
                    <>
                      <Choose key={scene.id} panel project={project} scene={scene} choices={choices} still={stillOf(scene.id)} clip={clipOf(scene.id)} onTouch={() => onCurrent(current)} />
                      {choices.none && <SayToClaude words={t('Show me ideas for every moment')} />}
                    </>
                  ) : (
                    <TextInput
                      aria-label={t('Say it in your own words')}
                      placeholder={t('Say it in your own words')}
                      maxLength={1500}
                      value={choices.drafts[scene.id]?.comment ?? ''}
                      onChange={(event) => choices.edit(scene.id, { comment: event.currentTarget.value })}
                    />
                  )}
                </div>
              </>
            )}
          </div>
          <div className="cs-moments" role="group" aria-label={t('The captions, then the moments in order')}>
            <button type="button" className="cs-moments-captions" aria-current={onCaptions.open || undefined} onClick={onCaptions.show}>
              <span aria-hidden>Aa</span>
              <small>
                <strong>{t('Captions')}</strong>
                {captions.name ?? (captions.current ? null : t('Not chosen'))}
              </small>
            </button>
            {scenes.map((entry, index) => {
              const idea = choices.chosenOf(entry.id);
              const picture = (idea && choices.pictureOf(entry.id, idea.id)?.picture) ?? stillOf(entry.id);
              return (
                <button key={entry.id} type="button" aria-label={t('Moment {current} of {n}', { current: index + 1, n: scenes.length })} aria-current={(!onCaptions.open && index === current) || undefined} onClick={() => onCurrent(index)}>
                  <span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {picture ? <img src={picture} alt="" /> : <b>{index + 1}</b>}
                    {isBusy(entry.id) && <Busy />}
                    {choices.isChange(entry.id) && <i aria-hidden />}
                  </span>
                  <small>
                    {choices.isChange(entry.id) && <em>{t('To change')}</em>}
                    {entry.line || entry.title}
                  </small>
                </button>
              );
            })}
          </div>
        </>
      )}
    </Panel>
  );
}

/** The video is made: watch it, then send it out. */
export function VideoReady({ project, menu, onChange }: { project: Project; menu: ReactNode; onChange: () => void }) {
  const t = useT();
  const publish = usePublish();
  const title = project.title ?? project.name;
  return (
    <Panel title={title} menu={menu}>
      <div className="cs-moment" data-ready>
        <div className="cs-moment-video">
          <div className="cs-phone">{project.preview?.kind === 'video' ? <video src={project.preview.url} controls playsInline preload="metadata" /> : <Skeleton h="100%" />}</div>
        </div>
        <Stack gap="md" align="flex-start">
          <div>
            <Title order={2}>{t('Your video is ready')}</Title>
            <Text c="dimmed" mt={6}>
              {t('Watch it once before you publish.')}
            </Text>
          </div>
          <Group gap="xs">
            <Button size="md" className="cs-create" leftSection={<Icon.Send size={17} />} onClick={() => publish(project.name, title)}>
              {t('Publish')}
            </Button>
            <Button size="md" variant="default" leftSection={<Icon.Download size={17} />} onClick={() => void downloadVideo(project, t)}>
              {t('Download')}
            </Button>
          </Group>
          <Button variant="subtle" color="gray" style={{ marginLeft: -14 }} onClick={onChange}>
            {t('Change something in it')}
          </Button>
        </Stack>
      </div>
    </Panel>
  );
}
