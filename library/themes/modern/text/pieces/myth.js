import {C, screen, slab, plate, setIn, rows, pop, up, span, snap, easeIn} from '../../kit.js';

// A common belief is cut in two and slides away; the truth stands under it. For arguing with what people think: money,
// law, health, prices. Props: wrong, right (a sentence, or an array of lines), wrongLabel, rightLabel (small plates; ''
// leaves one out), cutAt (when the belief is cut: on the word that turns it), life.
export const meta = {duration: 5, live: true, opens: true};
export const defaults = {wrong: 'Cheaper sells more', right: 'Clearer sells more', wrongLabel: 'MYTH', rightLabel: 'TRUTH', cutAt: 2.2};

export function mount(el, props = defaults) {
  const page = screen(el, props, {ground: null}), {root, st} = page, cut = props.cutAt ?? defaults.cutAt, key = pop(), L = 1030, R = 710;
  const text = v => Array.isArray(v) ? v.map(up) : up(v), tag = (p, s) => s ? plate(p, st, up(s), {x: 114, y: 300, h: 92, cap: 46, fill: C.coal, color: C.white}) : null;
  root.append('rect').attr('x', -1200).attr('y', -1000).attr('width', 3480).attr('height', 4000).attr('fill', key.fill);
  // on the dark ground of a black and white set the plate takes the light colour
  const right = setIn(text(props.right ?? defaults.right), 733, 850, {cap: 280}), truth = rows(root, st, right, 120, 440 + (900 - right.h) * .3, {color: key.on}), tagR = props.rightLabel === '' ? null : plate(root, st, up(props.rightLabel ?? defaults.rightLabel), {x: 114, y: 300, h: 92, cap: 46, fill: key.fill === C.coal ? C.white : C.coal, color: key.fill === C.coal ? C.coal : C.white});
  const set = setIn(text(props.wrong ?? defaults.wrong), 733, 850, {cap: 280});
  const sides = ['top', 'bottom'].map(from => {
    const cid = st.uid('half'), g = root.append('g'), inner = g.append('g').attr('clip-path', `url(#${cid})`), d = (R - L) / 1080, e = from === 'top' ? -2400 : 4400, lap = from === 'top' ? 1 : 0;
    st.defs.append('clipPath').attr('id', cid).append('polygon').attr('points', `-1300,${L + lap - 1300 * d} 2380,${L + lap + 2380 * d} 2380,${e} -1300,${e}`);
    slab(inner, C.white, L + 2 * lap, R + 2 * lap, from);
    return {g, words: rows(inner, st, set, 120, 440 + (900 - set.h) * .3, {color: C.coal}), tag: tag(inner, props.wrongLabel ?? defaults.wrongLabel), d: from === 'top' ? -1 : 1};
  });
  const line = root.append('line').attr('stroke', key.fill).attr('stroke-width', 26);
  return {seek(t) {
    page.seek(t);
    const away = easeIn(span(t, cut + .28, .5)), draw = snap(span(t, cut, .34)), slope = (R - L) / 1080;
    sides.forEach(s => { s.words.seek(t, .45); s.tag?.seek(snap(span(t, .3, .4))); const x = s.d * 1500 * away; s.g.attr('transform', `translate(${x.toFixed(1)} ${(x * slope).toFixed(1)})`).attr('opacity', away < 1 ? 1 : 0); });
    const x1 = -40, x2 = -40 + 1160 * draw; line.attr('x1', x1).attr('y1', L + x1 * slope).attr('x2', x2).attr('y2', L + x2 * slope).attr('opacity', draw > 0 && away < .3 ? 1 : 0);
    tagR?.seek(snap(span(t, cut + .5, .4))); truth.seek(t, cut + .58);
  }};
}
