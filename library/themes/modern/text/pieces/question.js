import {C, screen, blade, setIn, rows, type, up, span, snap, io} from '../../kit.js';

// The viewer's question under a huge question mark, then a slanted cut to a one-word answer and a line that explains it.
// For a comment, an objection, a doubt. Props: question, answer (one or two short words), note (under the answer),
// answerAt (when the answer is said), life.
export const meta = {duration: 5, live: true, opens: true};
export const defaults = {question: 'Can I start from zero?', answer: 'YES.', note: 'In four weeks', answerAt: 2.6};

export function mount(el, props = defaults) {
  const page = screen(el, props, {ground: 'main'}), {root, st} = page, at = props.answerAt ?? defaults.answerAt, text = v => Array.isArray(v) ? v.map(up) : up(v);
  // the mark is the light colour, or the second one in a set whose main colour is already light
  const mark = root.append('g'); type(mark, '?', 500, 1120, 1150, {color: C.signal === C.white ? C.second : C.white});
  const q = setIn(text(props.question ?? defaults.question), 733, 760, {cap: 210, lines: 5}), ask = rows(root, st, q, 120, 1330 - q.h, {color: C.onSignal, gap: .1});
  const door = blade(root, st, 390); door.root.append('rect').attr('x', -1200).attr('y', -1000).attr('width', 3480).attr('height', 4000).attr('fill', C.coal);
  const a = setIn(text(props.answer ?? defaults.answer), 768, 520, {cap: 520, lines: 2}), yes = rows(door.root, st, a, 120, 400, {color: C.mark});
  const n = props.note ? setIn(text(props.note), 733, 1400 - yes.bottom - 90, {cap: 130, lines: 3}) : null, why = n ? rows(door.root, st, n, 120, yes.bottom + 90, {color: C.white}) : null;
  return {seek(t) {
    page.seek(t);
    const k = snap(span(t, .15, .7)), drift = span(t, .8, 3) * 20; mark.attr('transform', `translate(${(360 * (1 - k) - drift).toFixed(1)} ${(-180 * (1 - k) + drift / 2).toFixed(1)}) rotate(${(12 * (1 - k)).toFixed(2)} 760 700)`).attr('opacity', k > 0 ? 1 : 0);
    ask.seek(t, .35); door.seek(io(span(t, at - .08, .4))); yes.seek(t, at + .12); why?.seek(t, at + .45);
  }};
}
