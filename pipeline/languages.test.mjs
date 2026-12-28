// The clean-up cut in the languages people speak: node --test pipeline/languages.test.mjs
// The planner itself (cut.py) needs the pipeline's Python, so those tests are skipped where setup has not run.
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {after, test} from 'node:test';
import {fileURLToPath} from 'node:url';
import {inLanguage, rest} from './cut.mjs';
import {paths} from './tools.mjs';

const here = fileURLToPath(new URL('.', import.meta.url)), box = mkdtempSync(join(tmpdir(), 'languages-'));
after(() => rmSync(box, {recursive: true, force: true}));
const installed = fileURLToPath(new URL('../.pipeline/.tools/venv-effects/bin/python', import.meta.url));      // a developer's checkout: setup fills .pipeline/
const python = [process.env.CONTENTSKILLS_EFFECTS_PYTHON, paths.effectsPython, installed].find(p => p && existsSync(p));
const needsPython = {skip: python ? false : 'the pipeline is not set up (npm run setup)'};

/** What cut.py drops from a sentence said at two words a second: ["um: filler", …]. */
function dropped(text, language) {
  const media = join(box, 'take.mp4'), words = join(box, 'words.json'), plan = join(box, 'plan.json');
  if (!existsSync(media)) assert.equal(spawnSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'color=gray:s=64x64:r=30', '-f', 'lavfi', '-i', 'sine=300', '-t', '20', media]).status, 0);
  writeFileSync(words, JSON.stringify({language, words: text.split(' ').map((word, i) => ({text: word, start: i / 2, end: i / 2 + .45}))}));
  const run = spawnSync(python, [join(here, 'cut.py'), media, words, plan], {encoding: 'utf8'});
  assert.equal(run.status, 0, run.stderr);
  return JSON.parse(readFileSync(plan, 'utf8')).allWords.filter(w => w.dropped).map(w => `${w.text} ${w.dropped}`);
}

test('the Portuguese article "um" stays, and an English "um" goes', needsPython, () => {
  assert.deepEqual(dropped('Hoje eu tenho um plano e hum, funciona.', 'pt'), ['hum, filler']);
  assert.deepEqual(dropped('Today I have um a plan.', 'en'), ['um filler']);
  assert.deepEqual(dropped('Today I have um a plan.'), ['um filler']);      // word timings from before the language was noted
});
test('Spanish hesitations go; the same word with a meaning stays', needsPython, () => {
  assert.deepEqual(dropped('El primero es, este, publicar sin plan.', 'es'), ['este, filler']);
  assert.deepEqual(dropped('Quiero este plan y eh nada más.', 'es'), ['eh filler']);
});
test('accents tell words apart, and a restart with accents is found', needsPython, () => {
  assert.deepEqual(dropped('Mira cómo está esta tienda.', 'es'), []);
  assert.deepEqual(dropped('Você não vê não vê isso.', 'pt'), ['não repeated take', 'vê repeated take']);
  assert.deepEqual(dropped('Как это как это работает.', 'ru'), ['Как repeated take', 'это repeated take']);
});
test('a word heard again at the edge of a stretch is not a second word', () => {
  const words = [{text: 'do', start: 1, end: 1.2}, {text: 'governo', start: 1.2, end: 2.4}, {text: 'em', start: 3.2, end: 3.3}];
  assert.deepEqual(rest(words, [{text: 'do', start: 1, end: 1.2}, {text: 'governo.', start: 1.3, end: 1.8}]).map(w => w.text), ['em']);
  // said twice for real: at another moment
  assert.deepEqual(rest(words, [{text: 'governo', start: 2.5, end: 3}]).map(w => w.text), ['do', 'governo', 'em']);
});
test('only a language code becomes an argument', () => {
  assert.deepEqual(inLanguage('pt'), ['--language', 'pt']);
  for (const code of [undefined, null, '', '--model', 'pt; rm']) assert.deepEqual(inLanguage(code), []);
});
