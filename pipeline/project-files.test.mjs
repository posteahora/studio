// The files a storyboard and its data files may name. Run: node --test pipeline/project-files.test.mjs
import assert from 'node:assert/strict';
import {join} from 'node:path';
import test from 'node:test';
import {readStyle} from './cache.mjs';
import {checkVoiceFiles, problemsOf, projectFile, readProjectJson, root, styleProblems} from './check.mjs';
import {checkFootageStoryboard, isProjectFile, LONGEST_CLIP, MOST_ENTRIES, sizeProblems} from './timeline.js';

const good = ['footage.mp4', 'edit/clean.mp4', 'raw/my take 2.mov', 'a..b.mp4'];
const bad = ['../other/footage.mp4', 'edit/../../other/footage.mp4', '..', '/etc/hosts', '', 'a//b.mp4', './footage.mp4', '..\\other\\footage.mp4', '-i.mp4', '.make.lock', 'a\nb.mp4', 'x'.repeat(301), 7, null, ['footage.mp4']];

test('a project file is a plain path down from the project folder', () => {
  for (const file of good) assert.equal(isProjectFile(file), true, file);
  for (const file of bad) assert.equal(isProjectFile(file), false, String(file));
  assert.equal(projectFile('demo', 'edit/clean.mp4'), join(root, 'projects/demo/edit/clean.mp4'));
  assert.equal(projectFile('demo', 'a.wav', 'voice'), join(root, 'projects/demo/voice/a.wav'));
  assert.throws(() => projectFile('demo', '../other/footage.mp4'), /is not a file of projects\/demo/);
  assert.throws(() => readProjectJson('demo', '../other/words.json'), /is not a file of projects\/demo/);
});

test('the check refuses footage from outside the project, and takes the project\'s own', () => {
  const library = {pieces: new Set(), captions: new Set(), effects: new Set(), transitions: new Set()};
  const said = file => checkFootageStoryboard({footage: {file, duration: 5}}, library).filter(p => p.startsWith('"footage"'));
  for (const file of good) assert.deepEqual(said(file), []);
  for (const file of bad) assert.equal(said(file).length, 1, String(file));
});

test('a voice index and a style name stay in their own folders', () => {
  const index = {track: {file: 'voice.wav'}, shots: {a: {file: 'a.wav'}, b: {take: 'one'}}, takes: [{name: 'one', file: 'src/one.wav'}]};
  assert.equal(checkVoiceFiles(index), index);
  assert.equal(checkVoiceFiles(null), null);
  for (const change of [i => { i.track.file = '../../other/voice/voice.wav'; }, i => { i.shots.a.file = '../a.wav'; }, i => { i.takes[0].file = '/a.wav'; }, i => { i.takes[0].name = '../../x'; }]) {
    const other = structuredClone(index); change(other);
    assert.throws(() => checkVoiceFiles(other), /not in the project's voice\/ folder/);
  }
  for (const style of ['../../projects/other', '..', 'a/b', '/etc']) {
    assert.equal(styleProblems('demo', {style}).length, 1);
    assert.throws(() => readStyle({style}), /name of a reference style/);
  }
  assert.throws(() => readStyle({style: '-Cx1'}), /No such style/);      // a name a reel's own id can give
});

test('a talking-head storyboard holds a limited number of entries and a clip of limited length', () => {
  const zooms = n => Array.from({length: n}, (_, i) => ({start: i, end: i + 1, scale: 1.1})), video = more => ({footage: {file: 'footage.mp4', duration: 400}, ...more});
  assert.deepEqual(sizeProblems(video({zooms: zooms(MOST_ENTRIES)})), []);
  assert.match(problemsOf(video({zooms: zooms(MOST_ENTRIES + 1)})).join(), /"zooms" has 301 entries/);
  assert.match(problemsOf(video({ideas: [{change: {zooms: zooms(MOST_ENTRIES + 1)}}]})).join(), /Idea 1: "zooms" has 301 entries/);
  assert.match(problemsOf({footage: {file: 'footage.mp4', duration: LONGEST_CLIP + 1}}).join(), /a clip is at most 7200 s/);
  assert.match(problemsOf({shots: Array(MOST_ENTRIES + 1).fill({})}).join(), /"shots" has 301 entries/);
});
