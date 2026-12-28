// The theme "game": its catalogs and its files agree, every piece draws in every look, and a storyboard gets no samples.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readdirSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {problemsOf, readLibrary} from './check.mjs';
import {checkFootageStoryboard} from './timeline.js';

const dir = join(import.meta.dirname, '../library/themes/game'), text = file => readFileSync(join(dir, file), 'utf8'), read = file => JSON.parse(text(file));
const {categories, variants, palettes, pieceFonts} = read('theme.json'), looks = variants.map(v => v.id);
const problems = (more, variant) => checkFootageStoryboard({theme: 'game', variant, footage: {file: 'footage.mp4', duration: 20}, captionTrack: [{start: 0, end: 20, hide: true}], ...more}, readLibrary('game')).join('\n');
const over = (overlay, variant) => problems({overlays: [{start: 2, end: 6, ...overlay}]}, variant);

test('every piece, font and preview the catalogs name is there, and nothing is left out', () => {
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
  const families = new Set(read('fonts/catalog.json').items.map(item => item.family));
  for (const font of pieceFonts) assert.ok(families.has(font.replace(/^\d+ 20px /, '').replaceAll('"', '')), font);
});

test('what a catalog says of a piece is what the piece says of itself', () => {
  for (const category of ['text', 'moments', 'overlays', 'd3', 'three']) for (const item of read(`${category}/catalog.json`).items) {
    const meta = text(`${category}/pieces/${item.id}.js`).match(/^export const meta = \{.*\};/m)[0], says = key => meta.includes(`${key}: true`);
    assert.equal(Number(meta.match(/duration: ([\d.]+)/)[1]), item.seconds, item.id);
    assert.equal(!item.cutaway, says('over'), `${item.id}: a piece laid over the speaker is no cutaway`);
    // without "opens" a full-screen piece would stand in the square the shot videos keep for charts
    if (item.cutaway && category !== 'text') assert.ok(says('opens'), `${item.id}: opens`);
    assert.equal(item.group === 'Round the speaker', says('wraps'), `${item.id}: wraps`);
  }
});

test('the pieces go with every look; captions and transitions belong to one', () => {
  for (const look of [undefined, ...looks]) assert.equal(over({piece: 'overlays/score', props: {value: '+38', label: 'clientes'}}, look), '', look);
  const said = more => problemsOf({theme: 'game', footage: {file: 'footage.mp4', duration: 20}, ...more}).filter(p => /\blook\b/.test(p)).join();
  assert.equal(said({variant: 'mobile', captions: 'bounce', transitions: [{name: 'stripes', at: 5, seconds: .7}]}), '');
  assert.match(said({variant: 'arcade', transitions: [{name: 'stripes', at: 5, seconds: .7}]}), /"stripes" belongs to the look "mobile".*wears "arcade"/);
  assert.match(said({variant: 'world', captions: 'speech'}), /look "quest".*wears "world"/);
  for (const look of looks) assert.ok(read('transitions/catalog.json').items.filter(item => item.variant === look).length >= 4, look);
});

test('a piece that shows pictures asks for as many as it needs, and for the user\'s own', () => {
  const pair = images => over({piece: 'moments/upgrade', cutaway: true, props: {images}});
  assert.match(pair(['/projects/a/img/1.jpg']), /2 pictures of the user's own \(1 given\)/);
  assert.match(pair(['/projects/a/img/1.jpg', '/library/_shared/sample/places/cafe.svg']), /1 given/);
  assert.equal(pair(['/projects/a/img/1.jpg', '/projects/a/img/2.jpg']), '');
});
