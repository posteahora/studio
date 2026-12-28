// A row of tall plates with words on them falls one on another, and the last one is the shot, which stands up. For causes and
// effects, "one mistake and all the rest". Solid. Props: items (3 to 5 words).
import {moment, list, plain, glide, span, mix, PI} from './_kit.js';
import {makeSolid} from './_solid.js';

export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {items: ['No plan', 'No budget', 'Wrong price', 'Tired team', 'Closed']};

export const mount = moment(defaults, {beats: [.6], leave: 2.85}, (k, p, s) => {
  const {C} = k, {T} = s, words = list(p.items, 5, defaults.items).map(e => plain(e, 12)).filter(Boolean), n = words.length, GAP = 5, L = 9, W = 5.6;
  const plates = words.map((word, i) => { const g = new T.Group(), fill = [C.main, C.light, C.grey][i % 3], map = s.canvas(560, 900, x => { k.box(x, 0, 0, 560, 900, fill); const parts = word.split(' ').slice(0, 2); parts.forEach((e, j) => k.text(x, e, 280, 330 + (j - (parts.length - 1) / 2) * 200 + k.sizeFor(200) * k.cap / 2, 200, C.on(fill), 'center', 490)); }), m = s.slab(W, L, .9, map, {side: fill === C.light ? C.soft : C.shade, back: map, r: k.lean ? 0 : .4}); m.position.y = L / 2; g.add(m); s.scene.add(g); return g; });
  const me = new T.Group(), shot = s.shotSlab(10.8, 19.2, .3, {side: C.main}); shot.position.y = 9.6; me.add(shot); s.scene.add(me); const floor = new T.Mesh(new T.PlaneGeometry(200, 200), new T.ShadowMaterial({opacity: .42})); floor.rotation.x = -PI / 2; floor.position.y = -7; floor.receiveShadow = true; s.scene.add(floor);
  const z = i => -4 - (i + 1) * GAP;
  return t => { const away = glide(span(t, .02, .5)), full = glide(span(t, 2.85, .8)), look = away * (1 - full), side = look * .92, run = glide(span(t, .6, .3 + n * .24)), mid = mix(z(0) - 1, z(n - 1) + 1, run);
    s.camera.position.set(Math.sin(side) * 24 * look, 6 * look, mix(26.4, mid + 15, look)); s.camera.rotation.set(0, 0, 0); if (look > 0) { const aim = new T.Vector3(mix(0, -.8, look), mix(0, -2.6, look), mix(0, mid, look)); s.camera.lookAt(aim); }
    plates.forEach((g, i) => { const q = span(t, .75 + i * .24, .42), rest = i < n - 1 ? 1.02 : 1.44; g.position.set(0, -7 - 24 * (1 - away) - full * 20, z(i)); g.rotation.x = -q * q * rest * .98; g.visible = away > .02 && full < .98; });
    const hit = .75 + n * .24 + .1, down = glide(span(t, 0, .4)), rise = glide(span(t, hit, .5)); me.position.set(0, mix(mix(-9.6, -7, down), -9.6, full), mix(t < .5 ? -down * 40 : z(n) - 6, 0, full)); me.scale.setScalar(mix(t < .5 ? 1 - down * .4 : .62, 1, full)); me.rotation.x = t < .5 ? -down * 1.5 : -(1 - rise) * 1.5; return {back: c => k.ground(c, C.dark, C.floor, 1240, 1180)}; };
}, makeSolid);
