'use client';

import { Alert, Anchor, Button, Card, Group, Modal, SimpleGrid, Stack, Text, Title } from '@/ui';
import { useDisclosure } from '@/ui';
import { useQuery } from '@tanstack/react-query';
import { useState, type ReactNode } from 'react';
import { BrandMark } from '@/components/brand-logo';
import { CopyValue } from '@/components/copy-value';
import { Icon, V2Icon } from '@/components/icons';
import { handToAgent } from '@/lib/hand-to-agent';
import { projectsQuery } from '@/lib/queries/projects';
import { VoiceKey } from '../settings/voice-key';
import { Rich, useT, type TextKey } from '@/lib/i18n';

interface Service {
  id: string;
  name: string;
  logo: ReactNode;
  /** What it adds to a video, in a few words. */
  does: TextKey;
  detail: TextKey;
  url: string;
  /** What using it costs the user. */
  cost: TextKey;
  site: string;
  /** What to ask for once it is connected. */
  example: string;
  /** Its page in Claude's own directory, where one press connects it. Without one it is added by its address. */
  directory?: string;
}

/** Opens Cursor (now called Grok Build) with the service filled in; the person only confirms. Its config is base64 JSON. */
const cursorInstall = ({ name, url }: Service) =>
  `https://cursor.com/en/install-mcp?name=${encodeURIComponent(name)}&config=${encodeURIComponent(btoa(JSON.stringify({ url })))}`;

const picture = (src: string) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={src} alt="" width={44} height={44} style={{ borderRadius: 14, display: 'block' }} />
);
const initials = (letters: string) => <span className="cs-service-initials">{letters}</span>;

/** Every service is added to the agent once, as a connector: the studio holds no keys and no tokens of theirs. */
const SERVICES: Service[] = [
  {
    id: 'posteahora',
    name: 'PosteAhora',
    logo: (
      <span className="cs-service-brand">
        <BrandMark size={25} />
      </span>
    ),
    does: 'Publishing',
    detail: 'Sends finished videos to Instagram, TikTok, YouTube and 12 more networks, now or on a date.',
    url: 'https://mcp.posteahora.com/mcp',
    cost: 'Uses your PosteAhora plan.',
    site: 'https://posteahora.com/mcp',
    example: 'Show me my PosteAhora accounts.',
    directory: 'https://claude.ai/directory/connectors/posteahora',
  },
  {
    id: 'higgsfield',
    name: 'Higgsfield',
    logo: picture('/logos/higgsfield.png'),
    does: 'Footage and pictures',
    detail: 'Generates clips and images for the shots where drawn graphics are not enough.',
    url: 'https://mcp.higgsfield.ai/mcp',
    cost: 'Spends Higgsfield credits. Claude asks before each batch.',
    site: 'https://higgsfield.ai',
    example: 'How many Higgsfield credits do I have?',
  },
  {
    id: 'elevenlabs',
    name: 'ElevenLabs',
    logo: picture('/logos/elevenlabs.png'),
    does: 'Voice',
    detail: 'Narrates in a natural voice, in English, Spanish, Portuguese and many other languages.',
    url: 'https://api.elevenlabs.io/v1/mcp',
    cost: 'Spends ElevenLabs credits.',
    site: 'https://elevenlabs.io',
    example: 'List my ElevenLabs voices.',
  },
  {
    id: 'heygen',
    name: 'HeyGen',
    logo: initials('HG'),
    does: 'Avatar',
    detail: 'A presenter who says your script to camera, cut into the video between the graphics.',
    url: 'https://mcp.heygen.com/mcp/v1/',
    cost: 'Spends HeyGen plan credits.',
    site: 'https://www.heygen.com',
    example: 'List my HeyGen avatars.',
  },
];

/** The steps for one service: from its page in Claude's directory when it has one, otherwise by its name and address. */
function ConnectDialog({ service, onClose }: { service: Service | null; onClose: () => void }) {
  const t = useT();
  const [last, setLast] = useState<Service | null>(service);
  if (service && service !== last) setLast(service);
  const shown = service ?? last;
  return (
    <Modal
      opened={service !== null}
      onClose={onClose}
      size={480}
      title={
        shown && (
          <Group gap={12} wrap="nowrap">
            {shown.logo}
            <span>{t('Connect {name}', { name: shown.name })}</span>
          </Group>
        )
      }
    >
      {shown && (
        <Stack gap="md">
          <Text size="sm" c="dimmed">
            {t('Add it to Claude once. Every video after that can use it.')}
          </Text>
          <ol className="cs-howto">
            {shown.directory ? (
              <li>{t('Press “Open in Claude”. The {name} page in Claude’s own directory opens.', { name: shown.name })}</li>
            ) : (
              <>
                <li>
                  <Rich
                    text="Open {link} and press “+”, then “Add custom connector”."
                    link={
                      <Anchor href="https://claude.ai/customize/connectors" target="_blank" rel="noreferrer" fw={700} fz={13.5}>
                        {t('your connectors in Claude')}
                      </Anchor>
                    }
                  />
                </li>
                <li>
                  {t('Give it this name and address.')}
                  <CopyValue value={shown.name} />
                  <CopyValue value={shown.url} />
                </li>
              </>
            )}
            <li>{t('Press Connect and sign in to {name}.', { name: shown.name })}</li>
            <li>{t('In the Claude app, switch it on for your chat: “+” under the message box, then Connectors.')}</li>
          </ol>
          {shown.directory && (
            <Text size="sm" c="dimmed">
              <Rich
                text="Using Cursor (now Grok Build)? {link}, confirm there and sign in."
                link={
                  <Anchor href={cursorInstall(shown)} target="_blank" rel="noreferrer" fw={700} fz={13.5}>
                    {t('Add {name} to Cursor', { name: shown.name })}
                  </Anchor>
                }
              />
            </Text>
          )}
          <Stack gap={6} pt="md" style={{ borderTop: '1px solid var(--cs-line)' }}>
            <Group gap={8} wrap="nowrap" align="flex-start" c="dimmed">
              <V2Icon.Shield size={16} />
              <Text fz={12.5}>{t('The sign-in stays in Claude. The studio never sees it.')}</Text>
            </Group>
            <Group gap={8} wrap="nowrap" align="flex-start" c="dimmed">
              <V2Icon.Card size={16} />
              <Text fz={12.5}>{t(shown.cost)}</Text>
            </Group>
          </Stack>
          <Group justify="space-between">
            <Anchor href={shown.site} target="_blank" rel="noreferrer" size="sm" c="dimmed">
              {t('{name} website', { name: shown.name })}
            </Anchor>
            <Group gap="xs">
              {shown.directory && (
                <Button component="a" href={shown.directory} target="_blank" rel="noreferrer" rightSection={<Icon.Out size={16} />}>
                  {t('Open in Claude')}
                </Button>
              )}
              <Button
                variant={shown.directory ? 'default' : 'filled'}
                onClick={() => {
                  onClose();
                  void handToAgent(shown.example, t('Check {name}', { name: shown.name }), t('Send this to Claude. If it answers with your data, the connection works.'), undefined, true);
                }}
              >
                {t('Check that it works')}
              </Button>
            </Group>
          </Group>
        </Stack>
      )}
    </Modal>
  );
}

export function Connections({ mcpUrl, mcpProblem }: { mcpUrl: string | null; mcpProblem: string | null }) {
  const t = useT();
  const [service, setService] = useState<Service | null>(null);
  const [byHand, hand] = useDisclosure(false);
  const projects = useQuery(projectsQuery);
  // A storyboard can only have come from an agent, so one is the proof that the connection works.
  const works = (projects.data?.length ?? 0) > 0;
  return (
    <Stack gap="lg">
      <header className="cs-page-head">
        <div>
          <Title order={1}>{t('Connections')}</Title>
          <p>{t('Claude does the work. These are the tools it can reach for.')}</p>
        </div>
      </header>

      {mcpUrl === null ? (
        <Alert color="red" title={t('The address for your agent is not set up')}>
          {mcpProblem}
        </Alert>
      ) : (
        <Card>
          <Group justify="space-between" gap="md">
            <Group gap={14} wrap="nowrap" style={{ flex: '1 1 320px', minWidth: 0 }}>
              {picture('/logos/claude-code.svg')}
              <div>
                <Group gap={8}>
                  <Text fw={700}>Claude</Text>
                  {works && (
                    <span className="cs-pill" data-tone="ok">
                      {t('Working')}
                    </span>
                  )}
                </Group>
                <Text size="sm" c="dimmed">
                  {t('Writes the storyboards and makes the videos. Open it from here and the studio is already connected.')}
                </Text>
              </div>
            </Group>
            <Group gap="xs">
              <Button variant="default" onClick={hand.open}>
                {t('Another agent')}
              </Button>
              <Button rightSection={<Icon.Out size={16} />} onClick={() => void handToAgent('Check that you can reach PosteAhora Studio: list my videos.', t('Open the studio in Claude'), t('Claude opens in the studio’s folder. If it offers the server “posteahora-studio”, approve it.'), undefined, true)}>
                {t('Open in Claude')}
              </Button>
            </Group>
          </Group>
        </Card>
      )}

      <div>
        <Title order={4}>{t('Services')}</Title>
        <Text size="sm" c="dimmed">
          {t('All optional. Without them videos are drawn and narrated on this computer, for free.')}
        </Text>
      </div>
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
        {SERVICES.map((entry) => (
          <Card key={entry.id}>
            <Stack gap={12} h="100%">
              <Group justify="space-between" wrap="nowrap">
                {entry.logo}
                <span className="cs-pill">{t(entry.does)}</span>
              </Group>
              <div style={{ flex: 1 }}>
                <Text fw={700} fz={17}>
                  {entry.name}
                </Text>
                <Text size="sm" c="dimmed">
                  {t(entry.detail)}
                </Text>
              </div>
              <Button variant={entry.id === 'posteahora' ? 'filled' : 'default'} w="fit-content" onClick={() => setService(entry)}>
                {t('Connect')}
              </Button>
            </Stack>
          </Card>
        ))}
      </SimpleGrid>

      <VoiceKey />

      <ConnectDialog service={service} onClose={() => setService(null)} />
      <Modal opened={byHand} onClose={hand.close} title={t('Connect another agent')} size={480}>
        <Stack gap="md">
          <Text size="sm" c="dimmed">
            {t('Codex, Cursor, Gemini CLI or any app that speaks MCP.')}
          </Text>
          <ol className="cs-howto">
            <li>
              {t('Add this address as an MCP server. No key is needed on this computer.')}
              <CopyValue value={mcpUrl ?? ''} />
            </li>
            <li>
              {t('For Claude Code in a terminal, this command does the same.')}
              <CopyValue value={`claude mcp add --transport http posteahora-studio ${mcpUrl ?? ''}`} />
            </li>
            <li>{t('Ask your agent for a video.')}</li>
          </ol>
        </Stack>
      </Modal>
    </Stack>
  );
}
