// node --test pipeline/*.test.mjs
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {faceInFrame, headCut, headOf, LAYOUT_PRESETS, panesAt, zoomAt} from './timeline.js';

const W = 1080, H = 1920;
/** A face 0.3 wide whose middle is at x, with the small shake a tracker leaves. */
const track = x => Array.from({length: 60}, (_, i) => [i / 10, x - .15 + (i % 2 ? .004 : -.004), .3, .3, .2, 0]);
const story = (...zooms) => ({footage: {duration: 6}, zooms});
const middle = (sb, tr, t) => { const f = faceInFrame(sb, tr, t); return f.x + f.w / 2; };
const covers = (sb, tr, t) => { const {tx, ty, s} = panesAt(sb, tr, t).panes[0]; return tx <= 1e-6 && ty <= 1e-6 && tx + W * s >= W - 1e-6 && ty + H * s >= H - 1e-6; };

test('a push-in brings a face a little off the middle to the middle', () => {
  const sb = story({start: 1, end: 5, scale: 1.15, ramp: .5});
  assert.ok(Math.abs(middle(sb, track(.54), 3) - .5) < .01);
  assert.ok(Math.abs(middle(sb, track(.46), 3) - .5) < .01);
});

test('a face far to the side goes as near the middle as the footage reaches, on every frame', () => {
  const sb = story({start: 1, end: 5, scale: 1.15, ramp: .5}), tr = track(.7);
  assert.ok(middle(sb, tr, 3) < .67);
  for (let t = 0; t < 6; t += 1 / 30) assert.ok(covers(sb, tr, t), `an edge of the footage shows at ${t}`);
});

test('the camera glides there and then holds still', () => {
  const sb = story({start: 1, end: 5, scale: 1.15, ramp: .5}), tr = track(.6);
  const left = t => panesAt(sb, tr, t).panes[0].tx;
  for (let t = 1; t < 1.5; t += 1 / 30) assert.ok(left(t + 1 / 30) <= left(t) + 1e-6);
  assert.ok(Math.abs(left(2) - left(2.1)) < 1e-6);
});

test('two zooms that overlap hand over without a jump', () => {
  const sb = story({start: 1, end: 3, scale: 1.12, ramp: .4}, {start: 2.5, end: 5, scale: 1.2, ramp: .4}), tr = track(.4).map(s => [s[0], s[1] + s[0] * .03, ...s.slice(2)]);
  for (let t = 2.4; t < 3.2; t += 1 / 30) assert.ok(Math.abs(panesAt(sb, tr, t + 1 / 30).panes[0].tx - panesAt(sb, tr, t).panes[0].tx) < 40);
});

test('in a window that already keeps the face at a place of its own, a zoom does not pull it away', () => {
  const layouts = [{at: 0, to: 'top', ramp: 0}], tr = track(.6), zoom = {start: 1, end: 5, scale: 1.4, ramp: 0};
  assert.equal(zoomAt(story(), tr, 2).scale, 1);
  assert.ok(Math.abs(middle({...story(zoom), layouts}, tr, 3) - .5) < .01);
});

test('every window shows the whole head, however far the zoom goes', () => {
  // a close-up as phones take it: the face box is a third of the frame's height
  const tr = Array.from({length: 60}, (_, i) => [i / 10, .32, .3, .39, .32, 0]);
  for (const to of Object.keys(LAYOUT_PRESETS)) for (const scale of [1.01, 1.2, 1.6]) {
    const sb = {...story({start: 0, end: 6, scale, ramp: 0}), layouts: [{at: 0, to, ramp: 0}]};
    assert.equal(headCut(sb, tr, 3), 0, `${to} at zoom ${scale} cuts the head`);
  }
});

test('the leaning window shows the shoulders too, and a window too low for a head is found', () => {
  const tr = Array.from({length: 60}, (_, i) => [i / 10, .32, .3, .39, .32, 0]), at = over => ({...story({start: 0, end: 6, scale: 1.6, ramp: 0}), layouts: [{at: 0, ramp: 0, ...over}]});
  const p = panesAt(at({to: 'window'}), tr, 3).panes[0], shoulders = headOf({y: .3, h: .32}).shoulders * H * p.s + p.ty;
  assert.ok(p.slant > 0 && shoulders <= p.height + 1);
  assert.ok(headCut(at({x: 0, y: 300, width: 1080, height: 420}), tr, 3) > .2);
});

test('"raise" lifts the picture until the chin clears the field, puts it back, and never lifts the head out of the frame', () => {
  const still = (y, h) => Array.from({length: 91}, (_, i) => [i / 10, .3, y, .4, h]), low = still(.3, .33), sb = {footage: {duration: 9}, overlays: [{piece: 'overlays/price-tag', start: 1, end: 4, raise: true}]};
  const chin = t => { const p = panesAt(sb, low, t).panes[0]; return headOf({y: .3, h: .33}).bottom * H * p.s + p.ty; };
  assert.equal(panesAt(sb, low, .9).panes[0].ty, 0);
  assert.ok(chin(2.5) <= 1172 - 140 * .5 - 40, `the chin is at ${chin(2.5)}`);
  assert.ok(Math.abs(panesAt(sb, low, 3.97).panes[0].ty) < 1 && panesAt(sb, low, 4).panes[0].ty === 0);
  const high = still(.05, .6);
  assert.equal(panesAt(sb, high, 2.5).panes[0].ty, 0);       // the hair is at the top already
});
