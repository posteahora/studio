import type { ProjectSummary } from '@contentskills/api-schema';
import type { Translate } from './i18n';

export type VideoState = 'working' | 'failed' | 'ask' | 'done' | 'idle';

/**
 * Where a video stands, in the words the open-source "My videos" list uses (dashboard/my-videos.js): what the
 * agent is doing with it first, then what is waiting for it, then how far it has come.
 */
export function videoState(project: ProjectSummary, t: Translate): { state: VideoState; label: string } {
  const { working, failed, openNotes } = project.activity;
  if (working) return { state: 'working', label: project.madeAt ? t('Being changed…') : t('Being made…') };
  if (failed) return { state: 'failed', label: project.madeAt ? t('A change failed') : t('The video was not made') };
  if (openNotes > 0 && !project.finishedAt) return { state: 'ask', label: t('{n} note to do | {n} notes to do', { n: openNotes }) };
  if (project.finishedAt) return { state: 'done', label: t('Finished') };
  if (project.madeAt) return { state: 'done', label: t('Ready to watch') };
  if (project.approval.state === 'approved') return { state: 'done', label: t('Approved') };
  if (project.title) return { state: 'ask', label: project.approval.state === 'changed' ? t('Changed: needs your approval') : t('Needs your approval') };
  return { state: 'idle', label: t('Being written') };
}

/** "now", "5m", "3h", "2d": how long ago, as the list shows it. */
export function ago(iso: string, t: Translate, now = Date.now()): string {
  const minutes = Math.round((now - new Date(iso).getTime()) / 60_000);
  return minutes < 1 ? t('now') : minutes < 60 ? t('{minutes}m', { minutes }) : minutes < 1440 ? t('{hours}h', { hours: Math.round(minutes / 60) }) : t('{days}d', { days: Math.round(minutes / 1440) });
}
