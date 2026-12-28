'use client';

import { Button, CopyButton } from '@/ui';
import { Icon } from './icons';

/** Words for the chat beside the studio: a tap copies them. */
export function SayToClaude({ words }: { words: string }) {
  return (
    <CopyButton value={words} timeout={4000}>
      {({ copied, copy }) => (
        <Button variant="default" className="cs-say" leftSection={copied ? <Icon.Tick size={17} /> : <Icon.Copy size={17} />} data-copied={copied || undefined} aria-live="polite" onClick={copy}>
          {words}
        </Button>
      )}
    </CopyButton>
  );
}
