'use client';

import { Button, Menu, notifications, Tooltip } from '@/ui';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { useT, type Locale } from '@/lib/i18n';
import { LANGUAGE_NAME, LANGUAGE_TAG, LOCALES, rememberLocale } from '@/lib/i18n/locale';
import { Icon } from './icons';

/** The language of the studio. It shows its code and names each language in itself, so it is found by someone who cannot read the current one. */
export function LanguageButton({ position = 'top-end' }: { position?: string }) {
  const t = useT();
  const router = useRouter();
  const [changing, startChange] = useTransition();
  const label = t('Language: {name}', { name: LANGUAGE_NAME[t.locale] });

  const choose = (locale: Locale) => {
    if (locale === t.locale) return;
    if (!rememberLocale(locale)) {
      notifications.show({ color: 'red', message: t('Your browser did not keep the language. Allow cookies for this page and try again.') });
      return;
    }
    // Only the texts are drawn again: what is open or half written on the screen stays.
    startChange(() => router.refresh());
  };

  return (
    <Menu position={position}>
      <Tooltip label={label}>
        <Menu.Target>
          <Button className="cs-lang" variant="default" size="compact-sm" loading={changing} aria-label={label} leftSection={<Icon.Globe size={16} />}>
            {t.locale.toUpperCase()}
          </Button>
        </Menu.Target>
      </Tooltip>
      <Menu.Dropdown>
        <Menu.Choices label={t('Language')} value={t.locale} onChange={choose} choices={LOCALES.map((locale) => ({ value: locale, label: LANGUAGE_NAME[locale], lang: LANGUAGE_TAG[locale] }))} />
      </Menu.Dropdown>
    </Menu>
  );
}

/** For the screens without a menu (sign in, connecting an app): in the corner, over the page. */
export const LanguageCorner = () => (
  <div className="cs-lang-corner">
    <LanguageButton position="bottom-end" />
  </div>
);
