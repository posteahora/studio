// Tests for the app safe zones — run with: node --test pipeline/safe-zone.test.mjs
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {PLATFORMS, SAFE, fitCaption, placeCaption, safeZone} from '../library/_shared/placement.js';

const here = dirname(fileURLToPath(import.meta.url)), footage = {file: 'footage/clip.mp4'};
const inside = (rect, spot, zone) => {
  const cx = (rect[0] + rect[2]) / 2 + spot.dx, cy = (rect[1] + rect[3]) / 2 + spot.dy, hw = (rect[2] - rect[0]) * spot.scale / 2, hh = (rect[3] - rect[1]) * spot.scale / 2;
  const right = cy + hh > zone.split ? zone.rightLow : zone.right;
  return cx - hw >= zone.left - 1 && cx + hw <= right + 1 && cy - hh >= zone.top - 1 && cy + hh <= zone.captionBottom + 1;
};

test('a talking video is safe on every app unless it names the ones it is for', () => {
  const all = safeZone({footage});
  for (const p of PLATFORMS) {
    const one = safeZone({footage, platforms: [p]});
    assert.ok(all.top >= one.top && all.left >= one.left && all.right <= one.right && all.rightLow <= one.rightLow && all.bottom <= one.bottom, p);
  }
  assert.ok(safeZone({footage, platforms: ['tiktok']}).top < all.top);
  assert.ok(safeZone({footage, ads: true}).bottom < all.bottom);
  assert.equal(all.captionBottom, all.bottom, 'captions keep out of the app\'s own words too');
});

test('a video drawn from scenes keeps the zone its pieces are laid out to, unless it names its apps', () => {
  assert.deepEqual(safeZone({shots: []}), SAFE);
  assert.notDeepEqual(safeZone({shots: [], platforms: ['youtube']}), SAFE);
});

test('Python works out the same zones', () => {
  const cases = [{footage}, {footage, platforms: ['tiktok']}, {footage, platforms: ['instagram', 'youtube'], ads: true}, {footage, platforms: ['nowhere']}, {shots: []}, {platforms: ['tiktok']}];
  const run = spawnSync('python3', ['-c', 'import json,sys; from settings import safe_zone; print(json.dumps([safe_zone(s) for s in json.load(sys.stdin)]))'], {cwd: here, input: JSON.stringify(cases), encoding: 'utf8'});
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(JSON.parse(run.stdout), cases.map(c => safeZone(c)));
});

test('captions land inside the zone: placed, or kept at their own spot', () => {
  const zone = safeZone({footage}), low = [140, 1500, 940, 1640];
  assert.ok(inside(low, placeCaption(low, {zone}), zone));
  assert.ok(inside(low, fitCaption(low, {zone}), zone));
  const face = [300, 500, 780, 1100], spot = placeCaption(low, {zone, face});
  assert.ok(inside(low, spot, zone) && 1500 + spot.dy >= 1100, 'under the chin, inside the zone');
});
