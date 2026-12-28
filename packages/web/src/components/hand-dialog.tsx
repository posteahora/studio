'use client';

import { Anchor, Button, CopyButton, Group, Modal, Stack, Text, Textarea } from '@/ui';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { agentAvailableQuery, agentKeys, startAgentRun } from '@/lib/agent-run';
import { claudeAppLink, claudeCliLink, inLanguage, onHandover, type Handover } from '@/lib/hand-to-agent';
import { Icon } from './icons';
import { useInClaude } from '@/lib/in-claude';
import { Rich, useT } from '@/lib/i18n';

/**
 * One place where every request leaves for Claude. On the user's own computer, a request about one video is run by
 * their installed Claude Code right from the page (its progress shows on the project page); otherwise, and for any
 * other agent, it is opened in Claude ready to send or copied into a chat already open.
 */
export function HandDialog() {
  const t = useT();
  const queryClient = useQueryClient();
  const [handover, setHandover] = useState<Handover | null>(null);
  const [opened, setOpened] = useState(false);
  const [text, setText] = useState('');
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
        reset();
      }),
    [reset, t.locale],
  );
  const available = useQuery({ ...agentAvailableQuery, enabled: opened });
  const runHere = Boolean(project && available.data?.available);
  const signedOut = runHere && !available.data?.signedIn;
  const app = claudeAppLink(text);
  const cli = claudeCliLink(text);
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
    <Modal opened={opened} onClose={close} title={handover?.what ?? ''} size={500}>
      <Stack gap="md">
        <Text size="sm" c="dimmed" mt={-6}>
          {runHere
            ? t('Claude Code on this computer does it now, with the studio’s tools only. You see each step on this page.')
            : (handover?.message ?? t('Claude does this part. It opens with the request typed in: press Enter there to start.'))}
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
        <Group justify="space-between" gap="xs">
          {cli && !runHere ? (
            <Anchor href={cli} size="sm" c="dimmed" onClick={close}>
              {t('Open in a terminal')}
            </Anchor>
          ) : (
            <span />
          )}
          <Group gap="xs">
            <CopyButton value={text}>
              {({ copied, copy }) => (
                <Button variant="default" leftSection={copied ? <Icon.Tick size={15} /> : <Icon.Copy size={16} />} onClick={copy}>
                  {copied ? t('Copied') : runHere ? t('Copy for another agent') : t('Copy')}
                </Button>
              )}
            </CopyButton>
            {runHere ? (
              <Button leftSection={<Icon.Sparkles size={16} />} loading={run.isPending} disabled={!text.trim()} onClick={() => (signedOut ? void available.refetch().then((next) => next.data?.signedIn && run.mutate()) : run.mutate())}>
                {t('Do it with Claude Code')}
              </Button>
            ) : (
              app && (
                <Button component="a" href={app} rightSection={<Icon.Out size={16} />} onClick={close}>
                  {t('Open in Claude')}
                </Button>
              )
            )}
          </Group>
        </Group>
      </Stack>
    </Modal>
  );
}
