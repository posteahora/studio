import {C, F, stage, setIn, capH, type, span, snap, up} from '../../kit.js';

// A term explained while the speaker goes on: a line is drawn and a light card opens from it with the word and what it
// means. For money, law, medicine: a word not everyone knows. Props: term, text (one plain sentence), x, y (top left:
// below the chin), width, life.
export const meta = {duration: 4.5, live: true};
export const defaults = {term: 'MARGIN', text: 'What is left after you pay for everything', x: 108, y: 1130, width: 746};

export function mount(el, props = defaults) {
  const st = stage(el, {mode: 'overlay'}), x = props.x ?? 108, y = props.y ?? 1130, w = props.width ?? 746, head = setIn([up(props.term ?? defaults.term)], w - 190, 74, {cap: 72}), o = {font: F.sans, weight: 700, track: 0}, size = 48;
  const lines = setIn(props.text ?? defaults.text, w - 150, 400, {font: F.sans, weight: 700, cap: capH(size, o), lines: 3}).lines, h = 56 + head.cap + 40 + lines.length * 60 + 32, lean = 46, cid = st.uid('card'), card = st.root.append('g').attr('clip-path', `url(#${cid})`), clip = st.defs.append('clipPath').attr('id', cid).append('polygon');
  card.append('rect').attr('x', x).attr('y', y).attr('width', w).attr('height', h).attr('fill', C.white); type(card, head.lines[0], x + 78, y + 56 + head.cap, head.size, {color: C.ink}); lines.forEach((l, i) => type(card, l, x + 70 - i * 4, y + 56 + head.cap + 40 + 44 + i * 60, size, {color: C.ink, font: F.sans, weight: 700}));
  const line = st.root.append('rect').attr('x', x + lean).attr('y', y - 12).attr('height', 12).attr('fill', C.signal === C.white ? C.ink : C.signal), life = props.life ?? meta.duration, out = Math.max(.9, life - .45);
  return {seek(t) {
    const a = snap(span(t, .1, .4)), b = snap(span(t, .35, .5)), c = snap(span(t, out, .35)), d = snap(span(t, out + .15, .3)); line.attr('width', (w - lean) * a * (1 - d)).attr('transform', `translate(${((w - lean) * d).toFixed(1)} 0)`);
    const l = x + (w + lean) * c, r = x + (w + lean) * b; clip.attr('points', b <= 0 || c >= 1 ? '' : `${l + lean},${y} ${r},${y} ${r - lean},${y + h} ${l},${y + h}`);
  }};
}
