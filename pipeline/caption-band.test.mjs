// Tests for caption-band.mjs — run with: node --test pipeline/caption-band.test.mjs
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {bandText, captionBand, needsBacking} from './caption-band.mjs';

const measure = source => {
  const dir = mkdtempSync(join(tmpdir(), 'band-')), file = join(dir, 'clip.mp4');
  try { assert.equal(spawnSync('ffmpeg', ['-v', 'error', '-f', 'lavfi', '-i', source, '-t', '1', '-pix_fmt', 'yuv420p', file]).status, 0); return captionBand(file); }
  finally { rmSync(dir, {recursive: true, force: true}); }
};

test('a plain dark top is calm: plain letters are fine', () => {
  assert.equal(needsBacking(measure('color=0x2a2d33:s=1080x1920:r=10')), false);
});
test('one edge between a dark top and a lighter wall is still calm', () => {
  assert.equal(needsBacking(measure("color=0x2a2d33:s=1080x1920:r=10,drawbox=x=600:w=480:h=1920:color=0x808080:t=fill")), false);
});
test('a white wall and a patterned top both need a box or an outline, and the message says which', () => {
  assert.match(bandText(measure('color=white:s=1080x1920:r=10')), /^bright for 100% of the clip$/);
  const pattern = measure('color=0x303030:s=1080x1920:r=10,drawgrid=w=90:h=90:t=30:c=0x909090');
  assert.ok(needsBacking(pattern)); assert.match(bandText(pattern), /busy for 100% of/);
});
test('a project measured before "busy" existed still works', () => {
  assert.equal(needsBacking({light: .1}), false); assert.equal(needsBacking({light: .5}), true); assert.equal(needsBacking(undefined), false);
});
