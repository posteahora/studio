import {C, stage, setIn, type, up, faceAt, clamp, span, snap, easeIn} from '../../kit.js';

// One huge word passing behind the speaker's head: use it as "behind": "person", once a video, with a word of three to
// six letters and some room above the head. It stands so that the head hides only its lower part. Props: word, y (the
// foot of the word; worked out from the face when left out), color, life.
export const meta = {duration: 3, live: true};
export const defaults = {word: 'COSTLY', y: null, color: null};

export function mount(el, props = defaults) {
  const st = stage(el, {mode: 'overlay'}), s = setIn([up(props.word ?? defaults.word)], 960, 480, {cap: 420}), f = faceAt(props, 0);
  // the hair starts about a third of the face's height above it; the word reaches a little under that line
  const y = props.y ?? clamp((f.y - f.h * .3) * 1920 + s.cap * .42, 292 + s.cap, 1300), g = st.root.append('g'); type(g, s.lines[0], 540, y, s.size, {color: props.color ? C[props.color] ?? props.color : C.signal, anchor: 'middle'});
  const life = props.life ?? meta.duration, out = Math.max(.8, life - .4);
  return {seek(t) { const q = snap(span(t, 0, .7)), e = easeIn(span(t, out, .38)); g.attr('transform', `translate(${(-1150 * (1 - q) + 24 * span(t, .5, 4) + 1150 * e).toFixed(1)} 0)`).attr('opacity', q > 0 && e < 1 ? 1 : 0); }};
}
