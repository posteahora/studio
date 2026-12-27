import {C, STEP, stage, plate, field, fit, measure, up, span, snap} from '../../kit.js';

// A list on a dark field cut diagonally across the lower part of the frame: one leaning plate per item, each a step to
// the right of the one before, landing one per beat (`step` s apart). One of them takes the main colour. Props: items,
// x, y (top of the first plate; the field starts above it), step, size (height of a plate), numbered, field (false: the
// plates alone), highlight (which item stands out, counted from 1; the last one if left out, 0 for none).
export const meta = {duration: 5, live: true};
export const defaults = {items: ['RECORD', 'PICK NETWORKS', 'PUBLISH'], x: 114, y: 990, step: .5, size: 144, numbered: true, field: true, highlight: null};

export function mount(el, props = defaults) {
  const st = stage(el, {mode: 'overlay'}), items = [].concat(props.items ?? defaults.items).map(up), n = items.length, x = props.x ?? 114, y = props.y ?? 990, o = {weight: 900, track: 0};
  // As many rows as there are items, down to the captions' lowest line; a list put lower than that keeps small rows.
  const pitch = Math.min((props.size ?? 144) * 1.125, Math.max(1470 - y, n * 84) / n), h = pitch / 1.125, k = h / 144, numbered = props.numbered !== false;
  const shift = Math.min(30, 90 / n), lead = (numbered ? (n > 9 ? 190 : 150) : 69) * k, most = 1010 - x - shift * (n - 1);
  const size = fit(items, most - lead - 80 * k, 107 * k, o), width = Math.min(most, Math.max(684 * k, lead + 80 * k + Math.max(...items.map(i => measure(i, size, o)))));
  const ground = props.field === false ? null : field(st.root, st, {yLeft: y - 54, yRight: y - 186, from: 'bottom', fill: C.coal, line: 0});
  const rows = items.map((item, i) => {
    const on = i + 1 === (props.highlight ?? n), p = plate(st.root, st, '', {x: x + i * shift, y: y + i * pitch, h, width, fill: on ? C.item : C.white, color: on ? C.onItem : C.ink});
    if (numbered) p.text(i + 1, 60 * k, {size});
    p.text(item, lead, {size});
    return {p, at: .15 + i * (props.step ?? .5)};
  });
  const life = props.life ?? meta.duration, out = Math.max(rows.at(-1).at + .6, life - .45);
  return {seek(t) {
    ground?.seek(snap(span(t, 0, STEP * 2)) * (1 - snap(span(t, out + .1, STEP * 1.7))));
    rows.forEach(({p, at}, i) => p.seek(snap(span(t, at, STEP * 1.8)), snap(span(t, out + i * .03, STEP * 1.2))));
  }};
}
