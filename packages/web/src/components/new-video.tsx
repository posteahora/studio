'use client';

import { Button, Group, Modal, Select, Stack, Text, Textarea } from '@/ui';
import { useQuery } from '@tanstack/react-query';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { handToAgent } from '@/lib/hand-to-agent';
import { themesQuery } from '@/lib/queries/library';
import { Icon } from './icons';
import { Segment } from './segment';
import { useT, type Locale } from '@/lib/i18n';

const LENGTHS = [
  { value: '20', label: '20 s' },
  { value: '30', label: '30 s' },
  { value: '45', label: '45 s' },
  { value: '60', label: '60 s' },
] as const;
const LANGUAGES = ['English', 'Spanish', 'Portuguese'] as const;
/** A new video speaks the language the studio is read in, until the user picks another. */
const SPOKEN: Record<Locale, (typeof LANGUAGES)[number]> = { en: 'English', es: 'Spanish', pt: 'Portuguese' };
/** The storyboard's "voice" for each language: the built-in voice speaks all three. */
const VOICE: Record<string, string> = { Spanish: '{"provider": "kokoro", "language": "es"}', Portuguese: '{"provider": "kokoro", "language": "pt"}' };

export const newVideoRequest = ({ topic, seconds, language, theme }: { topic: string; seconds: string; language: string; theme: string | null }) =>
  [
    `Make a faceless vertical video in PosteAhora Studio about: ${topic.trim()}`,
    `About ${seconds} seconds, narrated in ${language}.` + (VOICE[language] ? ` Use the built-in voice in ${language}: "voice": ${VOICE[language]}.` : ''),
    theme ? `Use the theme "${theme}".` : 'Choose the theme that suits the topic and tell me why in one line.',
    'Read the playbooks make-video and video-rules first (contentskills_get_skill), write the visual plan and the storyboard, draw the frames, then send me the link and stop: I approve it in the studio.',
  ].join('\n');

/** Everything a first video needs, in one small form. Claude writes the storyboard from it. */
export function NewVideoDialog({ opened, onClose, style = null }: { opened: boolean; onClose: () => void; /** The style already chosen, when the dialog is opened from one. */ style?: string | null }) {
  const t = useT();
  const router = useRouter();
  const pathname = usePathname();
  const themes = useQuery({ ...themesQuery, enabled: opened });
  const [topic, setTopic] = useState('');
  const [seconds, setSeconds] = useState<string>('30');
  const [language, setLanguage] = useState<(typeof LANGUAGES)[number]>(SPOKEN[t.locale]);
  const [theme, setTheme] = useState<string | null>(style);
  const looks = (themes.data ?? []).filter((entry) => (entry.kind === 'theme' && entry.slug !== 'blank') || entry.source === 'custom').map((entry) => ({ value: entry.slug, label: entry.title }));
  return (
    <Modal opened={opened} onClose={onClose} title={t('New video')} size={500}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (!topic.trim()) return;
          onClose();
          void handToAgent(newVideoRequest({ topic, seconds, language, theme }), t('New video'), t('Claude writes the storyboard. It shows up in My videos as soon as it starts.'));
          if (pathname !== '/') router.push('/');
        }}
      >
        <Stack gap="md">
          <Textarea
            label={t('What is it about?')}
            placeholder={t('Three mistakes people make when they start running. Or paste a script.')}
            autosize
            minRows={3}
            maxRows={9}
            value={topic}
            onChange={(event) => setTopic(event.currentTarget.value)}
            data-autofocus
          />
          <div>
            <Text fw={700} fz={13.5} mb={6}>
              {t('Length')}
            </Text>
            <Segment as="filter" label={t('Length')} value={seconds} onChange={setSeconds} items={[...LENGTHS]} />
          </div>
          <Group grow align="flex-start">
            <Select label={t('Language')} data={LANGUAGES.map((value) => ({ value, label: t(value) }))} value={language} onChange={(value) => setLanguage(LANGUAGES.find((entry) => entry === value) ?? language)} allowDeselect={false} />
            <Select label={t('Style')} placeholder={t('Claude picks one')} data={looks} value={theme} onChange={setTheme} clearable searchable nothingFoundMessage={t('No style by that name')} />
          </Group>
          {language !== 'English' && (
            <Text size="sm" c="dimmed" mt={-4}>
              {t('The built-in voice reads {language} a little less naturally than English. For a more natural voice, connect ElevenLabs.', { language: t(language).toLowerCase() })}
            </Text>
          )}
          <Group justify="flex-end" mt={4}>
            <Button variant="default" onClick={onClose}>
              {t('Cancel')}
            </Button>
            <Button type="submit" className="cs-create" disabled={!topic.trim()} leftSection={<Icon.Sparkles size={17} />}>
              {t('Write the storyboard')}
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
