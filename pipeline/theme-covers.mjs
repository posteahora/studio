// The covers of the cards on a style's page: one small still of every piece and caption style, so that the page opens
// with pictures and draws nothing until a card is pointed at.
//
//   npm run theme:covers -- <name ...|all> [--missing] [--only <category>/<id>]
//
// scripts/theme.mjs says what to draw, in a file: [{theme, id, piece, look, over, caption, style, file}]. A piece is drawn by the library's stage
// page at its cover (?still), a see-through one over the sample clip, as the page itself shows it.
import {spawnSync} from 'node:child_process';
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {availableParallelism} from 'node:os';
import {dirname, join, resolve} from 'node:path';
import {openDraft} from './browser.mjs';

const root = resolve(import.meta.dirname, '..');
const WIDTH = 360, HEIGHT = 640, QUALITY = 40;
/** Where in the sample clip the picture under a piece is, and under a caption: the same moments as on the page (cards.tsx, caption.html). */
const UNDER = {piece: .8, caption: 2.8};

const sampleAt = seconds => {
  const {status, stdout, stderr} = spawnSync('ffmpeg', ['-v', 'error', '-ss', String(seconds), '-i', join(root, 'library/_shared/sample/clip.mp4'), '-frames:v', '1',
    '-vf', `scale=${WIDTH}:${HEIGHT}:force_original_aspect_ratio=increase,crop=${WIDTH}:${HEIGHT}`, '-c:v', 'png', '-f', 'image2pipe', '-'], {maxBuffer: 1 << 26});
  if (status !== 0) throw Error(`The sample clip could not be read: ${stderr}`);
  return `data:image/png;base64,${stdout.toString('base64')}`;
};

const stagePage = ({theme, piece, over, look}) => `/library/_shared/stage.html?theme=${encodeURIComponent(theme)}&piece=${encodeURIComponent(piece)}&still=1${look ? `&variant=${encodeURIComponent(look)}` : ''}${over ? '&clear=1' : ''}`;

/** Puts a picture under everything on the page, and waits until it and the page are drawn. */
const lay = `async under => {
  if (under) { const picture = new Image(); picture.src = under; picture.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:-1'; await picture.decode(); document.body.prepend(picture); }
  await document.fonts.ready;
  await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
}`;

/** A caption style with the sample clip's words, on a frame of 1080 by 1920 made small: what packages/preview/static/caption.html draws. */
const caption = `async (theme, id, at, themePath) => {
  const [{mountCaptions}, {loadThemeFonts}, {findCaptionStyle, loadCaptionFonts}, {words}, own] = await Promise.all([
    import('/library/_shared/captions.js'), import('/library/_shared/loader.js'), import('/library/_shared/captions/find.js'),
    fetch('/library/_shared/sample/words.json').then(answer => answer.json()), import('/library/' + themePath + '/captions/styles.js').catch(() => ({}))]);
  const [style] = await Promise.all([findCaptionStyle(theme, id), loadThemeFonts(theme).catch(() => undefined)]);
  if (!style) throw Error('there is no such caption style');
  await loadCaptionFonts(style);
  const extra = {...(own.sampleTone ? {tone: own.sampleTone} : {}), ...(style.sampleLabel ? {label: style.sampleLabel} : {})};
  document.body.textContent = ''; document.documentElement.style.background = document.body.style.background = 'transparent';
  const stage = document.body.appendChild(document.createElement('div'));
  stage.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:0 0;transform:scale(${WIDTH / 1080})';
  mountCaptions(stage, style, words.map(word => ({...extra, ...word})), {busy: true}).seek(at);
}`;

/** What a browser opens on: any piece that is always there. */
const START = '/library/_shared/stage.html?theme=modern&piece=overlays/stat-card&t=0';
const jobs = JSON.parse(readFileSync(process.argv[2], 'utf8')), total = jobs.length, failed = [];
const under = {piece: sampleAt(UNDER.piece), caption: sampleAt(UNDER.caption)};
let done = 0;

/** One browser that goes from piece to piece: a browser for each would take longer to start than to draw. */
async function worker() {
  let page = null, drawn = 0;
  while (jobs.length) {
    // A browser that does not start is no fault of this piece: that ends the run.
    page ??= await openDraft(null, {width: WIDTH, height: HEIGHT, path: START});
    const job = jobs.shift(), path = job.caption ? '/library/_shared/sample/words.json' : stagePage(job);
    try {
      await page.go(path, job.caption ? 'document.readyState === "complete"' : 'window.__ready === true || Boolean(window.__error)');
      const error = await page.evaluate('window.__error ?? null');
      if (error) throw Error(error.split('\n')[0]);
      if (job.caption) await page.evaluate(`(${caption})(${JSON.stringify(job.theme)}, ${JSON.stringify(job.style)}, ${UNDER.caption}, ${JSON.stringify(job.theme.startsWith('ui/') ? job.theme : `themes/${job.theme}`)})`);
      await page.evaluate(`(${lay})(${JSON.stringify(job.caption ? under.caption : job.over ? under.piece : null)})`);
      mkdirSync(dirname(job.file), {recursive: true});
      writeFileSync(job.file, await page.screenshot({format: 'webp', quality: QUALITY}));
    } catch (error) {
      failed.push(`${job.theme} ${job.id}: ${error.message}`);
      await page.close().catch(() => {}); page = null;      // the next one starts on a clean page
    }
    if (++done % 100 === 0) console.log(`  ${done} of ${total}`);
    // A browser that has drawn hundreds of 3D scenes is slow and large.
    if (page && ++drawn % 300 === 0) { await page.close(); page = null; }
  }
  await page?.close();
}

await Promise.all(Array.from({length: Math.max(1, Math.min(4, availableParallelism(), jobs.length))}, worker));
console.log(`${total - failed.length} of ${total} covers drawn.`);
if (failed.length) { console.error(`Not drawn, so these cards draw themselves on the page:\n${failed.map(line => `  - ${line}`).join('\n')}`); process.exitCode = 1; }
