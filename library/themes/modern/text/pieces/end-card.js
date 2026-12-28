import {AIR, C, F, STEP, stage, plate, sliced, fit, capH, wrap, up, span, snap} from '../../kit.js';

// The end card: a full field of the main colour. The closing words, very large, land one line after another and are cut
// through; what to do next stands under them, and the last thing (a keyword, a handle) on a leaning plate. Props: lines
// (one or two short ones), action, handle, strip (small, at the foot).
export const meta = {duration: 5, live: true};
export const defaults = {lines: ['RECORD', 'ONCE.'], action: 'Publish everywhere.', handle: 'Save this video', strip: ''};

export function mount(el, props = defaults) {
  const st = stage(el, {mode: 'tall', field: 'signal'}), {H} = st, k = .55 + .45 * st.k, x = 120, o = {weight: 900, track: 0};
  const lines = [].concat(props.lines ?? defaults.lines).map(up).slice(0, 3), size = fit(lines, 790, 252 * k * 100 / capH(100, o), o), cap = capH(size, o);
  const words = lines.map((line, i) => sliced(st.root, st, line, x, H * .156 + cap + i * cap * 1.24, size, {shift: 18 * k}));
  let y = H * .156 + cap + (lines.length - 1) * cap * 1.24 + 102 * k;
  // A line that is only just too long is drawn a little smaller, rather than leaving one word alone under it.
  const full = 81 * k * 100 / capH(100, o), whole = props.action ? fit(up(props.action), 790, full, o) : full, small = whole > full * .8 ? whole : full, said = props.action ? wrap(up(props.action), small, 790, o).slice(0, 3) : [], c2 = capH(small, o);
  const next = said.map((line, i) => st.root.append('text').attr('x', x).attr('y', y + c2 + i * c2 * 1.42).attr('fill', C.onSignal).style('font', `900 ${small}px ${F.head}`).style('word-spacing', `${AIR}em`).text(line));
  y += said.length ? c2 + (said.length - 1) * c2 * 1.42 + 150 * k : 40 * k;
  const last = props.handle ? plate(st.root, st, String(props.handle), {x: x - 6, y, h: 162 * k, cap: 42 * k, max: 800, font: F.sans, weight: 700, fill: C.button, color: C.onButton}) : null;
  const foot = props.strip ? st.root.append('text').attr('x', x).attr('y', H - 84 * k).attr('fill', C.onSignal).style('font', `700 ${36 * k}px ${F.sans}`).text(String(props.strip)) : null;
  return {seek(t) {
    st.tick(t);
    words.forEach((w, i) => w.seek(t >= .1 + i * STEP, snap(span(t, .5 + i * STEP * .6, STEP * 1.6))));
    next.forEach((line, i) => line.attr('opacity', t > 1 + i * .1 ? 1 : 0));
    last?.seek(snap(span(t, 1.3, STEP * 1.8)));
    foot?.attr('opacity', t > 1.7 ? 1 : 0);
  }};
}
