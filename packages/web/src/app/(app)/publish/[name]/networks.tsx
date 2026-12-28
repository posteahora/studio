'use client';

import { Icon } from '@/components/icons';

const ICONS: Record<string, (props: { size?: number }) => React.ReactNode> = {
  instagram: Icon.Instagram,
  tiktok: Icon.Tiktok,
  youtube: Icon.Youtube,
  facebook: Icon.Facebook,
  linkedin: Icon.Linkedin,
  threads: Icon.Threads,
  twitter: Icon.X,
  bluesky: Icon.Bluesky,
};

/** A network's own sign. */
export function NetworkIcon({ platform, size = 24 }: { platform: string; size?: number }) {
  const Sign = ICONS[platform] ?? Icon.Globe;
  return <Sign size={size} />;
}
