// The themes made whole, with every kind of block of their own: catalogs and files agree, and a look has enough of its own.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readdirSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {problemsOf} from './check.mjs';

const THEMES = ['game', 'inked', 'manga', 'magazine', 'notes', 'report', 'planner', 'label', 'cover', 'signs', 'drive', 'pocket', 'spell', 'winter', 'grit', 'cutout', 'press', 'days', 'archive', 'signal', 'gloss', 'lesson', 'midnight'];

for (const theme of THEMES) {
  const dir = join(import.meta.dirname, '../library/themes', theme), text = file => readFileSync(join(dir, file), 'utf8'), read = file => JSON.parse(text(file));
  const {categories, variants = [], palettes, pieceFonts} = read('theme.json'), looks = variants.map(v => v.id);

  test(`${theme}: every piece, font and preview the catalogs name is there, and nothing is left out`, () => {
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

  test(`${theme}: what a catalog says of a piece is what the piece says of itself`, () => {
    for (const category of ['text', 'moments', 'overlays', 'd3', 'three']) for (const item of read(`${category}/catalog.json`).items) {
      const meta = text(`${category}/pieces/${item.id}.js`).match(/^export const meta = \{.*\};/m)[0], says = key => meta.includes(`${key}: true`);
      assert.equal(Number(meta.match(/duration: ([\d.]+)/)[1]), item.seconds, item.id);
      assert.equal(!item.cutaway, says('over'), `${item.id}: a piece laid over the speaker is no cutaway`);
      // without "opens" a full-screen piece would stand in the square the shot videos keep for charts
      if (item.cutaway && category !== 'text') assert.ok(says('opens'), `${item.id}: opens`);
      assert.equal(item.group === 'Round the speaker', says('wraps'), `${item.id}: wraps`);
    }
  });

  test(`${theme}: each look has captions and transitions of its own, and wears no other's`, () => {
    const styles = read('captions/catalog.json').items, cuts = read('transitions/catalog.json').items;
    const said = more => problemsOf({theme, footage: {file: 'footage.mp4', duration: 20}, ...more}).filter(p => /\blook\b/.test(p)).join('\n');
    for (const look of looks.length ? looks : [undefined]) {
      const mine = list => list.filter(item => !item.variant || item.variant === look), others = list => list.filter(item => item.variant && item.variant !== look);
      assert.ok(mine(styles).length >= 3 && mine(cuts).length >= 4, look);
      for (const item of mine(styles)) assert.equal(said({variant: look, captions: item.id}), '', item.id);
      for (const item of mine(cuts)) assert.equal(said({variant: look, transitions: [{name: item.id, at: 5, seconds: item.seconds}]}), '', item.id);
      for (const item of others(styles)) assert.match(said({variant: look, captions: item.id}), new RegExp(`look "${item.variant}"`), item.id);
      for (const item of others(cuts)) assert.match(said({variant: look, transitions: [{name: item.id, at: 5, seconds: item.seconds}]}), new RegExp(`look "${item.variant}"`), item.id);
    }
  });
}
