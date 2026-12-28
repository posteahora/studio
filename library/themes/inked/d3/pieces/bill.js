// What a thing costs, line by line, and the sum. A full screen.
// Props: title, items ({label, value}, two to five), unit, total (the word for the sum). times: each line, then the sum.
import {piece} from '../../kit.js';

export const meta = {duration: 4.6, live: true, opens: true, says: true};
export const defaults = {title: 'What a reel costs me', items: [{label: 'Light', value: 0}, {label: 'Phone stand', value: 18}, {label: 'Microphone', value: 24}], unit: '$', total: 'All in all'};

export const mount = piece(defaults, {beats: [.4, .9, 1.4, 1.9, 2.4, 3], draw(k, {title, items, unit, total}, t) {
  const {is, scene, heading, low, path, line, T, M, K, W, A, Y, P, H, C, thrown, slam, g, plate, tag, range, big, part, clip, on, shout, quake, sparks} = k, list = items.slice(0, 5), n = list.length, top = low(title) + 24, h = 476 - top, w = 268, sum = list.reduce((s, o) => s + Number(o.value), 0), x = 180 - w / 2, step = Math.min(46, (h - 112) / n), teeth = range(17).map(i => `L${x + w - i * w / 16} ${top + h - (i % 2 ? 12 : 0)}`).join(''), sheet = `M${x} ${top}H${x + w}V${top + h}${teeth}V${top}Z`;
  return scene(t, {cy: 320, f: is(C, C)}) + heading(t, title) + g({x: 180, y: 320, turn: is(-2.5, 0, 1.5, -3)}, g({x: -180, y: -320}, thrown(t, .1, g({x: 6, y: 8}, path(sheet, K, {o: is(1, 1, .3, 1)})) + path(sheet, W, {stroke: K, sw: 5}) + list.map((o, i) => t < .4 + i * .5 ? '' : (y => M(x + 20, y, o.label, 24, K, {fit: 160}) + line([[x + 26 + Math.min(160, k.wide(o.label, 24, k.small)), y - 4], [x + w - 78, y - 4]], K, 2.5, part(t, .4 + i * .5, .25), {dash: [2, 7]}) + T(x + w - 20, y, `${unit}${o.value}`, 26, H, {a: 'end', fit: 80}))(top + 42 + i * step)).join('') + line([[x + 18, top + h - 92], [x + w - 18, top + h - 92]], K, 4), {dx: 0, dy: 460}) + g(quake(t, 3.15), slam(t, 3, 180, top + h - 54, M(x + 20, top + h - 42, total, 23, K, {fit: 120}) + g({x: x + w - 66, y: top + h - 48}, tag(0, -27, `${unit}${sum}`, 42, {face: big, f: is(Y, Y, Y, P), h: 60, turn: -5, room: 130}))))));
}});
