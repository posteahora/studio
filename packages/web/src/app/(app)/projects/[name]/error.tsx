'use client';

import { Alert, Button, Group, Stack, Text } from '@/ui';
import Link from 'next/link';
import { useT } from '@/lib/i18n';

/** If a storyboard is in a shape this page cannot draw, say so and leave a way out, rather than a blank screen. */
export default function ProjectError({ reset }: { error: Error; reset: () => void }) {
  const t = useT();
  return (
    <Alert color="red" title={t('This video could not be shown')} maw={640}>
      <Stack gap="sm" align="flex-start">
        <Text size="sm">{t('Its storyboard is in a shape this page cannot draw. Ask Claude to check and save it again; the page works once it is valid.')}</Text>
        <Group gap="xs">
          <Button size="xs" variant="default" onClick={reset}>
            {t('Try again')}
          </Button>
          <Button size="xs" variant="default" component={Link} href="/">
            {t('Back to my videos')}
          </Button>
        </Group>
      </Stack>
    </Alert>
  );
}
