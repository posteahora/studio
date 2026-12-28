'use client';

import { Button, Group, Loader, Text } from '@/ui';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';
import { V2Icon } from '@/components/icons';
import { agentKeys, agentRunQuery, canRunHere, stopAgentRun, type AgentRun } from '@/lib/agent-run';
import { projectKeys } from '@/lib/queries/projects';
import { useT, type TextKey } from '@/lib/i18n';

const TITLE: Record<AgentRun['status'], TextKey> = {
  running: 'Claude Code is working on this video',
  done: 'Claude Code is done',
  failed: 'Claude Code could not finish',
  stopped: 'You stopped Claude Code',
};
const TONE: Record<AgentRun['status'], string> = { running: 'run', done: 'ok', failed: 'fail', stopped: 'wait' };
const PILL: Record<AgentRun['status'], TextKey> = { running: 'Working#now', done: 'Done', failed: 'Failed', stopped: 'Stopped' };

/**
 * What the user's own Claude Code is doing on this video ("Do it with Claude Code" in the request dialog): each step as
 * it happens, a Stop button, and Claude's answer when it is done. The storyboard and the notes on the page follow along.
 */
export function AgentRunPanel({ name }: { name: string }) {
  const t = useT();
  const queryClient = useQueryClient();
  const query = useQuery(agentRunQuery(name));
  const run = query.data ?? null;
  const [hidden, setHidden] = useState<string | null>(null);
  const stop = useMutation({
    mutationFn: () => stopAgentRun(name),
    onSuccess: (data) => queryClient.setQueryData(agentKeys.run(name), data.run),
  });

  // Each new step may have changed the storyboard, a note or a job: fetch them again then, and once more at the end.
  const seen = useRef('');
  useEffect(() => {
    if (!run) return;
    const mark = `${run.id}:${run.steps.length}:${run.status}`;
    if (mark === seen.current) return;
    seen.current = mark;
    void queryClient.invalidateQueries({ queryKey: projectKeys.one(name) });
  }, [run, name, queryClient]);

  if (!canRunHere() || !run || hidden === run.id) return null;
  const running = run.status === 'running';
  // The first and last lines (started, finished, stopped) are what the title already says.
  const steps = run.steps.filter((step) => step.kind !== 'start' && step.kind !== 'done' && !(step.kind === 'error' && (step.text === 'Could not finish' || step.text === 'Stopped')));
  const shown = steps.slice(-8);
  return (
    <section className="cs-agent-run" data-status={run.status} aria-live="polite">
      <Group justify="space-between" gap="xs" wrap="nowrap">
        <Group gap={10} wrap="nowrap">
          {running ? <Loader size={16} /> : null}
          <Text fw={700} size="sm">
            {t(TITLE[run.status])}
          </Text>
          <span className="cs-pill" data-tone={TONE[run.status]}>
            {t(PILL[run.status])}
          </span>
        </Group>
        {running ? (
          <Button size="compact-sm" variant="default" loading={stop.isPending} onClick={() => stop.mutate()}>
            {t('Stop')}
          </Button>
        ) : (
          <Button size="compact-sm" variant="default" leftSection={<V2Icon.Close size={14} />} onClick={() => setHidden(run.id)}>
            {t('Close')}
          </Button>
        )}
      </Group>
      {shown.length > 0 && (
        <ol className="cs-agent-run-steps">
          {steps.length > shown.length && <li data-kind="more">{t('{n} earlier step | {n} earlier steps', { n: steps.length - shown.length })}</li>}
          {shown.map((step, index) => {
            const current = running && index === shown.length - 1;
            return (
              <li key={`${step.at}-${index}`} data-kind={step.kind} data-current={current || undefined}>
                <span className="cs-agent-run-mark" aria-hidden>
                  {current ? <Loader size={12} /> : step.kind === 'warn' || step.kind === 'error' ? <V2Icon.Warning size={13} /> : <V2Icon.Check size={12} />}
                </span>
                {t.server(step.text)}
              </li>
            );
          })}
        </ol>
      )}
      {run.reply && (
        <Text size="sm" className="cs-agent-run-reply">
          {run.reply}
        </Text>
      )}
      {run.error && (
        <Text size="sm" c="red" role="alert">
          {t.server(run.error)}
        </Text>
      )}
      {run.status === 'done' && (
        <Text size="xs" c="dimmed">
          {t('Look over the changes. Nothing is approved or posted without you.')}
        </Text>
      )}
    </section>
  );
}
