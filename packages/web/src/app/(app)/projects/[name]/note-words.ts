import type { Translate } from '@/lib/i18n/translate';

/** A choice as `useChoices` (scene-choices.tsx) sends it to the agent: the idea, the colour of its words, and the user's own words. */
export const SENT_CHOICE = /^(?:Use the idea “(.*?)”\.|Put it back as it was before\.)(?: Colour of the words: (.*?) \((#[0-9a-fA-F]{6})\)\.)? ?([\s\S]*)$/;

/**
 * What a note says, to show it. The notes the studio writes itself (a choice sent from the storyboard, a part to cut) are
 * kept in English, which is what the agent and this page read back; what the user wrote is shown as it is.
 */
export function noteWords(note: string, t: Translate): string {
  if (note === 'Remove this part' || note === 'Looks good' || note === 'Keep the new one') return t(note);
  const sent = SENT_CHOICE.exec(note);
  if (!sent) return note;
  const [, idea, colour, hex, words] = sent;
  return [idea === undefined ? t('Put it back as it was before.') : t('Use the idea “{idea}”.', { idea }), hex && t('Colour of the words: {colour} ({hex}).', { colour, hex }), words].filter(Boolean).join(' ');
}
