'use client';

import { Button, Stack, Text, Title } from '@/ui';
import { V2Icon } from './icons';
import { SayToClaude } from './say-to-claude';
import { useT } from '@/lib/i18n';

/** Beside the chat, when the studio's window was closed or the computer restarted: Claude can start it again. */
export function StudioStopped({ onRetry }: { onRetry: () => void }) {
  const t = useT();
  return (
    <div className="cs-panel cs-panel-card" role="alert">
      <Stack gap="md" align="flex-start">
        <Title order={2}>{t('Studio stopped')}</Title>
        <Text>{t('Your videos are safe on this computer. Ask Claude to start Studio again.')}</Text>
        <SayToClaude words={t('Open my Studio')} />
        <Text size="sm" c="dimmed">
          {t('Tap to copy it, then paste it into the chat.')}
        </Text>
        <Button variant="default" leftSection={<V2Icon.Refresh size={15} />} onClick={onRetry}>
          {t('Try again')}
        </Button>
      </Stack>
    </div>
  );
}
