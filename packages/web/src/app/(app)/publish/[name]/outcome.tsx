'use client';

import { Anchor, Button, Group, Loader, notifications, Stack, Text, TextInput, Title } from '@/ui';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { Icon, V2Icon } from '@/components/icons';
import { cancelPublication, movePublication, openPosteAhora, publishKeys, type NetworkResult, type Publication } from '@/lib/publish';
import { momentOf } from '@/lib/publish-fields';
import { useT, type TextKey, type Translate } from '@/lib/i18n';
import { NetworkIcon } from './networks';

export const dayAndTime = (at: string | Date, t: Translate) =>
  new Intl.DateTimeFormat(t.locale === 'en' ? 'en-GB' : t.locale, { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }).format(new Date(at));

const failed = (error: Error, t: Translate) => notifications.show({ color: 'red', message: t.server(error.message) });

/** Opens a page of PosteAhora in the person's own browser. */
export function useOpenPosteAhora() {
  const t = useT();
  return (page: 'connections' | 'calendar') => void openPosteAhora(page).catch((error: Error) => failed(error, t));
}

function Result({ network }: { network: NetworkResult }) {
  const t = useT();
  return (
    <li>
      <NetworkIcon platform={network.platform} size={22} />
      <b>{network.name}</b>
      {network.state === 'waiting' ? (
        <Loader size={20} color="var(--cs-accent)" />
      ) : network.state === 'failed' ? (
        <span className="cs-pill" data-tone="fail">
          {t('Not yet')}
        </span>
      ) : network.link ? (
        <a className="cs-pill" data-tone="ok" href={network.link} target="_blank" rel="noreferrer">
          <Icon.Tick size={14} />
          {t('Published')}
        </a>
      ) : (
        <span className="cs-pill" data-tone="ok">
          <Icon.Tick size={14} />
          {t('Published')}
        </span>
      )}
    </li>
  );
}

const PROBLEMS: Record<NonNullable<Publication['problem']>, [TextKey, TextKey]> = {
  offline: ['PosteAhora did not answer', 'Nothing was published. Your video and your text are safe here.'],
  unsure: ['It may have been published', 'PosteAhora got your video, but its answer was lost. Look in your calendar before you try again.'],
  signed_out: ['PosteAhora asks you to sign in again', 'Nothing was published. Your video and your text are safe here.'],
  refused: ['PosteAhora did not take it', 'Nothing was published. Your video and your text are safe here.'],
  changed: ['Your video has changed', 'A new version was made while the window was open. Watch it, then publish it.'],
  no_window: ['Your computer did not show the question', 'Studio asks you to confirm in a window of the computer, and it could not open one. Download the video and publish it from PosteAhora.'],
  stopped: ['Nothing was published', 'It was not confirmed in time. Your video and your text are safe here.'],
};

/** What became of the last time this video was sent out: waiting for a yes, on its way, published, planned or refused. */
export function Outcome({ project, publication, onAgain, onDownload }: { project: string; publication: Publication; onAgain: (accounts?: string[]) => void; onDownload: () => void }) {
  const t = useT();
  const client = useQueryClient();
  const open = useOpenPosteAhora();
  const { networks, stage } = publication;
  const [moving, setMoving] = useState<{ day: string; time: string } | null>(null);
  const keep = (next: Publication) => client.setQueryData(publishKeys.publication(project), next);
  const move = useMutation({
    mutationFn: (at: Date) => movePublication(project, at.toISOString(), t.locale),
    onSuccess: (next) => {
      keep(next);
      setMoving(null);
    },
    onError: (error) => failed(error, t),
  });
  const cancel = useMutation({ mutationFn: () => cancelPublication(project), onSuccess: keep, onError: (error) => failed(error, t) });
  const results = (
    <ul className="cs-publish-results">
      {networks.map((network) => (
        <Result key={network.accountId} network={network} />
      ))}
    </ul>
  );

  if (stage === 'asking') {
    return (
      <Stack gap="md" align="flex-start">
        <Icon.Computer size={40} />
        <Title order={2}>{t('Confirm it in the window on your computer')}</Title>
        <Text>{t('Studio opened a small window with the question. Only you can answer it: Claude can’t.')}</Text>
        <Text c="dimmed">{t('No answer in two minutes means no.')}</Text>
      </Stack>
    );
  }
  if (stage === 'sending' || stage === 'publishing') {
    return (
      <Stack gap="md">
        <Title order={2}>{publication.at ? t('Scheduling your video') : t('Publishing your video')}</Title>
        {results}
        <Text c="dimmed">{stage === 'sending' ? t('Your video is on its way to PosteAhora. Keep Studio open.') : t('It takes a few minutes. You can close this.')}</Text>
      </Stack>
    );
  }
  if (stage === 'scheduled' && publication.at) {
    const chosen = moving && momentOf(moving.day, moving.time);
    const late = chosen && chosen.getTime() < Date.now() + 60_000;
    return (
      <Stack gap="md" align="flex-start">
        <Title order={2}>{t('It will go out on {when}', { when: dayAndTime(publication.at, t) })}</Title>
        <Text>{t('Your computer can be off: PosteAhora will publish it.')}</Text>
        {moving ? (
          <>
            <div className="cs-publish-when">
              <TextInput type="date" aria-label={t('Day')} value={moving.day} onChange={(event) => setMoving({ ...moving, day: event.currentTarget.value })} />
              <TextInput type="time" aria-label={t('Time')} value={moving.time} onChange={(event) => setMoving({ ...moving, time: event.currentTarget.value })} />
            </div>
            {late && <Text c="red">{t.server('Pick a time that has not passed yet.')}</Text>}
            {move.isPending && <Text c="dimmed">{t('Confirm it in the window on your computer')}</Text>}
            <Group gap="xs">
              <Button disabled={!chosen || Boolean(late)} loading={move.isPending} onClick={() => chosen && move.mutate(chosen)}>
                {t('Save the new time')}
              </Button>
              <Button variant="default" disabled={move.isPending} onClick={() => setMoving(null)}>
                {t('Keep it as it is')}
              </Button>
            </Group>
          </>
        ) : (
          <>
            <Button
              variant="default"
              leftSection={<Icon.Clock size={17} />}
              onClick={() => {
                const at = new Date(publication.at!);
                const two = (value: number) => String(value).padStart(2, '0');
                setMoving({ day: `${at.getFullYear()}-${two(at.getMonth() + 1)}-${two(at.getDate())}`, time: `${two(at.getHours())}:${two(at.getMinutes())}` });
              }}
            >
              {t('Change the time')}
            </Button>
            <Anchor component="button" type="button" fw={700} className="cs-publish-link" disabled={cancel.isPending} onClick={() => cancel.mutate()}>
              {t('Cancel it')}
            </Anchor>
          </>
        )}
      </Stack>
    );
  }
  if (stage === 'approval') {
    return (
      <Stack gap="md" align="flex-start">
        <Title order={2}>{t('Waiting for your team')}</Title>
        <Text>{t('Someone in your PosteAhora team has to approve it first. Then it goes out by itself.')}</Text>
        <Button variant="default" leftSection={<Icon.Open size={17} />} onClick={() => open('calendar')}>
          {t('Open it in PosteAhora')}
        </Button>
      </Stack>
    );
  }
  if (stage === 'done') {
    const bad = networks.filter((network) => network.state === 'failed');
    const signIn = bad.some((network) => network.signInAgain);
    return (
      <Stack gap="md" align="flex-start">
        <Title order={2}>
          {bad.length === 0
            ? t('Your video is published')
            : bad.length === networks.length
              ? t('It was not published')
              : t('Published on {done} of {all}', { done: networks.length - bad.length, all: networks.length })}
        </Title>
        {results}
        {bad.map((network) => (
          <Text key={network.accountId} c="dimmed">
            {network.signInAgain ? t('{network} asks you to sign in again.', { network: network.name }) : network.why ? `${network.name}: ${network.why}` : t('{network} did not take it.', { network: network.name })}
          </Text>
        ))}
        <Group gap="xs">
          {signIn && (
            <Button leftSection={<Icon.Open size={17} />} onClick={() => open('connections')}>
              {t('Sign in')}
            </Button>
          )}
          {bad.length > 0 ? (
            <Button variant={signIn ? 'default' : 'filled'} leftSection={<V2Icon.Refresh size={15} />} onClick={() => onAgain(bad.map((network) => network.accountId))}>
              {t('Try again')}
            </Button>
          ) : (
            <Button variant="default" onClick={() => onAgain()}>
              {t('Publish it again')}
            </Button>
          )}
        </Group>
      </Stack>
    );
  }
  const [title, line] = PROBLEMS[publication.problem ?? 'offline'];
  return (
    <Stack gap="md" align="flex-start" role="alert">
      <Title order={2}>{t(title)}</Title>
      {publication.why && <Text fw={600}>{publication.why}</Text>}
      <Text>{t(line)}</Text>
      <Group gap="xs">
        {publication.problem === 'unsure' && (
          <Button leftSection={<Icon.Open size={17} />} onClick={() => open('calendar')}>
            {t('Open the calendar')}
          </Button>
        )}
        {publication.problem === 'no_window' && (
          <Button leftSection={<Icon.Download size={17} />} onClick={onDownload}>
            {t('Download')}
          </Button>
        )}
        <Button variant="default" leftSection={<V2Icon.Refresh size={15} />} onClick={() => onAgain()}>
          {t('Try again')}
        </Button>
      </Group>
    </Stack>
  );
}
