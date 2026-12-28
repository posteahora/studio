// Scenes with the person's own video (library/_shared/common/moments): what the check asks of them, and which frames of the
// shot are taken for them before the graphics are drawn.
import assert from 'node:assert/strict';
import {readdirSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import test from 'node:test';
import {problemsOf, root} from './check.mjs';
import {shotPlan} from './shots.mjs';
import {buildFootageTimeline} from './timeline.js';

const scene = (piece, start, end, more = {}) => ({piece: `moments/${piece}`, start, end, cutaway: true, props: {title: 'STOP', sub: 'coach'}, ...more});
const video = (overlays, more = {}) => ({theme: 'modern', footage: {file: 'footage.mp4', duration: 20}, overlays, ...more});
const found = storyboard => problemsOf(storyboard).filter(p => p.includes('moment'));

test('a scene that fills the frame for a few seconds passes, in a theme other than the one it was drawn in too', () => {
  for (const theme of ['modern', 'comic']) assert.deepEqual(problemsOf({...video([scene('word-cut', 2, 5)]), theme}), []);
});

test('a scene is the whole picture, 2.4 to 8 seconds, one at a time', () => {
  assert.match(found(video([scene('word-cut', 2, 5, {cutaway: undefined})])).join(), /"cutaway": true/);
  assert.match(found(video([scene('word-cut', 2, 5, {behind: 'person'})])).join(), /no "region", "behind"/);
  assert.match(found(video([scene('word-cut', 2, 3.5)])).join(), /2\.4 to 8 seconds .* this one 1\.5 s/);
  assert.match(found(video([scene('word-cut', 2, 11)])).join(), /this one 9 s/);
  assert.match(found(video([scene('word-cut', 2, 5), scene('freeze-name', 4, 8)])).join(), /plays at the same time/);
});

test('captions have to be hidden under a scene, for the whole of it', () => {
  const said = track => found(video([scene('word-cut', 2, 5)], {captions: 'two-plates', captionTrack: track})).join();
  assert.match(said([]), /"captionTrack"/);
  assert.match(said([{start: 2, end: 3.5, hide: true}]), /"captionTrack"/);
  assert.equal(said([{start: 2, end: 5, hide: true}]), '');
});

test('app screens that follow one another on a cut may be short or stand long, and carry captions where the storyboard says so', () => {
  const bare = found(video([scene('watch-next', 2, 3, {theme: 'ui/apps', props: {joined: [true, true]}})], {captions: 'clean'})).join();
  assert.match(bare, /"captionTrack"/);
  const said = (end, more) => found(video([scene('watch-next', 2, end, {theme: 'ui/apps', props: {joined: [true, true]}, ...more})], {captions: 'clean', captionsOnGraphics: true})).join();
  assert.equal(said(3), ''); assert.equal(said(15), '');
  assert.match(said(2.5), /0\.8 to 20 seconds, this one 0\.5 s/);
  assert.match(said(3, {props: {}}), /2\.4 to 8 seconds/); assert.match(said(6, {props: {}}), /"captionTrack"/);
});

test('the shot is taken for the frames of the scenes only, with the person cut out where the piece asks for it', () => {
  const plan = storyboard => shotPlan(buildFootageTimeline(storyboard), storyboard);
  assert.equal(plan(video([])), null);
  const {needs} = plan(video([scene('feed', 2, 6), scene('word-cut', 8, 11)]));
  assert.deepEqual(needs(59), []); assert.deepEqual(needs(180), []);
  assert.deepEqual(needs(60), [{frame: 60, person: false}]);
  assert.deepEqual(needs(250), [{frame: 250, person: true}]);
});

test('a scene that stops the picture also needs the frame it stops on, all the way through', () => {
  const at = props => { const s = video([scene('freeze-name', 2, 6, {props})]); return shotPlan(buildFootageTimeline(s), s).needs(100).map(n => n.frame); };
  assert.deepEqual(at({title: 'ANA', sub: 'coach'}), [100, 82]);
  assert.deepEqual(at({title: 'ANA', sub: 'coach', times: [1]}), [100, 90]);
});

test('a scene can hold several frames: some on their words, some always the same', () => {
  const at = (piece, props) => { const s = {...video([scene(piece, 2, 6, {props})]), theme: 'nordic'}; return shotPlan(buildFootageTimeline(s), s).needs(100).map(n => n.frame); };
  assert.deepEqual(at('snapshots', {}), [100, 78, 105, 132]);
  assert.deepEqual(at('snapshots', {times: [1, 1.5]}), [100, 90, 105, 132]);
  assert.deepEqual(at('self-talk', {times: [0.5, 2]}), [100, 75, 120, 63]);
});

test('every scene in the catalog has its file, and every file is in the catalog', () => {
  for (const name of ['library/_shared/common/moments', 'library/ui/apps/moments']) {
    const dir = join(root, name), ids = JSON.parse(readFileSync(join(dir, 'catalog.json'), 'utf8')).items.map(i => i.id).sort();
    assert.deepEqual(readdirSync(join(dir, 'pieces')).filter(f => !f.startsWith('_')).map(f => f.replace('.js', '')).sort(), ids);
  }
});
