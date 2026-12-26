/** The languages of the interface. English is also what every text is written in where it is used. */
export const LOCALES = ['en', 'es', 'pt'] as const;
export type Locale = (typeof LOCALES)[number];

/** The language the user chose, when they chose one. Without it the browser's own languages decide. */
export const LOCALE_COOKIE = 'cs-locale';

/** For dates and for the page's `lang`: the Portuguese is Brazil's. */
export const LANGUAGE_TAG: Record<Locale, string> = { en: 'en', es: 'es', pt: 'pt-BR' };

const localeOf = (tag: string): Locale | undefined => LOCALES.find((locale) => locale === tag.trim().toLowerCase().split('-')[0]);

/** The user's choice, else the first of the browser's languages (an Accept-Language header) there is an interface in, else English. */
export function pickLocale(chosen: string | undefined, acceptLanguage: string | null): Locale {
  const wanted = (acceptLanguage ?? '')
    .split(',')
    .map((entry) => {
      const [tag = '', ...rest] = entry.split(';');
      const weight = rest.map((part) => /^\s*q=([\d.]+)/.exec(part)?.[1]).find(Boolean);
      return { tag, weight: weight === undefined ? 1 : Number(weight) };
    })
    .filter(({ weight }) => weight > 0)
    .sort((a, b) => b.weight - a.weight);
  return localeOf(chosen ?? '') ?? wanted.map(({ tag }) => localeOf(tag)).find((locale) => locale !== undefined) ?? 'en';
}
