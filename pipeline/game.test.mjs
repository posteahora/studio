// The theme "game": every piece draws in every look, and a storyboard gets no samples. Its files: whole-themes.test.mjs.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {problemsOf, readLibrary} from './check.mjs';
import {checkFootageStoryboard} from './timeline.js';

const dir = join(import.meta.dirname, '../library/themes/game'), read = file => JSON.parse(readFileSync(join(dir, file), 'utf8'));
const {variants} = read('theme.json'), looks = variants.map(v => v.id);
const problems = (more, variant) => checkFootageStoryboard({theme: 'game', variant, footage: {file: 'footage.mp4', duration: 20}, captionTrack: [{start: 0, end: 20, hide: true}], ...more}, readLibrary('game')).join('\n');
const over = (overlay, variant) => problems({overlays: [{start: 2, end: 6, ...overlay}]}, variant);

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
