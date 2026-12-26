// node --test scripts/*.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { recipeFor, spanOf, storyboardsOf } from './effect-recipe.mjs';

const { items } = JSON.parse(readFileSync(new URL('../library/quality.json', import.meta.url), 'utf8'));
const clip = { name: 'take', duration: 6, words: [{ start: 0.2 }, { start: 1.5 }, { start: 2.2 }] };

test('the item lands on the nearest word, and what is there without it moves too', () => {
  const recipe = { theme: 'minimal', base: { zooms: [{ start: 2, end: 4, scale: 1.1 }] }, add: { transitions: [{ name: 'white_dip', at: 2, seconds: 0.4 }] } };
  const made = storyboardsOf(recipe, clip);
  assert.equal(made.with.transitions[0].at, 2.2);
  assert.deepEqual([made.with.zooms[0].start, made.without.zooms[0].start], [2.2, 2.2]);
  assert.equal(made.without.transitions, undefined);
  const span = spanOf(made.with, recipe);
  assert.deepEqual([span.start.toFixed(1), span.end.toFixed(1)], ['2.0', '2.4']);
});

test('a clip that is too short is refused with the length it needs', () => {
  assert.throws(() => storyboardsOf({ theme: 'minimal', add: { overlays: [{ piece: 'overlays/stat-card', start: 1, end: 9 }] } }, clip), /needs 9 s and the clip "take" is 6 s/);
});

test('options are tried without changing the recipe', () => {
  const list = { a: { bench: { theme: 'minimal', add: { overlays: [{ piece: 'overlays/a', start: 1, end: 2, props: { size: 10, text: 'x' } }] } } } };
  assert.deepEqual(recipeFor(list, 'a', { size: 20 }).add.overlays[0].props, { size: 20, text: 'x' });
  assert.equal(list.a.bench.add.overlays[0].props.size, 10);
});

test('every recipe in the library fits a six-second clip', () => {
  for (const name of Object.keys(items).filter(name => items[name].bench)) assert.doesNotThrow(() => storyboardsOf(recipeFor(items, name), clip), name);
});
