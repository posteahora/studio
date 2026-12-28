// The 3D of the PosteAhora theme (three/pieces): real solids with the user's own reels on them, drawn in the four looks.
//
// `export const mount = solid(defaults, {talk, bolt, ui, cutout}, {around})`. Each look is {build(k, p, s), beats}: `build` makes
// the scene once and returns draw(t, now), which moves it and returns {back(c), front(c)}, what is drawn on the 1080 x 1920
// canvas under and over the solids. t waits for props.times (`beats`, as in film.js), now is the real second, for what never
// stops moving. `around: true` stands round the person, without a ground: a solid with userData.front is before them, the rest behind.
//
// One unit is 100 px: at rest the camera sees 10.8 x 19.2 of them at z = 0. `s` is the renderer, its slabs and its letters (_shared/scene3d.js),
// `k` the colours of draw.js and the shapes below. Words are only ever drawn on a canvas, and pictures come from the project or the library
// (media()). p.items are the user's own: {src, name, text}, a photo or a clip; k.item(i) goes round them when there are fewer than places.
import {clamp, list, media, object, plain, range} from '/library/_shared/common/moments/pieces/_kit.js';
import {makeSolid} from '/library/_shared/common/moments/pieces/_solid.js';
import {solids} from '/library/_shared/scene3d.js';
import {blend} from '/library/_shared/palette.js';
import {BOLT, BUBBLE, glide, inksOf, land, mix, part, waited, wordsOf} from './draw.js';

const PI = Math.PI, STANDS = 3.4, POINTS = BOLT.slice(1, -1).split(/[LH]/).reduce((all, pair) => { const [x, y = all.at(-1)[1]] = pair.trim().split(' ').map(Number); return [...all, [x, y]]; }, []).slice(0, 6).map(([x, y]) => [x - 497, y - 485]);
export {PI, clamp, glide, land, mix, part, range};
/** Fast at first, then still: how things of this theme arrive. */
export const arrive = x => x >= 1 ? 1 : 1 - 2 ** (-10 * x);
export const fall = x => x ** 3;
const rnd = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5; return x - Math.floor(x); };

export function solid(defaults, drawings, {around = false} = {}) {
  return async (el, props = defaults, {look, palette, variant} = {}) => {
    const id = Object.hasOwn(drawings, variant ?? '') ? variant : 'talk', {build, beats = []} = drawings[id], C = inksOf(palette ?? {main: '#824CFF', dark: '#14161C', light: '#F6F7F9', second: '#E6F75A'});
    const {items: samples, ...words} = defaults, query = new URLSearchParams(location.search), exact = query.has('render') && !query.has('embed'), life = Number(props?.life) || 0;
    const items = await Promise.all(list(props?.items ?? samples, 20).map(object).map(async e => ({name: plain(e.name, 22), text: plain(e.text, 30), focus: e.focus, ...(e.src ? await media(e.src, exact) : {})})));
    const canvas = Object.assign(document.createElement('canvas'), {width: 1080, height: 1920}), c = canvas.getContext('2d'); Object.assign(canvas.style, {display: 'block', width: '100%', height: '100%', objectFit: 'cover'}); el.append(canvas);
    const k = shapes({...C, dark: C.D}, {head: look?.head ?? 'Outfit', body: look?.body ?? 'Manrope'}, items), s = makeSolid(k), more = solids(k); more.attach(s); Object.assign(s, more); k.use(s, id);
    const draw = build(k, {...wordsOf(words, props), items}, s), clockOf = Array.isArray(props?.times) && props.times.some(Number.isFinite) ? waited(beats, props.times, Math.max(STANDS, life)) : t => t;
    el.__dispose = () => { for (const item of items) item.close?.(); s.close(); };
    const paint = t => {
      const gone = around && life ? part(t, life - .24, .22) : 0;
      c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 1080, 1920); c.globalAlpha = 1 - gone; c.translate(0, 60 * gone); s.start();
      const {back, front, lift = 0} = draw(clockOf(t), t);
      if (props?.part !== 'front') back?.(c);
      if (!around || !props?.part) s.draw(c, {lift}); else half(s, props.part === 'front', () => s.draw(c, {lift}));
      if (props?.part !== 'back') front?.(c);
    };
    let turn = Promise.resolve();
    return {seek(t) {
      const waits = items.map(item => item.ready?.(t)).filter(Boolean); if (!waits.length) return paint(t);
      return turn = turn.catch(() => {}).then(async () => { await Promise.all(waits); paint(t); });
    }};
  };
}

/** Draws only what stands before the person, or only what stands behind. */
function half(s, front, render) {
  const things = s.scene.children.filter(thing => !thing.isLight), seen = things.map(thing => thing.visible);
  things.forEach((thing, i) => { thing.visible = seen[i] && !!thing.userData.front === front; }); render(); things.forEach((thing, i) => { thing.visible = seen[i]; });
}

/** The colours, what is drawn on canvases, and the solids. */
function shapes(C, fonts, items) {
  const {V, L, D, W, WH, on} = C; let s, T, look;
  // more shades than a flat drawing needs: the sides of solids
  const k = {...C, C, fonts, items, L2: blend(L, '#000000', .2), pale: blend(V, WH, .8), edge: blend(W, D, .13), grey1: C.grey(.12), grey2: C.grey(.55), use(solid, id) { s = solid; T = s.T; look = id; }, font: size => `800 ${size}px "${fonts.head}"`};
  k.item = i => items[i % Math.max(1, items.length)] ?? {}; const moving = item => item.picture?.tagName === 'VIDEO';

  // ---------- on a canvas
  k.poly = (c, points, fill) => { c.fillStyle = fill; c.beginPath(); points.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); c.fill(); };
  k.box = (c, x, y, w, h, fill, r = 0) => { c.fillStyle = fill; c.beginPath(); if (r) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); c.fill(); };
  /** One line of words, made smaller where it would be wider than `fit`. */
  k.text = (c, words, x, y, size, fill, align = 'left', {fit = Infinity, body = false, w = body ? 700 : 800} = {}) => {
    const set = px => { c.font = `${w} ${px}px "${body ? fonts.body : fonts.head}"`; c.letterSpacing = body ? '0px' : `${-.02 * px}px`; return c.measureText(words).width; };
    const wide = set(size); if (wide > fit) set(size * fit / wide); c.fillStyle = fill; c.textAlign = align; c.fillText(words, x, y); c.letterSpacing = '0px';
  };
  k.wide = (words, size) => { const c = (k.pen ??= document.createElement('canvas').getContext('2d')); c.font = k.font(size); return c.measureText(words).width * .985; };
  k.photo = (c, item, x, y, w, h, r = 0) => {
    const p = item.picture, iw = p?.videoWidth || p?.naturalWidth, ih = p?.videoHeight || p?.naturalHeight; if (!iw) return k.box(c, x, y, w, h, C.V3, r);
    const q = Math.max(w / iw, h / ih), sw = w / q, sh = h / q, [fx, fy] = Array.isArray(item.focus) ? item.focus.map(v => clamp(Number(v) || 0)) : [.5, .35];
    c.save(); if (r) { c.beginPath(); c.roundRect(x, y, w, h, r); c.clip(); } c.drawImage(p, (iw - sw) * fx, (ih - sh) * fy, sw, sh, x, y, w, h); c.restore();
  };
  k.bolt2 = (c, x, y, h, fill, r = -.17) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(h / 378, h / 378); k.poly(c, POINTS, fill); c.restore(); };
  k.check = (c, x, y, size, fill) => { c.strokeStyle = fill; c.lineWidth = size * .22; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(x - size * .5, y); c.lineTo(x - size * .14, y + size * .36); c.lineTo(x + size * .52, y - size * .38); c.stroke(); };
  /** The four networks as plain signs, about 40 wide. */
  k.net = (c, i, x, y, q, fill, knock) => {
    c.save(); c.translate(x, y); c.scale(q, q); c.strokeStyle = c.fillStyle = fill; c.lineWidth = 5; c.beginPath();
    if (i === 0) { c.roundRect(-17, -17, 34, 34, 11); c.stroke(); c.beginPath(); c.arc(0, 0, 7.5, 0, 7); c.stroke(); c.beginPath(); c.arc(9.5, -9.5, 2.4, 0, 7); c.fill(); }
    if (i === 1) { c.lineWidth = 6.5; c.stroke(new Path2D('M3 -19V8a9 9 0 1 1-9-9M3 -19c1 8 6 12 13 12')); }
    if (i === 2) { c.roundRect(-21, -15, 42, 30, 9); c.fill(); k.poly(c, [[-5, -7], [8, 0], [-5, 7]], knock); }
    if (i === 3) c.fill(new Path2D('M3.5 20V3H10l1.5-8H3.5v-4c0-3 1.4-4.5 4.5-4.5h4v-7c-1-.2-3-.5-5-.5C.5 -21-4 -17-4 -10v5h-7v8h7v17Z')); c.restore();
  };
  /** The user's reel: the picture, its words on a plate, whose it is. */
  k.reel = (c, item, w = 420, h = 740, words = true) => {
    k.photo(c, item, 0, 0, w, h); if (!words || !(item.text || item.name)) return;
    const g = c.createLinearGradient(0, h * .5, 0, h), plate = items.indexOf(item) % 2 ? L : WH; g.addColorStop(0, '#0000'); g.addColorStop(1, '#000b'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    if (item.text) { const wide = Math.min(w - 40, k.wide(item.text, 44) + 34); k.box(c, (w - wide) / 2, h * .66, wide, 64, plate, 14); k.text(c, item.text, w / 2, h * .66 + 47, 44, on(plate), 'center', {fit: wide - 24}); }
    if (item.name) { c.fillStyle = V; c.beginPath(); c.arc(46, h - 52, 22, 0, 7); c.fill(); k.bolt2(c, 46, h - 52, 30, L); k.text(c, item.name, 80, h - 41, 32, WH, 'left', {body: true, fit: w - 100}); }
  };
  /** A texture w x h, `q` times finer. */
  k.map = (w, h, paint, {q = 1, live = false} = {}) => s.canvas(Math.round(w * q), Math.round(h * q), c => { c.save(); c.scale(q, q); paint(c, w, h); c.restore(); }, live);
  k.reelMap = (item, w = 420, h = 740, {q = 1, words = true} = {}) => k.map(w, h, c => k.reel(c, item, w, h, words), {q, live: moving(item)});
  k.moves = (...some) => some.some(moving);
  /** The outline of a torn piece of paper. */
  k.tear = (c, w, h, margin, seed, rough = 5) => {
    const n = 26, m = Math.round(n * 1.4), off = i => (rnd(seed * 31 + i) - .5) * 2 * rough; c.beginPath();
    for (const i of range(n)) c.lineTo(margin + (w - 2 * margin) * i / n, margin + off(i)); for (const i of range(m)) c.lineTo(w - margin + off(i + 50), margin + (h - 2 * margin) * i / m);
    for (const i of range(n)) c.lineTo(w - margin - (w - 2 * margin) * i / n, h - margin + off(i + 100)); for (const i of range(m)) c.lineTo(margin + off(i + 150), h - margin - (h - 2 * margin) * i / m); c.closePath();
  };
  k.print = (w, h, seed, paint, {margin = 16, rough = 3, q = 1.3, live = false} = {}) => k.map(w, h, c => { k.tear(c, w, h, 8, seed); c.fillStyle = WH; c.fill(); c.save(); k.tear(c, w, h, margin, seed + 3, rough); c.clip(); paint(c, w, h); c.restore(); }, {q, live});

  // ---------- solids
  const cover = (shape, w, h, m) => { const g = new T.ShapeGeometry(shape, 10), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5); return new T.Mesh(g, s.material(m)); };
  k.cover = cover; k.shape = points => { const o = new T.Shape(); points.forEach((p, i) => i ? o.lineTo(...p) : o.moveTo(...p)); o.closePath(); return o; };
  /** Any outline made d thick: `front` is a colour or a texture w x h units large, `back` too (its outline is mirrored: backShape). */
  k.solid = (shape, w, h, d, front, side = D, {bevel = 0, back = null, backShape = shape} = {}) => {
    const g = new T.Group(), body = new T.Mesh(new T.ExtrudeGeometry(shape, {depth: d - 2 * bevel, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 10}), s.material(side)); body.position.z = -d / 2 + bevel; body.castShadow = true; g.add(body);
    if (front) { g.front = cover(shape, w, h, front); g.front.position.z = d / 2 + .012; g.add(g.front); }
    if (back) { const b = cover(backShape, w, h, back); b.rotation.y = PI; b.position.z = -d / 2 - .012; g.add(b); } return g;
  };
  k.slab = (w, h, d, front, side, {r = .3, ...o} = {}) => k.solid(s.outline(w, h, r), w, h, d, front, side, o);
  /** A speech bubble with its tail at the lower left (side -1) or right (1). */
  k.bubble = (w, h, r, side = -1, q = 1) => {
    const o = new T.Shape(), x = -w / 2, y = -h / 2, tail = .55 * q; o.moveTo(x + r, -y); o.lineTo(-x - r, -y); o.absarc(-x - r, -y - r, r, PI / 2, 0, true);
    if (side > 0) { o.lineTo(-x, y - tail); o.lineTo(-x - r * 1.5, y); o.lineTo(x + r, y); o.absarc(x + r, y + r, r, PI * 1.5, PI, true); } else { o.lineTo(-x, y + r); o.absarc(-x - r, y + r, r, 0, -PI / 2, true); o.lineTo(x + r * 1.5, y); o.lineTo(x, y - tail); }
    o.lineTo(x, -y - r); o.absarc(x + r, -y - r, r, PI, PI / 2, true); return o;
  };
  /** A bubble with one to three lines in it. */
  k.said = (words, w, h, side, fill, dark, {d = .55, size = .42} = {}) => k.solid(k.bubble(w, h, Math.min(w, h) * .36, side), w, h, d, k.map(w * 100, h * 100, (c, x, y) => {
    const lines = [words].flat().filter(Boolean), z = y * size / Math.max(1, lines.length) * (lines.length > 1 ? 1.35 : 1); k.box(c, 0, 0, x, y, fill); lines.forEach((line, i) => k.text(c, line, x / 2, y / 2 + z * .35 + (i - (lines.length - 1) / 2) * z * 1.12, z, on(fill), 'center', {fit: x * .84}));
  }, {q: 1.4}), dark);
  /** The bolt of the brand's sign, h high. */
  k.bolt = (h, d, colour, bevel = .1) => k.solid(k.shape(POINTS.map(([x, y]) => [x * h / 378, -y * h / 378])), 1, 1, d, null, colour, {bevel});
  /** The brand's sign: the bubble with the bolt on it (g.bolt). */
  k.logo = (h, d, back = V, inner = L) => {
    const o = new T.Shape(), X = v => (v - 500) / 600, Y = v => (490 - v) / 600; let x = 0, y = 0;
    for (const [, kind, rest] of BUBBLE.matchAll(/([MCVHLZ])([^MCVHLZ]*)/g)) { const n = (rest.match(/[\d.]+/g) ?? []).map(Number); if (kind === 'Z') continue; if (kind === 'H') x = n[0]; else if (kind === 'V') y = n[0]; else [x, y] = n.slice(-2); if (kind === 'M') o.moveTo(X(x), Y(y)); else if (kind === 'C') o.bezierCurveTo(X(n[0]), Y(n[1]), X(n[2]), Y(n[3]), X(x), Y(y)); else o.lineTo(X(x), Y(y)); }
    const body = new T.Mesh(new T.ExtrudeGeometry(o, {depth: d / h, bevelEnabled: true, bevelSize: .012, bevelThickness: .012, bevelSegments: 3, curveSegments: 16}), s.material(back)); body.castShadow = true; body.position.z = -d / h / 2;
    const held = s.group(body); held.scale.setScalar(h); const bolt = k.bolt(h * .62, d * .45, inner, .06); bolt.rotation.z = .17; bolt.position.z = d * .62; const g = s.group(held, bolt); g.bolt = bolt; return g;
  };
  /** A sheet of paper: bent, a little twisted; `one` side only for a page that is turned. */
  k.sheet = (w, h, map, bend = 0, twist = 0, {one = false} = {}) => {
    const g = new T.PlaneGeometry(w, h, 16, 16), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) / w, y = p.getY(i) / h; p.setZ(i, bend * (x * x * 4 - .4) * w * .1 + twist * x * y * w * .3); } g.computeVertexNormals();
    const m = new T.Mesh(g, new T.MeshLambertMaterial({map, alphaTest: .5, side: one ? T.FrontSide : T.DoubleSide})); m.customDepthMaterial = new T.MeshDepthMaterial({depthPacking: T.RGBADepthPacking, map, alphaTest: .5}); m.castShadow = m.receiveShadow = true; return m;
  };
  /** The shadow of everything on a wall at z. */
  k.wall = (z, opacity = .22, to = s.scene) => { const m = new T.Mesh(new T.PlaneGeometry(160, 160), new T.ShadowMaterial({opacity})); m.position.z = z; m.receiveShadow = true; to.add(m); return m; };
  k.front = thing => { thing.userData.front = true; return thing; };

  // ---------- the title over a scene, one line, as each look writes it. x, y: its middle; q: 0 to 1
  const title = {
    bolt(c, words, x, y, h, fill, q) {
      const size = Math.min(h * .72, h * .72 * (960 - h * .7) / k.wide(words, h * .72)), w = k.wide(words, size) + h * .7, l = x - w / 2, r = x + w / 2; c.save(); c.beginPath(); c.rect(l - 20, y - h, (w + 40) * q, h * 2); c.clip();
      k.poly(c, [[l + 12, y - h / 2], [r, y - h / 2], [r - 20, y], [r + 12, y - 4], [r - 22, y + h / 2], [l - 10, y + h / 2]], fill); k.text(c, words, x, y + size * .35, size, on(fill), 'center'); c.restore();
    },
    talk(c, words, x, y, h, fill, q) {
      const size = Math.min(h * .62, h * .62 * (960 - h * .9) / k.wide(words, h * .62)), w = k.wide(words, size) + h * .9, z = Math.max(.001, land(q)); c.save(); c.translate(x - w / 2, y + h / 2); c.scale(z, z); c.translate(w / 2, -h / 2);
      k.box(c, -w / 2, -h / 2, w, h, fill, h * .42); k.poly(c, [[-w / 2, -h * .05], [-w / 2, h * .78], [-(w / 2 - h * .6), h * .45]], fill); k.text(c, words, 0, size * .35, size, on(fill), 'center'); c.restore();
    },
    ui(c, words, x, y, h, fill, q) {
      const size = Math.min(h * .66, h * .66 * (900 - h * .7) / k.wide(words, h * .66)), w = k.wide(words, size) + h * .7, z = mix(1.12, 1, arrive(q)); c.save(); c.globalAlpha *= clamp(q * 3); c.translate(x, y); c.scale(z, z); k.box(c, -w / 2, -h / 2, w, h, fill, 10); k.text(c, words, 0, size * .35, size, on(fill), 'center');
      c.strokeStyle = L; c.lineWidth = 5; c.strokeRect(-w / 2 - 10, -h / 2 - 10, w + 20, h + 20); for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(c, a * (w / 2 + 10) - 10, b * (h / 2 + 10) - 10, 20, 20, L, 4); c.restore();
    },
    cutout(c, words, x, y, h, fill, q) {
      const size = Math.min(h * .66, h * .66 * (960 - h * .9) / k.wide(words, h * .66)), w = k.wide(words, size) + h * .9; c.save(); c.translate(x, y + (1 - arrive(q)) * 160); c.rotate(-.03 + (1 - arrive(q)) * .1); c.globalAlpha *= clamp(q * 4); c.translate(-w / 2, -h / 2);
      c.save(); Object.assign(c, {shadowColor: '#0005', shadowBlur: 18, shadowOffsetY: 8}); k.tear(c, w, h, 0, 5); c.fillStyle = fill; c.fill(); c.restore(); k.text(c, words, w / 2, h / 2 + size * .35, size, on(fill), 'center'); c.restore();
    },
  };
  k.title = (c, words, y, h, fill, q, x = 540) => { if (words && q > 0) title[look](c, words, x, y, h, fill, q); };
  return k;
}
/** The sheet of the frame in one colour, with other fields on it: [[points, colour], ...]. */
export const ground = (k, colour, ...fields) => c => { k.box(c, 0, -60, 1080, 2040, colour); for (const [points, fill] of fields) k.poly(c, points, fill); };
