import {circle, dark, group, land, light, main, mix, mute, num, object, poly, snap, soft, span} from '../../objects.js';
import {arc, page, title, up} from '../../charts.js';
import {blend} from '/library/_shared/palette.js';

// The hand of a dial swings to one of four zones and the word for it comes up. For risk, load, readiness. Props: title, level
// (0 to 1), word (what the hand says). times: the hand moves, the word.
export const meta = {duration: 4, live: true, opens: true};
export const defaults = {title: 'Risk without a contract', level: .85, word: 'HIGH'};

export const mount = object('screen', [.95, 1.7], (t, props) => {
  const level = num(props.level, 0, 1, .85), zone = Math.min(3, Math.floor(level * 4)), q = land(span(t, .95, .9)), turn = mix(-90, -90 + 180 * mix(.03, .97, level), q) + (t > 1.85 ? Math.sin(t * 16) * .7 : 0), out = 26 * snap(span(t, 1.4, .3));
  const fills = [0, 1, 2, 3].map(i => i === zone && t > 1.2 ? main : [blend(dark, light, .28), blend(dark, light, .42), blend(dark, light, .58), blend(dark, light, .76)][i]);
  const zones = fills.map((fill, i) => { const a = -Math.PI / 2 + i * Math.PI / 4 + .015, more = i === zone ? out : 0; return arc(475, 1060, 380 + more, 130 + more, a, mix(a, a + Math.PI / 4 - .03, snap(span(t, .35 + i * .12, .35))), fill); });
  return page(t, dark, title(t, props.title, light, 108) + zones.join('') + group(poly([[-26, 0], [26, 0], [7, -330], [-7, -330]], light), `transform="translate(475 1060) rotate(${turn.toFixed(2)})"`) + circle(475, 1060, 52, light) + circle(475, 1060, 20, dark) + up(t, 1.7, props.word, 475, 1360, 260, 780, main, 'middle'));
});
