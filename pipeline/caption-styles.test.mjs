// The caption styles every theme shares (library/_shared/captions): the list an agent chooses from and the code that draws them agree.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {styles, FONTS} from '../library/_shared/captions/styles.js';

const library = join(import.meta.dirname, '../library');
const catalog = JSON.parse(readFileSync(join(library, '_shared/captions/catalog.json'), 'utf8'));
const WORDS = ['One', 'extraordinary', 'price', 'is', '<b>'].map((text, i) => ({text, start: i * .4, end: i * .4 + .35, emph: 0, i}));

test('the catalog lists the styles that exist, with the right font', () => {
  assert.deepEqual(catalog.items.map(item => item.id).sort(), styles.map(style => style.id).sort());
  for (const item of catalog.items) {
    const style = styles.find(style => style.id === item.id);
    assert.equal(item.font, style.font, item.id);
    assert.equal(!!item.shade, !!style.shade, `${item.id}: shade`);
    assert.ok(catalog.groups.includes(item.group), `${item.id}: group`);
  }
});

test('every font a style draws with is in the library', () => {
  for (const style of styles) for (const family of style.fonts ?? [style.font]) {
    assert.ok(FONTS[family], `${style.id}: ${family}`);
    assert.ok(existsSync(join(library, 'themes', FONTS[family][0])), FONTS[family][0]);
  }
});

test('every style draws a phrase at every moment of it, whatever the words', () => {
  for (const style of styles) for (const count of [1, 2, 3, 5]) for (const emph of [-1, 0, count - 1]) {
    const words = WORDS.slice(0, count).map((word, i) => ({...word, emph: i === emph ? 1 : 0}));
    const phrase = {words, start: 0, end: words.at(-1).end};
    for (const t of [-.05, 0, .1, .7, phrase.end, phrase.end + .3]) {
      const html = style.render(phrase, t);
      assert.doesNotMatch(html, /NaN|undefined|Infinity/, `${style.id}, ${count} words at ${t}`);
      assert.doesNotMatch(html, /<b>(?=\s|<\/)/, `${style.id}: a spoken "<b>" became markup`);
    }
  }
});
