import {C, F, STEP, stage, plate, field, sliced, fit, capH, count, up, span, snap} from '../../kit.js';

// A figure on a field of the main colour that meets the picture along a diagonal. The figure counts up, then is cut
// through and its lower half shifts; what it counts stands under it on a leaning plate. Pass the value as a string
// ('87%', '$4.2M', '10,000'). Props: value, label, note (small, above the figure), y (the figure's centre: in the upper
// half the field hangs from the top, in the lower half it stands on the bottom), size (height of the figure).
export const meta = {duration: 3.5, live: true};
export const defaults = {value: '4×', label: 'uploads by hand', note: '', y: 483, size: 366};

export function mount(el, props = defaults) {
  const st = stage(el, {mode: 'overlay'}), v = String(props.value ?? defaults.value), y = props.y ?? 483, x = 120, o = {weight: 900, track: 0};
  const size = fit(v, 760, (props.size ?? 366) * 100 / capH(100, o), o), cap = capH(size, o), base = y + cap / 2, foot = base + (props.label ? 222 : 60);
  const ground = field(st.root, st, y > 960 ? {yLeft: base - cap - 80, yRight: base - cap - 320, from: 'bottom'} : {yLeft: foot + 72, yRight: foot - 168});
  const num = sliced(st.root, st, v, x, base, size, {shift: Math.max(12, cap * .074), at: .46});
  // The plate takes the second colour, or the dark one in a set where the second is the main one again.
  const same = C.second === C.signal, lab = props.label ? plate(st.root, st, String(props.label), {x: x - 6, y: base + 102, h: 120, cap: 45, max: 800, font: F.sans, weight: 700, fill: same ? C.coal : C.second, color: same ? C.white : C.onSecond}) : null;
  const note = props.note ? st.root.append('text').attr('x', x).attr('y', base - cap - 36).attr('fill', C.onSignal).style('font', `700 34px ${F.sans}`).text(up(props.note)) : null;
  const life = props.life ?? meta.duration, out = Math.max(1.2, life - .4);
  return {seek(t) {
    ground.seek(snap(span(t, 0, STEP * 2)) * (1 - snap(span(t, out, STEP * 1.8))));
    num.text(count(v, snap(span(t, .15, .8)))); num.seek(t > .15 && t < out + .06, snap(span(t, .95, STEP * 1.5)));
    lab?.seek(snap(span(t, .5, STEP * 1.8)), snap(span(t, out - .05, STEP)));
    note?.attr('opacity', t > .4 && t < out ? 1 : 0);
  }};
}
