'use client';

import { Alert, Button, Stack, Text } from '@/ui';
import { useT } from '@/lib/i18n';

/** The one way a failed load is shown: what went wrong and a way to retry. */
export function LoadError({ title, error, onRetry }: { title: string; error: Error; onRetry: () => void }) {
  const t = useT();
  return (
    <Alert color="red" title={title} maw={560}>
      <Stack gap="xs" align="flex-start">
        <Text size="sm">{t.server(error.message)}</Text>
        <Button size="xs" variant="default" onClick={onRetry}>
          {t('Try again')}
        </Button>
      </Stack>
    </Alert>
  );
}
