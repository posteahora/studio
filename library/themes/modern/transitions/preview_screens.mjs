// Records the theme's own screens for make_previews.py, which starts this and serves the repository:
//   node library/themes/modern/transitions/preview_screens.mjs <address> <folder> <frames>
// Each screen is a folder of numbered JPEGs, open from its first frame, as it stands beside a transition.
import {createRequire} from 'node:module';
import {mkdirSync} from 'node:fs';
import {join} from 'node:path';
const {chromium} = createRequire(import.meta.url)('playwright');
const [address, folder, count] = process.argv.slice(2), SCREENS = {
  myth: ['myth', {wrong: 'Cheaper sells more', right: 'Clearer sells more', wrongLabel: 'MYTH', rightLabel: 'FACT', cutAt: 1.3}],
  agenda: ['agenda', {title: 'Three mistakes', items: ['Cut the price', 'Set no deadline', 'Say sorry'], times: [.3, .8, 1.3]}],
  number: ['big-number', {value: '30', label: 'clients', note: 'in one month'}],
  versus: ['versus', {a: '$300', b: '$900', aNote: 'By the hour', bNote: 'By the project', winAt: 1.2}],
  statement: ['statement', {statement: ['You don’t need', 'more clients.', 'You need', 'a system'], emphasis: ['a system'], step: .14}],
  cta: ['comment-cta', {say: 'Comment', word: 'PRICE', then: 'and I’ll send the guide', typeAt: .8}],
  app: ['app-demo', {lines: ['Get paid in'], mark: 'TWO TAPS', done: 'Paid', tapAt: 1.1}],
};
const browser = await chromium.launch(process.env.CONTENTSKILLS_BROWSER ? {executablePath: process.env.CONTENTSKILLS_BROWSER} : {});
const page = await browser.newPage({viewport: {width: 540, height: 960}});
for (const [name, [piece, props]] of Object.entries(SCREENS)) {
  mkdirSync(join(folder, name), {recursive: true});
  await page.goto(`${address}/library/_shared/stage.html?theme=modern&piece=text/sticker&t=0`);
  await page.evaluate(async ({piece, props}) => {
    const {loadPiece} = await import('/library/_shared/loader.js');
    document.body.innerHTML = '<div id="here" style="position:absolute;inset:0"></div>';
    window.drawn = await loadPiece(document.getElementById('here'), 'text/' + piece, {...props, opened: true, stays: true, life: 30, origin: 0}, 'modern');
    const svg = document.querySelector('#here svg'); svg.style.width = svg.style.height = '100%';
    await document.fonts.ready;
  }, {piece, props});
  for (let i = 0; i < Number(count); i++) {
    await page.evaluate(t => window.drawn.seek(t), i / 30);
    await page.screenshot({path: join(folder, name, `${String(i).padStart(3, '0')}.jpg`), type: 'jpeg', quality: 95});
  }
}
await browser.close();
