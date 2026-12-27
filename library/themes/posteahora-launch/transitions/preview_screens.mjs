// Records the theme's own screens for make_previews.py, which starts this and serves the repository:
//   node library/themes/posteahora-launch/transitions/preview_screens.mjs <address> <folder> <frames>
// Each screen, in each look, is a folder of numbered JPEGs, open from its first frame, as it stands beside a transition.
import {createRequire} from 'node:module';
import {mkdirSync} from 'node:fs';
import {join} from 'node:path';
const {chromium} = createRequire(import.meta.url)('playwright');
const [address, folder, count] = process.argv.slice(2), LOOKS = ['talk', 'bolt', 'ui', 'cutout'], SCREENS = {asks: 'moments/chat-phone', works: 'moments/chat-work', steps: 'text/steps'};
const browser = await chromium.launch(process.env.CONTENTSKILLS_BROWSER ? {executablePath: process.env.CONTENTSKILLS_BROWSER} : {});
const page = await browser.newPage({viewport: {width: 540, height: 960}});
for (const [name, piece] of Object.entries(SCREENS)) for (const variant of LOOKS) {
  const into = join(folder, `${name}-${variant}`); mkdirSync(into, {recursive: true});
  await page.goto(`${address}/library/_shared/stage.html?theme=posteahora-launch&piece=${piece}&t=0`);
  await page.evaluate(async ({piece, variant}) => {
    const {loadPiece} = await import('/library/_shared/loader.js');
    document.body.innerHTML = '<div id="here" style="position:absolute;inset:0"></div>';
    window.drawn = await loadPiece(document.getElementById('here'), piece, {opened: true, stays: true, life: 30, origin: 0}, 'posteahora-launch', null, null, variant);
    const svg = document.querySelector('#here svg'); svg.style.width = svg.style.height = '100%';
    await document.fonts.ready;
  }, {piece, variant});
  for (let i = 0; i < Number(count); i++) {
    await page.evaluate(t => window.drawn.seek(t), i / 30);
    await page.screenshot({path: join(into, `${String(i).padStart(3, '0')}.jpg`), type: 'jpeg', quality: 95});
  }
}
await browser.close();
