'use client';

import { Alert, Button, CopyButton, Group, Menu, Modal, Stack, Text, Textarea, Tooltip, useLocalStorage } from '@/ui';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { agentAvailableQuery, agentKeys, startAgentRun } from '@/lib/agent-run';
import { APP_NAME, appLinks, forApp, inLanguage, onHandover, type AgentApp, type Handover } from '@/lib/hand-to-agent';
import { Icon, V2Icon } from './icons';
import { useInClaude } from '@/lib/in-claude';
import { Rich, useT } from '@/lib/i18n';

/** How long an app gets to come to the front before the dialog offers another way. */
const OPENS_WITHIN = 3000;

/**
 * One place where every request leaves for the user's agent, Claude or Codex; the last one chosen is remembered. On the user's own computer, a request about one video is run by
 * their installed Claude Code right from the page (its progress shows on the project page); otherwise, and for any
 * other agent, it is opened in the app ready to send or copied into a chat already open.
 */
export function HandDialog() {
  const t = useT();
  const queryClient = useQueryClient();
  const [handover, setHandover] = useState<Handover | null>(null);
  const [opened, setOpened] = useState(false);
  const [text, setText] = useState('');
  const [chosen, setChosen] = useLocalStorage<AgentApp>({ key: 'cs-agent-app', defaultValue: 'claude' });
  /** The app a link was just sent to, and whether it had its time to come to the front. */
  const [sent, setSent] = useState<{ app: AgentApp; waited: boolean } | null>(null);
  const project = handover?.project;
  const inClaude = useInClaude();
  const run = useMutation({
    mutationFn: () => startAgentRun(project ?? '', text),
    onSuccess: (started) => {
      queryClient.setQueryData(agentKeys.run(started.project), started);
      setOpened(false);
    },
  });
  const { reset } = run;
  useEffect(
    () =>
      onHandover((next) => {
        setHandover(next);
        setText(inLanguage(next.request, t.locale));
        setOpened(true);
        setSent(null);
        reset();
      }),
    [reset, t.locale],
  );
  useEffect(() => {
    if (!opened || !sent || sent.waited) return;
    const timer = setTimeout(() => {
      // The page is never told whether an app opened. When it did, it is in front and this page has lost the focus.
      if (document.hasFocus()) setSent({ ...sent, waited: true });
      else setOpened(false);
    }, OPENS_WITHIN);
    return () => clearTimeout(timer);
  }, [opened, sent]);
  const available = useQuery({ ...agentAvailableQuery, enabled: opened });
  const runHere = Boolean(project && available.data?.available);
  const links = appLinks(text).filter(({ app }) => !(handover?.claudeOnly && app === 'codex'));
  const apps: AgentApp[] = runHere ? ['claude', ...links.map(({ app }) => app).filter((app) => app === 'codex')] : links.map(({ app }) => app);
  const app = apps.includes(chosen) ? chosen : apps[0];
  const link = links.find((entry) => entry.app === app)?.link;
  const fixHere = runHere && app === 'claude';
  const signedOut = fixHere && !available.data?.signedIn;
  const opening = sent !== null && !sent.waited;
  const label = (each: AgentApp) =>
    runHere && each === 'claude' ? t('Fix with Claude Code') : each === 'terminal' ? t('Claude Code in a terminal') : t('Open in {app}', { app: APP_NAME[each] });
  const close = () => {
    if (!run.isPending) setOpened(false);
  };
  // Beside the chat the request goes into that chat, and its words are for Claude: the user only carries it over.
  if (inClaude) {
    return (
      <Modal opened={opened} onClose={close} title={handover?.what ?? ''} size={420}>
        <Stack gap="md" align="flex-start">
          <Text>{t('Copy the request, then paste it into the chat with Claude and send it.')}</Text>
          <CopyButton value={text} timeout={8000}>
            {({ copied, copy }) => (
              <Button size="md" leftSection={copied ? <Icon.Tick size={17} /> : <Icon.Copy size={17} />} onClick={copy}>
                {copied ? t('Copied. Now paste it into the chat') : t('Copy for Claude')}
              </Button>
            )}
          </CopyButton>
        </Stack>
      </Modal>
    );
  }
  return (
    <Modal opened={opened} onClose={close} title={forApp(handover?.what ?? '', app ?? 'claude')} size={500}>
      <Stack gap="md">
        <Text size="sm" c="dimmed" mt={-6}>
          {fixHere
            ? t('Claude Code on this computer does it now, with the studio’s tools only. You see each step on this page.')
            : (handover?.message !== undefined
                ? forApp(handover.message, app ?? 'claude')
                : t('{app} does this part. It opens with the request typed in: press Enter there to start.', { app: APP_NAME[app ?? 'claude'] }))}
        </Text>
        <Textarea aria-label={t('The request')} autosize minRows={3} maxRows={9} value={text} onChange={(event) => setText(event.currentTarget.value)} />
        {signedOut && (
          <Text size="sm" c="red" role="alert">
            <Rich text="Claude Code is signed out on this computer. In a terminal, run {command}, then press the button." command={<code>claude auth login</code>} />
          </Text>
        )}
        {run.isError && (
          <Text size="sm" c="red" role="alert">
            {t.server(run.error.message)}
          </Text>
        )}
        {sent?.waited && (
          <Alert color="red" title={t('Did {app} not open?', { app: APP_NAME[sent.app] })}>
            {t('Install {app}, or copy the request into its chat.', { app: APP_NAME[sent.app] })}
          </Alert>
        )}
        <Group justify="flex-end" gap="xs" wrap="nowrap" className="cs-hand-actions">
          <CopyButton value={text}>
            {({ copied, copy }) => (
              <Button variant="default" leftSection={copied ? <Icon.Tick size={15} /> : <Icon.Copy size={16} />} onClick={copy}>
                {copied ? t('Copied') : t('Copy')}
              </Button>
            )}
          </CopyButton>
          {app && (
            <span className="cs-split">
              {fixHere ? (
                <Button className="cs-split-do" leftSection={<Icon.Sparkles size={16} />} loading={run.isPending} disabled={!text.trim()} onClick={() => (signedOut ? void available.refetch().then((next) => next.data?.signedIn && run.mutate()) : run.mutate())}>
                  {t('Fix with Claude Code')}
                </Button>
              ) : (
                <Button
                  className="cs-split-do"
                  rightSection={opening ? undefined : <Icon.Out size={16} />}
                  loading={opening}
                  disabled={!text.trim()}
                  onClick={() => {
                    if (!link) return;
                    setSent({ app, waited: false });
                    window.location.assign(link);
                  }}
                >
                  {opening ? t('Opening {app}', { app: APP_NAME[app] }) : label(app)}
                </Button>
              )}
              {apps.length > 1 && (
                <Menu position="bottom-end">
                  <Tooltip label={t('Open in another app')}>
                    <Menu.Target>
                      <Button className="cs-split-more" aria-label={t('Open in another app')} disabled={opening || run.isPending}>
                        <V2Icon.ChevronDown size={18} />
                      </Button>
                    </Menu.Target>
                  </Tooltip>
                  <Menu.Dropdown>
                    <Menu.Choices
                      label={t('Open in another app')}
                      value={app}
                      onChange={(next) => {
                        setChosen(next);
                        setSent(null);
                      }}
                      choices={apps.map((each) => ({
                        value: each,
                        label: label(each),
                        icon: each === 'terminal' ? <Icon.Terminal size={17} /> : runHere && each === 'claude' ? <Icon.Sparkles size={17} /> : <Icon.Out size={17} />,
                      }))}
                    />
                  </Menu.Dropdown>
                </Menu>
              )}
            </span>
          )}
        </Group>
      </Stack>
    </Modal>
  );
}
