import {scene, h, set, url, mix, ease, back, clamp} from '../../kit.js';

// Real app screens slam in one after another, each almost as wide as the frame, and pile up on top of each other until
// they bury the speaker: the first lands low, every next one a step higher and from another side, so the stack climbs
// the frame and covers the person a little more on every word (the face may be covered here: the pile is the point).
// Every screen is shown whole (never cropped); the cards are flat, and only a card lying on another one casts a soft
// shade where it overlaps. Transparent over the footage. Times are seconds from the shot start.
export const meta = {duration: 3};
export const defaults = {
  mode: 'light', width: 1000, radius: 30, top: 140, bottom: 1440, fly: .38,
  screens: [
    // {src, aspect (height / width), at, width}
  ],
};

const FROM = [[0, 1], [-1, 0], [1, 0], [0, -1], [-1, 1], [1, 1]];   // off-frame directions, in turn: below, left, right, above…
const TILT = [-3, 4, -2.5, 3, -4, 2];

export function mount(el, props = defaults) {
  const p = {...defaults, ...props};
  const {root} = scene(el, {mode: p.mode, clear: true, ambient: false});
  const n = p.screens.length;
  // Landing centres from low to high, spread so the pile reaches from `bottom` up to `top`.
  const cards = p.screens.map((s, i) => {
    const W = s.width ?? p.width, H = Math.round(W * (s.aspect ?? .62));   // a phone screen may be narrower
    const lo = p.bottom - H / 2, hi = p.top + H / 2;
    const y = n > 1 ? mix(lo, hi, i / (n - 1)) : (lo + hi) / 2;
    const x = 540 + (i % 2 ? 1 : -1) * (i ? 14 : 0);
    const node = h(root, 'a', {left: 0, top: 0, width: W, height: H, borderRadius: p.radius, overflow: 'hidden', background: '#fff',
      border: '1.5px solid #e6e8ee', willChange: 'transform', opacity: 0, zIndex: i + 1,
      boxShadow: i ? '0 22px 60px rgba(20,22,28,.22)' : 'none'});      // shade only on a card that lies on another card
    h(node, 'a', {left: 0, top: 0, width: '100%', height: '100%', backgroundImage: `url("${url(s.src)}")`, backgroundSize: '100% 100%'});
    return {node, x, y, H, at: s.at ?? i * .5, from: FROM[i % FROM.length], tilt: TILT[i % TILT.length]};
  });
  return {
    seek(t) {
      cards.forEach((c, i) => {
        const q = (t - c.at) / p.fly;
        if (q <= 0) { set(c.node, {opacity: 0}); return; }
        const k = back(q, 1.1), land = ease(q);
        // Each later landing nudges the cards under it: a small drop and settle, so the pile feels heavy.
        const hits = cards.slice(i + 1).reduce((a, d) => { const r = (t - d.at - p.fly * .8) / .25; return a + (r > 0 && r < 1 ? Math.sin(r * Math.PI) * 10 : 0); }, 0);
        const dx = (1 - k) * c.from[0] * 1300, dy = (1 - k) * c.from[1] * 1700;
        const rot = mix(c.tilt * 4, c.tilt, land);
        set(c.node, {opacity: 1, transform: `translate(${(c.x + dx).toFixed(1)}px, ${(c.y + dy + hits).toFixed(1)}px) translate(-50%,-50%) rotate(${rot.toFixed(2)}deg) scale(${mix(1.08, 1, land).toFixed(3)})`});
      });
    },
  };
}
