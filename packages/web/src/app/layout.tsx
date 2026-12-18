import '@fontsource-variable/manrope/index.css';
import '@fontsource-variable/outfit/index.css';
import '@/ui/kit.css';
import './globals.css';

import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { COLOR_SCHEME_SCRIPT } from '@/ui/color-scheme';
import { PageScroll } from '@/components/page-scroll';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: { default: 'PosteAhora Studio', template: '%s · PosteAhora Studio' },
  description: 'Make short vertical videos with Claude, review them here and publish them with PosteAhora.',
  icons: { icon: '/icon.svg' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: COLOR_SCHEME_SCRIPT }} />
      </head>
      <body>
        <Providers>
          <PageScroll>{children}</PageScroll>
        </Providers>
      </body>
    </html>
  );
}
