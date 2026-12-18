import {scene, h, set, esc, pop, popStyle, url, clamp} from '../../kit.js';

// Brand tiles and chips that pop out beside the speaker's head as the brands are named, and float there.
// Transparent over the footage; positions follow the face (props.locate), so a zoom or a layout keeps them beside it.
// tiles: [{src, at, dx, dy, size, bg, label, pad}] — dx/dy are pixels from the face centre, `pad` the logo's inset.
// A tile with width/height is a rectangle (an app screen): `fit: 'cover'` fills it from the top, `radius` rounds it.
// chips: [{text, at, dx, dy, tone: 'violet'|'lime'|'white'|'ink', icon}].
// Use it with "behind": "person" so a tile that drifts over the hair stays behind the head.
// Nothing ever touches the face: every tile and chip is pushed out of the face box plus FACE_GAP (clearOfFace).
export const meta = {duration: 4};
export const defaults = {mode: 'light', tiles: [], chips: []};

const CHIP = {violet: ['#824cff', '#fff'], lime: ['#e6f75a', '#14161c'], white: ['#fff', '#14161c'], ink: ['#14161c', '#fff']};
const C = 'translate(-50%,-50%)';
const EDGE = 64;      // px every tile and chip keeps from the frame's sides, however the face moves
const inside = (x, half) => clamp(x, EDGE + half, 1080 - EDGE - half);
const FACE_GAP = 56, TOP = 120, BOTTOM = 1420;   // px kept clear round the face; the band items may use (captions sit below BOTTOM)

// Nothing may touch or cover the face. An item (centre x, y; half sizes hw, hh) that comes within FACE_GAP of the face
// box is moved out of it to the side it was already on, left/right or above/below, whichever leaves it biggest; where
// the frame has too little room beside the face it shrinks to fit (k < 1) rather than touch the face or the frame edge.
// Returns [x, y, k].
function clearOfFace(x, y, hw, hh, f) {
  const l = f.l - FACE_GAP, r = f.r + FACE_GAP, t = f.t - FACE_GAP, b = f.b + FACE_GAP;
  if (x + hw <= l || x - hw >= r || y + hh <= t || y - hh >= b) return [x, y, 1];
  const right = x >= f.cx, below = y >= f.cy;
  const roomX = right ? 1080 - EDGE - r : l - EDGE, roomY = below ? BOTTOM - b : t - TOP;
  const kx = clamp(roomX / (2 * hw), 0, 1), ky = clamp(roomY / (2 * hh), 0, 1);
  const horizontal = Math.abs(x - f.cx) / Math.max(1, f.r - f.l) >= Math.abs(y - f.cy) / Math.max(1, f.b - f.t);
  const useX = kx > ky + .02 || (Math.abs(kx - ky) <= .02 && horizontal);
  if (useX) return [right ? r + hw * kx : l - hw * kx, clamp(y, TOP + hh * kx, BOTTOM - hh * kx), kx];
  return [clamp(x, EDGE + hw * ky, 1080 - EDGE - hw * ky), below ? b + hh * ky : t - hh * ky, ky];
}
export function mount(el, props = defaults) {
  const p = {...defaults, ...props};
  const {root} = scene(el, {mode: p.mode, clear: true, ambient: false});
  const tiles = p.tiles.map((d, i) => {
    const size = d.size ?? 190, pad = d.pad ?? .18, tw = d.width ?? size, th = d.height ?? size;
    const n = h(root, 'a', {left: 0, top: 0, width: tw, height: th, borderRadius: d.radius ?? Math.min(tw, th) * .24, background: d.bg ?? '#fff',
      display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'},
      `<img src="${esc(url(d.src))}" style="width:${(1 - 2 * pad) * 100}%;height:${(1 - 2 * pad) * 100}%;object-fit:${d.fit ?? 'contain'};object-position:top center;display:block">`);
    const l = d.label ? h(root, 'a', {left: 0, top: 0, font: '700 34px/1 Akt', color: '#fff', whiteSpace: 'nowrap',
      padding: '10px 18px', borderRadius: 999, background: '#14161c'}, esc(d.label)) : null;
    return {d, n, l, size, tw, th, i};
  });
  const chips = p.chips.map(d => {
    const [bg, ink] = CHIP[d.tone ?? 'violet'];
    const n = h(root, 'a', {left: 0, top: 0, display: 'flex', alignItems: 'center', gap: 14, padding: '18px 30px', borderRadius: 999,
      background: bg, color: ink, font: '700 42px/1 Akt', whiteSpace: 'nowrap', letterSpacing: '-.01em'},
      `${d.icon ? `<img src="${esc(url(d.icon))}" style="height:44px;display:block">` : ''}${esc(d.text)}`);
    return {d, n};
  });
  const face = t => {
    const b = p.locate ? p.locate((p.origin ?? 0) + t) : {x: .3, y: .25, w: .4, h: .25};
    const l = b.x * 1080, r = (b.x + b.w) * 1080, tp = b.y * 1920, bt = (b.y + b.h) * 1920;
    return {x: (l + r) / 2, y: (tp + bt) / 2, cx: (l + r) / 2, cy: (tp + bt) / 2, l, r, t: tp, b: bt};
  };
  return {
    seek(t) {
      const f = face(t);
      for (const T of tiles) {
        const P = pop(t, T.d.at ?? 0, {d: .5, from: .3, rise: 60, blur: 8});
        const fl = Math.sin(t * 1.9 + T.i * 1.7) * 10 * clamp((t - (T.d.at ?? 0) - .5) * 2);
        const hw = T.d.width ? T.tw / 2 + 12 : T.size * .62, hh = T.th * .53 + (T.l ? 70 : 0);   // the label hangs under the tile
        const [x0, y0, k] = clearOfFace(inside(f.x + (T.d.dx ?? 0), hw), f.y + (T.d.dy ?? 0), hw, hh, f);
        const x = x0, y = y0 + fl, rot = (T.d.rot ?? ((T.i % 2 ? 1 : -1) * 6)) * (1 - P.q * .4);
        set(T.n, {left: x, top: y, opacity: P.o, transform: `${C} translateY(${P.y.toFixed(1)}px) rotate(${rot.toFixed(1)}deg) scale(${(P.s * k).toFixed(3)})`,
          filter: P.blur > .3 ? `blur(${P.blur.toFixed(1)}px)` : 'none'});
        if (T.l) set(T.l, {left: x, top: y + (T.th / 2 + 40) * k, ...popStyle(pop(t, (T.d.at ?? 0) + .15), `${C} scale(${k.toFixed(3)})`)});
      }
      for (const K of chips) {
        const P = pop(t, K.d.at ?? 0, {d: .45, from: .5, rise: 40});
        const hw = K.n.offsetWidth / 2 + 8, hh = K.n.offsetHeight / 2 + 8;
        const [x, y, k] = clearOfFace(inside(f.x + (K.d.dx ?? 0), hw), f.y + (K.d.dy ?? 0), hw, hh, f);
        set(K.n, {left: x, top: y, ...popStyle(P, `${C} rotate(${K.d.rot ?? -3}deg) scale(${k.toFixed(3)})`)});
      }
    },
  };
}
