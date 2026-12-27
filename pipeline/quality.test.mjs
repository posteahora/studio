import {test} from 'node:test';
import assert from 'node:assert/strict';
import {qualityName, qualityProblems, statusOf} from './quality.mjs';
import {checkIdeas} from './sections.js';

test('a theme\'s own line wins over the line for every theme, and an unlisted item is a draft', () => {
  const quality = {'captions/pill': {status: 'hidden'}, 'captions/pill@minimal': {status: 'passed'}};
  assert.equal(statusOf(quality, 'captions/pill', 'minimal'), 'passed');
  assert.equal(statusOf(quality, 'captions/pill', 'glass'), 'hidden');
  assert.equal(statusOf(quality, 'captions/marker', 'minimal'), 'draft');
});

test('shared effects are listed the way a storyboard names them', () => {
  assert.equal(qualityName('edit-fx', {id: 'title_slice'}), 'effects/title_slice');
  assert.equal(qualityName('overlays', {id: 'stat', piece: 'overlays/stat'}), 'overlays/stat');
});

test('a misspelt name, an unknown status and a hidden layout are each refused', () => {
  const known = new Set(['overlays/stat']);
  assert.deepEqual(qualityProblems({'overlays/stat': {status: 'passed'}, 'layouts/card': {status: 'draft'}}, known), []);
  assert.match(qualityProblems({'overlays/stats': {status: 'draft'}}, known)[0], /not in the library/);
  assert.match(qualityProblems({'overlays/stat': {status: 'done'}}, known)[0], /draft, passed, hidden/);
  assert.match(qualityProblems({'layouts/card': {status: 'hidden'}}, known)[0], /cannot be hidden/);
});

test('an idea may not bring in a hidden item, but may keep one the storyboard already has', () => {
  const entry = {piece: 'overlays/old', start: 1, end: 2}, idea = id => ({section: 'a', id, title: 'Big number', why: 'It is easy to remember.', change: {overlays: [entry]}});
  const board = overlays => ({footage: {file: 'footage.mp4', duration: 4}, sections: [{id: 'a', title: 'A', start: 0, end: 4}], overlays, ideas: [idea('big'), idea('before')]});
  const hidden = (list, e) => list === 'overlays' && e.piece === 'overlays/old';
  const problems = checkIdeas(board([]), () => [], hidden);
  assert.equal(problems.length, 1);
  assert.match(problems[0], /Idea 1 "big": "overlays\/old" is off the menu/);
  assert.deepEqual(checkIdeas(board([entry]), () => [], hidden), []);
});
