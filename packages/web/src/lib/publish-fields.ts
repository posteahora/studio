// What the fields of the publishing screens mean, apart from anything that talks to a server.

import { postLength } from '@contentskills/api-schema';

/** By how many letters a text is too long for a network, or 0. */
export const tooLong = (text: string, account: { platform: string; longest: number }) => Math.max(0, postLength(account.platform, text) - account.longest);

/** As much of the start of a text as a network takes. */
export function shortened(text: string, account: { platform: string; longest: number }): string {
  const letters = [...text];
  let [fits, over] = [0, letters.length + 1];
  while (over - fits > 1) {
    const middle = (fits + over) >> 1;
    if (tooLong(letters.slice(0, middle).join(''), account) === 0) fits = middle;
    else over = middle;
  }
  return letters.slice(0, fits).join('');
}

/** The moment a day and a time of this computer name, or null when they name none. */
export function momentOf(day: string, time: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !/^\d{2}:\d{2}/.test(time)) return null;
  const moment = new Date(`${day}T${time}`);
  return Number.isNaN(moment.getTime()) ? null : moment;
}
/** Tomorrow at half past six in the evening, as the two fields take it. */
export function tomorrowEvening(now = new Date()): { day: string; time: string } {
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const two = (value: number) => String(value).padStart(2, '0');
  return { day: `${next.getFullYear()}-${two(next.getMonth() + 1)}-${two(next.getDate())}`, time: '18:30' };
}
