// A phrase with a gap and the words that could stand in it; then the right one jumps into its place. A full screen.
// Props: title, text (the gap is written ___), items (two or three words), right (the number of the right one, from 1). times: when the answer is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4.4, live: true, says: true};
export const defaults = {title: 'Which word fits?', text: 'She ___ coffee every morning', items: ['drink', 'drinks', 'drank'], right: 2};
const AT = [2.3];

export const mount = shared(defaults, {beats: AT, draw(k, {title, text, items, right}, t) {
  const {scene, over, heading, plate, T, ink, fs, low, enter, Y, on, wide, range, soft, part, land, g, is, D, mid, confetti, R, pad} = k, list = items.slice(0, 3), ok = Math.max(0, Math.min(list.length - 1, Number(right) - 1 || 0)), done = t > AT[0], y0 = low(title) + 36, room = 304 - 2 * pad; let z = fs(34);
  // the phrase in rows, the gap as wide as the right word
  const parts = String(text).split(/(_{2,})/).flatMap(s => /^_/.test(s) ? [null] : s.trim().split(/\s+/).filter(Boolean)); if (!parts.includes(null)) parts.push(null);
  const width = s => s === null ? wide(list[ok] ?? '', z) + 24 : wide(s, z), gap = () => wide('n', z) * .62, set = () => { const rows = [[]]; let x = 0; for (const s of parts) { const w = width(s); if (x && x + w > room) { rows.push([]); x = 0; } rows.at(-1).push({s, x, w}); x += w + gap(); } return rows; };
  let rows = set(); while ((rows.length > 3 || rows.some(r => r.at(-1).x + r.at(-1).w > room)) && z > 8) { z *= .93; rows = set(); }
  const lead = Math.max(52, z * is(2.2, 1.3, 2.2, 1.5, 1.4)), h = rows.length * lead + 30, foot = y0 + h + 30, w0 = (304 - 14 * (list.length - 1)) / list.length, cx = i => 28 + i * (w0 + 14) + w0 / 2, tall = 58, zz = Math.min(...list.map(s => k.sized(s, fs(27), w0 - 20)), fs(27)), jump = soft(part(t, AT[0], .4)); let hole = [180, y0];
  const phrase = rows.map((row, j) => row.map(({s, x, w}) => { const X = 28 + pad + x, y = y0 + 15 + lead * (j + .5); if (s !== null) return T(X, y + mid(z), s, z, ink.ink, {fit: w + 2}); hole = [X + w / 2, y]; return done ? '' : R(X, y + lead * .32, w, 5, Y) + R(X, y - lead * .36, w, lead * .68, Y, 6, .16 + .1 * Math.sin(t * 6)); }).join('')).join('');
  return scene(t, {calm: true}) + heading(t, title) + enter(t, .2, plate(28, y0, 304, h) + phrase, {y: y0 + h / 2}) + list.map((s, i) => { const own = i === ok, away = own && done; return enter(t, .6 + i * .16, g({o: done && !own ? .45 : 1}, plate(cx(i) - w0 / 2, foot, w0, tall, own && done ? Y : undefined) + (away && jump < 1 ? '' : T(cx(i) + is(0, 0, 0, 0, 3), foot + tall / 2 + mid(zz), s, zz, own && done ? on(Y) : ink.ink, {a: 'middle', fit: w0 - 20}))), {x: cx(i), y: foot + tall / 2, far: .7}); }).join('')
    + (done ? (() => { const y1 = foot + tall / 2, x = k.mix(cx(ok), hole[0], jump), y = k.mix(y1, hole[1], jump) - 40 * Math.sin(Math.PI * jump); return T(x, y + mid(z), list[ok] ?? '', z, jump < .1 ? on(Y) : ink.hot, {a: 'middle', fit: 260}); })() : '') + confetti(t, AT[0] + .4, hole[0], hole[1], 22) + over();
}});
