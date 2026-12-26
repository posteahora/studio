import { Suspense } from 'react';
import { Consent } from './consent';
import { pageTitle } from '@/lib/i18n/server';

export const generateMetadata = () => pageTitle('Connect an app');

export default function ConsentPage() {
  return (
    <Suspense>
      <Consent />
    </Suspense>
  );
}
