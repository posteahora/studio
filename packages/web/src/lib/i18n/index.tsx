'use client';

import { createContext, Fragment, useContext, type ReactNode } from 'react';
import type { Locale } from './locale';
import { translator, type TextKey, type Translate, type Values } from './translate';

export type { Locale } from './locale';
export type { TextKey, Translate } from './translate';

const Language = createContext<Locale>('en');

export function LanguageProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <Language.Provider value={locale}>{children}</Language.Provider>;
}

/** The interface's texts in the user's language: `t('Make the video')`. Pass it on to the helpers that write text. */
export const useT = (): Translate => translator(useContext(Language));

/** A text with elements in it (a link, a button): `<Rich text="Open {link} and press “+”." link={<a …/>} />`. */
export function Rich({ text, values, ...elements }: { text: TextKey; values?: Values } & Record<string, ReactNode | Values>) {
  const t = useT();
  return t
    .template(text, values)
    .split(/(\{\w+\})/)
    .map((part, index) => {
      const name = /^\{(\w+)\}$/.exec(part)?.[1];
      return <Fragment key={index}>{name === undefined ? part : name in elements ? (elements[name] as ReactNode) : String(values?.[name] ?? '')}</Fragment>;
    });
}
