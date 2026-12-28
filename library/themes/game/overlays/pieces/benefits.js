// What the viewer gets: signs that rise round the speaker, half of them behind. Around the person.
// Props: signs (three to six: clock, money, heart, idea, chat, play, cart, place, star, bolt, camera, lock).
import {shared} from '../../parts.js';

export const meta = {duration: 3.6, live: true, over: true, tall: true, wraps: true};
export const defaults = {signs: ['clock', 'money', 'heart', 'idea', 'star']};
const SPOTS = [[52, 250, 1], [306, 214, 1], [70, 160, .9], [288, 330, 1.05], [180, 104, .85], [46, 350, .95]];

export const mount = shared(defaults, {draw(k, {signs}, t) {
  const {badge, Y, S, H, G, pop, g, part, soft} = k, inks = [Y, S, H, G, Y, S], one = (s, i) => { const [x, y, z] = SPOTS[i], a = .1 + i * .16, q = soft(part(t, a, .6)); return q <= 0 ? '' : g({at: [x, y], x: (180 - x) * .8 * (1 - q), y: (430 - y) * (1 - q) + 5 * Math.sin(t * 2.4 + i * 1.7), s: .3 + .7 * q, o: Math.min(1, q * 3)}, badge(x, y, 25 * z, s, inks[i])); }, all = signs.slice(0, 6).map(one);
  return [all.filter((s, i) => i !== 3 && i !== 5).join(''), all.filter((s, i) => i === 3 || i === 5).join('')];
}}, {over: true, around: true});
