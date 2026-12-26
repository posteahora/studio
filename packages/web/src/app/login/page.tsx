import { Suspense } from 'react';
import { LoginForm } from './login-form';
import { LanguageCorner } from '@/components/language-button';
import { pageTitle } from '@/lib/i18n/server';

export const generateMetadata = () => pageTitle('Sign in');

export default function LoginPage() {
  return (
    <>
      <Suspense>
        <LoginForm />
      </Suspense>
      <LanguageCorner />
    </>
  );
}
