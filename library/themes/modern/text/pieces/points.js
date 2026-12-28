import {C, F, screen, type, fit, cues, span, snap} from '../../kit.js';

// The ground for a speaker who steps back into a slanted window while their points appear under it. It goes under the
// clip: "behind": true, for the same seconds as the layout {"to": "window"} (and {"to": "full"} where it ends). The
// window shows the whole head with the shoulders. Props: items (two or three short ones), times (when each is said,
// seconds into the piece), step (the beat without times), life.
export const meta = {duration: 5, live: true, opens: true};
export const defaults = {items: ['No cold calls', 'No discounts', 'No ads'], step: .75};

export function mount(el, props = defaults) {
  const {root, st} = screen(el, props, {ground: 'dark'}), items = [].concat(props.items ?? defaults.items).map(i => String(i?.text ?? i)).slice(0, 4), n = items.length, at = cues(props, n, .7, .75), o = {font: F.sans, weight: 800, track: 0};
  // it stays put under the clip, which is what moves: no slanted opening of its own
  const clip = st.defs.select('clipPath polygon'), pitch = Math.min(112, 330 / n), size = Math.min(pitch * .72, fit(items, 640, 84, o)), y0 = 1190;
  const list = items.map((s, i) => { const g = root.append('g'), y = y0 + i * pitch; g.append('polygon').attr('fill', C.mark).attr('points', `142,${y - size * .62} 196,${y - size * .62} 174,${y} 120,${y}`); type(g, s, 226, y, size, o); return {g, at: at[i]}; });
  return {seek(t) { clip.attr('points', '-1200,-1000 2280,-1000 2280,2920 -1200,2920'); list.forEach(({g, at}) => { const q = snap(span(t, at, .45)); g.attr('opacity', q).attr('transform', `translate(${(-80 * (1 - q)).toFixed(1)} 0)`); }); }};
}
