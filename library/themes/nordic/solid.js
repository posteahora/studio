// The 3D of the Nordic theme (three/pieces, and the scenes of moments/ that need it): white matte things under one soft light,
// with real pictures and thin words on them.
//
//   export const mount = solid(defaults, {build, beats}, {around, shot});
//
// `build(k, p, s)` makes the scene once and answers draw(t, now), which moves it and answers {back, front}: marks of the brush of
// draw.js (a sheet of 360 x 640) for what is drawn under and over the solids. t waits for props.times (`beats`), now is the real
// second, for what never stops moving. One unit is a tenth of the frame's width less a little: at rest the camera sees 10.8 x
// 19.2 of them at z = 0, so that UNIT (33.3) steps of the sheet are one unit; words on a solid are written in the same steps.
//
// k has the colours and the brush, and k.count, how many pictures there are; s has the solids below, `s.scene`, `s.camera`, `s.light`.
// around   stands round the person, without a ground: things in s.front are before them, the rest behind ("behind": "around")
// shot     shows the person's own video: s.live(w, h, sy) and s.cut(w, h) are its textures
import {media, sampleShot} from '/library/_shared/common/moments/pieces/_kit.js';
import {makeSolid} from '/library/_shared/common/moments/pieces/_solid.js';
import {solids} from '/library/_shared/scene3d.js';
import {blend} from '/library/_shared/palette.js';
import {waited, wordsOf} from '/library/_shared/timed.js';
import {DEFAULT, brush, clamp, glide, inksOf, mix, part, soft} from './draw.js';

export {clamp, glide, mix, part, soft};
export const PI = Math.PI, UNIT = 100 / 3, STANDS = 4;
const SAMPLES = ['dish', 'cafe', 'living-room', 'kitchen', 'house', 'bag'].map(name => `/library/_shared/sample/places/${name}.svg`);

export function solid(defaults, {build, beats = []}, {around = false, shot: films = false} = {}) {
  return async (el, props = defaults, {look, palette} = {}) => {
    const {images, ground: _, ...sample} = defaults, p = wordsOf(sample, props), query = new URLSearchParams(location.search), exact = query.has('render') && !query.has('embed'), life = Number(props?.life) || 0, times = Array.isArray(props?.times) ? props.times : [];
    const asked = (Array.isArray(props?.images) ? props.images : []).filter(src => typeof src === 'string' && src).slice(0, 12), held = images === undefined ? [] : await Promise.all((asked.length ? asked : SAMPLES).map(src => media(src, exact)));
    const C = inksOf(palette ?? DEFAULT, ['paper', 'soft', 'main'].includes(props?.ground) ? props.ground : 'paper'), night = palette?.ground === 'dark', name = font => String(font).replace(/["\\]/g, '');
    // what solids are made of: white on a light paper, a lighter shade of it on a dark one
    Object.assign(C, {white: blend(C.N, C.W, night ? .16 : .55), side: blend(C.N, night ? C.W : C.K, night ? .3 : .1), edge: night ? blend(C.N, C.W, .4) : C.W});
    const film = {live: null, cut: null, held: []}, k = brush(C, {head: name(look?.head ?? 'Albert Sans'), body: name(look?.body ?? 'Albert Sans')}, held.map(h => h.picture), film); k.count = held.length; Object.assign(k, {white: C.white, side: C.side, edge: C.edge});
    const canvas = Object.assign(document.createElement('canvas'), {width: 1080, height: 1920}), c = canvas.getContext('2d'); Object.assign(canvas.style, {display: 'block', width: '100%', height: '100%', objectFit: 'cover'}); el.append(canvas);
    const given = typeof props?.shot?.frame === 'function' ? props.shot : null, source = films ? given ?? await sampleShot() : null, s = things(k, C, held, film), draw = build(k, p, s), clockOf = times.some(Number.isFinite) ? waited(beats, times, Math.max(STANDS, life)) : t => t;
    el.__dispose = () => { held.forEach(h => h.close()); s.close(); if (source && !given) source.close(); };
    const show = (t, now) => {
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, 1080, 1920); if (films) { if (!now?.live) return; Object.assign(film, {live: now.live, cut: now.cut ?? null, face: now.face}); }
      k.wipe(); s.start(); const {back = '', front = ''} = draw(clockOf(t), t) ?? {}, flat = marks => { c.setTransform(3, 0, 0, 3, 0, 0); k.paint(c, marks); c.setTransform(1, 0, 0, 1, 0, 0); };
      c.globalAlpha = around && life ? 1 - part(t, life - .28, .24) : 1;
      if (props?.part !== 'front') flat(around ? back : k.paper() + back);
      if (around && (props?.part === 'back' || props?.part === 'front')) s.only(props.part === 'front', () => s.draw(c)); else s.draw(c);
      if (props?.part !== 'back') flat(front);
    };
    let turn = Promise.resolve();
    return {seek(t) {
      const waits = held.map(h => h.ready(t)).filter(Boolean), now = source?.frame(t);
      if (!waits.length && !now?.then) return show(t, now);
      return turn = turn.catch(() => {}).then(async () => { const [first] = await Promise.all([now, ...waits]); show(t, first); });
    }};
  };
}

function things(k, C, held, film) {
  const s = makeSolid({C: {dark: C.night}}), {T, scene} = s, more = solids({C: {}}); more.attach(s);
  const light = scene.children.find(o => o.isDirectionalLight); light.intensity = 1.35; Object.assign(light.shadow.camera, {left: -20, right: 20, top: 20, bottom: -20, far: 90}); light.shadow.radius = 7; scene.add(light.target);
  const V = a => new T.Vector3(...a), flat = colour => new T.MeshBasicMaterial({color: colour}), lit = m => s.material(m), moving = i => held[i % Math.max(1, held.length)]?.picture.tagName === 'VIDEO';
  const own = {
    light, group: more.group, block: more.block, floor: more.floor, size: more.size,
    put(thing, x, y, z = 0) { thing.position.set(x, y, z); return thing; },
    add(...parts) { scene.add(...parts); return parts[0]; },
    /** A face w x h units large, drawn with the brush in steps of the sheet: draw(W, H) answers its marks. `lives` draws it again for every frame. */
    face: (w, h, draw, lives = false) => s.canvas(Math.round(w * 100), Math.round(h * 100), x => { x.save(); x.scale(3, 3); k.paint(x, draw(w * UNIT, h * UNIT)); x.restore(); }, lives),
    /** The user's picture i as a face, `over(W, H)` drawn on it. */
    photo: (i, w, h, over = () => '', dim = 0) => own.face(w, h, (W, H) => k.ph(i, 0, 0, W, H, 1, dim) + over(W, H), moving(i)),
    /** A thin board with a picture in front, and one behind if it is given. */
    board: (w, h, d, front, side = C.edge, back = side) => more.block(w, h, d, [side, side, side, side, front ?? side, back]),
    /** A thin rod between two points; rod.to(a, b) moves it. */
    rod(a, b, r = .035, colour = C.K) {
      const m = new T.Mesh(new T.CylinderGeometry(r, r, 1, 8), lit(colour)); m.castShadow = true;
      m.to = (from, end) => { const A = V(from), B = V(end), long = A.distanceTo(B); m.visible = long > .001; m.position.copy(A).lerp(B, .5); m.scale.set(1, Math.max(long, .001), 1); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), B.sub(A).normalize()); return m; }; return m.to(a, b);
    },
    /** A line through points; tube.grow(q) shows the first q of it, tube.curve is its way. */
    tube(points, r = .04, colour = C.K, n = 240) { const curve = new T.CatmullRomCurve3(points.map(V)), g = new T.TubeGeometry(curve, n, r, 8), m = new T.Mesh(g, lit(colour)); m.castShadow = true; m.curve = curve; m.grow = q => g.setDrawRange(0, Math.floor(n * q) * 48); return m; },
    ball: (r, colour = C.K) => { const m = new T.Mesh(new T.SphereGeometry(r, 24, 16), lit(colour)); m.castShadow = true; return m; },
    /** A wall that shows nothing but the shadows on it. */
    wall(z, opacity = .2) { const m = new T.Mesh(new T.PlaneGeometry(160, 160), new T.ShadowMaterial({opacity})); m.position.z = z; m.receiveShadow = true; scene.add(m); return m; },
    /** Thin words with a real thickness, `size` units large, standing on y = 0 of their group; g.wide is their width. */
    letters(words, size, d, room = Infinity) {
      const text = String(words) || ' ', px = 300, long = k.wide(text, px / 3) * 3, wide = Math.ceil(long + 80), high = px * 1.4, q = Math.min(size, room * px / Math.max(1, long)) / px, g = new T.Group(), n = 30, base = px * 1.05;
      const map = colour => { const m = s.canvas(wide, high, x => { x.save(); x.scale(3, 3); k.paint(x, k.T(40 / 3, base / 3, text, px / 3, colour, {fit: 0})); x.restore(); }); m.generateMipmaps = false; m.minFilter = T.LinearFilter; return m; };
      const plane = new T.PlaneGeometry(wide * q, high * q), body = map(C.quiet), stack = new T.InstancedMesh(plane, new T.MeshBasicMaterial({map: body, alphaTest: .5, side: T.DoubleSide}), n), at = new T.Matrix4(); plane.translate(0, (base - high / 2) * q, 0);
      stack.customDepthMaterial = new T.MeshDepthMaterial({depthPacking: T.RGBADepthPacking, map: body, alphaTest: .5, side: T.DoubleSide}); stack.castShadow = true; stack.frustumCulled = false; for (let j = 0; j < n; j++) stack.setMatrixAt(j, at.makeTranslation(0, 0, -d / 2 + d * j / (n - 1)));
      const front = new T.Mesh(plane, new T.MeshBasicMaterial({map: map(C.K), transparent: true, alphaTest: .02})); front.position.z = d / 2 + .02; g.add(stack, front); g.wide = long * q; return g;
    },
    /** A phone h units high with the user's picture i on its screen. */
    phone: (i, h) => own.board(h * .5, h, .28, own.face(h * .5, h, (W, H) => k.R(0, 0, W, H, C.night) + k.ph(i, 3, 3, W - 6, H - 6), moving(i)), C.night),
    /** The person's video on a face w x h, `sy` faces further down its picture; and the person cut out of it. blur(q) softens it. */
    live: (w, h, sy = 0) => shotMap(w, h, sy, () => film.live), cut: (w, h, sy = 0) => shotMap(w, h, sy, () => film.cut),
    /** A flat picture no light falls on, see-through where its map is. */
    sheet: (w, h, map, more = {}) => new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({...(map?.isTexture ? {map} : {color: map ?? C.W}), transparent: true, alphaTest: .02, ...more})),
    ring(r, half, colour = C.W) { const m = new T.Mesh(new T.TorusGeometry(r, .03, 8, 120, PI), flat(colour)); m.rotation.x = PI / 2; if (half) m.rotation.z = PI; return m; },
    front(thing) { thing.userData.front = true; scene.add(thing); return thing; },
    /** Draws only what stands before the person, or only the rest. */
    only(front, render) { const all = scene.children.filter(o => !o.isLight), seen = all.map(o => o.visible); all.forEach((o, i) => { o.visible = seen[i] && !!o.userData.front === front; }); render(); all.forEach((o, i) => { o.visible = seen[i]; }); },
  };
  function shotMap(w, h, sy, picture) {
    let soften = 0; const [W, H] = [w * 80, h * 80].map(Math.round), map = s.canvas(W, H, x => { const now = picture(); if (!now) return; const high = W * 16 / 9; if (soften > .3 && 'filter' in x) x.filter = `blur(${soften}px)`; x.drawImage(now, 0, -sy * H, W, high); if ('filter' in x) x.filter = 'none'; }, true);
    map.blur = q => { soften = q; }; return map;
  }
  return Object.assign(s, own);
}
