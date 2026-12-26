import { es, esServer } from './es';
import type { Locale } from './locale';
import { pt, ptServer } from './pt';

/**
 * A text of the interface, written in English where it is used. It is its own key: a text missing from a dictionary
 * is a type error. `{name}` is replaced by a value, "one | many" is chosen by the value `n`, and "#…" at the end only
 * tells apart two texts that are the same in English.
 */
export type TextKey = keyof typeof es;
export type Values = Record<string, string | number | null | undefined>;

const TEXTS: Record<Locale, Record<string, string>> = { en: {}, es, pt };
const FROM_SERVER: Record<Locale, Record<string, string>> = { en: {}, es: esServer, pt: ptServer };

const fill = (text: string, values: Values) => text.replace(/\{(\w+)\}/g, (_, name: string) => String(values[name] ?? ''));

/** A text ready to show: the right number form, without its "#…", and still with its {places}. */
function formOf(text: string, values: Values): string {
  const forms = text.replace(/#[\w-]+$/, '').split(' | ');
  return (forms.length > 1 && Number(values.n) !== 1 ? forms[1] : forms[0]) ?? text;
}

/** The server's sentences that carry a value ("Stopped after {n} minutes."), as patterns to read the value back with. */
const patternsOf = (locale: Locale) =>
  Object.entries(FROM_SERVER[locale])
    .filter(([text]) => text.includes('{'))
    .map(([text, translated]) => ({
      names: [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1] ?? ''),
      pattern: new RegExp(`^${text.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{\w+\}/g, '(.+)')}$`),
      translated,
    }));

export interface Translate {
  (text: TextKey, values?: Values): string;
  locale: Locale;
  /** The text with its {places} kept, for `Rich` to put elements in. */
  template: (text: TextKey, values?: Values) => string;
  /** A sentence or a name the server wrote (an error, a job's step, a category): translated when it is known, as it came when not. */
  server: (text: string) => string;
}

function make(locale: Locale): Translate {
  const patterns = patternsOf(locale);
  const template = (text: TextKey, values: Values = {}) => formOf(TEXTS[locale][text] ?? text, values);
  const server = (text: string): string => {
    if (Object.hasOwn(FROM_SERVER[locale], text)) return FROM_SERVER[locale][text] ?? text;
    for (const { names, pattern, translated } of patterns) {
      const found = pattern.exec(text);
      if (found) return fill(translated, Object.fromEntries(names.map((name, index) => [name, server(found[index + 1] ?? '')])));
    }
    return text;
  };
  return Object.assign((text: TextKey, values: Values = {}) => fill(template(text, values), values), { locale, template, server });
}

const made: Record<Locale, Translate> = { en: make('en'), es: make('es'), pt: make('pt') };
export const translator = (locale: Locale): Translate => made[locale];
