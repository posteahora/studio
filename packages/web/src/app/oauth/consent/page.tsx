import { Suspense } from 'react';
import { Consent } from './consent';
import { LanguageCorner } from '@/components/language-button';
import { pageTitle } from '@/lib/i18n/server';

export const generateMetadata = () => pageTitle('Connect an app');

export default function ConsentPage() {
  return (
    <>
      <Suspense>
        <Consent />
      </Suspense>
      <LanguageCorner />
    </>
  );
}
