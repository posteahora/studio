// A pane with an old belief on it stands before the shot; on the word it breaks, and the pieces fall. For myths, habits, "forget
// it". Solid. Props: title (up to 14 letters), label (over it), times ([the second it breaks]).
import {moment, plain, out, span, PI, range} from './_kit.js';
import {makeSolid} from './_solid.js';

export const meta = {duration: 4, live: true, opens: true};
export const defaults = {title: 'NO TIME', label: 'You used to say'};

const luck = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
export const mount = moment(defaults, {beats: [.1, 1.7]}, (k, p, s) => {
  const {C} = k, {T} = s, map = s.canvas(1080, 1920, x => { x.globalAlpha = .9; k.box(x, 0, 0, 1080, 1920, C.main); x.globalAlpha = 1; k.text(x, plain(p.label, 26), 540, 660, 110, C.onMain, 'center', 940); k.text(x, plain(p.title, 14), 540, 760 + k.sizeFor(330) * k.cap, 330, C.onMain, 'center', 960); }), glass = new T.MeshBasicMaterial({map, transparent: true, side: T.DoubleSide});
  // cracks run from the middle of the word: rings of uneven corners, cut into triangles
  const O = [.4, 1.2], RAYS = 13, rings = [0, 1.6, 3.6, 6.6, 11, 24], corner = (j, i) => { if (!j) return O; const a = (i % RAYS + .7 * (luck(j * 31 + i % RAYS) - .5)) / RAYS * 2 * PI, r = rings[j] * (.82 + .36 * luck(j * 17 + i % RAYS)); return [Math.max(-5.4, Math.min(5.4, O[0] + Math.cos(a) * r)), Math.max(-9.6, Math.min(9.6, O[1] + Math.sin(a) * r))]; }, shards = [];
  const shard = points => { const mid = [0, 1].map(d => points.reduce((sum, q) => sum + q[d], 0) / 3), g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(points.flatMap(q => [q[0] - mid[0], q[1] - mid[1], 0]), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(points.flatMap(q => [q[0] / 10.8 + .5, q[1] / 19.2 + .5]), 2)); const m = new T.Mesh(g, glass); m.userData = {mid, i: shards.length}; s.scene.add(m); shards.push(m); };
  for (const j of range(rings.length - 1)) for (const i of range(RAYS)) { const a = corner(j, i), b = corner(j, i + 1), d = corner(j + 1, i), e = corner(j + 1, i + 1); if (j) shard([a, b, d]); shard([b, e, d]); }
  return t => { const come = out(span(t, .1, .4)), gone = Math.max(0, t - 1.7);
    for (const m of shards) { const {mid: [x, y], i} = m.userData, far = Math.hypot(x - O[0], y - O[1]), f = Math.max(0, gone - far * .012), kick = 3.5 + 5 * luck(i); m.position.set(x + (x - O[0]) * f * 1.1, y - (1 - come) * 21 - 16 * f * f + (y - O[1]) * f * .5, .3 + f * kick); m.rotation.set(f * (luck(i + 9) - .5) * 9, f * (luck(i + 5) - .5) * 9, f * (luck(i + 2) - .5) * 5); m.visible = t > .1 && y - 16 * f * f > -22; }
    return {back: c => k.lv(0, 0, 1080, 1920), front(c) { const crack = span(t, 1.62, .08) * (1 - span(t, 1.7, .05)); if (crack > 0) { c.strokeStyle = C.onMain; c.lineWidth = 5; c.beginPath(); for (const i of range(RAYS)) { c.moveTo(540 + O[0] * 100, 960 - O[1] * 100); for (const j of [1, 2, 3, 4]) { const [x, y] = corner(j, i); if (j / 4 <= crack + .3) c.lineTo(540 + x * 100, 960 - y * 100); } } c.stroke(); } }}; };
}, makeSolid);
