// The looks of a theme ("variant" in the storyboard, library/_shared/variant.js): what the check asks, and that a picture drawn in one look is never taken for another.
import assert from 'node:assert/strict';
import {existsSync, readdirSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import test from 'node:test';
import {paletteOf} from '../library/_shared/palette.js';
import {variantOf} from '../library/_shared/variant.js';
import {footageFrameKeys} from './cache.mjs';
import {problemsOf, root} from './check.mjs';
import {buildFootageTimeline} from './timeline.js';

const dir = join(root, 'library/themes/posteahora-launch'), theme = JSON.parse(readFileSync(join(dir, 'theme.json'), 'utf8'));
const scene = {piece: 'moments/chat-result', start: 2, end: 5, cutaway: true, props: {chat: 'Codex', ask: 'Edita mi clip', title: 'Listo', label: 'tu video'}};
const video = more => ({theme: 'posteahora-launch', footage: {file: 'footage.mp4', duration: 20}, overlays: [scene], captionTrack: [{start: 2, end: 5, hide: true}], ...more});

test('a video may name a look of its theme, and wears the first one without', () => {
  assert.deepEqual(problemsOf(video()), []);
  for (const {id} of theme.variants) assert.deepEqual(problemsOf(video({variant: id})), [], id);
  assert.match(problemsOf(video({variant: 'neon'})).join(), /"neon" does not exist in posteahora-launch.*talk, bolt, ui, cutout/);
  assert.match(problemsOf(video({theme: 'modern', variant: 'talk'})).join(), /one look.*Remove "variant"/);
  assert.equal(variantOf(undefined, theme.variants), 'talk'); assert.equal(variantOf('ui', theme.variants), 'ui'); assert.equal(variantOf('ui', undefined), null);
});

test('captions of another look are refused, with the ones that fit', () => {
  const said = more => problemsOf(video(more)).join();
  assert.equal(said({captions: 'replies'}), ''); assert.equal(said({variant: 'bolt', captions: 'joint'}), '');
  assert.match(said({captions: 'joint'}), /belong to the look "bolt".*wears "talk".*replies/);
  assert.match(said({captions: 'replies', captionTrack: [{start: 2, end: 5, hide: true}, {start: 6, end: 8, style: 'pen'}]}), /"pen" belong to the look "cutout"/);
});

test('a transition made for another look is refused, with the one for the same pair of pictures', () => {
  const said = more => problemsOf(video({transitions: [{name: 'bubble_open', at: 2, seconds: .6}], ...more})).filter(p => /\blook\b/.test(p)).join();
  assert.equal(said({}), '');
  assert.match(said({variant: 'ui'}), /transitions: "bubble_open" belongs to the look "talk".*wears "ui"\. Use "layer_drag" instead/);
  assert.equal(said({variant: 'ui', transitions: [{name: 'soft_zoom', at: 2}]}), '');      // the soft cuts go with every look
});

test('every transition of a look has its shader, its preview, and its three counterparts', () => {
  const {items} = JSON.parse(readFileSync(join(dir, 'transitions/catalog.json'), 'utf8')), code = readFileSync(join(dir, 'transitions/theme_transitions.py'), 'utf8');
  const own = items.filter(item => item.variant);
  for (const {id, src} of own) { assert.ok(code.includes(`PIXEL['${id}']`), id); assert.ok(existsSync(join(dir, 'transitions', src)), src); }
  for (const group of new Set(own.map(item => item.group))) assert.deepEqual(own.filter(item => item.group === group).map(item => item.variant), theme.variants.map(v => v.id), group);
});

test('a frame drawn in one look is not used for another', async () => {
  const keys = async variant => { const storyboard = video({variant}); return (await footageFrameKeys('none', storyboard, buildFootageTimeline(storyboard, []), {scale: 1, frames: 100, words: []})).keys[90]; };
  assert.notEqual(await keys('talk'), await keys('ui'));
  assert.equal(await keys('ui'), await keys('ui'));
});

test('an overlay that shows the user\'s pictures is refused without them', () => {
  const said = props => problemsOf(video({overlays: [{piece: 'overlays/before-after', start: 2, end: 5, props}]})).join();
  assert.match(said({}), /"images", 2 pictures of the user's own \(0 given\)/);
  assert.match(said({images: ['/projects/v/old.jpg', 'new.jpg']}), /\(1 given\)/);
  assert.doesNotMatch(said({images: ['/projects/v/old.jpg', '/projects/v/new.jpg']}), /pictures of the user's own/);
});

test('a diagram is refused while it would show the library\'s sample figures', () => {
  const said = (props, variant) => problemsOf(video({...(variant ? {variant} : {}), overlays: [{piece: 'd3/rise', start: 2, end: 5, cutaway: true, props}]})).join();
  assert.match(said({title: ['Orders', '']}), /write "names", "values" in its props/);
  assert.match(said({names: ['May', 'June'], values: ['4', '9']}, 'bolt'), /write "labels" in its props/);
  assert.doesNotMatch(said({names: ['May', 'June'], values: ['4', '9']}), /sample figures/);
});

test('a 3D scene is refused with the library\'s pictures or sample words, and says what the look needs', () => {
  const items = [{src: '/projects/v/1.jpg'}], said = (piece, props, variant) => problemsOf(video({variant, overlays: [{piece: `three/${piece}`, start: 2, end: 5.5, cutaway: true, props}]})).join();
  assert.match(said('many-reels', {title: 'A month'}, 'bolt'), /it has no "items"/);
  assert.match(said('many-reels', {items}, 'bolt'), /write "title" in its props/); assert.match(said('many-reels', {items}, 'talk'), /write "asks" in its props/);
  assert.doesNotMatch(said('many-reels', {items}, 'ui'), /sample/); assert.match(said('every-network', {items, title: 'Everywhere'}, 'cutout'), /write "days", "week"/);
});

test('a scene that edits the shot needs the words of the video, those of its look', () => {
  const said = (piece, props, variant) => problemsOf(video({variant, overlays: [{piece: `moments/${piece}`, start: 2, end: 6, cutaway: true, props}]})).join(), lines = ['uno', 'dos', 'tres'];
  assert.match(said('one-ask', {ask: 'Edita mi clip'}, 'bolt'), /write "title", "lines"/); assert.deepEqual(said('one-ask', {ask: 'Edita mi clip', title: 'Tres errores', lines}, 'bolt'), '');
  assert.match(said('look-pick', {names: ['Rayo'], lines}, 'ui'), /write "button"/); assert.equal(said('look-pick', {names: ['Rayo'], lines}, 'bolt'), '');
});

test('a colour set may put every screen on one ground', () => {
  assert.equal(paletteOf('night', theme.palettes).ground, 'dark'); assert.equal('ground' in paletteOf('brand', theme.palettes), false);
});

test('every scene of the theme has its file, and is drawn in every look', () => {
  for (const category of ['moments', 'text', 'overlays', 'd3', 'three']) {
    const ids = JSON.parse(readFileSync(join(dir, category, 'catalog.json'), 'utf8')).items.map(item => item.id).sort();
    assert.deepEqual(readdirSync(join(dir, category, 'pieces')).map(file => file.replace('.js', '')).sort(), ids);
    // without "opens" a full-screen diagram would stand in the square the shot videos keep for charts
    if (category === 'd3') for (const id of ids) assert.match(readFileSync(join(dir, category, `pieces/${id}.js`), 'utf8'), /^export const meta = \{.*opens: true/m, id);
    for (const id of ids) for (const variant of theme.variants) assert.match(readFileSync(join(dir, category, `pieces/${id}.js`), 'utf8'), new RegExp(`^  ${variant.id}: \\{`, 'm'), `${id}: ${variant.id}`);
  }
});
