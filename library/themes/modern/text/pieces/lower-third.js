import {C, F, STEP, stage, plate, up, span, snap} from '../../kit.js';

// A name strap: the name on a plate of the second colour, what the person does on a dark one that fits into its leaning
// end. The two wipe open one after the other and leave the same way. Props: name, role, x, y (the strap's middle), size
// (height of the name's capitals).
export const meta = {duration: 4, live: true};
export const defaults = {name: 'ANA LÓPEZ', role: 'marketing', x: 120, y: 1390, size: 56};

export function mount(el, props = defaults) {
  const st = stage(el, {mode: 'overlay'}), x = props.x ?? 120, cap = props.size ?? 56, h = cap * 2.3, y = (props.y ?? 1390) - h / 2, lean = h * .3;
  const plain = C.second === C.white;      // a set whose second colour is its light one: the name takes the main colour instead
  const name = plate(st.root, st, up(props.name ?? defaults.name), {x, y, h, cap, max: props.role ? 560 : 860, left: 0, right: lean, fill: plain ? C.signal : C.second, color: plain ? C.onSignal : C.onSecond});
  const role = props.role ? plate(st.root, st, String(props.role), {x: x + name.w - lean + 8, y, h, cap: cap * .68, max: 1010 - x - name.w + lean, left: lean, right: lean, font: F.sans, weight: 700, fill: C.coal, color: C.white}) : null;
  const life = props.life ?? meta.duration, out = Math.max(.9, life - .4);
  return {seek(t) {
    name.seek(snap(span(t, 0, STEP * 1.8)), snap(span(t, out + .08, STEP * 1.2)));
    role?.seek(snap(span(t, .22, STEP * 1.8)), snap(span(t, out, STEP * 1.2)));
  }};
}
