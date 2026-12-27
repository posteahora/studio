import {C, F, screen, plate, setIn, type, measure, cues, pop, up, span, snap} from '../../kit.js';

// What a client said, word by word at the pace of the voice, with their picture in a slanted frame and their name on a
// plate. Real words of a real person only. Props: quote, by, role (beside the name), image (an upright portrait with the
// whole head and the shoulders: it is fitted, never cropped at the head), times (when each word is said, seconds into
// the piece), step (the beat without times), life.
export const meta = {duration: 5, live: true, opens: true};
export const defaults = {quote: 'I raised the price and closed more than before.', by: 'ANA LÓPEZ', role: '', image: null, step: .13};

export function mount(el, props = defaults) {
  const page = screen(el, props, {ground: 'light'}), {root, st} = page, key = pop(), pic = props.image, o = {font: F.sans, weight: 800, track: 0};
  let frame = null;
  if (pic) {
    const cid = st.uid('photo'); frame = root.append('g'); frame.append('polygon').attr('fill', key.fill).attr('points', '196,308 556,308 466,868 106,868');
    st.defs.append('clipPath').attr('id', cid).append('polygon').attr('points', '210,290 570,290 480,850 120,850');
    // an upright picture (9:16) shows its upper 70%: the head and the shoulders, never a cropped head
    frame.append('g').attr('clip-path', `url(#${cid})`).append('image').attr('href', pic).attr('x', 120).attr('y', 290).attr('width', 450).attr('height', 800).attr('preserveAspectRatio', 'xMidYMin slice');
  }
  const mark = root.append('g'), my = pic ? 930 : 640; type(mark, '“', pic ? 610 : 110, pic ? 1090 : my, pic ? 420 : 620, {color: key.fill});
  const y0 = pic ? 960 : 660, set = setIn(String(props.quote ?? defaults.quote), 733, (props.by ? 1290 : 1440) - y0, {font: F.sans, weight: 800, cap: 62, lines: 7, lead: 1.72}), space = measure('a b', set.size, o) - measure('ab', set.size, o);
  const total = set.lines.join(' ').split(' ').length, at = cues(props, total, .7, .13), words = []; let n = 0;
  set.lines.forEach((line, i) => { let x = 120; for (const w of line.split(' ')) { words.push({node: type(root, w, x, y0 + set.cap + i * set.pitch, set.size, {...o, color: C.coal}), at: at[n++]}); x += measure(w, set.size, o) + space; } });
  const by = props.by ? plate(root, st, up(props.by), {x: 114, y: y0 + set.h + 64, h: 104, cap: 48, max: 480, fill: C.coal, color: C.white}) : null;
  const role = props.role ? type(root, String(props.role), 114 + (by?.w ?? 0) + 24, y0 + set.h + 131, 44, {color: C.coal, font: F.sans, weight: 700}) : null;
  return {seek(t) {
    page.seek(t);
    if (frame) { const q = snap(span(t, .15, .6)); frame.attr('transform', `translate(${(-900 * (1 - q)).toFixed(1)} 0)`); }
    const m = snap(span(t, .45, .4)); mark.attr('opacity', m).attr('transform', `translate(0 ${(60 * (1 - m)).toFixed(1)})`);
    words.forEach(w => { const q = snap(span(t, w.at, .35)); w.node.attr('opacity', q).attr('transform', `translate(0 ${(42 * (1 - q)).toFixed(1)})`); });
    by?.seek(snap(span(t, at.at(-1) + .4, .45))); role?.attr('opacity', span(t, at.at(-1) + .7, .2));
  }};
}
