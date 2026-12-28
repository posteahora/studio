import {C, F, stage, setIn, measure, type, punch, easeIn, up, span} from '../../kit.js';

// A tag stuck on the picture: a leaning plate lands with a bounce, wobbles once and drops off. For free, new, a
// discount, next to the words about it. Props: text (one or two short words), ring (small, under them), x, y (its
// middle: beside the head, never on the face), r (half its height, 100), tilt (degrees), solid (false: dark), life.
export const meta = {duration: 3.5, live: true};
export const defaults = {text: 'FREE', ring: '', x: 270, y: 400, r: 96, tilt: -8, solid: true};

export function mount(el, props = defaults) {
  const st = stage(el, {mode: 'overlay'}), r = props.r ?? 96, solid = props.solid !== false, s = setIn([up(props.text ?? defaults.text)], 620, r, {cap: r * .95}), small = props.ring ? 34 : 0, w = Math.max(measure(s.lines[0], s.size, {weight: 900, track: 0}), small ? measure(String(props.ring), 34, {font: F.sans, weight: 700, track: 0}) : 0) + r * 1.3, h = r * 1.8 + (small ? 40 : 0), lean = h * .22;
  // it is kept inside the frame's sides, whatever its words
  const x = Math.min(960 - w / 2, Math.max(120 + w / 2, props.x ?? 270)), y = props.y ?? 400, g = st.root.append('g'), shape = (dx, dy) => `${-w / 2 + lean + dx},${-h / 2 + dy} ${w / 2 + dx},${-h / 2 + dy} ${w / 2 - lean + dx},${h / 2 + dy} ${-w / 2 + dx},${h / 2 + dy}`;
  g.append('polygon').attr('points', shape(16, 16)).attr('fill', solid ? C.coal : C.signal); g.append('polygon').attr('points', shape(0, 0)).attr('fill', solid ? C.signal : C.coal); const ink = solid ? C.onSignal : C.white;
  type(g, s.lines[0], 0, s.cap / 2 - (small ? 22 : 0), s.size, {color: ink, anchor: 'middle'}); if (small) type(g, String(props.ring), 0, h / 2 - 26, 34, {color: ink, font: F.sans, weight: 700, anchor: 'middle'});
  const life = props.life ?? meta.duration, out = Math.max(.9, life - .35), tilt = props.tilt ?? -8;
  return {seek(t) { const a = punch(span(t, 0, .4)), e = easeIn(span(t, out, .3)), wob = Math.sin(Math.PI * span(t, 1.6, .45)); g.attr('transform', `translate(${x} ${y}) rotate(${(tilt - 18 * (1 - a) + 5 * wob + 18 * e).toFixed(2)}) scale(${Math.max(.001, a * (1 + .06 * wob) * (1 - e)).toFixed(4)})`).attr('opacity', t > 0 && e < 1 ? 1 : 0); }};
}
