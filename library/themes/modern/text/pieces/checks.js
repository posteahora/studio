import {C, stage, plate, fit, capH, cues, up, span, snap, easeIn} from '../../kit.js';

// A short list over the picture: each line drives in on a dark plate and its tick is drawn as it is said. For what a
// service includes, what to prepare. Props: items (up to four short ones), x, y (top of the first: below the chin), size
// (height of a line, 118), times (when each is said, seconds into the piece), step, life.
export const meta = {duration: 5, live: true};
export const defaults = {items: ['CONTRACT', 'INVOICE', 'GUARANTEE'], x: 110, y: 1125, size: 104, step: .8};

export function mount(el, props = defaults) {
  const st = stage(el, {mode: 'overlay'}), items = [].concat(props.items ?? defaults.items).map(i => up(i?.text ?? i)).slice(0, 5), n = items.length, x = props.x ?? 110, y = props.y ?? 1125, h = Math.min(props.size ?? 104, Math.max(70, (1462 - y) / n - 12)), o = {weight: 900, track: 0};
  const at = cues(props, n, .3, .8), size = fit(items, 853 - x - h * 1.9, h * .47 * 100 / capH(100, o), o), box = h * 1.16, lean = h * .24;
  const list = items.map((s, i) => {
    const g = st.root.append('g'), yy = y + i * (h + 12), xx = x + i * 14; plate(g, st, s, {x: xx + box - lean - 4, y: yy, h, cap: capH(size, o), max: 1200, left: lean, right: lean, fill: C.coal, color: C.white}).seek(1);
    g.append('polygon').attr('fill', C.signal).attr('points', `${xx + lean},${yy} ${xx + box},${yy} ${xx + box - lean},${yy + h} ${xx},${yy + h}`);
    const u = h / 118, tick = g.append('path').attr('d', `M${xx + 38 * u} ${yy + 62 * u}l${20 * u} ${20 * u} ${42 * u} ${-46 * u}`).attr('fill', 'none').attr('stroke', C.onSignal).attr('stroke-width', 14 * u).attr('stroke-dasharray', 96 * u); return {g, tick, len: 96 * u, at: at[i]};
  });
  const life = props.life ?? meta.duration, out = Math.max(.9, life - .4);
  return {seek(t) { list.forEach((r, i) => { const q = snap(span(t, r.at, .5)), e = easeIn(span(t, out + i * .05, .3)); r.g.attr('transform', `translate(${(-1000 * (1 - q) - 1000 * e).toFixed(1)} 0)`).attr('opacity', q > 0 && e < 1 ? 1 : 0); r.tick.attr('stroke-dashoffset', r.len * (1 - snap(span(t, r.at + .28, .4)))); }); }};
}
