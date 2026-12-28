// Records what stands beside a transition, for make_previews.py, which starts this and serves the repository:
//   node library/themes/game/transitions/preview_screens.mjs <address> <folder> <frames>
// Each of the theme's own screens, in each of its looks, is a folder of numbered JPEGs, open from its first frame; each photograph is one JPEG.
import {createRequire} from 'node:module';
import {mkdirSync} from 'node:fs';
import {join} from 'node:path';
const {chromium} = createRequire(import.meta.url)('playwright');
const [address, folder, count] = process.argv.slice(2), SCREENS = {steps: 'text/steps', towers: 'd3/towers'}, LOOKS = ['platformer', 'quest', 'arcade', 'mobile', 'world'], PHOTOS = ['cafe', 'bread', 'dough', 'old-town', 'beach', 'market'];
const browser = await chromium.launch(process.env.CONTENTSKILLS_BROWSER ? {executablePath: process.env.CONTENTSKILLS_BROWSER} : {});
const page = await browser.newPage({viewport: {width: 540, height: 960}});
for (const [name, piece] of Object.entries(SCREENS)) for (const look of LOOKS) {
  const into = join(folder, `${name}-${look}`); mkdirSync(into, {recursive: true});
  await page.goto(`${address}/library/_shared/stage.html?theme=game&piece=${piece}&t=0`);
  await page.evaluate(async ([piece, look]) => {
    const {loadPiece} = await import('/library/_shared/loader.js');
    document.body.innerHTML = '<div id="here" style="position:absolute;inset:0"></div>';
    window.drawn = await loadPiece(document.getElementById('here'), piece, {life: 30}, 'game', null, null, look);
    await document.fonts.ready;
  }, [piece, look]);
  for (let i = 0; i < Number(count); i++) {
    await page.evaluate(t => window.drawn.seek(t), 1.2 + i / 30);
    await page.screenshot({path: join(into, `${String(i).padStart(3, '0')}.jpg`), type: 'jpeg', quality: 95});
  }
}
for (const name of PHOTOS) {
  mkdirSync(join(folder, name), {recursive: true});
  await page.setContent(`<style>body{margin:0}img{width:540px;height:960px;object-fit:cover;display:block}</style><img src="${address}/library/_shared/sample/photos/${name}.jpg">`);
  await page.waitForFunction(() => document.images[0].complete && document.images[0].naturalWidth > 0);
  await page.screenshot({path: join(folder, name, '000.jpg'), type: 'jpeg', quality: 95});
}
await browser.close();
