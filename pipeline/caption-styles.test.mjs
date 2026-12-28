// The caption styles every theme shares (library/_shared/captions): the list an agent chooses from and the code that draws them agree.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {register} from 'node:module';
import {pathToFileURL} from 'node:url';
import {styles, FONTS} from '../library/_shared/captions/styles.js';
import {shadesOf} from '../library/_shared/palette.js';
import {buildFootageTimeline, checkFootageStoryboard} from './timeline.js';

const library = join(import.meta.dirname, '../library');
const catalog = JSON.parse(readFileSync(join(library, '_shared/captions/catalog.json'), 'utf8'));
// A theme's file names the engine by its address on the server.
register('data:text/javascript,' + encodeURIComponent(`export const resolve = (s, c, next) => next(s.startsWith('/library/') ? ${JSON.stringify(pathToFileURL(join(library, '..')).href)} + s : s, c);`));
const {styles: cutline} = await import('../library/themes/modern/captions/styles.js');
const {styles: launch} = await import('../library/themes/posteahora-launch/captions/styles.js');
const {styles: nordic} = await import('../library/themes/nordic/captions/styles.js');
const {styles: game} = await import('../library/themes/game/captions/styles.js');
const own = [...cutline, ...launch, ...nordic, ...game].filter(style => style.palette);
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
  for (const style of [...styles, ...own]) for (const count of [1, 2, 3, 5]) for (const emph of [-1, 0, count - 1]) {
    const words = WORDS.slice(0, count).map((word, i) => ({...word, emph: i === emph ? 1 : 0}));
    const phrase = {words, start: 0, end: words.at(-1).end};
    for (const t of [-.05, 0, .1, .7, phrase.end, phrase.end + .3]) {
      const html = style.render(phrase, t);
      assert.doesNotMatch(html, /NaN|undefined|Infinity/, `${style.id}, ${count} words at ${t}`);
      assert.doesNotMatch(html, /<b>(?=\s|<\/)/, `${style.id}: a spoken "<b>" became markup`);
    }
  }
});

test('the styles in the colours of the video name only shades there are', () => {
  assert.equal(own.length, 14 + 16 + 12 + 15);
  const words = WORDS.slice(0, 3).map(word => ({...word, label: '<script>'}));
  for (const style of own) {
    const drawn = style.css + [0, .5, 1.4].map(t => style.render({words, start: 0, end: 1.2}, t)).join('');
    for (const [, name] of drawn.matchAll(/var\(--c-(\w+)/g)) assert.ok(name in shadesOf(style.palette), `${style.id}: ${name}`);
    assert.doesNotMatch(drawn, /<script>/, `${style.id}: a label became markup`);
  }
});

test('a theme with several looks has captions for each, and the catalog says whose they are', () => {
  for (const [theme, styles, each] of [['posteahora-launch', launch, 4], ['nordic', nordic, 6], ['game', game, 3]]) {
    const read = file => JSON.parse(readFileSync(join(library, 'themes', theme, file), 'utf8'));
    const {variants} = read('theme.json'), {items} = read('captions/catalog.json');
    for (const {id} of variants) assert.equal(items.filter(item => item.variant === id).length, each, `${theme}: ${id}`);
    assert.deepEqual(items.filter(item => item.variant).map(item => item.id).sort(), styles.filter(style => style.palette).map(style => style.id).sort());
    for (const item of items.filter(item => item.variant)) assert.equal(!!item.backed, !!styles.find(style => style.id === item.id).backed, `${theme}/${item.id}: backed`);
  }
});

test('"label" on a caption-track entry goes to the words spoken in it, and starts a phrase of its own', () => {
  const storyboard = track => ({footage: {file: 'a.mp4', duration: 4}, captionTrack: track});
  const words = WORDS.map(({text, start, end}) => ({text, start, end}));
  const {words: marked} = buildFootageTimeline(storyboard([{start: .7, end: 1.5, style: 'label', label: ' Step 1 '}]), words);
  assert.deepEqual(marked.map(word => word.label), [undefined, undefined, 'Step 1', 'Step 1', undefined]);
  assert.deepEqual(marked.map(word => !!word.breakBefore), [false, false, true, false, true]);
  const library = {pieces: new Set(), captions: new Set(['label']), effects: new Set(), transitions: new Set()};
  const said = label => checkFootageStoryboard(storyboard([{start: 0, end: 1, style: 'label', label}]), library).filter(problem => problem.includes('"label"'));
  assert.deepEqual(said('Step 1'), []);
  assert.equal(said('A label that is far too long for its plate').length, 1);
  assert.equal(said(7).length, 1);
});
