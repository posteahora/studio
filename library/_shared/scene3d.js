// Kit for 3D scenes that carry the user's own things: reels on a ring, a phone with their app, a box with their product.
// The motion is written once, in the pieces (library/themes/<theme>/three/pieces). The styling comes from the theme, as in the
// moments (library/_shared/common/moments/pieces/_kit.js, whose clock, plates and colours are used here): its colours or
// the video's "palette", its display font, its radius, and whether its edges lean.
//
//   export const mount = scene(defaults, options, build);
//
// options   layer   'screen'  a full frame that opens over the picture on a slant and leaves the same way (meta.opens)
//                   'front'   see-through, in front of the speaker
//                   'behind'  the 3D stands behind the speaker, its words in front      (storyboard: "behind": "around")
//                   'around'  what is farther than the speaker behind them, the rest in front    (the same)
//           beats, leave, flow   the clock of the moments kit: at which of the scene's own seconds the said things land ("times")
//           stock   (props) => pictures of the library a piece's own sample drawing needs
//           lift    px the 3D stands higher in the frame, so that a plate fits under it inside the apps' safe zone
// build(k, p, s) is called once, with every picture of the props loaded, and returns draw(t, now) => {back(c), front(c)}:
// t is the scene's own time (0 to 4), now the real seconds, for what never stops moving.
//
// WORDS FROM A STORYBOARD ARE DATA: they are only ever drawn on a canvas, through k.text and k.plate. Pictures come from the
// project or the library and nowhere else (media()).
import {blend, contrast} from '/library/_shared/palette.js';
import {PI, SAMPLES, clamp, clock, glide, list, media, number, object, plain, range, span, styleOf, tools} from '/library/_shared/common/moments/pieces/_kit.js';
import {makeSolid} from '/library/_shared/common/moments/pieces/_solid.js';

export * from '/library/_shared/common/moments/pieces/_kit.js';

const PLACES = '/library/_shared/sample/places/';
/** Drawn pictures the scenes are shown with in the library. In a video every picture is the user's. */
export const PICTURES = ['house', 'living-room', 'cafe', 'kitchen', 'bag', 'dish'].map(name => `${PLACES}${name}.svg`);
export const FACES = range(6).map(i => `/library/_shared/sample/presenter-${i + 1}.jpg`);
export const REELS = SAMPLES;

/** Every "src", "image", "cover", "front" or "door" in the props, however deep, at most 24 different ones. */
function sourcesIn(value, found = new Set(), depth = 0) {
  if (Array.isArray(value)) value.slice(0, 24).forEach(v => sourcesIn(v, found, depth + 1));
  else if (value && typeof value === 'object' && depth < 4) for (const [key, v] of Object.entries(value)) {
    if (['src', 'image', 'cover', 'front', 'door'].includes(key)) { if (typeof v === 'string' && v && found.size < 24) found.add(v); } else if (['items', 'pages'].includes(key)) sourcesIn(v, found, depth + 1);
  }
  return found;
}

export function scene(defaults, {layer = 'screen', lift = 0, stock = () => [], ...timing}, build) {
  return async (el, props = defaults, {look, palette = null} = {}) => {
    const p = {...defaults, ...props}, query = new URLSearchParams(location.search), exact = query.has('render') && !query.has('embed'), life = number(p.life) || 4;
    const style = styleOf(look, palette), {C} = style, k = {...style, ...tools(style), wide: 1080};
    // what stands beside a light thing: the main colour, or the grey one in a set whose main colour is as light
    Object.assign(C, {other: contrast(C.main, C.light) >= 1.25 ? C.main : C.grey, step: contrast(C.main, C.light) >= 1.25 ? C.shade : C.mute});
    /** The ground: one colour, and a second one below a line that leans with the theme. Two that look alike are set apart. */
    k.ground = (c, top, below, y0 = 1390, y1 = 1230) => {
      const x0 = (1080 - k.wide) / 2, a = k.edge(y0, y1), b = k.edge(y1, y0), at = x => a + (b - a) * x / 1080; k.box(c, x0, 0, k.wide, 1920, top);
      if (below) k.poly(c, [[x0, at(x0)], [1080 - x0, at(1080 - x0)], [1080 - x0, 1920], [x0, 1920]], contrast(top, below) >= 1.12 ? below : blend(top, contrast(top, C.dark) > contrast(top, C.light) ? C.dark : C.light, .14));
    };
    const loaded = new Map(await Promise.all([...new Set([...sourcesIn(p), ...stock(p)])].map(async src => [src, await media(src, exact)])));
    /** The picture of an entry (its "src") or of an address; empty where none is given. `focus` is the point kept in view. */
    k.show = (entry, focus = [.5, .4]) => {
      const e = typeof entry === 'string' ? {src: entry} : object(entry), held = loaded.get(e.src), at = Array.isArray(e.focus) && e.focus.length === 2 ? e.focus.map(v => clamp(number(v))) : focus;
      return {held, moving: held?.picture?.tagName === 'VIDEO', width: held ? held.picture.videoWidth || held.picture.naturalWidth || 1 : 0, height: held ? held.picture.videoHeight || held.picture.naturalHeight || 1 : 0,
        fill: (x, left, top, w, h, r = 0) => k.picture(x, held?.picture, left, top, w, h, r, ...at)};
    };
    const canvas = Object.assign(document.createElement('canvas'), {width: 1080, height: 1920}), c = canvas.getContext('2d'); canvas.style.objectFit = 'contain'; el.append(canvas);
    const s = Object.assign(makeSolid(k), solids(k)); s.attach(s);
    const draw = build(k, p, s), at = clock({...timing, leave: layer === 'screen' ? 4 : timing.leave ?? 3.5}, life, p.times), part = p.part;
    el.__dispose = () => { for (const held of loaded.values()) held.close(); s.close(); };
    const paint = t => {
      // a squarer box shows more of the scene on both sides instead of a smaller one
      const wide = layer === 'screen' && el.clientHeight ? clamp(Math.round(1920 * el.clientWidth / el.clientHeight / 2) * 2, 1080, 1920) : 1080;
      if (wide !== canvas.width) canvas.width = wide; k.wide = wide;
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, wide, 1920); c.save();
      if (layer === 'screen' && !door(c, wide, k.lean * 390, p.opened ? 1 : glide(span(t, 0, .42)), p.life && !p.stays ? glide(span(t, Math.max(.8, life - .42), .42)) : 0)) return c.restore();
      c.translate((wide - 1080) / 2, 0); s.start(); const {back, front} = draw(at(t), t);
      if (part !== 'front') back?.(c);
      if (layer === 'around' && (part === 'back' || part === 'front')) s.half(part === 'back', () => s.draw(c, {wide, lift})); else if (part !== 'front' || layer === 'front') s.draw(c, {wide, lift});
      if (part !== 'back') front?.(c);
      c.restore();
    };
    let turn = Promise.resolve();
    return {seek(t) {
      const waits = [...loaded.values()].map(held => held.ready(t)).filter(Boolean);
      if (!waits.length) return paint(t);
      return turn = turn.catch(() => {}).then(async () => { await Promise.all(waits); paint(t); });
    }};
  };
}

/** Clips to the slanted opening of a screen: open by q, shut again by o. False when nothing shows. */
function door(c, wide, lean, q, o) {
  if (q <= 0 || o >= 1) return false;
  const x = (v, y) => v * (wide + lean) - lean * y / 1920, left = y => o <= 0 ? -10 : x(o, y), right = y => q >= 1 ? wide + 10 : x(q, y);
  c.beginPath(); c.moveTo(left(0), 0); c.lineTo(right(0), 0); c.lineTo(right(1920), 1920); c.lineTo(left(1920), 1920); c.closePath(); c.clip(); return true;
}

/** Solid things the scenes are built from. Added to what makeSolid gives. (posteahora-launch builds its own scenes with them: solid.js there.) */
export function solids(k) {
  const {C} = k, T = window.THREE; let s;
  const self = {
    attach(solid) { s = solid; },
    group: (...parts) => { const g = new T.Group(); for (const part of parts) g.add(part); return g; },
    put: (thing, x, y, z = 0) => { thing.position.set(x, y, z); return thing; },
    /** A block w x h x d; `faces` is one colour or texture, or six: right, left, top, bottom, front, back. */
    block: (w, h, d, faces) => { const b = new T.Mesh(new T.BoxGeometry(w, h, d), Array.isArray(faces) ? faces.map(s.material) : s.material(faces)); b.castShadow = b.receiveShadow = true; return b; },
    /** A flat picture or colour that no light falls on. */
    lit: (w, h, m) => new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial(m?.isTexture ? {map: m} : {color: m})),
    /** The shadow of everything on the ground at y. */
    floor(y, opacity = .4) { const f = new T.Mesh(new T.PlaneGeometry(160, 160), new T.ShadowMaterial({opacity})); f.rotation.x = -PI / 2; f.position.y = y; f.receiveShadow = true; s.scene.add(f); return f; },
    /** A size of 0 breaks the normals: things grow from almost nothing. */
    size: (thing, q) => thing.scale.setScalar(Math.max(.001, q)),
    /** A reel: the picture with the marks of a short-video app over it. Entry: {src, name, views, likes}. */
    reel(entry) {
      const e = object(entry), shown = k.show(e, [.5, .35]), name = plain(e.name, 18), views = plain(e.views, 10), likes = plain(e.likes, 7);
      return s.canvas(420, 740, x => {
        shown.fill(x, 0, 0, 420, 740); const g = x.createLinearGradient(0, 400, 0, 740); g.addColorStop(0, '#0000'); g.addColorStop(1, '#000c'); x.fillStyle = g; x.fillRect(0, 0, 420, 740);
        if (likes) { k.heart(x, 376, 480, 18, '#fff'); k.text(x, likes, 376, 530, 30, '#fff', 'center', 80); }
        if (name) { k.box(x, 22, 622, 44, 44, C.main, 22); k.text(x, name[0].toUpperCase(), 44, 656, 34, C.onMain, 'center'); k.text(x, name, 78, 658, 38, '#fff', 'left', 320); }
        if (views) { k.poly(x, [[26, 688], [26, 718], [52, 703]], '#fff'); k.text(x, views, 62, 717, 40, '#fff', 'left', 330); }
      }, shown.moving);
    },
    /** A picture as a texture w x h px, with `over(x)` drawn on it. */
    photo(entry, w, h, {over = null, ground = null, inset = [0, 0, w, h], r = 0, focus} = {}) {
      const shown = k.show(entry, focus);
      return s.canvas(w, h, x => { if (ground) k.box(x, 0, 0, w, h, ground); shown.fill(x, ...inset, r); over?.(x); }, shown.moving);
    },
    /** A word as solid letters h high and d deep, each in a group of its own (its x at rest is l.x0); g.wide is its width. */
    letters(str, h, d, face, side) {
      const g = new T.Group(), px = 300, pen = document.createElement('canvas').getContext('2d'); pen.font = k.font(px);
      const cap = pen.measureText('H').actualBoundingBoxAscent || px * .7, q = h / cap, all = [...str], widths = all.map(ch => pen.measureText(ch).width), total = widths.reduce((a, b) => a + b, 0) || 1; let from = 0;
      all.forEach((ch, i) => {
        const m = pen.measureText(ch), up = Math.max(cap, m.actualBoundingBoxAscent) + 20, down = Math.max(0, m.actualBoundingBoxDescent) + 20, w = Math.ceil(widths[i] + 40), high = Math.ceil(up + down), l = new T.Group();
        const map = fill => { const t = s.canvas(w, high, x => { x.font = k.font(px); x.fillStyle = fill; x.textAlign = 'left'; x.fillText(ch, 20, up); }); t.generateMipmaps = false; t.minFilter = T.LinearFilter; return t; };
        const plane = new T.PlaneGeometry(w * q, high * q), edge = map(side), layers = 44, stack = new T.InstancedMesh(plane, new T.MeshBasicMaterial({map: edge, alphaTest: .5, side: T.DoubleSide}), layers), at = new T.Matrix4(), y = (up - down - cap) / 2 * q;
        plane.translate(0, y, 0); stack.customDepthMaterial = new T.MeshDepthMaterial({depthPacking: T.RGBADepthPacking, map: edge, alphaTest: .5}); stack.castShadow = true; stack.frustumCulled = false;
        for (const j of range(layers)) stack.setMatrixAt(j, at.makeTranslation(0, 0, -d / 2 + d * j / (layers - 1)));
        const front = new T.Mesh(plane, new T.MeshBasicMaterial({map: map(face), transparent: true, alphaTest: .02})); front.position.z = d / 2 + .02;
        l.add(stack, front); l.x0 = (from + widths[i] / 2 - total / 2) * q; l.position.x = l.x0; from += widths[i]; g.add(l);
      });
      g.wide = total * q; return g;
    },
    /** Draws only what stands behind the speaker (z below 0), or only the rest. */
    half(far, render) {
      const things = s.scene.children.filter(thing => !thing.isLight), seen = things.map(thing => thing.visible);
      things.forEach((thing, i) => { thing.visible = seen[i] && thing.position.z < 0 === far; }); render(); things.forEach((thing, i) => { thing.visible = seen[i]; });
    },
  };
  return self;
}
/** Entries of a list prop as objects, at most `most`. */
export const entries = (value, most) => list(value, most).map(object);
