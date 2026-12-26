import type { Approval } from '@contentskills/api-schema';
import { useT, type TextKey } from '@/lib/i18n';

const LABELS: Record<Approval['state'], { label: TextKey; tone: 'ok' | 'todo' }> = {
  approved: { label: 'Approved', tone: 'ok' },
  editing: { label: 'Approved', tone: 'ok' },
  changed: { label: 'Changed: needs your approval', tone: 'todo' },
  none: { label: 'Needs your approval', tone: 'todo' },
};

/** The storyboard page's status pill: green when done, pink when it waits on the user. */
export function ApprovalBadge({ approval, valid = true, made = false }: { approval: Approval; valid?: boolean; made?: boolean }) {
  const t = useT();
  if (made) {
    return (
      <span className="cs-pill" data-tone="ok">
        {t('Ready to watch')}
      </span>
    );
  }
  if (!valid && !approval.approved) {
    return (
      <span className="cs-pill" data-tone="wait">
        {t('Draft')}
      </span>
    );
  }
  const { label, tone } = LABELS[approval.state];
  return (
    <span className="cs-pill" data-tone={tone}>
      {t(label)}
    </span>
  );
}
