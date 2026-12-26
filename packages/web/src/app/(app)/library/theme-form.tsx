'use client';

import type { ThemeDetail, ThemeManifest, ThemeSummary } from '@contentskills/api-schema';
import { Alert, Button, ColorInput, Group, Loader, Modal, Select, SimpleGrid, Stack, Text, TextInput, Textarea } from '@/ui';
import { notifications } from '@/ui';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useEffect, useState, type FormEvent } from 'react';
import { api, unwrap } from '@/lib/api';
import { libraryKeys, themeHref, themeQuery } from '@/lib/queries/library';
import { useT, type TextKey } from '@/lib/i18n';

const LOOK_COLORS = ['accent', 'accent2', 'surface', 'ink', 'dim', 'line'];
const LOOK_FONTS = ['head', 'body', 'mono'];
/** The settings' names in plain words; one this does not know keeps its own name. */
const COLOR_LABEL: Record<string, TextKey> = { accent: 'Accent colour', accent2: 'Second accent', ink: 'Text colour', dim: 'Dimmed text', line: 'Lines', surface: 'Background' };
const FONT_LABEL: Record<string, TextKey> = { head: 'Heading font', body: 'Body font', mono: 'Number font' };

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);

type Values = Record<string, string>;

/** Only what differs from the parent is stored, so the rest keeps following it. */
function diff(values: Values, parent: Record<string, string | number | boolean> | undefined): Values | undefined {
  const changed = Object.entries(values).filter(([key, value]) => {
    const original = parent?.[key];
    return value.trim() !== '' && value.trim().toLowerCase() !== String(original ?? '').toLowerCase();
  });
  return changed.length > 0 ? Object.fromEntries(changed.map(([key, value]) => [key, value.trim()])) : undefined;
}

interface Props {
  opened: boolean;
  onClose: () => void;
  /** Built-in themes a new theme can start from. */
  bases?: ThemeSummary[];
  /** The custom theme being edited; absent when creating. */
  editing?: ThemeDetail;
}

export function ThemeFormModal({ opened, onClose, bases = [], editing }: Props) {
  const t = useT();
  const nameOf = (known: TextKey | undefined, own: string) => (known ? t(known) : own);
  const router = useRouter();
  const queryClient = useQueryClient();
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [slugEdited, setSlugEdited] = useState(false);
  const [summary, setSummary] = useState('');
  const [base, setBase] = useState<string | null>(null);
  const [colors, setColors] = useState<Values>({});
  const [look, setLook] = useState<Values>({});

  const parentSlug = editing?.extends ?? base;
  const parent = useQuery({ ...themeQuery(parentSlug ?? ''), enabled: opened && Boolean(parentSlug) });

  // Start each opening from the theme being edited, or from a blank form.
  useEffect(() => {
    if (!opened) return;
    setTitle(editing?.title ?? '');
    setSlug(editing?.slug ?? '');
    setSlugEdited(false);
    setSummary(editing?.summary ?? '');
    setBase(editing?.extends ?? null);
    setColors((editing?.overrides?.colors as Values | undefined) ?? {});
    setLook(Object.fromEntries(Object.entries(editing?.overrides?.look ?? {}).map(([key, value]) => [key, String(value)])));
  }, [opened, editing]);

  const save = useMutation({
    mutationFn: () => {
      const manifest: ThemeManifest = {};
      const ownColors = diff(colors, parent.data?.manifest.colors);
      const ownLook = diff(look, parent.data?.manifest.look);
      if (ownColors) manifest.colors = ownColors;
      if (ownLook) manifest.look = ownLook;
      // Settings the form does not show (frame, piece fonts, font roles) are kept as they were.
      if (editing?.overrides?.frame) manifest.frame = editing.overrides.frame;
      if (editing?.overrides?.pieceFonts) manifest.pieceFonts = editing.overrides.pieceFonts;
      if (editing?.overrides?.fonts) manifest.fonts = editing.overrides.fonts;
      const shared = { title: title.trim(), summary: summary.trim() || null, manifest };
      return editing
        ? unwrap(api.library.updateTheme({ params: { slug: editing.slug }, body: shared }))
        : unwrap(api.library.createTheme({ body: { ...shared, slug, extends: base ?? '' } }));
    },
    onSuccess: async (theme) => {
      await queryClient.invalidateQueries({ queryKey: libraryKeys.all });
      notifications.show({ message: editing ? t('Theme saved.') : t('Theme created.') });
      onClose();
      if (!editing) router.push(themeHref(theme.slug));
    },
  });

  function submit(event: FormEvent) {
    event.preventDefault();
    save.mutate();
  }

  const parentColors = parent.data?.manifest.colors ?? {};
  const parentLook = parent.data?.manifest.look ?? {};
  const lookColors = LOOK_COLORS.filter((key) => typeof parentLook[key] === 'string');
  const lookFonts = LOOK_FONTS.filter((key) => typeof parentLook[key] === 'string');

  return (
    <Modal opened={opened} onClose={onClose} title={editing ? t('Edit theme') : t('New theme')} size="lg">
      <form onSubmit={submit}>
        <Stack>
          {save.isError && <Alert color="red">{t.server(save.error.message)}</Alert>}
          <TextInput
            label={t('Name')}
            required
            maxLength={80}
            value={title}
            onChange={(event) => {
              const value = event.currentTarget.value;
              setTitle(value);
              if (!editing && !slugEdited) setSlug(slugify(value));
            }}
          />
          {!editing && (
            <>
              <TextInput
                label={t('Short name (for Claude)')}
                description={t('What a storyboard writes as its theme. It cannot be changed later.')}
                required
                pattern="[a-z0-9][a-z0-9\-]{1,39}"
                title={t('2 to 40 lowercase letters, digits and hyphens')}
                value={slug}
                onChange={(event) => {
                  setSlug(event.currentTarget.value);
                  setSlugEdited(true);
                }}
              />
              <Select
                label={t('Start from')}
                description={t("Choose “From scratch” for a look that is all your own, or a theme to build on: your theme then keeps that theme's pieces, effects and transitions. Themes marked “takes your colours” repaint their own pieces; the others change shared pieces, fonts and the frame only.")}
                required
                searchable
                data={[...bases]
                  // From scratch first: an empty theme that is given everything, then the looks to build on.
                  .sort((a, b) => Number(b.slug === 'blank') - Number(a.slug === 'blank') || Number(b.recolorable) - Number(a.recolorable))
                  .map((theme) => ({
                    value: theme.slug,
                    label: theme.slug === 'blank' ? t('From scratch (an empty theme: Claude builds everything)') : theme.recolorable ? t('{title} · takes your colours', { title: theme.title }) : theme.title,
                  }))}
                value={base}
                onChange={(value) => {
                  setBase(value);
                  setColors({});
                  setLook({});
                }}
              />
            </>
          )}
          <Textarea label={t('Description')} autosize minRows={2} maxLength={600} value={summary} onChange={(event) => setSummary(event.currentTarget.value)} />

          {parentSlug && parent.isPending && (
            <Group gap="xs">
              <Loader size="xs" />
              <Text size="sm" c="dimmed">
                {t("Loading the theme's settings…")}
              </Text>
            </Group>
          )}
          {parent.isError && <Alert color="red">{t('Could not load the settings of {parentSlug}. {message}', { parentSlug, message: parent.error.message })}</Alert>}

          {parent.data && (
            <>
              {lookColors.length > 0 && (
                <div>
                  <Text fw={600} size="sm">
                    {t('Main colours and fonts')}
                  </Text>
                  <Text size="xs" c="dimmed" mb={6}>
                    {t('What most of the video is drawn in: backgrounds, text, captions and highlights.')}
                  </Text>
                  <SimpleGrid cols={{ base: 1, xs: 2, sm: 3 }}>
                    {lookColors.map((key) => (
                      <ColorInput
                        key={key}
                        label={nameOf(COLOR_LABEL[key], key)}
                        format="hex"
                        value={look[key] ?? String(parentLook[key])}
                        onChange={(value) => setLook((current) => ({ ...current, [key]: value }))}
                      />
                    ))}
                    {lookFonts.map((key) => (
                      <TextInput
                        key={key}
                        label={nameOf(FONT_LABEL[key], t('{key} font', { key }))}
                        maxLength={60}
                        value={look[key] ?? String(parentLook[key])}
                        onChange={(event) => {
                          const value = event.currentTarget.value;
                          setLook((current) => ({ ...current, [key]: value }));
                        }}
                      />
                    ))}
                  </SimpleGrid>
                </div>
              )}
              {Object.keys(parentColors).length > 0 && (
                <div>
                  <Text fw={600} size="sm">
                    {t('Every colour in the theme')}
                  </Text>
                  <Text size="xs" c="dimmed" mb={6}>
                    {t('The full set its pieces pick from. Change these only to recolour a specific shade.')}
                  </Text>
                  <SimpleGrid cols={{ base: 1, xs: 2, sm: 3 }}>
                    {Object.entries(parentColors).map(([key, original]) => (
                      <ColorInput
                        key={key}
                        label={nameOf(COLOR_LABEL[key], key)}
                        format="hex"
                        value={colors[key] ?? original}
                        onChange={(value) => setColors((current) => ({ ...current, [key]: value }))}
                      />
                    ))}
                  </SimpleGrid>
                </div>
              )}
            </>
          )}

          <Group justify="flex-end">
            {save.isError && (
              <Text size="sm" c="red" role="alert" style={{ flex: 1, minWidth: 0, overflowWrap: 'anywhere' }}>
                {t.server(save.error.message)}
              </Text>
            )}
            <Button variant="default" onClick={onClose}>
              {t('Cancel')}
            </Button>
            <Button type="submit" loading={save.isPending} disabled={Boolean(parentSlug) && !parent.data}>
              {editing ? t('Save') : t('Create theme')}
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
