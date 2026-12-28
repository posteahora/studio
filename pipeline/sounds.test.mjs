// node --test pipeline/sounds.test.mjs
import assert from 'node:assert/strict';
import {existsSync, readFileSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {test} from 'node:test';
import {sfxDir, soundDirs} from './check.mjs';

const wavs = dir => JSON.parse(readFileSync(join(dir, 'catalog.json'), 'utf8')).items;

test('a video plays the sounds of its theme, and the shared ones where the theme has no set', () => {
  assert.match(soundDirs('game').themeSfxDir, /themes[\\/]game[\\/]sfx$/);
  assert.deepEqual(soundDirs('minimal'), {sfxDir: sfxDir()});
  assert.throws(() => soundDirs('../game'), /not a theme name/);
});

test('every sound a theme lists is a 48 kHz, 16-bit file that is there', () => {
  const themes = join(sfxDir(), '../../themes');
  for (const theme of readdirSync(themes).filter(name => existsSync(join(themes, name, 'sfx/catalog.json')))) {
    for (const item of wavs(join(themes, theme, 'sfx'))) {
      assert.equal(item.file, `${item.id}.wav`, `${theme}: the preview asks for a sound by its id`);
      const head = readFileSync(join(themes, theme, 'sfx', item.file)).subarray(0, 44);
      assert.deepEqual([head.toString('latin1', 0, 4), head.readUInt32LE(24), head.readUInt16LE(34)], ['RIFF', 48000, 16], `${theme}/${item.id}`);
    }
  }
});
