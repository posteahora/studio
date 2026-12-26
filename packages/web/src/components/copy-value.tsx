'use client';

import { CopyButton } from '@/ui';
import { Icon } from './icons';
import { useT } from '@/lib/i18n';

/** A value to copy on its own plate: an address, a command, a request. The whole of it shows on hover. */
export function CopyValue({ value }: { value: string }) {
  const t = useT();
  return (
    <div className="cs-value">
      <code title={value}>{value}</code>
      <CopyButton value={value}>
        {({ copied, copy }) => (
          <button type="button" onClick={copy} data-copied={copied || undefined}>
            {copied ? <Icon.Tick size={14} /> : <Icon.Copy size={15} />}
            {copied ? t('Copied') : t('Copy')}
          </button>
        )}
      </CopyButton>
    </div>
  );
}
