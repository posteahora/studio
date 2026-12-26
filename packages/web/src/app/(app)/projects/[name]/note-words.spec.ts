import { expect, it } from 'vitest';
import { translator } from '@/lib/i18n/translate';
import { noteWords, SENT_CHOICE } from './note-words';

const spanish = translator('es');

it('shows a choice sent from the storyboard in the user’s language, with their own words as written', () => {
  const note = 'Use the idea “Big number”. Colour of the words: Yellow (#ffd23f). letras más pequeñas';
  expect(noteWords(note, spanish)).toBe('Usa la idea “Big number”. Color de las palabras: Yellow (#ffd23f). letras más pequeñas');
  expect(noteWords(note, translator('en'))).toBe(note);
  expect(noteWords('Put it back as it was before.', spanish)).toBe('Vuelve a dejarlo como estaba antes.');
});

it('leaves a note the user wrote alone', () => {
  expect(noteWords('Use a bigger chart', spanish)).toBe('Use a bigger chart');
});

it('reads the colour and the words back from a sent choice', () => {
  const [, , , hex, words] = SENT_CHOICE.exec('Use the idea “Big number”. Colour of the words: Yellow (#ffd23f). smaller\nletters') ?? [];
  expect([hex, words]).toEqual(['#ffd23f', 'smaller\nletters']);
});
