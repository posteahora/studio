import {C, F, screen, slab, setIn, rows, type, up, span, snap, easeIn, io} from '../../kit.js';

// Two sides of a comparison on two fields that meet on a slant; then the better one grows and the other fades. For two
// ways, two prices, two terms. Props: a, b (a figure or a word or two each), aNote, bNote (what each one is, above it),
// win ('b', 'a', or '' for an even match), winAt (when the better one is named), life.
export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {a: '$300', b: '$900', aNote: 'By the hour', bNote: 'By the project', win: 'b', winAt: 2};

export function mount(el, props = defaults) {
  const page = screen(el, props, {ground: null}), {root, st, end, opened} = page, win = props.win ?? 'b', at = props.winAt ?? defaults.winAt, clip = st.defs.select('clipPath polygon');
  const side = (parent, v, note, y, width, color) => { const g = parent.append('g'), set = setIn(up(v), width, 300, {cap: 250, lines: 2}), words = rows(g, st, set, 120, y + 108, {color}); return {g, words, small: note ? type(g, String(note), 120, y + 40, 54, {color, font: F.sans, weight: 700}) : null}; };
  const high = slab(root, C.graphite, 1090, 840, 'top'), low = slab(root, C.signal, 1090, 840, 'bottom'), A = side(high, props.a ?? defaults.a, props.aNote ?? '', 330, 740, C.white), B = side(low, props.b ?? defaults.b, props.bNote ?? '', 1090, 700, C.onSignal);
  return {seek(t) {
    clip.attr('points', '-1200,-1000 2280,-1000 2280,2920 -1200,2920');
    const q = opened ? 1 : snap(span(t, 0, .55)), r = opened ? 1 : snap(span(t, .16, .55)), o = end == null ? 0 : easeIn(span(t, end, .42)), g = win ? io(span(t, at, .5)) : 0, move = (win === 'b' ? -110 : 60) * g, d = -250 / 1080;
    const x = -1300 * (1 - q) - 1300 * o; high.attr('transform', `translate(${x.toFixed(1)} ${(x * d).toFixed(1)})`); low.attr('transform', `translate(0 ${(1300 * (1 - r) + move * (1 - o) + 1300 * o).toFixed(1)})`);
    for (const [s, name, y] of [[A, 'a', 420], [B, 'b', 1180]]) { s.words.seek(t, name === 'a' ? .35 : .55); s.small?.attr('opacity', span(t, name === 'a' ? .3 : .5, .2)); if (win) { const mine = win === name; s.g.attr('opacity', mine ? 1 : 1 - .6 * g).attr('transform', `translate(120 ${y}) scale(${(1 + (mine ? .05 : -.12) * g).toFixed(4)}) translate(-120 ${-y})`); } }
  }};
}
