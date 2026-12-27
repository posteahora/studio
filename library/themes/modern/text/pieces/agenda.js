import {C, F, screen, plate, setIn, rows, type, fit, capH, cues, up, span, snap} from '../../kit.js';

// A list, told item by item: each one arrives on a leaning plate in the main colour as it is said, and the ones before it
// step back to grey. Three to six items: mistakes, reasons, tips. Props: title, kicker (small, above it), items,
// numbered (true), times (when each item is said, seconds into the piece), step (the beat without times), life.
export const meta = {duration: 5, live: true, opens: true};
export const defaults = {title: 'THREE MISTAKES', kicker: '', items: ['Cutting the price', 'Setting no deadline', 'Saying sorry'], numbered: true, step: .95};

export function mount(el, props = defaults) {
  const page = screen(el, props), {root, st} = page, items = [].concat(props.items ?? defaults.items).map(i => up(i?.text ?? i)).slice(0, 8), n = items.length, o = {weight: 900, track: 0}, numbered = props.numbered !== false;
  const top = props.kicker ? 370 : 310, head = setIn(up(props.title ?? defaults.title), 768, 260, {cap: 150, lines: String(props.title ?? '').length > 20 ? 2 : 1}), title = rows(root, st, head, 120, top);
  const kick = props.kicker ? type(root, String(props.kicker), 120, 334, 46, {font: F.sans, weight: 700}) : null;
  const y0 = title.bottom + 96, pitch = Math.min(186, (1452 - y0) / n), h = pitch * .87, lead = numbered ? h * .8 : h * .42;
  const size = fit(items, 733 - lead + 20, h * .46 * 100 / capH(100, o), o), at = cues({...props, times: props.times ?? (Array.isArray(props.items) && props.items.some(i => typeof i?.at === 'number') ? props.items.map(i => i?.at) : null)}, n, .7, .95);
  const list = items.map((item, i) => {
    const move = root.append('g'), p = plate(move, st, '', {x: 96, y: y0 + i * pitch, h, width: 800, fill: C.signal, color: C.onSignal}); p.seek(1);
    const num = numbered ? p.text(i + 1, h * .38, {size}).attr('opacity', .6) : null, words = p.text(item, lead, {size}); return {move, ground: p.root.select('rect'), num, words, at: at[i]};
  });
  return {seek(t) {
    page.seek(t); title.seek(t, .25); kick?.attr('opacity', t > .4 ? 1 : 0);
    list.forEach((r, i) => {
      const on = i === n - 1 || t < list[i + 1].at, fg = on ? C.onSignal : C.white, q = snap(span(t, r.at - .1, .5));
      r.move.attr('transform', `translate(${(-1000 * (1 - q) + (on ? 24 * q : 0)).toFixed(1)} 0)`).attr('opacity', q > 0 ? 1 : 0); r.ground.attr('fill', on ? C.signal : C.graphite); r.words.attr('fill', fg); r.num?.attr('fill', fg);
    });
  }};
}
