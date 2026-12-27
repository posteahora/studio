// node --test pipeline/*.test.mjs
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {buildFootageTimeline, buildTimeline, checkFootageStoryboard} from './timeline.js';

const face = y => ({track: Array.from({length: 60}, (_, i) => [i / 10, .35, y, .3, .2, 0])});
const story = (transitions, extra = {}) => ({footage: {duration: 6}, transitions, overlays: [{piece: 'text/agenda', start: 1, end: 4, cutaway: true, props: {title: 'A'}, ...extra}]});
const props = (...a) => buildFootageTimeline(story(...a)).overlays[0].props;

test('a full screen stands open on the side where a transition is, and only there', () => {
  assert.deepEqual(props([]), {title: 'A'});
  assert.deepEqual(props([{name: 'slant_wipe', at: 1}]), {title: 'A', opened: true});
  assert.deepEqual(props([{name: 'slant_window', at: 4}]), {title: 'A', stays: true});
  assert.deepEqual(props([{name: 'plate_sweep', at: 2.5}]), {title: 'A'});
});

test('an overlay on the speaker still opens and closes by itself beside a transition', () => {
  assert.deepEqual(props([{name: 'slant_wipe', at: 1}], {cutaway: false}), {title: 'A'});
});

test('a shot with a transition into it opens with the transition', () => {
  const shot = (id, extra) => ({id, seconds: 2, candidates: [{visual: {piece: 'text/agenda', props: {title: id}}}], ...extra});
  const {shots} = buildTimeline({shots: [shot('a'), shot('b', {transition: {name: 'slant_push'}})]}, 'all', null);
  assert.deepEqual(shots.map(s => s.visual.props), [{title: 'a'}, {title: 'b', opened: true}]);
});

test('the picture parts under the chin, wherever the face is, unless the storyboard names the line', () => {
  const cut = (y, params) => buildFootageTimeline(story([{name: 'frame_cut', at: 1, params}]), [], face(y)).cuts[0].params?.cut;
  assert.ok(cut(.25) > .45 && cut(.25) < .55);
  assert.ok(cut(.4) > cut(.25));
  assert.equal(cut(.25, {cut: .7}), .7);
  assert.equal(buildFootageTimeline(story([{name: 'frame_cut', at: 1}])).cuts[0].params?.cut, undefined);      // no face: the theme's own line
  assert.ok(buildFootageTimeline(story([{name: 'bolt_crack', at: 1}]), [], face(.3)).cuts[0].params.cut >= .4);      // PosteAhora's crack finds the chin the same way
});

test('an option of the wrong kind is named before the render', () => {
  const library = {transitions: ['frame_cut', 'plate_open'], effects: new Set(['back_plate']), pieces: new Set()};
  const problems = checkFootageStoryboard({footage: {file: 'a.mp4', duration: 6}, transitions: [{name: 'frame_cut', at: 1, params: {cut: 'x'}}, {name: 'plate_open', at: 3, params: {box: [1]}}], effects: [{name: 'back_plate', at: 2, props: 'dark'}, {name: 'back_plate', at: 4, props: {top: .2}}]}, library).join('\n');
  assert.match(problems, /"params\.cut" must be a number/);
  assert.match(problems, /"params\.box" must be four numbers/);
  assert.equal(problems.match(/"props" must be an object/g)?.length, 1);
  assert.doesNotMatch(problems, /props\.top/);
});
