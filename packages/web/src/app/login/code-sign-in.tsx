'use client';

import { Alert, Anchor, Button, Center, Group, Paper, Stack, Text, TextInput, Title } from '@/ui';
import type { AuthError } from '@supabase/supabase-js';
import { useState, type FormEvent } from 'react';
import { env } from '@/lib/env';
import { authClient } from '@/lib/supabase/browser';
import { useT, type Translate } from '@/lib/i18n';

/** What the login project answers when asked for a code for an email it has no account for. */
const NO_ACCOUNT = new Set(['otp_disabled', 'signup_disabled', 'user_not_found']);
const TOO_MANY = new Set(['over_email_send_rate_limit', 'over_request_rate_limit']);
const unreachable = (failure: AuthError) => failure.name === 'AuthRetryableFetchError' || failure.status === 0;

type Problem = { text: string; noAccount?: boolean };

function sendProblem(failure: AuthError, t: Translate): Problem {
  if (NO_ACCOUNT.has(failure.code ?? '') || /signups? not allowed/i.test(failure.message)) return { text: t('No account with that email.'), noAccount: true };
  if (TOO_MANY.has(failure.code ?? '') || failure.status === 429) return { text: t('Too many codes were asked for in a short time. Wait a minute, then try again.') };
  if (failure.code === 'email_address_invalid' || failure.code === 'validation_failed') return { text: t('That does not look like an email address. Check it and try again.') };
  if (unreachable(failure)) return { text: t('The sign-in service could not be reached. Check your connection and try again.') };
  return { text: t('The code could not be sent ({reason}). Try again in a moment.', { reason: failure.message }) };
}

function verifyProblem(failure: AuthError, t: Translate): Problem {
  if (failure.code === 'otp_expired' || failure.status === 403) return { text: t('That code is wrong or has expired. Check the digits, or send a new code.') };
  if (TOO_MANY.has(failure.code ?? '') || failure.status === 429) return { text: t('Too many tries in a short time. Wait a minute, then try again.') };
  if (unreachable(failure)) return { text: t('The sign-in service could not be reached. Check your connection and try again.') };
  return { text: t('That did not sign you in ({reason}). Try again, or send a new code.', { reason: failure.message }) };
}

/**
 * Sign-in with a one-time code sent by email, for a deployment whose accounts have no password
 * (NEXT_PUBLIC_SIGN_IN_METHOD=code). It never creates an account: an email nobody signed up with is told so.
 */
export function CodeSignIn({ next }: { next: string }) {
  const t = useT();
  const [step, setStep] = useState<'email' | 'code'>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  /** Ask for a code. `again`: from the code step, where the person is already waiting for one. */
  async function send(again: boolean) {
    setBusy(true);
    setProblem(null);
    setNotice(null);
    // shouldCreateUser: false is what keeps this page from ever making an account.
    const { error: failure } = await authClient().auth.signInWithOtp({ email, options: { shouldCreateUser: false } });
    setBusy(false);
    if (failure) return setProblem(sendProblem(failure, t));
    setCode('');
    setStep('code');
    if (again) setNotice(t('A new code is on its way. Only the newest one works.'));
  }

  async function verify(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setProblem(null);
    setNotice(null);
    const { data, error: failure } = await authClient().auth.verifyOtp({ email, token: code, type: 'email' });
    if (failure || !data.session) {
      setBusy(false);
      return setProblem(failure ? verifyProblem(failure, t) : { text: t('That did not sign you in. Send a new code and try again.') });
    }
    // A full navigation, so the next page is served with the new session cookie.
    window.location.assign(next);
  }

  const heading = (
    <div>
      <Title order={2}>{t('Sign in')}</Title>
      <Text c="dimmed" size="sm">
        PosteAhora Studio
      </Text>
    </div>
  );
  const alerts = (
    <>
      {problem && (
        <Alert color="red">
          {problem.text}
          {problem.noAccount && env.signUpUrl && (
            <>
              {' '}
              <Anchor href={env.signUpUrl} inherit>
                {t('Create an account')}
              </Anchor>
            </>
          )}
        </Alert>
      )}
      {notice && <Alert color="blue">{notice}</Alert>}
    </>
  );

  return (
    <Center mih="100dvh" p="md">
      <Paper p="xl" w="100%" maw={400}>
        {step === 'email' ? (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              void send(false);
            }}
          >
            <Stack>
              {heading}
              {alerts}
              <TextInput
                label={t('Email')}
                description={t('We will email you a 6-digit code to sign in with.')}
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.currentTarget.value)}
              />
              <Button type="submit" loading={busy} fullWidth>
                {t('Send me a code')}
              </Button>
              {env.signUpUrl && (
                <Text size="sm" ta="center">
                  {t('New here?')} <Anchor href={env.signUpUrl}>{t('Create an account')}</Anchor>
                </Text>
              )}
            </Stack>
          </form>
        ) : (
          <form onSubmit={verify}>
            <Stack>
              {heading}
              {alerts}
              <TextInput
                label={t('Code')}
                description={t('The 6-digit code we emailed to {email}. It can take a minute to arrive.', { email })}
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="[0-9]{6}"
                required
                autoFocus
                value={code}
                // No maxLength: a code pasted as "123 456" would be cut to "123 45" before the spaces are taken out.
                onChange={(event) => setCode(event.currentTarget.value.replace(/\D/g, '').slice(0, 6))}
              />
              <Button type="submit" loading={busy} disabled={code.length !== 6} fullWidth>
                {t('Sign in')}
              </Button>
              <Group justify="space-between">
                <Anchor
                  component="button"
                  type="button"
                  size="sm"
                  disabled={busy}
                  onClick={() => {
                    setStep('email');
                    setCode('');
                    setProblem(null);
                    setNotice(null);
                  }}
                >
                  {t('Use a different email')}
                </Anchor>
                <Anchor component="button" type="button" size="sm" disabled={busy} onClick={() => void send(true)}>
                  {t('Send a new code')}
                </Anchor>
              </Group>
            </Stack>
          </form>
        )}
      </Paper>
    </Center>
  );
}
