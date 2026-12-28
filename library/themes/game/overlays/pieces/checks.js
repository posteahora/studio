// Three things that are true, ticked one after the other. Down the left side of the chest.
// Props: items (two or three, one to three words each). times: when each is said.
import {shared} from '../../parts.js';

export const meta = {duration: 3.8, live: true, over: true, tall: true, says: true};
export const defaults = {items: ['No ads', 'No team', 'From a phone']};
const AT = [.1, .8, 1.5];

export const mount = shared(defaults, {beats: AT, draw(k, {items}, t) {
  const {plate, badge, M, ink, ss, enter, small, wide, prize, part, G, pop, g} = k, list = items.slice(0, 3), z = ss(23), top = 494 - list.length * 42;
  return list.map((s, i) => { const y = top + i * 42, w = Math.min(312, wide(s, z, small) + 72), hit = part(t, AT[i] + .3, .2); return enter(t, AT[i], plate(24, y, w, 36) + (hit > 0 ? g({at: [48, y + 18], s: 1 + .3 * Math.sin(Math.PI * hit)}, badge(48, y + 18, 12, 'check', G)) : '') + M(74, y + 18 + z * .36, s, z, ink.ink, {fit: 244}), {x: 24 + w / 2, y: y + 18}); }).join('');
}}, {over: true});
