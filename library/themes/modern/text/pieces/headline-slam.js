import {C, screen, slab, setIn, rows, up, span, snap, easeIn, mix} from '../../kit.js';

// The opening line, cut in two: two fields slide in along a diagonal from opposite sides, cover the picture and carry
// half of the words each; they leave past each other. For the first seconds: the subject, or the viewer's problem, in two
// to five words. Props: lines (two; more are shared out), kicker (small, above the first), life.
export const meta = {duration: 3.5, live: true, opens: true};
export const defaults = {lines: ['YOU CHARGE', 'TOO LITTLE'], kicker: ''};

export function mount(el, props = defaults) {
  const {root, st, end, opened} = screen(el, props, {ground: null}), open = screenOpen(st), all = [].concat(props.lines ?? defaults.lines).map(up).filter(Boolean), half = Math.ceil(all.length / 2);
  const low = slab(root, C.coal, 1018, 768, 'bottom'), high = slab(root, C.signal, 1019, 769, 'top');
  const a = setIn(all.slice(0, half), 768, props.kicker ? 390 : 450, {cap: 300}), b = setIn(all.slice(half), 733, 340, {cap: 240});
  const ga = high.append('g'), gb = low.append('g'), first = rows(ga, st, a, 120, 760 - a.h, {color: C.onSignal}), second = rows(gb, st, b, 120, 1090, {color: C.white});
  const kick = props.kicker ? rows(ga, st, setIn([props.kicker], 700, 40, {cap: 34, font: '"Sofia Sans"', weight: 700}), 120, 300, {color: C.onSignal}) : null;
  return {seek(t) {
    open();
    const q = opened ? 1 : snap(span(t, 0, .6)), o = end == null ? 0 : easeIn(span(t, end, .42)), x = -1300 * (1 - q) + 1300 * o, d = -250 / 1080;
    high.attr('transform', `translate(${x.toFixed(1)} ${(x * d).toFixed(1)})`); low.attr('transform', `translate(${(-x).toFixed(1)} ${(-x * d).toFixed(1)})`);
    first.seek(t, .28); second.seek(t, .42); kick?.seek(t, .5);
    const drift = mix(0, 1, span(t, .6, 5)) * 26; ga.attr('transform', `translate(${drift.toFixed(1)} ${(drift * d).toFixed(1)})`); gb.attr('transform', `translate(${(-drift).toFixed(1)} ${(-drift * d).toFixed(1)})`);
  }};
}
/** The two fields are the way in and out here, so the screen's own slanted opening stays wide open. */
function screenOpen(st) { const clip = st.defs.select('clipPath polygon'); return () => clip.attr('points', '-1200,-1000 2280,-1000 2280,2920 -1200,2920'); }
