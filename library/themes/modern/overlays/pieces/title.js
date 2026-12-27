import {C, STEP, stage, plate, up, span, snap} from '../../kit.js';

// The title on two or three leaning plates, stacked and stepped to the right: the main colour first, then dark. They
// wipe open one after another on the beat and leave the same way. Props: lines, x, y (the foot of the stack), size
// (height of the capitals).
export const meta = {duration: 3.5, live: true};
export const defaults = {lines: ['ONE VIDEO,', 'FOUR NETWORKS'], x: 114, y: 1440, size: 88};

export function mount(el, props = defaults) {
  const st = stage(el, {mode: 'overlay'}), lines = [].concat(props.lines ?? defaults.lines).map(up).slice(0, 3), x = props.x ?? 114, y = props.y ?? 1440, cap = props.size ?? 88;
  // The stack is built up from its foot, so it stays where it was put whatever the number of lines.
  const h = cap * 1.8, plates = lines.map((line, i) => plate(st.root, st, line, {x: x + i * 48, y: y - (lines.length - i) * (h + 12) + 12, h, cap, max: 896 - i * 48, fill: i % 2 ? C.coal : C.signal, color: i % 2 ? C.white : C.onSignal}));
  const life = props.life ?? meta.duration, out = Math.max(.8, life - .35);
  return {seek(t) { plates.forEach((p, i) => p.seek(snap(span(t, .05 + i * STEP * .7, STEP * 1.8)), snap(span(t, out + i * .05, STEP * 1.2)))); }};
}
