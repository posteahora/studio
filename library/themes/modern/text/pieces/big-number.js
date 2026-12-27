import {C, F, screen, slab, setIn, rows, type, measure, fit, capH, up, span, snap, io} from '../../kit.js';

// A result: the figure rolls into place digit by digit and a field of the main colour rises on a slant with what it
// counts. For a result, a price, a term. Props: value (a string: '30', '$4.2M', '87%'), label, note (smaller, under
// it), kicker (small, above the figure), life.
export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {value: '30', label: 'clients', note: 'in one month', kicker: ''};

export function mount(el, props = defaults) {
  const page = screen(el, props), {root, st} = page, v = String(props.value ?? defaults.value).slice(0, 12), o = {weight: 900, track: 0}, ratio = capH(100, o) / 100;
  const field = slab(root, C.signal, 1110, 860, 'bottom'), size = fit(v, 768, 520 / ratio, o), cap = size * ratio, base = Math.max(850, 340 + cap);
  const cell = cap * 1.24, digits = []; let x = 120;
  for (const [i, ch] of [...v].entries()) {
    const w = measure(ch, size, o), g = root.append('g');
    if (/\d/.test(ch)) {
      const cid = st.uid('roll'), turns = Number(ch) + 10; st.defs.append('clipPath').attr('id', cid).append('rect').attr('x', x - 4).attr('y', base - cap * 1.1).attr('width', w + 12).attr('height', cap * 1.2);
      const reel = g.attr('clip-path', `url(#${cid})`).append('g'); for (let k = 0; k <= turns; k++) type(reel, k % 10, x + w / 2, base + k * cell, size, {anchor: 'middle'});
      digits.push({reel, turns, i});
    } else type(g, ch, x, base, size);
    x += w;
  }
  const lab = props.label ? rows(root, st, setIn(up(props.label), 733, 200, {cap: 170, lines: 2}), 120, 1130, {color: C.onSignal}) : null, y = (lab?.bottom ?? 1090) + 56;
  const note = props.note ? rows(root, st, setIn(up(props.note), 733, 130, {cap: 78, lines: 2}), 120, y, {color: C.onSignal}) : null, kick = props.kicker ? type(root, String(props.kicker), 120, 312, 46, {font: F.sans, weight: 700}) : null;
  return {seek(t) {
    page.seek(t);
    digits.forEach(({reel, turns, i}) => reel.attr('transform', `translate(0 ${(-turns * cell * (1 - Math.pow(1 - span(t, .25 + i * .08, 1.15 + i * .12), 4))).toFixed(1)})`));
    field.attr('transform', `translate(0 ${(1250 * (1 - io(span(t, .25, 1)))).toFixed(1)})`); lab?.seek(t, .95); note?.seek(t, 1.15); kick?.attr('opacity', snap(span(t, .3, .3)));
  }};
}
