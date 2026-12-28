// A number turns from thin to heavy, a picture shows through its digits, and the frame goes in through it. A full screen that ends on
// the picture. Props: value (one or two digits), say (what it is), big and note (the words on the picture), images (one of the user's own).
// times: when the number is said, when `big` is said.
import {LARGE, WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {value: '12', say: 'more square metres', big: '12 m²', note: 'without a wall down', images: []};

let sheet = null, found = {};
/** The middle of the thickest upright stroke of the digits, where the frame goes in: somewhere there is only picture. */
function wayIn(value, font, size) {
  const key = value + font + size; if (found.key === key) return found.at;
  const canvas = Object.assign(document.createElement('canvas'), {width: 400, height: 300}), c = canvas.getContext('2d', {willReadFrequently: true}); c.font = `900 ${size}px "${font}"`; c.letterSpacing = `${-.05 * size}px`; c.fillText(value, 20, 280);
  const rows = [.2, .3, .4, .5].map(q => { const y = Math.round(280 - size * q), data = c.getImageData(0, y, 400, 1).data; let best = [0, 0], from = -1; for (let x = 0; x < 400; x++) { const on = x < 399 && data[x * 4 + 3] > 128; if (on && from < 0) from = x; if (!on && from >= 0) { if (x - from > best[1]) best = [from, x - from]; from = -1; } } return {x: best[0] + best[1] / 2 - 20, y: y - 280, w: best[1]}; });
  const best = rows.reduce((a, b) => b.w > a.w ? b : a); found = {key, at: best}; return best;
}

export const mount = piece(defaults, {
  draw(k, {value, say, big, note}, t) {
    const {paper, S, T, K, clip, ph, mark, paint, up, ups, wide, fitted, come, ease, part, mix} = k, heavy = ease(t, .95, .9), zoom = ease(t, 2.1, .95), w = Math.round(mix(200, 900, heavy) / 20) * 20, o = {w: 900, ls: -.05};
    const size = fitted(value, 250, 224, o), font = k.head, x = 24 + Math.max(0, 224 - wide(value, size, o)) / 2, y = 400 + 210 * (1 - come(t, .1, .7)), show = part(t, .95, .5);
    if (zoom >= 1) return ph(0, 0, 0, 360, 640, 1, .5) + up(24, 432, big, LARGE, WHITE, t, 3.05) + ups(24, 468, note, WHITE, t, 3.15);
    const digits = colour => T(x, y, value, size, colour, {w, ls: -.05, fit: 0}), picture = ph(0, 0, 0, 360, 640, 1, .5);
    // the picture in the shape of the digits is put together on a sheet of its own
    const window = show <= 0 ? '' : mark(c => {
      sheet ??= Object.assign(document.createElement('canvas'), {width: 1080, height: 1920}); const s = sheet.getContext('2d'), at = wayIn(value, font, size), px = x + at.x, py = 400 + at.y, q = 1 + zoom * zoom * 60;
      s.setTransform(1, 0, 0, 1, 0, 0); s.globalCompositeOperation = 'source-over'; s.clearRect(0, 0, 1080, 1920); s.setTransform(3 * q, 0, 0, 3 * q, 3 * (px - px * q), 3 * (py - py * q)); paint(s, digits('#000'));
      s.globalCompositeOperation = 'source-in'; s.setTransform(3, 0, 0, 3, 0, 0); s.save(); s.beginPath(); s.rect(0, 0, 360, 640); s.clip(); const under = flat(); under.setTransform(3, 0, 0, 3, 0, 0); paint(under, picture); s.drawImage(under.canvas, 0, 0, 360, 640); s.restore(); c.save(); c.globalAlpha *= show; c.drawImage(sheet, 0, 0, 360, 640); c.restore();
    });
    return paper() + clip(0, 400 - size, 360, zoom > 0 ? 640 : size + 9, (zoom > 0 ? '' : k.fade(1 - show, digits(K))) + window) + S(24, 440, say, K, 'start', part(t, .6, .4) * (1 - part(t, 2.1, .25)));
  },
  beats: [.1, 3.05],
});

let under = null;
const flat = () => (under ??= Object.assign(document.createElement('canvas'), {width: 1080, height: 1920})).getContext('2d');
