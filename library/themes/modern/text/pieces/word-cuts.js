import {C, screen, blade, setIn, type, cues, up, span, snap, io} from '../../kit.js';

// One word a screen: each word cuts in on a slant over the last, on a ground of its own. For a short promise said fast,
// three to seven words. Props: words (an array, or a sentence), times (when each word is said, seconds into the piece),
// step (the beat without times), life.
export const meta = {duration: 4.2, live: true, opens: true};
export const defaults = {words: ['RAISE', 'YOUR', 'PRICES', 'KEEP', 'YOUR', 'CLIENTS'], step: .55};

export function mount(el, props = defaults) {
  const page = screen(el, props, {ground: null}), {root, st} = page, given = props.words ?? defaults.words, words = (Array.isArray(given) ? given : String(given).split(/\s+/)).map(w => up(w).slice(0, 40)).filter(Boolean).slice(0, 12);
  const at = cues(props, words.length, 0, .55);
  const cards = words.map((w, i) => {
    const [bg, fg] = i % 2 ? [C.coal, i === words.length - 1 ? C.mark : C.white] : i % 4 ? [C.white, C.coal] : [C.signal, C.onSignal];
    const door = blade(root, st, 300), s = setIn([w], 768, 700, {cap: 420}), g = door.root;
    g.append('rect').attr('x', -1200).attr('y', -1000).attr('width', 3480).attr('height', 4000).attr('fill', bg);
    const move = g.append('g'); type(move, w, 120, 850 + s.cap / 2, s.size, {color: fg}); return {door, move, at: at[i]};
  });
  return {seek(t) {
    page.seek(t);
    cards.forEach(({door, move, at}, i) => { door.seek(i ? io(span(t, at - .06, .24)) : t >= 0 ? 1 : 0); const q = snap(span(t, at, .45)); move.attr('transform', `translate(${((1 - q) * 130).toFixed(1)} 0) translate(120 850) scale(${(1 + .03 * span(t, at + .3, 1)).toFixed(4)}) translate(-120 -850)`); });
  }};
}
