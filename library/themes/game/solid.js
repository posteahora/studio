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
import {media} from '/library/_shared/common/moments/pieces/_kit.js';
import {makeSolid} from '/library/_shared/common/moments/pieces/_solid.js';
import {waited} from '/library/_shared/timed.js';
import {DEFAULT, PI, STANDS, brush, clamp, facesOf, glide, hash, inksOf, land, mix, part, propsOf, range, soft} from './kit.js';

export {PI, clamp, glide, hash, land, mix, part, range, soft};
export const UNIT = 100 / 3;
const SAMPLES = ['dish', 'cafe', 'living-room', 'kitchen', 'house', 'bag'].map(name => `/library/_shared/sample/places/${name}.svg`), LOOKS = ['platformer', 'quest', 'arcade', 'mobile', 'world'];

export function solid(defaults, {build, beats = []}, {around = false, exact = []} = {}) {
  return async (el, props = defaults, {look, palette, variant} = {}) => {
    const {images, ...sample} = defaults, p = propsOf(sample, props, exact), query = new URLSearchParams(location.search), still = query.has('render') && !query.has('embed'), life = Number(props?.life) || 0, times = Array.isArray(props?.times) ? props.times : [];
    const asked = (Array.isArray(props?.images) ? props.images : []).filter(src => typeof src === 'string' && src).slice(0, 12), held = images === undefined ? [] : await Promise.all((asked.length ? asked : SAMPLES).map(src => media(src, still)));
    const worn = LOOKS.includes(variant) ? variant : LOOKS[0], C = inksOf(palette ?? DEFAULT), k = brush(C, worn, facesOf(worn, look), {live: null, cut: null, held: []}, held.map(h => h.picture)); k.count = held.length; Object.assign(k, settings(k));
    const canvas = Object.assign(document.createElement('canvas'), {width: 1080, height: 1920}), c = canvas.getContext('2d'); Object.assign(canvas.style, {display: 'block', width: '100%', height: '100%', objectFit: 'cover'}); el.append(canvas);
    const s = things(k, held), draw = build(k, p, s), clockOf = times.some(Number.isFinite) ? waited(beats, times, Math.max(STANDS, life)) : t => t;
    el.__dispose = () => { held.forEach(h => h.close()); s.close(); };
    const show = t => {
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, 1080, 1920);
      k.wipe(); s.start(); const {back = '', front = ''} = draw(clockOf(t), t) ?? {}, flat = marks => { c.setTransform(3, 0, 0, 3, 0, 0); k.paint(c, marks); c.setTransform(1, 0, 0, 1, 0, 0); };
      c.globalAlpha = around && life ? 1 - part(t, life - .28, .24) : 1;
      if (props?.part !== 'front') flat(around ? back : k.world(t) + back);
      if (around && (props?.part === 'back' || props?.part === 'front')) s.only(props.part === 'front', () => s.draw(c)); else s.draw(c);
      if (props?.part !== 'back') flat(front);
    };
    let turn = Promise.resolve();
    return {seek(t) {
      const waits = held.map(h => h.ready(t)).filter(Boolean); if (!waits.length) return show(t);
      return turn = turn.catch(() => {}).then(async () => { await Promise.all(waits); show(t); });
    }};
  };
}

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

function things(k, held) {
  const s = makeSolid({C: {dark: k.N}}), {T, scene} = s, lit = m => m?.isMaterial ? m : s.material(m), plain = m => new T.MeshBasicMaterial(m?.isTexture ? {map: m} : {color: m}), moving = i => held[i % Math.max(1, held.length)]?.picture.tagName === 'VIDEO';
  const light = scene.children.find(o => o.isDirectionalLight); light.position.set(-9, 20, 18); light.intensity = 2.1; scene.children.find(o => o.isAmbientLight).intensity = 1.7; Object.assign(light.shadow.camera, {left: -26, right: 26, top: 26, bottom: -26, far: 110}); light.shadow.radius = 3; scene.add(light.target);
  const hull = new T.MeshBasicMaterial({color: k.N, side: T.BackSide}), E = .11;
  const own = {
    light, T,
    group(...parts) { const g = new T.Group(); g.add(...parts.filter(Boolean)); return g; },
    put(thing, x, y, z = 0) { thing.position.set(x, y, z); return thing; },
    add(...parts) { scene.add(...parts); return parts[0]; },
    /** A box w x h x d with the dark edge. `skin` is a colour, or six of right, left, top, bottom, front, back. */
    box(w, h, d, skin, {edge = E} = {}) { const g = new T.BoxGeometry(w, h, d), m = new T.Mesh(g, Array.isArray(skin) ? skin.map(lit) : lit(skin)); m.castShadow = m.receiveShadow = true; if (edge) { const e = new T.Mesh(new T.BoxGeometry(w + 2 * edge, h + 2 * edge, d + 2 * edge), hull); m.add(e); } return m; },
    /** A round one: a coin, a post, a plinth. */
    drum(r, h, skin, {n = 40, top = r, edge = E} = {}) { const m = new T.Mesh(new T.CylinderGeometry(top, r, h, n), Array.isArray(skin) ? skin.map(lit) : lit(skin)); m.castShadow = m.receiveShadow = true; if (edge) m.add(new T.Mesh(new T.CylinderGeometry(top + edge, r + edge, h + 2 * edge, n), hull)); return m; },
    ball(r, skin, {edge = E} = {}) { const m = new T.Mesh(new T.SphereGeometry(r, 28, 18), lit(skin)); m.castShadow = true; if (edge) m.add(new T.Mesh(new T.SphereGeometry(r + edge, 28, 18), hull)); return m; },
    /** A face w x h units large, drawn with the brush in steps of the sheet: draw(W, H) answers its marks. `lives` draws it again for every frame. */
    face: (w, h, draw, lives = false) => s.canvas(Math.round(w * 100), Math.round(h * 100), x => { x.save(); x.scale(3, 3); k.paint(x, draw(w * UNIT, h * UNIT)); x.restore(); }, lives),
    /** The user's picture i as a face that no shade falls on, `over(W, H)` drawn on it. */
    photo: (i, w, h, over = () => '') => plain(own.face(w, h, (W, H) => k.photo(i, 0, 0, W, H) + over(W, H), moving(i))),
    /** A picture in a thick frame of one colour, d deep. */
    framed(i, w, h, {d = .5, rim = .3, colour = k.W, over, back = colour} = {}) { return own.box(w + 2 * rim, h + 2 * rim, d, [colour, colour, colour, colour, plain(own.face(w + 2 * rim, h + 2 * rim, (W, H) => k.R(0, 0, W, H, colour) + k.photo(i, rim * UNIT, rim * UNIT, w * UNIT, h * UNIT) + (over?.(W, H) ?? ''), moving(i))), back]); },
    glow: colour => plain(colour),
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
    /** Looks from a to the point b. */
    look(a, b) { s.camera.position.set(...a); s.camera.lookAt(...b); },
    /** Where a point of the scene is on the sheet, once the camera stands. */
    at(x, y, z = 0) { s.camera.updateMatrixWorld(); s.camera.updateProjectionMatrix(); const v = new T.Vector3(x, y, z).project(s.camera); return [180 + v.x * 180, 320 - v.y * 320]; },
    front(thing) { thing.userData.front = true; scene.add(thing); return thing; },
    /** Draws only what stands before the person, or only the rest. */
    only(front, render) { const all = scene.children.filter(o => !o.isLight), seen = all.map(o => o.visible); all.forEach((o, i) => { o.visible = seen[i] && !!o.userData.front === front; }); render(); all.forEach((o, i) => { o.visible = seen[i]; }); },
  };
  return Object.assign(s, own);
}

/** The squares a word is built of: Press Start 2P draws every letter in eight by eight. */
function dotsOf(words) {
  const text = String(words) || ' ', n = [...text].length, q = 4, c = Object.assign(document.createElement('canvas'), {width: n * 8 * q, height: 12 * q}), x = c.getContext('2d', {willReadFrequently: true}), at = [];
  x.font = `${8 * q}px "Press Start 2P"`; x.fillStyle = '#000'; x.fillText(text, 0, 11 * q); const d = x.getImageData(0, 0, c.width, c.height).data;
  for (let i = 0; i < n * 8; i++) for (let j = 0; j < 12; j++) if (d[4 * ((j * q + 2) * c.width + i * q + 2) + 3] > 128) at.push([i, j]);
  const top = Math.min(...at.map(a => a[1])), left = Math.min(...at.map(a => a[0])), w = Math.max(...at.map(a => a[0])) + 1 - left, h = Math.max(...at.map(a => a[1])) + 1 - top;
  return at.length ? {w, h, at: at.map(([i, j]) => [i - left, j - top])} : {w: 1, h: 1, at: []};
}
