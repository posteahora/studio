'use client';

import type { Project } from '@contentskills/api-schema';
import { ActionIcon, Anchor, Button, Menu, notifications, Skeleton, Stack, Text, Textarea, TextInput, Title, Tooltip } from '@/ui';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { useEffect, useRef, useState, type ComponentPropsWithRef, type ReactNode } from 'react';
import { Icon, V2Icon } from '@/components/icons';
import { LoadError } from '@/components/query-state';
import { StudioStopped } from '@/components/studio-stopped';
import { api, ApiError, unwrap } from '@/lib/api';
import { useT, type TextKey } from '@/lib/i18n';
import {
  canPublishHere, connectionQuery, connectPosteAhora, disconnectPosteAhora, networksQuery, publicationQuery, publishKeys, startPublishing,
  type Account, type Networks,
} from '@/lib/publish';
import { momentOf, shortened, tomorrowEvening, tooLong } from '@/lib/publish-fields';
import { projectKeys, projectQuery } from '@/lib/queries/projects';
import { downloadVideo } from '../../projects/projects';
import { publishVideo } from '../../projects/[name]/agent-request';
import { Panel } from '../../projects/[name]/moments';
import { NetworkIcon } from './networks';
import { dayAndTime, Outcome, useOpenPosteAhora } from './outcome';

const STEPS: TextKey[] = ['Where', 'Text', 'When', 'Check#publish'];
/** The accounts used last, on this computer: most people publish to the same ones every time. */
const LAST = 'cs-publish-accounts';
const lastUsed = (): string[] => {
  try {
    const kept: unknown = JSON.parse(localStorage.getItem(LAST) ?? '[]');
    return Array.isArray(kept) ? kept.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
};

/** What was chosen when it was last sent out, so that a "no" in the window or a failure does not start the questions over. */
interface Draft {
  text: string;
  picked: string[];
  texts: Record<string, string>;
  name: string;
  later: boolean;
  when: { day: string; time: string };
  everyone: boolean;
  forChildren: boolean;
}

function Pick<T extends string | boolean>({ label, value, onChange, items }: { label: string; value: T; onChange: (value: T) => void; items: [T, string][] }) {
  return (
    <div className="cs-publish-picks" role="group" aria-label={label}>
      {items.map(([item, text]) => (
        <Button key={text} variant="default" className="cs-pick" aria-pressed={item === value} onClick={() => onChange(item)}>
          {text}
        </Button>
      ))}
    </div>
  );
}

function Tile({ on, icon, name, line, alarm, ...button }: { on: boolean; icon?: ReactNode; name: string; line?: string; alarm?: boolean } & Omit<ComponentPropsWithRef<'button'>, 'name'>) {
  return (
    <button {...button} type="button" className="cs-net" aria-pressed={alarm ? undefined : on}>
      {icon}
      <span>
        <b>{name}</b>
        {line && <small data-alarm={alarm || undefined}>{line}</small>}
      </span>
      {!alarm && <i aria-hidden>{on && <Icon.Tick size={14} />}</i>}
    </button>
  );
}

/** Publishing a finished video: four questions, one on a screen, and what became of it. */
export function PublishView({ name }: { name: string }) {
  const t = useT();
  const client = useQueryClient();
  const open = useOpenPosteAhora();
  const here = canPublishHere();
  /** The person is in their browser, signing in to PosteAhora or adding a network there. */
  const [away, setAway] = useState(false);
  const [brand, setBrand] = useState<string>();
  const project = useQuery(projectQuery(name));
  const connection = useQuery({ ...connectionQuery, enabled: here, refetchInterval: away ? 2500 : false });
  const connected = connection.data?.connected === true;
  const networks = useQuery({ ...networksQuery(name, brand), enabled: here && connected, refetchInterval: away ? 4000 : false });
  const publication = useQuery({ ...publicationQuery(name), enabled: here });
  const [again, setAgain] = useState<{ after: string; accounts?: string[] } | null>(null);

  const draft = useRef<Draft | null>(null);

  const connect = useMutation({
    mutationFn: () => connectPosteAhora(t.locale),
    onSuccess: () => setAway(true),
    onError: (error) => notifications.show({ color: 'red', message: t.server(error.message) }),
  });
  const disconnect = useMutation({
    mutationFn: disconnectPosteAhora,
    onSuccess: () => {
      client.removeQueries({ queryKey: ['posteahora', 'networks'] });
      setBrand(undefined);
      setAway(false);
      return client.invalidateQueries({ queryKey: publishKeys.connection });
    },
  });

  const back = `/projects/${name}`;
  const title = project.data ? (project.data.title ?? project.data.name) : null;
  const menu = here && connected && (
    <Menu position="bottom-end" withinPortal>
      <Menu.Target>
        <ActionIcon variant="default" size={40} radius="xl" aria-label={t('More')}>
          <V2Icon.More size={18} />
        </ActionIcon>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Item leftSection={<Icon.Open />} onClick={() => open('calendar')}>
          {t('Open the calendar')}
        </Menu.Item>
        {(networks.data?.workspaces.length ?? 0) > 1 && networks.data?.workspace && (
          <Menu.Item leftSection={<Icon.Brand />} onClick={() => client.setQueryData(publishKeys.networks(name, brand), { ...networks.data!, workspace: null, accounts: [] })}>
            {t('Choose another brand')}
          </Menu.Item>
        )}
        <Menu.Divider />
        <Menu.Item leftSection={<Icon.Plug />} onClick={() => disconnect.mutate()}>
          {t('Disconnect PosteAhora')}
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
  const frame = (content: ReactNode) => (
    <Panel title={t('Publish')} line={title} back={{ href: back, label: t('Back to the video') }} menu={menu}>
      <div className="cs-publish">{content}</div>
    </Panel>
  );

  if (project.error instanceof ApiError && project.error.status === 0) return <StudioStopped onRetry={() => void project.refetch()} />;
  if (project.error) return frame(<LoadError title={t('The video did not open')} error={project.error} onRetry={() => void project.refetch()} />);
  if (project.isPending) return frame(<Waiting />);
  const data = project.data;
  const download = () => void downloadVideo(data, t);
  if (!data.madeAt) {
    return frame(
      <Stack gap="md" align="flex-start">
        <Title order={2}>{t('There is no video to publish yet')}</Title>
        <Text>{t('Make the video first, watch it, and come back here.')}</Text>
        <Button component={Link} href={back}>
          {t('Back to the video')}
        </Button>
      </Stack>,
    );
  }
  // A hosted studio publishes through the person's agent.
  if (!here) {
    return frame(
      <Button leftSection={<Icon.Send size={17} />} onClick={() => void publishVideo(name, title!, t)}>
        {t('Publish')}
      </Button>,
    );
  }
  if (connection.isPending || publication.isPending) return frame(<Waiting />);

  const last = publication.data;
  const settled = !last || last.stage === 'declined' || last.stage === 'cancelled' || (last.stage === 'failed' && last.problem === 'signed_out' && !connected);
  if (last && !settled && again?.after !== last.id) {
    return frame(<Outcome project={name} publication={last} onDownload={download} onAgain={(accounts) => {
          if (last.stage === 'done' && !accounts) draft.current = null;
          void client.invalidateQueries({ queryKey: ['posteahora', 'networks'] });
          setAgain({ after: last.id, accounts });
        }} />);
  }

  const trouble = networks.error instanceof ApiError ? networks.error.code : networks.error ? 'offline' : null;
  if (!connected || trouble === 'signed_out') {
    return frame(
      <Stack gap="md" align="flex-start">
        <Title order={2}>{t('Connect PosteAhora once')}</Title>
        <Text>{t('It sends your video to Instagram, TikTok, YouTube and more. Sign in or create an account, and you will come back here.')}</Text>
        {away && (
          <Text c="dimmed" aria-live="polite">
            {t('PosteAhora opened in your browser. Sign in there and press Approve: this page goes on by itself.')}
          </Text>
        )}
        <Button size="md" className="cs-create" leftSection={<Icon.Open size={17} />} loading={connect.isPending} onClick={() => connect.mutate()}>
          {away ? t('Open it again') : t('Connect PosteAhora')}
        </Button>
        <Anchor component="button" type="button" fw={700} className="cs-publish-link" onClick={download}>
          {t('Just download the video')}
        </Anchor>
      </Stack>,
    );
  }
  if (networks.isPending) return frame(<Waiting line={t('Opening your networks')} />);
  if (!networks.data) {
    return frame(
      <Stack gap="md" align="flex-start" role="alert">
        <Title order={2}>{t('PosteAhora did not answer')}</Title>
        <Text>{t('Nothing was published. Your video and your text are safe here.')}</Text>
        <Button variant="default" leftSection={<V2Icon.Refresh size={15} />} loading={networks.isFetching} onClick={() => void networks.refetch()}>
          {t('Try again')}
        </Button>
      </Stack>,
    );
  }
  const found = networks.data;
  if (found.workspaces.length > 1 && !found.workspace) {
    return frame(
      <Stack gap="md">
        <Title order={2}>{t('Which brand is this video for?')}</Title>
        {found.workspaces.map((one) => (
          <Tile key={one.id} on={brand === one.id} name={one.name} onClick={() => (brand === one.id ? void networks.refetch() : setBrand(one.id))} />
        ))}
        <Text c="dimmed">{t('Studio will remember it for this video.')}</Text>
      </Stack>,
    );
  }
  if (found.accounts.length === 0) {
    return frame(
      <Stack gap="md" align="flex-start">
        <Title order={2}>{t('Add your first network')}</Title>
        <Text>{t('Choose where you publish. PosteAhora will ask you to sign in there.')}</Text>
        <div className="cs-publish-signs">
          {['instagram', 'tiktok', 'youtube', 'facebook'].map((platform) => (
            <NetworkIcon key={platform} platform={platform} size={28} />
          ))}
        </div>
        <Button
          leftSection={<Icon.Open size={17} />}
          onClick={() => {
            setAway(true);
            open('connections');
          }}
        >
          {t('Add a network')}
        </Button>
      </Stack>,
    );
  }
  return (
    <Steps
      key={`${found.workspace}/${again?.after}`}
      project={data}
      found={found}
      menu={menu}
      back={back}
      only={again?.accounts}
      draft={draft.current}
      onAdd={() => {
        setAway(true);
        open('connections');
      }}
      onStarted={(sent) => {
        draft.current = sent;
        setAway(false);
        setAgain(null);
      }}
    />
  );
}

const Waiting = ({ line }: { line?: string }) => (
  <Stack gap="sm" aria-busy>
    {[0, 1, 2, 3].map((index) => (
      <Skeleton key={index} h={68} radius={16} />
    ))}
    {line && <Text c="dimmed">{line}</Text>}
  </Stack>
);

function Steps({ project, found, menu, back, only, draft, onAdd, onStarted }: { project: Project; found: Networks; menu: ReactNode; back: string; only?: string[]; draft: Draft | null; onAdd: () => void; onStarted: (draft: Draft) => void }) {
  const t = useT();
  const client = useQueryClient();
  const title = project.title ?? project.name;
  const [step, setStep] = useState(only || draft ? 3 : 0);
  const [picked, setPicked] = useState<string[]>(() => only ?? draft?.picked ?? lastUsed());
  /** What was typed here and is not saved yet; Claude's own changes show while this is null. */
  const [typed, setTyped] = useState<string | null>(null);
  /** From the question about the time on, the text stays as it was read here: Claude's later changes do not slip in. */
  const [read, setRead] = useState<string | null>(draft?.text ?? (only ? (project.postText ?? '') : null));
  /** The video as it was when this opened. One made since has to be watched first. */
  const [version, setVersion] = useState(found.version);
  const [texts, setTexts] = useState<Record<string, string>>(draft?.texts ?? {});
  const [name, setName] = useState(draft?.name ?? [...title].slice(0, 100).join(''));
  const [later, setLater] = useState(draft?.later ?? false);
  const [when, setWhen] = useState(() => draft?.when ?? tomorrowEvening());
  const [everyone, setEveryone] = useState(draft?.everyone ?? true);
  const [forChildren, setForChildren] = useState(draft?.forChildren ?? false);
  const [playing, setPlaying] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  // On each new question the screen starts at its top, and is read out from there.
  const heading = useRef<HTMLHeadingElement>(null);
  const shown = useRef(step);
  useEffect(() => {
    if (shown.current === step) return;
    shown.current = step;
    heading.current?.focus({ preventScroll: true });
    heading.current?.closest('.cs-panel-body')?.scrollTo({ top: 0 });
  }, [step]);

  const text = typed ?? read ?? project.postText ?? '';
  const accounts = found.accounts.filter((account) => picked.includes(account.id) && !account.signInAgain);
  const has = (platform: string) => accounts.some((account) => account.platform === platform);
  const long = accounts.find((account) => tooLong(texts[account.platform] ?? text, account) > 0);
  const moment = momentOf(when.day, when.time);
  const late = later && (!moment || moment.getTime() < Date.now() + 60_000);
  const asksWho = accounts.filter((account, index) => (account.platform === 'tiktok' || account.platform === 'youtube') && accounts.findIndex((other) => other.platform === account.platform) === index).map((account) => account.name);
  const list = (names: string[]) => new Intl.ListFormat(t.locale === 'en' ? 'en-GB' : t.locale, { type: 'conjunction' }).format(names);
  const label = (account: Account) => (accounts.filter((other) => other.platform === account.platform).length > 1 ? `${account.name} (${account.handle})` : account.name);

  const keepText = useMutation({
    mutationFn: (postText: string) => unwrap(api.projects.update({ params: { name: project.name }, body: { postText: postText || null } })),
    onSuccess: (next, sent) => {
      client.setQueryData(projectKeys.one(project.name), next);
      setTyped((now) => (now === sent ? null : now));
    },
  });
  const save = () => {
    if (typed !== null && typed.length <= 5000) keepText.mutate(typed);
  };
  const publish = useMutation({
    mutationFn: () =>
      startPublishing(project.name, {
        ...(found.workspace ? { workspace: found.workspace } : {}),
        accounts: accounts.map((account) => account.id),
        version,
        text,
        texts: Object.fromEntries(Object.entries(texts).filter(([platform]) => has(platform))),
        ...(name.trim() ? { title: name.trim() } : {}),
        at: later && moment ? moment.toISOString() : null,
        everyone,
        forChildren,
        language: t.locale,
      }),
    onSuccess: (next) => {
      localStorage.setItem(LAST, JSON.stringify(only ? lastUsed() : accounts.map((account) => account.id)));
      client.setQueryData(publishKeys.publication(project.name), next);
      onStarted({ text, picked, texts, name, later, when, everyone, forChildren });
    },
    onError: async (error) => {
      notifications.show({ color: 'red', message: t.server(error.message) });
      if (!(error instanceof ApiError) || error.code !== 'remade') return;
      const [now] = await Promise.all([client.fetchQuery(networksQuery(project.name, found.workspace ?? undefined)), client.invalidateQueries({ queryKey: projectKeys.one(project.name) })]);
      setVersion(now.version);
      setPlaying(false);
    },
  });

  /** What keeps each question from being answered. */
  const missing: (TextKey | null)[] = [
    accounts.length === 0 ? 'Choose a network' : null,
    long ? 'Shorten the text' : has('youtube') && !name.trim() ? 'Write the YouTube title' : null,
    late ? 'Pick another time' : null,
    null,
  ];
  const go = (to: number) => {
    save();
    setRead(to > 1 ? text : null);
    setTexts(Object.fromEntries(Object.entries(texts).filter(([, own]) => own.trim())));
    setStep(to);
  };
  const reachable = (to: number) => missing.slice(0, to).every((entry) => entry === null);
  const blocked = step === 3 ? missing.findIndex(Boolean) : -1;
  const over = (account: Account) => tooLong(texts[account.platform] ?? text, account);

  const question = [
    <>
      <Title order={2} ref={heading} tabIndex={-1}>
        {t('Where do you want to publish?')}
      </Title>
      <div className="cs-publish-nets">
        {found.accounts.map((account) => {
          const tile = (
            <Tile
              key={account.id}
              on={!account.signInAgain && picked.includes(account.id)}
              icon={<NetworkIcon platform={account.platform} />}
              name={account.name}
              line={account.signInAgain ? [account.handle, t('Sign in again')].filter(Boolean).join(' · ') : account.handle}
              alarm={account.signInAgain}
              onClick={() => (account.signInAgain ? onAdd() : setPicked(picked.includes(account.id) ? picked.filter((id) => id !== account.id) : [...picked, account.id]))}
            />
          );
          return account.signInAgain ? (
            <Tooltip key={account.id} multiline w={300} position="bottom" label={t('Your {network} needs you to sign in again. It takes a minute on PosteAhora.', { network: account.name })}>
              {tile}
            </Tooltip>
          ) : (
            tile
          );
        })}
      </div>
      <Anchor component="button" type="button" fw={700} className="cs-publish-link" onClick={onAdd}>
        {t('Add another account')}
      </Anchor>
      {found.others.length > 0 && (
        <Text size="sm" c="dimmed">
          {t('Publish to {networks} from PosteAhora: they ask for more than a video.', { networks: list(found.others.map((other) => other.charAt(0).toUpperCase() + other.slice(1).replaceAll('_', ' '))) })}
        </Text>
      )}
    </>,
    <>
      <div>
        <Title order={2} ref={heading} tabIndex={-1}>
          {t('What should people read under it?')}
        </Title>
        <Text c="dimmed" mt={6}>
          {project.postText && typed === null ? t('Claude wrote this from your words. Change anything you like.') : t('A line or two is enough. You can also ask Claude in the chat to write it.')}
        </Text>
      </div>
      <Textarea
        aria-label={t('Text under the video')}
        autosize
        minRows={6}
        maxRows={14}
        value={text}
        maxLength={5000}
        error={Boolean(long && texts[long.platform] === undefined)}
        onChange={(event) => setTyped(event.currentTarget.value)}
        onBlur={save}
      />
      {long && texts[long.platform] === undefined && (
        <>
          <Text c="red" fw={600} size="sm" role="alert">
            {t('{network} takes a shorter text. Cut {n} letter, or write a separate one for {network}. | {network} takes a shorter text. Cut {n} letters, or write a separate one for {network}.', { network: long.name, n: over(long) })}
          </Text>
          <Button variant="default" style={{ alignSelf: 'flex-start' }} leftSection={<Icon.Font size={17} />} onClick={() => setTexts({ ...texts, [long.platform]: shortened(text, long) })}>
            {t('Separate text for {network}', { network: long.name })}
          </Button>
        </>
      )}
      {Object.keys(texts)
        .filter(has)
        .map((platform) => {
          const account = accounts.find((one) => one.platform === platform)!;
          return (
            <div key={platform}>
              <Textarea
                label={t('Text for {network}', { network: account.name })}
                autosize
                minRows={3}
                value={texts[platform]}
                maxLength={5000}
                error={over(account) > 0 ? t('Cut {n} letter. | Cut {n} letters.', { n: over(account) }) : undefined}
                onChange={(event) => setTexts({ ...texts, [platform]: event.currentTarget.value })}
              />
              <Anchor component="button" type="button" fw={700} className="cs-publish-link" onClick={() => setTexts(Object.fromEntries(Object.entries(texts).filter(([key]) => key !== platform)))}>
                {t('Use the same text')}
              </Anchor>
            </div>
          );
        })}
      {has('youtube') && <TextInput label={t('Title on YouTube')} value={name} maxLength={100} onChange={(event) => setName(event.currentTarget.value)} />}
    </>,
    <>
      <Title order={2} ref={heading} tabIndex={-1}>
        {t('When should it go out?')}
      </Title>
      <Pick label={t('When')} value={later} onChange={setLater} items={[[false, t('Now')], [true, t('Pick a day')]]} />
      {later && (
        <>
          <div className="cs-publish-when">
            <TextInput type="date" aria-label={t('Day')} value={when.day} error={late} onChange={(event) => setWhen({ ...when, day: event.currentTarget.value })} />
            <TextInput type="time" aria-label={t('Time')} value={when.time} error={late} onChange={(event) => setWhen({ ...when, time: event.currentTarget.value })} />
          </div>
          {late && (
            <Text c="red" fw={600} size="sm" role="alert">
              {t.server('Pick a time that has not passed yet.')}
            </Text>
          )}
        </>
      )}
      {asksWho.length > 0 && (
        <>
          <div>
            <h3>{has('youtube') ? t('Two short questions from the networks') : t('A short question from the network')}</h3>
            <Text size="sm" c="dimmed" mt={6}>
              {t('{networks} asks this about every video. | {networks} ask this about every video.', { networks: list(asksWho), n: asksWho.length })}
            </Text>
          </div>
          <div className="cs-publish-asks">
            <Text fw={600}>{t('Who can see it?')}</Text>
            <Pick label={t('Who can see it?')} value={everyone} onChange={setEveryone} items={[[true, t('Everyone')], [false, t('Only me')]]} />
            {has('youtube') && (
              <>
                <Text fw={600}>{t('Is it made for children?')}</Text>
                <Pick label={t('Is it made for children?')} value={forChildren} onChange={setForChildren} items={[[false, t('No#answer')], [true, t('Yes')]]} />
              </>
            )}
          </div>
        </>
      )}
    </>,
    <>
      <Title order={2} ref={heading} tabIndex={-1}>
        {t('Is everything right?')}
      </Title>
      <div className="cs-publish-check">
        <div className="cs-phone">
          {project.preview?.kind === 'video' && <video key={version} ref={video} src={project.preview.url} playsInline preload="metadata" controls={playing} onPause={(event) => event.currentTarget.ended && setPlaying(false)} />}
          {project.preview?.kind === 'video' && !playing && (
            <ActionIcon
              className="cs-moment-play"
              size={44}
              radius="xl"
              aria-label={t('Watch it')}
              onClick={() => {
                setPlaying(true);
                void video.current?.play();
              }}
            >
              <Icon.Play size={19} />
            </ActionIcon>
          )}
        </div>
        <dl>
          <div>
            <dt>{t('Where')}</dt>
            <dd>{accounts.length > 0 ? list(accounts.map(label)) : t('Nowhere yet')}</dd>
          </div>
          <div>
            <dt>{t('Text')}</dt>
            <dd>{text.trim() || t('No text')}</dd>
          </div>
          {Object.keys(texts)
            .filter(has)
            .map((platform) => (
              <div key={platform}>
                <dt>{t('Text for {network}', { network: accounts.find((one) => one.platform === platform)!.name })}</dt>
                <dd>{texts[platform]}</dd>
              </div>
            ))}
          {has('youtube') && (
            <div>
              <dt>{t('Title on YouTube')}</dt>
              <dd>{name}</dd>
            </div>
          )}
          <div>
            <dt>{t('When')}</dt>
            <dd>{later && moment ? dayAndTime(moment, t) : t('Right now')}</dd>
          </div>
          {asksWho.length > 0 && !everyone && (
            <div>
              <dt>{t('Who can see it?')}</dt>
              <dd>{t('On {networks} only you.', { networks: list(asksWho) })}</dd>
            </div>
          )}
        </dl>
      </div>
    </>,
  ][step];

  const wait = blocked >= 0 ? missing[blocked]! : missing[step];
  return (
    <Panel
      title={t('Publish: step {at} of {n}', { at: step + 1, n: STEPS.length })}
      line={title}
      back={{ href: back, label: t('Back to the video') }}
      menu={menu}
      bar={
        <>
          <Button variant="default" size="md" {...(step === 0 ? { component: Link, href: back } : { onClick: () => go(step - 1) })}>
            {t('Back')}
          </Button>
          {wait ? (
            <Button size="md" disabled={blocked < 0} onClick={() => go(blocked)}>
              {t(wait)}
            </Button>
          ) : step < 3 ? (
            <Button size="md" rightSection={<V2Icon.ArrowRight size={18} />} onClick={() => go(step + 1)}>
              {t('Next')}
            </Button>
          ) : (
            <Button size="md" className="cs-create" leftSection={<Icon.Send size={17} />} loading={publish.isPending} onClick={() => publish.mutate()}>
              {later ? t('Schedule') : t('Publish')}
            </Button>
          )}
        </>
      }
    >
      <ol className="cs-publish-steps">
        {STEPS.map((entry, index) => (
          <li key={entry}>
            <button type="button" aria-label={t(entry)} aria-current={index === step ? 'step' : undefined} data-done={index < step || undefined} disabled={!reachable(index)} onClick={() => go(index)} />
          </li>
        ))}
      </ol>
      <div className="cs-publish">{question}</div>
    </Panel>
  );
}
