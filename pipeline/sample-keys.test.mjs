import assert from 'node:assert/strict';
import test from 'node:test';
import {sampleKeys} from './sample-keys.mjs';

test('finds the sample words and figures of a piece, not its style', () => {
  const source = `export const meta = {duration: 6};
export const defaults = {title: 'Weekly, views: all', unit: "It's", clear: false, tones: ['steel', 'teal'], // a note: x
  items: [{label: 'W1', value: 12}, {label: 'W2', value: 18}], note: '', points: [], handle: '{me.handle}'};
export function mount() { const value = 3; }`;
  assert.deepEqual(sampleKeys(source), ['title', 'unit', 'items']);
  assert.deepEqual(sampleKeys('export function mount() {}'), []);
});

test('a piece that says all its words are the video\'s own names every one of them', () => {
  const source = `export const meta = {duration: 4, live: true, says: true};
export const defaults = {images: [], name: 'Clara', from: 8, ground: 'soft', way: 'up'};`;
  assert.deepEqual(sampleKeys(source), ['name', 'from']);
  assert.deepEqual(sampleKeys(source.replace(', says: true', '')), []);
});
