import type { Metadata } from 'next';
import { cookies, headers } from 'next/headers';
import { LOCALE_COOKIE, pickLocale } from './locale';
import { translator, type TextKey } from './translate';

/** The language of this request: the one the user chose, else their browser's. */
export const requestLocale = async () => pickLocale((await cookies()).get(LOCALE_COOKIE)?.value, (await headers()).get('accept-language'));

/** A page's title in the user's language: `export const generateMetadata = () => pageTitle('Settings')`. */
export const pageTitle = async (title: TextKey): Promise<Metadata> => ({ title: translator(await requestLocale())(title) });
