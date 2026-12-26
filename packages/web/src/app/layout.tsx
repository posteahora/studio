import '@fontsource-variable/manrope/index.css';
import '@fontsource-variable/outfit/index.css';
import '@/ui/kit.css';
import './globals.css';

import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { COLOR_SCHEME_SCRIPT } from '@/ui/color-scheme';
import { PageScroll } from '@/components/page-scroll';
import { LANGUAGE_TAG } from '@/lib/i18n/locale';
import { requestLocale } from '@/lib/i18n/server';
import { translator } from '@/lib/i18n/translate';
import { Providers } from './providers';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: { default: 'PosteAhora Studio', template: '%s · PosteAhora Studio' },
    description: translator(await requestLocale())('Make short vertical videos with Claude, review them here and publish them with PosteAhora.'),
    icons: { icon: '/icon.svg' },
  };
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const locale = await requestLocale();
  return (
    <html lang={LANGUAGE_TAG[locale]} data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: COLOR_SCHEME_SCRIPT }} />
      </head>
      <body>
        <Providers locale={locale}>
          <PageScroll>{children}</PageScroll>
        </Providers>
      </body>
    </html>
  );
}
