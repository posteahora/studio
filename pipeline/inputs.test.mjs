// What may go into an FFmpeg command. Run: node --test pipeline/inputs.test.mjs
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtempSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test, {after} from 'node:test';
import {levelVoice} from './cut.mjs';
import {checkMedia, numberOf} from './inputs.mjs';
import {checkFootageStoryboard, checkStoryboard} from './timeline.js';
import reactionDemo from '../templates/reaction-demo/build.mjs';

const dir = mkdtempSync(join(tmpdir(), 'inputs-')), at = name => join(dir, name);
after(() => rmSync(dir, {recursive: true, force: true}));
const ffmpeg = (...args) => assert.equal(spawnSync('ffmpeg', ['-v', 'error', '-y', ...args]).status, 0, args.at(-1));

test('a number is a number in its range, or left out', () => {
  assert.equal(numberOf(12, 'fps', {min: 1, max: 30}), 12);
  assert.equal(numberOf(undefined, 'fps', {fallback: 12}), 12);
  for (const value of ['12', '12,negate', NaN, Infinity, 31, 0, [12], {}, true]) assert.throws(() => numberOf(value, 'fps', {min: 1, max: 30, fallback: 12}), /"fps" is a number from 1 to 30/, String(value));
  assert.throws(() => numberOf(undefined, 'fps'), /"fps" is missing/);
});

test('the voice level of a storyboard is a loudness, for both kinds of video', () => {
  const library = {pieces: new Set(), captions: new Set(), effects: new Set(), transitions: new Set()};
  const said = voiceLufs => [checkFootageStoryboard({voiceLufs, footage: {file: 'footage.mp4', duration: 5}}, library), checkStoryboard({voiceLufs, title: 'x', shots: []}, library)].map(all => all.filter(p => p.startsWith('"voiceLufs"')).length);
  for (const value of [undefined, null, -14, -16.5]) assert.deepEqual(said(value), [0, 0]);
  for (const value of ['-14', '-14,negate', 0, -40, [-14]]) assert.deepEqual(said(value), [1, 1], String(value));
  assert.throws(() => levelVoice('none.wav', 'none.json', 'out.wav', '-14,negate', dir), /"voiceLufs" is a number/);
});

test('a template says which number of its spec is not one, before anything is drawn', async () => {
  ffmpeg('-f', 'lavfi', '-i', 'testsrc=s=320x240:d=1', at('clip.mp4'));
  const build = extra => reactionDemo({spec: {reaction: {clip: 'clip.mp4', seconds: .2, ...extra.reaction}, demo: [{clip: 'clip.mp4', seconds: .2}], outcome: {clip: 'clip.mp4', each: .1}, ...extra.spec}, dir, project: 'x', resolve: name => at(name), number: numberOf, run: () => { throw Error('drawn'); }});
  await assert.rejects(build({}), /drawn/);
  await assert.rejects(build({reaction: {crop: {width: '1,negate'}}}), /"crop.width" is a number/);
  await assert.rejects(build({spec: {frame: {x: '0:0,negate'}}}), /"frame.x" is a number/);
  await assert.rejects(build({spec: {backdrop: '000000,negate'}}), /"backdrop" is a "#rrggbb" colour/);
});

test('videos, sounds and pictures pass by what is in them; a manifest does not, whatever its name', () => {
  ffmpeg('-f', 'lavfi', '-i', 'testsrc=s=320x240:d=1', '-f', 'lavfi', '-i', 'sine=d=1', '-shortest', at('v.mp4'));
  for (const name of ['v.mov', 'v.webm', 'v.m4a', 'v.mp3', 'v.wav', 'v.aac', 'v.ogg']) ffmpeg('-i', at('v.mp4'), ...(/m4a|mp3|wav|aac|ogg/.test(name) ? ['-vn'] : []), at(name));
  for (const name of ['v.jpg', 'v.png', 'v.webp', 'v.gif']) ffmpeg('-i', at('v.mp4'), '-frames:v', '1', at(name));
  writeFileSync(at('damaged.mp4'), 'hello');
  checkMedia(...['v.mp4', 'v.mov', 'v.webm', 'v.m4a', 'v.mp3', 'v.wav', 'v.aac', 'v.ogg', 'v.jpg', 'v.png', 'v.webp', 'v.gif', 'damaged.mp4', 'missing.mp4'].map(at));
  const manifest = '<?xml version="1.0"?><MPD xmlns="urn:mpeg:dash:schema:mpd:2011" type="static" mediaPresentationDuration="PT1S" profiles="urn:mpeg:dash:profile:isoff-on-demand:2011"><Period><AdaptationSet mimeType="video/mp4"><Representation id="0" bandwidth="1000"><BaseURL>v.mp4</BaseURL><SegmentBase/></Representation></AdaptationSet></Period></MPD>';
  writeFileSync(at('words.json'), JSON.stringify({words: [{text: '<MPD', start: 0, end: 1}]})); checkMedia(at('words.json'));
  writeFileSync(at('m.json'), manifest); assert.throws(() => checkMedia(at('m.json')), /m\.json is not JSON/);
  for (const name of ['m.mp4', 'm.mp3', 'm.jpg']) { writeFileSync(at(name), manifest); assert.throws(() => checkMedia(at(name)), new RegExp(`${name} is not a video, sound or picture file`)); }
});
