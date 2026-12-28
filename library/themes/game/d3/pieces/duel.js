// Two figures against each other as bars that run side by side to their true length. A full screen.
// Props: title, items [{label, value}] (two), unit, best (1 or 2). times: when each figure is said.
import {shared} from '../../parts.js';

export const meta = {duration: 4, live: true, opens: true, says: true};
export const defaults = {title: 'Views in a week', items: [{label: 'Photo', value: 320}, {label: 'Reel', value: 2100}], unit: '', best: 2};

export const mount = shared(defaults, {beats: [.4, 1.2], draw(k, {title, items, unit, best}, t) {
  const {scene, over, heading, plate, gauge, T, M, ink, fs, ss, soft, part, count, prize, low, enter, Y, S, pad, pop, confetti, look} = k, list = items.slice(0, 2), most = Math.max(...list.map(e => Number(e.value) || 0), .001), y0 = low(title) + 34, at = [.4, 1.2], h = Math.min(150, (486 - y0) / 2 - 10);
  return scene(t, {calm: look === 'quest'}) + heading(t, title) + list.map((e, i) => { const y = y0 + i * (h + 24), v = (Number(e.value) || 0) / most, q = soft(part(t, at[i] + .1, .9)), own = i === Number(best) - 1; return enter(t, at[i] - .25, plate(28, y, 304, h) + M(28 + pad, y + 36, e.label, ss(24), ink.dim, {fit: 130}) + T(332 - pad, y + h - 54, `${count(e.value, q)}${unit ? ` ${unit}` : ''}`, fs(own ? 56 : 42), own ? ink.hot : ink.ink, {a: 'end', of: `${e.value}${unit ? ` ${unit}` : ''}`, fit: 200}) + gauge(28 + pad, y + h - 38, 304 - 2 * pad, v * q, {h: 20, n: 16, colour: own ? Y : S}), {x: 180, y: y + h / 2}) + (own ? pop(t, at[i] + .9, 322, y, prize(322, y, 1.4, t)) : ''); }).join('') + (Number(best) > 0 ? confetti(t, at[Number(best) - 1] + .9, 180, y0 + (Number(best) - .5) * (h + 24), 24) : '') + over();
}}, {exact: ['items']});
