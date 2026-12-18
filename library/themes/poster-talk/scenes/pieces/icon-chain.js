import {stage, h, set, esc, span, ease, back, mix, clamp, out, icon, tone, F} from '../../kit.js';

// A pipeline drawn in the room: rounded accent tiles with white line icons pop in left to right, a dotted line runs
// from one to the next, a small label under each. Optionally a bigger tile (a check, a question mark) pops beside the
// speaker with a ring that spreads from it. Transparent over the footage; works behind or in front of the person.
export const meta = {duration: 3};
export const defaults = {
  steps: [{icon: 'play', label: 'video', at: 0}, {icon: 'spark', label: 'agent', at: .3}, {icon: 'scissors', label: 'pauses', at: .6}, {icon: 'lines', label: 'captions', at: .9}],
  y: 420, tile: 104, gap: 66, color: 'orange', labelColor: 'white',
  big: null, // {icon: 'check', at: 1.4, x: 230, y: 760, size: 170}
};

export function mount(el, props = defaults) {
  const p = {...defaults, ...props};
  const root = stage(el);
  const fill = tone(p.color), n = p.steps.length;
  const total = n * p.tile + (n - 1) * p.gap, x0 = 540 - total / 2;
  const links = [], tiles = [];
  p.steps.forEach((s, i) => {
    const x = x0 + i * (p.tile + p.gap);
    if (i > 0) {
      const l = h(root, '', {left: x - p.gap + 10, top: p.y + p.tile / 2 - 2, height: 4, width: 0,
        backgroundImage: `radial-gradient(circle, ${fill} 2.4px, transparent 2.8px)`, backgroundSize: '12px 4px'});
      links.push({l, at: s.at - .18, w: p.gap - 20});
    }
    const tile = h(root, '', {left: x, top: p.y, width: p.tile, height: p.tile, borderRadius: p.tile * .26, background: fill, color: '#fff',
      display: 'flex', alignItems: 'center', justifyContent: 'center'}, icon(s.icon, p.tile * .5, 2.2));
    const label = h(root, '', {left: x - 60, width: p.tile + 120, top: p.y + p.tile + 16, textAlign: 'center', font: `600 ${Math.round(p.tile * .26)}px/1 ${F.ui}`,
      color: tone(p.labelColor)}, esc(s.label ?? ''));
    tiles.push({tile, label, at: s.at ?? i * .3});
  });
  const B = p.big ? {size: 170, x: 230, y: 760, icon: 'check', at: 1.4, ...p.big} : null;
  let big = null, ring = null;
  if (B) {
    ring = h(root, '', {left: B.x, top: B.y, width: B.size, height: B.size, borderRadius: '50%', border: `6px solid ${fill}`, transform: 'translate(-50%,-50%)', opacity: 0});
    big = h(root, '', {left: B.x, top: B.y, width: B.size, height: B.size, borderRadius: B.size * .5, background: fill, color: '#fff',
      display: 'flex', alignItems: 'center', justifyContent: 'center'}, icon(B.icon, B.size * .52, 2.6));
  }
  return {
    seek(t) {
      const o = out(p, t);
      for (const T of tiles) {
        const q = span(t, T.at, .36);
        set(T.tile, {opacity: clamp(q * 3) * (1 - o), transform: `scale(${(back(q, 2.4) * (1 - o * .3)).toFixed(4)})`});
        set(T.label, {opacity: ease(span(t, T.at + .12, .3)) * (1 - o)});
      }
      for (const L of links) set(L.l, {width: L.w * ease(span(t, L.at, .22)), opacity: 1 - o});
      if (big) {
        const q = span(t, B.at, .42);
        set(big, {opacity: clamp(q * 3) * (1 - o), transform: `translate(-50%,-50%) scale(${back(q, 2.6).toFixed(4)})`});
        const r = span(t, B.at + .15, .7);
        set(ring, {opacity: t < B.at + .15 ? 0 : (1 - r) * .9 * (1 - o), transform: `translate(-50%,-50%) scale(${mix(1, 1.9, ease(r)).toFixed(3)})`});
      }
    },
  };
}
