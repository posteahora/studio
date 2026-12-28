import {C, stage, plate, setIn, rise, measure, up, cues, span, snap, easeIn} from '../../kit.js';

// A sentence over the picture, word by word; the words that matter stand on a leaning plate of the main colour. For a
// condition, a warning, the main tip, while the face stays in view. Props: text, mark (the words to mark, as they stand
// in the text), y (the middle of the block: below the chin), width, maxSize (height of the capitals, 100), shade (a soft
// dark ground under it, true), times (when each word is said, seconds into the piece), life.
export const meta = {duration: 4, live: true};
export const defaults = {text: 'Never send the price alone', mark: 'the price alone', y: 1300, width: 733, maxSize: 100, shade: true, step: .16};

export function mount(el, props = defaults) {
  const st = stage(el, {mode: 'overlay'}), text = up(props.text ?? defaults.text).slice(0, 240), mark = up(props.mark ?? '').trim(), i = mark ? text.indexOf(mark) : -1, o = {weight: 900, track: 0}, width = Math.max(200, Number(props.width) || 733);
  // the marked words keep together on a line of their own; what comes before and after wraps around them
  const parts = i < 0 ? [{s: text}] : [{s: text.slice(0, i).trim()}, {s: mark, hit: true}, {s: text.slice(i + mark.length).trim()}].filter(p => p.s && /[\p{L}\p{N}]/u.test(p.s)), cap = Math.min(props.maxSize ?? 100, 130);
  const lines = parts.flatMap(p => p.hit ? [p] : setIn(p.s, width, 400, {cap, lines: Math.max(1, Math.ceil(measure(p.s, cap / .7, o) / width))}).lines.map(s => ({s})));
  const one = setIn(lines.map(l => l.s), width - (i < 0 ? 0 : 60), 3000, {cap}), pitch = one.cap * 1.66, h = pitch * lines.length, top = (props.y ?? 1300) - h / 2, total = text.split(/\s+/).length, at = cues(props, total, .15, .16);
  if (props.shade !== false) { const id = st.uid('shade'), g = st.defs.append('linearGradient').attr('id', id).attr('x1', 0).attr('x2', 0).attr('y1', 0).attr('y2', 1); [[0, 0], [.3, .62], [1, .72]].forEach(([p, a]) => g.append('stop').attr('offset', p).attr('stop-color', C.ink).attr('stop-opacity', a)); st.root.append('rect').attr('class', 'scrim').attr('y', top - 200).attr('width', 1080).attr('height', 1920 - top + 200).attr('fill', `url(#${id})`); }
  const shade = st.root.select('.scrim'), items = []; let n = 0;
  lines.forEach((l, li) => {
    const y = top + li * pitch + pitch / 2 + one.cap / 2, words = l.s.split(' ');
    if (l.hit) { items.push({p: plate(st.root, st, l.s, {x: 96, y: y - one.cap * 1.3, h: one.cap * 1.6, cap: one.cap, max: width + 60}), at: at[n]}); n += words.length; return; }
    let x = 120; const space = measure('a b', one.size, o) - measure('ab', one.size, o); for (const w of words) { items.push({r: rise(st.root, st, w, x, y, one.size), at: at[n++] ?? 0}); x += measure(w, one.size, o) + space; }
  });
  const life = props.life ?? meta.duration, out = Math.max(.8, life - .35);
  return {seek(t) { shade.attr('opacity', span(t, 0, .25) * (1 - span(t, out, .3))); items.forEach(it => it.p ? it.p.seek(snap(span(t, it.at, .45)), snap(span(t, out, .3))) : it.r.seek(snap(span(t, it.at, .45)), easeIn(span(t, out, .25)))); }};
}
