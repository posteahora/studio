'use client';

import { Tooltip, useLocalStorage, useMounted } from '@/ui';
import { posteahoraLink } from '@/lib/posteahora-link';
import { BrandMark } from './brand-logo';
import { V2Icon } from './icons';
import { useT } from '@/lib/i18n';

/** Where the banner sends people: the PosteAhora home page, tagged as the studio's sidebar banner. */
export const BANNER_LINK = posteahoraLink('sidebar-banner');

/**
 * A small lime card in the sidebar that points finished videos at PosteAhora. It can be hidden, and stays hidden on
 * this computer once it is.
 */
export function PosteAhoraBanner() {
  const t = useT();
  const mounted = useMounted();
  const [hidden, setHidden] = useLocalStorage({ key: 'cs-posteahora-banner-hidden', defaultValue: false });
  if (!mounted || hidden) return null;
  return (
    <aside className="cs-pa-banner" aria-label={t('Post with PosteAhora')}>
      <div className="cs-pa-banner-top">
        <BrandMark size={20} />
        <Tooltip label={t('Hide')}>
          <button type="button" className="cs-pa-banner-close" aria-label={t('Hide this')} onClick={() => setHidden(true)}>
            <V2Icon.Close size={14} />
          </button>
        </Tooltip>
      </div>
      <b>{t('Post it everywhere')}</b>
      <p>{t('Schedule your videos to TikTok, Reels, Shorts and 12 more networks with PosteAhora.')}</p>
      <a href={BANNER_LINK} target="_blank" rel="noopener" className="cs-pa-banner-cta">
        {t('Open PosteAhora')}
        <V2Icon.ArrowRight size={14} />
      </a>
    </aside>
  );
}
