// The 3D scenes of modern (library/themes/modern/three) are made of the user's own things: the check never lets one of the
// library's drawn samples into a video.
import assert from 'node:assert/strict';
import {existsSync, readFileSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import test from 'node:test';
import {problemsOf, root} from './check.mjs';
import {OWN_THINGS} from './timeline.js';

const video = (piece, props, more = {}) => ({theme: 'modern', footage: {file: 'footage.mp4', duration: 20}, overlays: [{piece: `three/${piece}`, start: 2, end: 6, cutaway: true, props, ...more}]});
const photo = '/projects/mine/shop.jpg', sample = '/library/_shared/sample/places/house.svg';
const said = (piece, props) => problemsOf(video(piece, props)).join('\n');

test('a scene with the user\'s own pictures passes', () => {
  assert.equal(said('phone', {image: photo}), '');
  assert.equal(said('case-deck', {items: [{src: photo, text: 'North Cafe'}]}), '');
  assert.equal(said('product-box', {front: photo}), '');
  assert.equal(said('floor-plan', {value: 48, walls: [[0, 0, 6, 0]]}), '');
  assert.deepEqual(problemsOf(video('photos-around', {items: [{src: photo}]}, {cutaway: undefined, behind: 'around'})), []);
});

test('one left with a sample is refused, and the message names the prop', () => {
  assert.match(said('phone', {text: 'Your calendar'}), /three\/phone.*picture in "image"/);
  assert.match(said('phone', {image: sample}), /picture in "image"/);
  assert.match(said('product-box', {name: 'NORTH'}), /"image" or "front"/);
  assert.match(said('case-deck', {text: 'Our work'}), /it has no "items"/);
  assert.match(said('case-deck', {items: [{src: photo}, {text: 'No picture'}]}), /entry 2 of "items" has no picture/);
  assert.match(said('case-deck', {items: [null, 'x']}), /entry 1 of "items"/);
  assert.match(said('floor-plan', {value: 48}), /made-up flat/);
});

test('a piece named like a built-in property gets the ordinary message', () => {
  for (const piece of ['constructor', 'toString', '__proto__']) assert.doesNotThrow(() => problemsOf({...video('phone', {}), overlays: [{piece, start: 2, end: 6}]}), piece);
});

test('every scene the check knows is in the catalog with its file, and every file is in the catalog', () => {
  const dir = join(root, 'library/themes/modern/three'), ids = JSON.parse(readFileSync(join(dir, 'catalog.json'), 'utf8')).items.map(i => i.piece);
  const posteahora = JSON.parse(readFileSync(join(root, 'library/themes/posteahora-launch/three/catalog.json'), 'utf8')).items.map(i => i.piece);
  for (const piece of Object.keys(OWN_THINGS)) assert.ok(ids.includes(piece) || posteahora.includes(piece), piece); for (const piece of posteahora) assert.ok(Object.hasOwn(OWN_THINGS, piece), piece);
  for (const piece of ids) assert.ok(existsSync(join(dir, 'pieces', `${piece.slice(6)}.js`)), piece);
  assert.equal(readdirSync(join(dir, 'pieces')).filter(f => !f.startsWith('_')).length, ids.length);
});
