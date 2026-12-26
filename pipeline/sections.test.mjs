import test from 'node:test';
import assert from 'node:assert/strict';
import {ideasOf, movesWith, withIdea} from './sections.js';

const board = {
  footage: {file: 'footage.mp4', duration: 12},
  sections: [{id: 'hook', title: 'Hook', start: 0, end: 4}, {id: 'middle', title: 'Middle', start: 4, end: 8}, {id: 'end', title: 'End', start: 8, end: 12}],
  overlays: [{piece: 'a', start: 1, end: 2}, {piece: 'b', start: 5, end: 6}],
  zooms: [{start: 5, end: 7, scale: 1.1}],
  ideas: [{section: 'middle', id: 'words', change: {overlays: [{piece: 'c', start: 4.5, end: 6}]}}],
};
const middle = {start: 4, end: 8};

test('an idea replaces only the lists it names, and only inside its section', () => {
  const out = withIdea(board, middle, board.ideas[0]);
  assert.deepEqual(out.overlays.map(o => o.piece), ['a', 'c']);
  assert.deepEqual(out.zooms, board.zooms);
  assert.equal(out.ideas, undefined);
  assert.deepEqual(board.overlays.map(o => o.piece), ['a', 'b']);
});

test('an empty list takes the section\'s entries away', () => {
  assert.deepEqual(withIdea(board, middle, {change: {overlays: [], zooms: []}}).overlays.map(o => o.piece), ['a']);
});

test('a layout brought in by an idea ends with its section', () => {
  const out = withIdea(board, middle, {change: {layouts: [{at: 4.2, to: 'card'}]}});
  assert.deepEqual(out.layouts.map(l => [l.at, l.to]), [[4.2, 'card'], [8, 'full']]);
  // In the last section there is nothing after it to put back.
  assert.equal(withIdea(board, {start: 8, end: 12}, {change: {layouts: [{at: 8.5, to: 'card'}]}}).layouts.length, 1);
});

test('taking a layout away inside a section keeps what the next one had', () => {
  const split = {...board, layouts: [{at: 4.5, to: 'split-top'}]};
  assert.deepEqual(withIdea(split, middle, {change: {layouts: []}}).layouts, [{at: 8, to: 'split-top'}]);
});

test('counts the moves of several ideas together', () => {
  assert.deepEqual(movesWith(board, []), {moves: 2, most: 6});
  const both = [{section: {start: 0, end: 4}, idea: {change: {overlays: [{piece: 'x', start: .5, end: 1}, {piece: 'y', start: 2, end: 3}]}}}, {section: middle, idea: {change: {overlays: [], zooms: []}}}];
  assert.equal(movesWith(board, both).moves, 2);
});

test('an idea on a section that no longer exists is not drawn', () => {
  assert.equal(ideasOf(board).length, 1);
  assert.equal(ideasOf({...board, ideas: [{...board.ideas[0], section: 'gone'}]}).length, 0);
});
