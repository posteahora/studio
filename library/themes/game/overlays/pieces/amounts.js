// How much of what: two to four things with their measures, one after the other. Under the face.
// Props: items [{label, value}] (two to four: "Flour", "500 g"). times: when each is said.
import {shared} from '../../parts.js';

export const meta = {duration: 3.8, live: true, over: true, tall: true, says: true};
export const defaults = {items: [{label: 'Flour', value: '500 g'}, {label: 'Butter', value: '120 g'}, {label: 'Salt', value: '1 tsp'}]};
const AT = [.3, .8, 1.3, 1.8];

export const mount = shared(defaults, {beats: AT, draw(k, {items}, t) {
  const {plate, T, M, ink, fs, ss, enter, pad, is, mid, badge, G, range, pop, D} = k, list = items.slice(0, 4), n = list.length, step = Math.min(30, 150 / Math.max(1, n)), h = n * step + 16, y = 488 - h;
  return enter(t, 0, plate(24, y, 312, h), {y: y + h / 2}) + list.map((e, i) => { const cy = y + 8 + step * (i + .5), z = ss(21), a = AT[i], lw = Math.min(150, k.wide(e.label, z, k.small)), vw = Math.min(100, k.wide(e.value, fs(23))); return k.slide(t, a, -24, 0, M(24 + pad, cy + mid(z), e.label, z, ink.ink, {fit: 150}) + D([[24 + pad + lw + 10, cy + 5], [336 - pad - vw - 10, cy + 5]], ink.dim, 3, 1, {dash: [3, 8], o: .7}) + T(336 - pad, cy + mid(fs(23)), e.value, fs(23), ink.hot, {a: 'end', fit: 100})); }).join('');
}}, {over: true});
