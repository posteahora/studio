'use client';

import { when } from '@/lib/clock';
import { Alert, Button, Card, Code, CopyButton, Group, Skeleton, Stack, Table, Text, TextInput, Title } from '@/ui';
import { notifications } from '@/ui';
import { queryOptions, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState, type FormEvent } from 'react';
import { LoadError } from '@/components/query-state';
import { api, unwrap } from '@/lib/api';
import { meQuery } from '@/lib/queries/me';
import { Profile } from './profile';
import { MusicBeds } from './music-beds';
import { env } from '@/lib/env';
import { useT } from '@/lib/i18n';

const keysQuery = queryOptions({
  queryKey: ['api-keys'],
  queryFn: async () => (await unwrap(api.apiKeys.list())).keys,
});

function Copy({ value, label }: { value: string; label?: string }) {
  const t = useT();
  return (
    <CopyButton value={value}>
      {({ copied, copy }) => (
        <Button size="compact-sm" variant="default" onClick={copy}>
          {copied ? t('Copied') : (label ?? t('Copy'))}
        </Button>
      )}
    </CopyButton>
  );
}

function Account() {
  const t = useT();
  const queryClient = useQueryClient();
  const me = useQuery(meQuery);
  const [name, setName] = useState('');
  useEffect(() => {
    if (me.data) setName(me.data.displayName ?? '');
  }, [me.data]);
  const save = useMutation({
    mutationFn: (displayName: string | null) => unwrap(api.me.update({ body: { displayName } })),
    onSuccess: (user) => {
      queryClient.setQueryData(meQuery.queryKey, user);
      notifications.show({ message: t('Saved.') });
    },
    onError: (error) => notifications.show({ color: 'red', message: error.message }),
  });
  if (me.isPending) return <Skeleton h={120} />;
  if (me.isError) return <LoadError title={t('Could not load your account')} error={me.error} onRetry={() => me.refetch()} />;
  const trimmed = name.trim();
  return (
    <Card>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          save.mutate(trimmed === '' ? null : trimmed);
        }}
      >
        <Stack gap="sm">
          <div>
            <Text fw={700}>{t('Your account')}</Text>
            <Text size="sm" c="dimmed">
              {me.data.email ?? t('No email on this account')}
            </Text>
          </div>
          <Group align="flex-end">
            <TextInput label={t('Display name')} maxLength={80} value={name} onChange={(event) => setName(event.currentTarget.value)} style={{ flex: 1 }} />
            <Button type="submit" variant="default" loading={save.isPending} disabled={trimmed === (me.data.displayName ?? '')}>
              {t('Save')}
            </Button>
          </Group>
        </Stack>
      </form>
    </Card>
  );
}

function ApiKeys() {
  const t = useT();
  const queryClient = useQueryClient();
  const keys = useQuery(keysQuery);
  const [name, setName] = useState('');
  const [fresh, setFresh] = useState<string | null>(null);
  // Revoking a key cannot be taken back: ask once, in place.
  const [asking, setAsking] = useState<string | null>(null);

  const create = useMutation({
    mutationFn: (keyName: string) => unwrap(api.apiKeys.create({ body: { name: keyName } })),
    onSuccess: async (created) => {
      setFresh(created.key);
      setName('');
      await queryClient.invalidateQueries({ queryKey: keysQuery.queryKey });
    },
    onError: (error) => notifications.show({ color: 'red', message: error.message }),
  });
  const revoke = useMutation({
    mutationFn: (id: string) => unwrap(api.apiKeys.revoke({ params: { id } })),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: keysQuery.queryKey }),
    onError: (error) => notifications.show({ color: 'red', message: error.message }),
  });

  function submit(event: FormEvent) {
    event.preventDefault();
    if (name.trim()) create.mutate(name.trim());
  }

  return (
    <Card>
      <Stack gap="sm">
        <div>
          <Text fw={700}>{t('API keys')}</Text>
          <Text size="sm" c="dimmed">
            {t('For agents that cannot sign in through the browser. A key acts as you, except that it cannot approve storyboards or make more keys.')}
          </Text>
        </div>
        {fresh && (
          <Alert color="green" title={t('Copy your new key now')} withCloseButton onClose={() => setFresh(null)}>
            <Stack gap="xs" align="flex-start">
              <Text size="sm">{t('It is shown only this once.')}</Text>
              <Code style={{ overflowWrap: 'anywhere' }}>{fresh}</Code>
              <Copy value={fresh} label={t('Copy key')} />
            </Stack>
          </Alert>
        )}
        <form onSubmit={submit}>
          <Group align="flex-end">
            <TextInput label={t('Name')} placeholder={t('Claude Code on my laptop')} maxLength={80} value={name} onChange={(event) => setName(event.currentTarget.value)} style={{ flex: 1 }} />
            <Button type="submit" variant="default" loading={create.isPending} disabled={!name.trim()}>
              {t('Create key')}
            </Button>
          </Group>
        </form>
        {keys.isPending ? (
          <Skeleton h={60} />
        ) : keys.isError ? (
          <LoadError title={t('Could not load your keys')} error={keys.error} onRetry={() => keys.refetch()} />
        ) : keys.data.length === 0 ? (
          <Text size="sm" c="dimmed">
            {t('You have no API keys.')}
          </Text>
        ) : (
          <Table.ScrollContainer minWidth={480}>
            <Table verticalSpacing={6}>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>{t('Name')}</Table.Th>
                  <Table.Th>{t('Key')}</Table.Th>
                  <Table.Th>{t('Last used')}</Table.Th>
                  <Table.Th />
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {keys.data.map((key) => (
                  <Table.Tr key={key.id}>
                    <Table.Td style={{ overflowWrap: 'anywhere' }}>{key.name}</Table.Td>
                    <Table.Td ff="monospace">{key.prefix}…</Table.Td>
                    <Table.Td>{key.lastUsedAt ? when(key.lastUsedAt, t.locale) : t('Never')}</Table.Td>
                    <Table.Td ta="right">
                      {asking === key.id ? (
                        <Group gap={4} wrap="nowrap" justify="flex-end">
                          <Button size="compact-sm" color="red" data-danger loading={revoke.isPending && revoke.variables === key.id} onClick={() => revoke.mutate(key.id)}>
                            {t('Revoke')}
                          </Button>
                          <Button size="compact-sm" variant="default" onClick={() => setAsking(null)}>
                            {t('Keep')}
                          </Button>
                        </Group>
                      ) : (
                        <Button size="compact-sm" variant="default" c="red" onClick={() => setAsking(key.id)}>
                          {t('Revoke')}
                        </Button>
                      )}
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Table.ScrollContainer>
        )}
      </Stack>
    </Card>
  );
}

export function Settings() {
  const t = useT();
  return (
    <Stack gap="lg">
      <header className="cs-page-head">
        <div>
          <Title order={1}>{t('Settings')}</Title>
          <p>{t('Used in every new video.')}</p>
        </div>
      </header>
      <div className="cs-settings">
        <Profile />
        <MusicBeds />
        {/* An account and keys exist only on a hosted service: on the user's own computer there is nobody to sign in. */}
        {!env.localToken && <Account />}
        {!env.localToken && <ApiKeys />}
      </div>
    </Stack>
  );
}
