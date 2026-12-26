import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { es, esServer } from './es';
import { pickLocale } from './locale';
import { pt, ptServer } from './pt';
import { translator } from './translate';

const places = (text: string) => [...new Set(text.match(/\{\w+\}/g))].sort();
const forms = (text: string) => text.split(' | ').length;

describe.each([
  ['Spanish', { ...es, ...esServer }],
  ['Portuguese', { ...pt, ...ptServer }],
])('%s', (_, texts: Record<string, string>) => {
  it('says something for every text', () => {
    expect(Object.entries(texts).filter(([, text]) => !text.trim())).toEqual([]);
  });

  it('keeps the values and the number forms of the English', () => {
    const broken = Object.entries(texts).filter(([key, text]) => places(key).join() !== places(text).join() || forms(key) !== forms(text));
    expect(broken).toEqual([]);
  });

  it('puts every value in each number form', () => {
    const broken = Object.entries(texts).filter(([, text]) => new Set(text.split(' | ').map((form) => places(form).join())).size > 1);
    expect(broken).toEqual([]);
  });
});

it('has no text that nothing shows any more', () => {
  const root = join(import.meta.dirname, '../..');
  const sources = readdirSync(root, { recursive: true, encoding: 'utf8' })
    .filter((file) => /\.tsx?$/.test(file) && !file.includes('i18n'))
    .map((file) => readFileSync(join(root, file), 'utf8'))
    .join('\n');
  expect(Object.keys(es).filter((key) => !sources.includes(`'${key}'`) && !sources.includes(`"${key}"`))).toEqual([]);
});

describe('t', () => {
  const spanish = translator('es');

  it('picks the number form and puts the values in', () => {
    expect(spanish('{n} note to do | {n} notes to do', { n: 1 })).toBe('1 nota pendiente');
    expect(spanish('{n} note to do | {n} notes to do', { n: 3 })).toBe('3 notas pendientes');
    expect(translator('en')('{n} note to do | {n} notes to do', { n: 0 })).toBe('0 notes to do');
  });

  it('does not read a value as part of the text', () => {
    expect(spanish('Publish “{title}”', { title: 'a | b {title} #tag' })).toBe('Publicar “a | b {title} #tag”');
  });

  it('hides what only tells two English texts apart', () => {
    expect(translator('en')('Working#now')).toBe('Working');
    expect(spanish('Working#now')).not.toBe(spanish('Working'));
  });

  it('knows the server’s sentences, also with a value in them, and leaves the rest as it came', () => {
    expect(spanish.server('Reading your notes')).toBe('Leyendo tus notas');
    expect(spanish.server('You can keep up to 200 themes. Delete one first.')).toBe('Puedes tener hasta 200 temas. Elimina uno primero.');
    expect(spanish.server('Reading your notes: the studio said no, Claude is fixing it')).toBe('Leyendo tus notas: el estudio no lo aceptó, Claude lo está corrigiendo');
    expect(spanish.server('constructor')).toBe('constructor');
    expect(translator('en').server('Reading your notes')).toBe('Reading your notes');
  });
});

describe('pickLocale', () => {
  it.each([
    [undefined, 'pt-BR,pt;q=0.9,en;q=0.8', 'pt'],
    [undefined, 'en;q=0.5, es-AR;q=0.9', 'es'],
    [undefined, 'ru-RU,ru;q=0.9,es;q=0.4,en;q=0.3', 'es'],
    [undefined, 'de-DE,de;q=0.9', 'en'],
    [undefined, null, 'en'],
    ['en', 'es', 'en'],
    ['../x', 'es', 'es'],
  ])('choice %s, browser %s: %s', (chosen, browser, locale) => {
    expect(pickLocale(chosen, browser)).toBe(locale);
  });
});
