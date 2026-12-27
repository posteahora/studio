// The theme "nordic": its catalogs and its files agree, and a storyboard gets no samples and no piece of the other look.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readdirSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {readLibrary} from './check.mjs';
import {checkFootageStoryboard} from './timeline.js';

const dir = join(import.meta.dirname, '../library/themes/nordic'), read = file => JSON.parse(readFileSync(join(dir, file), 'utf8'));
const {categories, variants, palettes} = read('theme.json'), looks = variants.map(v => v.id);
const problems = (overlay, variant) => checkFootageStoryboard({theme: 'nordic', variant, footage: {file: 'footage.mp4', duration: 20}, captionTrack: [{start: 0, end: 20, hide: true}], overlays: [{start: 2, end: 6, ...overlay}]}, readLibrary('nordic')).join('\n');

test('every piece and every preview the catalogs name is there, and nothing is left out', () => {
  for (const category of categories) {
    const {items, groups} = read(`${category}/catalog.json`);
    for (const item of items) {
      assert.ok(category === 'fonts' || item.description.length > 20, `${category}/${item.id}`);
      assert.ok(groups.includes(item.group), `${category}/${item.id}: group ${item.group}`);
      if (item.variant) assert.ok(looks.includes(item.variant), `${category}/${item.id}: ${item.variant}`);
      for (const file of [item.src, item.file]) if (file) assert.ok(existsSync(join(dir, category, file)), `${category}/${file}`);
    }
    const pieces = join(dir, category, 'pieces');
    if (existsSync(pieces)) assert.deepEqual(items.map(item => `${item.id}.js`).sort(), readdirSync(pieces).sort());
  }
  assert.equal(new Set(palettes.map(p => p.id)).size, 12);
  // without "opens" a full-screen piece would stand in the square the shot videos keep for charts
  for (const category of ['moments', 'd3']) for (const id of read(`${category}/catalog.json`).items.map(item => item.id).filter(id => id !== 'week')) assert.match(readFileSync(join(dir, category, `pieces/${id}.js`), 'utf8'), /^export const meta = \{.*opens: true/m, id);
});

test('a piece of the other look is refused, one for both looks is not', () => {
  const tag = {piece: 'overlays/price-tag', props: {before: '9 €', after: '5 €', note: 'hoy'}};
  assert.equal(problems(tag), '');
  assert.equal(problems(tag, 'line'), '');
  assert.match(problems({piece: 'overlays/new-price'}, null), /drawn for the look "window" and this video wears "line"/);
  assert.match(problems(tag, 'window'), /drawn for the look "line" and this video wears "window"/);
  assert.equal(problems({piece: 'moments/glass-offer', cutaway: true, props: {images: ['/projects/a/img/1.jpg']}}, 'window'), '');
});

test('a piece that shows pictures asks for as many as it needs, and for the user\'s own', () => {
  const pair = images => problems({piece: 'overlays/then-now', props: {images}}, 'window');
  assert.match(pair(['/projects/a/img/1.jpg']), /2 pictures of the user's own \(1 given\)/);
  assert.match(pair(['/projects/a/img/1.jpg', '/library/_shared/sample/places/cafe.svg']), /1 given/);
  assert.match(pair(['/projects/a/img/1.jpg', 'https://example.com/2.jpg']), /1 given/);       // the 3D scenes draw only what is in the project
  assert.equal(pair(['/projects/a/img/1.jpg', '/projects/a/img/2.jpg']), '');
});

test('a transition is told where in the frame its line or letter is, in shares of the frame', () => {
  const cut = (name, params) => checkFootageStoryboard({theme: 'nordic', footage: {file: 'footage.mp4', duration: 20}, captionTrack: [{start: 0, end: 20, hide: true}], transitions: [{name, at: 5, params}]}, readLibrary('nordic')).join('\n');
  assert.equal(cut('through_letter', {eye: [.5, .43]}), '');
  for (const eye of ['x', 5, [1, 2, 3], [.5, 4]]) assert.match(cut('through_letter', {eye}), /"params.eye" must be two numbers from 0 to 1/);
  assert.equal(cut('underline_open', {line_at: .6}), '');
  assert.match(cut('underline_open', {line_at: 1e300}), /"params.line_at" must be a number from 0 to 1/);
});
