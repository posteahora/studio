import {C, screen, plate, up, span, snap, io, mix} from '../../kit.js';

// Before and after: two pictures of the same thing fill the frame; a slanted line rises and the second one follows it.
// For renovation, design, a site, a photo. Props: before, after (pictures; pick upright ones with the whole head and
// shoulders where a person is shown), beforeLabel, afterLabel (small plates; '' leaves one out), cutAt (when the second
// one starts to show), doneAt (when it fills the frame), life.
export const meta = {duration: 5, live: true, opens: true};
export const defaults = {before: '', after: '', beforeLabel: 'BEFORE', afterLabel: 'AFTER', cutAt: 1.2, doneAt: 3.1};

export function mount(el, props = defaults) {
  const page = screen(el, props), {root, st} = page, cut = props.cutAt ?? 1.2, done = props.doneAt ?? 3.1, cid = st.uid('after');
  const shot = (g, src, fill) => src ? g.append('image').attr('href', src).attr('width', 1080).attr('height', 1920).attr('preserveAspectRatio', 'xMidYMid slice') : g.append('rect').attr('width', 1080).attr('height', 1920).attr('fill', fill);
  const tag = (g, s, y, fill, color, cap) => s ? plate(g, st, up(s), {x: 114, y, h: cap * 1.9, cap, max: 740, fill, color}) : null;
  shot(root, props.before, C.graphite); const old = tag(root, props.beforeLabel ?? defaults.beforeLabel, 310, C.coal, C.white, 72);
  const poly = st.defs.append('clipPath').attr('id', cid).append('polygon'), g = root.append('g').attr('clip-path', `url(#${cid})`); shot(g, props.after, C.white);
  const now = tag(g, props.afterLabel ?? defaults.afterLabel, 1270, C.signal, C.onSignal, 92), line = root.append('polygon').attr('fill', C.signal);
  return {seek(t) {
    page.seek(t);
    const y = mix(mix(2260, 960, io(span(t, cut, .8))), -300, io(span(t, done, .6))), a = y + 130, b = y - 130, e = 13; poly.attr('points', `0,${a} 1080,${b} 1080,2400 0,2400`); line.attr('points', `0,${a - e} 1080,${b - e} 1080,${b + e} 0,${a + e}`);
    old?.seek(snap(span(t, .4, .4)), snap(span(t, done, .3))); now?.seek(snap(span(t, cut + .7, .4)));
  }};
}
