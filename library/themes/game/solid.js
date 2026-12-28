// The 3D of the Game theme (three/pieces): thick toy-like things with a dark edge, as in the games of the five looks, with the
// user's own pictures and reels in them.
//
//   export const mount = solid(defaults, {build, beats}, {around, exact});
//
// `build(k, p, s)` makes the scene once and answers draw(t, now), which moves it and answers {back, front}: marks of the brush of
// kit.js (a sheet of 360 x 640) for what is drawn under and over the solids. t waits for props.times (`beats`), now is the real
// second, for what never stops moving. At rest the camera sees 10.8 x 19.2 units at z = 0; UNIT (33.3) steps of the sheet are one.
//
// k is the brush: its colours, k.look (the look the video wears), k.count (how many pictures there are), and
//   k.world(t)     the far ground of the look: a day sky, a night with stars, rays, a dusk over the city
//   k.title(...)   the heading, one or two rows inside the apps' safe zone
// s has the solids below, `s.scene`, `s.camera`, `s.light`, and s.ground(y), the floor of the look.
// around   stands round the person: things in s.front are before them, the rest behind (storyboard: "behind": "around")
import {solids} from '/library/_shared/solids.js';
import {PI, piece} from './kit.js';

export {PI, clamp, glide, hash, land, mix, part, range, soft} from './kit.js';
export {UNIT} from '/library/_shared/solids.js';
export const solid = solids({looks: ['platformer', 'quest', 'arcade', 'mobile', 'world'], brush: piece.brush, settings, toys});

function settings(k) {
  const {look} = k, lead = look === 'quest' || look === 'world' ? 1 : look === 'mobile' ? 1.06 : 1.45, size = {platformer: 25, arcade: 25, quest: 44, mobile: 33, world: 40}[look];
  return {
    size,
    world: t => look === 'platformer' ? k.sky(t) : look === 'arcade' || look === 'quest' ? k.night(t) : look === 'mobile' ? k.rays(180, 330, k.S, k.lit(k.S, .16), t) : k.mark(c => { const v = c.createLinearGradient(0, 0, 0, 420); v.addColorStop(0, k.N); v.addColorStop(.5, k.N3); v.addColorStop(.8, k.blend(k.Q, k.H, .55)); v.addColorStop(1, k.Y); c.fillStyle = v; c.fillRect(0, 0, 360, 640); }),
    /** The colour of the floor, and of the lines on it. */
    floor: {platformer: k.G, quest: k.G2, arcade: k.N2, mobile: k.S2, world: k.N2}[look], grid: {platformer: k.G3, quest: k.G, arcade: k.S, mobile: k.S, world: k.N3}[look],
    /** What toys are made of here, in the order they are taken. */
    toys: {platformer: [k.Y, k.H, k.S, k.G3], quest: [k.B, k.L, k.Y, k.S], arcade: [k.S, k.Y, k.H, k.W], mobile: [k.H, k.Y, k.G, k.W], world: [k.Y, k.L, k.S, k.H]}[look],
    /** The heading: comes at second `a`, stands at y (the foot of its first row). */
    title(words, t, a = 0, {y = 122, by = size, colour = k.W, room = 268, most = 2} = {}) { return words ? k.pop(t, a, 180, y, k.lines(k.X, 180, y, words, by, colour, {a: 'middle', room, most, lead})) : ''; },
    /** A small line on a plate of its own, its middle at x, y. */
    tag(words, x, y, t, a = 0, {by = size * .62, f = k.Y, room = 250} = {}) { if (!words) return ''; const z = k.sized(words, by, room), w = k.wide(words, z) + z * 1.3, h = z * (k.pixels && look !== 'quest' ? 2.1 : 1.5), r = look === 'mobile' ? h / 2 : 0; return k.pop(t, a, x, y, k.R(x - w / 2 - 4, y - h / 2 - 4, w + 8, h + 8, k.N, r + (r ? 4 : 0)) + k.R(x - w / 2, y - h / 2, w, h, f, r) + k.T(x, y + z * (k.pixels && look !== 'quest' ? .5 : .35), words, z, k.on(f), {a: 'middle', fit: w})); },
  };
}

/** The toys of this theme alone. */
function toys(k, own, {plain, lit, hull, scene, T}) {
  return {
    /** The words s in cubes: a group whose cubes are g.children, in the order they are read; g.wide and g.high are its size with cubes of `u`. */
    cubes(words, u, skin) {
      const dots = dotsOf(words), g = new T.Group(), box = new T.BoxGeometry(u, u, u * 1.5), edge = new T.BoxGeometry(u + .11, u + .11, u * 1.5 + .11), m = lit(skin);
      for (const [x, y] of dots.at) { const c = new T.Mesh(box, m); c.castShadow = true; c.position.set((x - dots.w / 2 + .5) * u, (dots.h - y - .5) * u, 0); c.home = c.position.clone(); c.add(new T.Mesh(edge, hull)); g.add(c); }
      g.wide = dots.w * u; g.high = dots.h * u; return g;
    },
    cubesWide: words => dotsOf(words).w,
    coin(r = 1, h = .34) { const side = k.Y2, f = plain(own.face(2, 2, (W, H) => k.R(0, 0, W, H, k.Y) + k.O(W / 2, H / 2, W * .42, null, {stroke: k.Y3, sw: 4}) + k.R(W / 2 - 5, H * .27, 10, H * .46, k.Y2))); return own.drum(r, h, [side, f, f], {n: 32}); },
    /** The floor of the look at height y, with its lines, as far as the eye goes. */
    ground(y, colour = k.floor, grid = k.grid) {
      const map = own.face(2, 2, (W, H) => k.R(0, 0, W, H, colour) + (k.look === 'platformer' || k.look === 'quest' ? k.R(0, 0, W / 2, H / 2, grid, 0, .35) + k.R(W / 2, H / 2, W / 2, H / 2, grid, 0, .35) : k.R(0, 0, W, k.look === 'arcade' ? 2.4 : 1.6, grid) + k.R(0, 0, k.look === 'arcade' ? 2.4 : 1.6, H, grid)));
      map.wrapS = map.wrapT = T.RepeatWrapping; map.repeat.set(70, 70); const m = new T.Mesh(new T.PlaneGeometry(260, 260), lit(map)); m.rotation.x = -PI / 2; m.position.y = y; m.receiveShadow = true; scene.add(m); return m;
    },
  };
}

/** The squares a word is built of: Press Start 2P draws every letter in eight by eight. */
function dotsOf(words) {
  const text = String(words) || ' ', n = [...text].length, q = 4, c = Object.assign(document.createElement('canvas'), {width: n * 8 * q, height: 12 * q}), x = c.getContext('2d', {willReadFrequently: true}), at = [];
  x.font = `${8 * q}px "Press Start 2P"`; x.fillStyle = '#000'; x.fillText(text, 0, 11 * q); const d = x.getImageData(0, 0, c.width, c.height).data;
  for (let i = 0; i < n * 8; i++) for (let j = 0; j < 12; j++) if (d[4 * ((j * q + 2) * c.width + i * q + 2) + 3] > 128) at.push([i, j]);
  const top = Math.min(...at.map(a => a[1])), left = Math.min(...at.map(a => a[0])), w = Math.max(...at.map(a => a[0])) + 1 - left, h = Math.max(...at.map(a => a[1])) + 1 - top;
  return at.length ? {w, h, at: at.map(([i, j]) => [i - left, j - top])} : {w: 1, h: 1, at: []};
}
