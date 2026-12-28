import {C, F, screen, blade, setIn, rows, type, cues, capH, wrap, pop, up, span, snap, io} from '../../kit.js';

// Steps in order, a screen each: a huge figure and one or two words, cut in on a slant as the step is said. For
// instructions, chapters, a countdown. Props: steps (words, or {title, note}), from (the first figure, 1), times (when
// each step is said, seconds into the piece), step (the beat without times), life.
export const meta = {duration: 5, live: true, opens: true};
export const defaults = {steps: ['Listen', 'Offer', 'Close'], from: 1, step: 1.4};

export function mount(el, props = defaults) {
  const page = screen(el, props, {ground: null}), {root, st} = page, list = [].concat(props.steps ?? defaults.steps).slice(0, 9).map(s => typeof s === 'object' ? s : {title: s}), at = cues(props, list.length, 0, 1.4), key = pop();
  const cards = list.map((s, i) => {
    const [bg, fig, ink] = [[C.signal, C.onSignal, C.onSignal], [C.coal, C.mark, C.white], [C.white, key.fill, C.coal]][i % 3], door = blade(root, st, 390), g = door.root;
    g.append('rect').attr('x', -1200).attr('y', -1000).attr('width', 3480).attr('height', 4000).attr('fill', bg);
    const big = g.append('g'), str = String((props.from ?? 1) + i), size = 760 * 100 / capH(100, {weight: 900}); type(big, str, str.length > 1 ? 120 : 300, 1070, str.length > 1 ? size * .8 : size, {color: fig});
    const set = setIn(up(s.title), 733, s.note ? 170 : 260, {cap: 200, lines: 2}), words = rows(g, st, set, 120, 1140, {color: ink});
    const note = s.note ? wrap(s.note, 46, 733, {font: F.sans, weight: 700, track: 0}).slice(0, 2).map((l, j) => type(g, l, 120, words.bottom + 74 + j * 56, 46, {color: ink, font: F.sans, weight: 700})) : [];
    return {door, big, words, note, at: at[i]};
  });
  return {seek(t) {
    page.seek(t);
    cards.forEach((c, i) => { c.door.seek(i ? io(span(t, c.at - .1, .36)) : 1); const q = snap(span(t, c.at, .8)), d = span(t, c.at + .8, 2) * 22; c.big.attr('transform', `translate(${(210 * (1 - q) - d).toFixed(1)} ${(-120 * (1 - q) + d / 2).toFixed(1)})`); c.words.seek(t, c.at + .15); c.note.forEach(n => n.attr('opacity', span(t, c.at + .5, .2))); });
  }};
}
