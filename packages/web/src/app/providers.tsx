'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState, type ReactNode } from 'react';
import { ApiError } from '@/lib/api';
import { LanguageProvider, type Locale } from '@/lib/i18n';
import { Notifications } from '@/ui';

export function Providers({ locale, children }: { locale: Locale; children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30_000,
            // A 4xx will not fix itself; only retry what might.
            retry: (count, error) =>
              count < 2 && !(error instanceof ApiError && error.status >= 400 && error.status < 500),
          },
        },
      }),
  );
  return (
    <LanguageProvider locale={locale}>
      <QueryClientProvider client={queryClient}>
        <Notifications>{children}</Notifications>
      </QueryClientProvider>
    </LanguageProvider>
  );
}
