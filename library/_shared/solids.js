// 3D for the themes drawn with library/_shared/sheet.js: a scene of thick things with the user's own pictures and reels on them, between
// two sheets of the brush. A theme hands over its brush, what its things are like and its own toys, and gets `solid`:
//
//   export const solid = solids({looks, brush, settings, toys});
//   export const mount = solid(defaults, {build, beats}, {around, exact});
//
// `build(k, p, s)` makes the scene once and answers draw(t, now), which moves it and answers {back, front}: marks of the brush (a sheet of
// 360 x 640) for what is drawn under and over the solids. t waits for props.times (`beats`), now is the real second, for what never stops
// moving. At rest the camera sees 10.8 x 19.2 units at z = 0; UNIT (33.3) steps of the sheet are one.
//
// k is the brush: its colours, k.look, k.count (how many pictures there are) and what `settings(k)` adds: k.world(t), the far ground, and
// optionally k.edge (how thick the dark edge of a thing is, 0 for none) and k.light ({sun, air}).
// around   stands round the person: things in s.front are before them, the rest behind (storyboard: "behind": "around")
import {media} from '/library/_shared/common/moments/pieces/_kit.js';
import {makeSolid} from '/library/_shared/common/moments/pieces/_solid.js';
import {waited} from '/library/_shared/timed.js';
import {PI, STANDS, part, propsOf} from '/library/_shared/sheet.js';

export const UNIT = 100 / 3;
const SAMPLES = ['dish', 'cafe', 'living-room', 'kitchen', 'house', 'bag'].map(name => `/library/_shared/sample/places/${name}.svg`);

export function solids({looks = [], brush, settings, toys = () => ({})}) {
  return function solid(defaults, {build, beats = []}, {around = false, exact = []} = {}) {
    return async (el, props = defaults, {look, palette, variant} = {}) => {
      const {images, ...sample} = defaults, p = propsOf(sample, props, exact), query = new URLSearchParams(location.search), still = query.has('render') && !query.has('embed'), life = Number(props?.life) || 0, times = Array.isArray(props?.times) ? props.times : [];
      const asked = (Array.isArray(props?.images) ? props.images : []).filter(src => typeof src === 'string' && src).slice(0, 12), held = images === undefined ? [] : await Promise.all((asked.length ? asked : SAMPLES).map(src => media(src, still)));
      const worn = looks.includes(variant) ? variant : looks[0], k = brush(palette, worn, look, {live: null, cut: null, held: []}, held.map(h => h.picture)); k.count = held.length; Object.assign(k, settings(k));
      const canvas = Object.assign(document.createElement('canvas'), {width: 1080, height: 1920}), c = canvas.getContext('2d'); Object.assign(canvas.style, {display: 'block', width: '100%', height: '100%', objectFit: 'cover'}); el.append(canvas);
      const s = things(k, held, toys), draw = build(k, p, s), clockOf = times.some(Number.isFinite) ? waited(beats, times, Math.max(STANDS, life)) : t => t;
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
}

function things(k, held, toys) {
  const s = makeSolid({C: {dark: k.N}}), {T, scene} = s, lit = m => m?.isMaterial ? m : s.material(m), plain = m => new T.MeshBasicMaterial(m?.isTexture ? {map: m} : {color: m}), moving = i => held[i % Math.max(1, held.length)]?.picture.tagName === 'VIDEO';
  const light = scene.children.find(o => o.isDirectionalLight); light.position.set(-9, 20, 18); light.intensity = k.light?.sun ?? 2.1; scene.children.find(o => o.isAmbientLight).intensity = k.light?.air ?? 1.7; Object.assign(light.shadow.camera, {left: -26, right: 26, top: 26, bottom: -26, far: 110}); light.shadow.radius = 3; scene.add(light.target);
  const hull = new T.MeshBasicMaterial({color: k.N, side: T.BackSide}), E = k.edge ?? .11;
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
    /** Looks from a to the point b. */
    look(a, b) { s.camera.position.set(...a); s.camera.lookAt(...b); },
    /** Where a point of the scene is on the sheet, once the camera stands. */
    at(x, y, z = 0) { s.camera.updateMatrixWorld(); s.camera.updateProjectionMatrix(); const v = new T.Vector3(x, y, z).project(s.camera); return [180 + v.x * 180, 320 - v.y * 320]; },
    front(thing) { thing.userData.front = true; scene.add(thing); return thing; },
    /** Draws only what stands before the person, or only the rest. */
    only(front, render) { const all = scene.children.filter(o => !o.isLight), seen = all.map(o => o.visible); all.forEach((o, i) => { o.visible = seen[i] && !!o.userData.front === front; }); render(); all.forEach((o, i) => { o.visible = seen[i]; }); },
  };
  return Object.assign(s, own, toys(k, own, {plain, lit, hull, scene, T}));
}
