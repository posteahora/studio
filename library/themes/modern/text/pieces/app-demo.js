import {C, F, screen, slab, blade, plate, setIn, rows, type, up, span, snap, easeIn, io} from '../../kit.js';

// An app doing its job: a phone rises, a finger taps, the next screen cuts in on a slant. For apps and online services:
// show the one action the words are about. Props: lines (what it does), mark (the last words, on a plate), screens (one
// or two real screenshots, upright, taken from the top), tap [across, down] (where the finger lands on the first one,
// 0..1 of the phone's screen as shown), tapAt, done (a short word under a tick when there is no second screenshot), life.
export const meta = {duration: 5, live: true, opens: true};
export const defaults = {lines: ['GET PAID IN'], mark: 'TWO TAPS', screens: [], tap: [.6, .62], tapAt: 1.9, done: 'Paid'};

export function mount(el, props = defaults) {
  const page = screen(el, props), {root, st} = page, shots = [].concat(props.screens ?? []).filter(Boolean), tapAt = props.tapAt ?? defaults.tapAt, [u, v] = props.tap ?? defaults.tap;
  slab(root, C.graphite, 1290, 1040, 'bottom');
  const head = props.lines == null && props.mark ? null : rows(root, st, setIn([].concat(props.lines ?? defaults.lines).map(up), 733, props.mark ? 190 : 330, {cap: 160}), 120, 300);
  const mark = props.mark ? plate(root, st, up(props.mark), {x: 110, y: (head?.bottom ?? 270) + 44, h: 190, cap: 118, max: 780}) : null;
  const X = 210, Y = Math.max(740, (mark ? mark.y + mark.h : head?.bottom ?? 600) + 80), W = 660, H = 1300, phone = root.append('g'), cid = st.uid('glass'), box = g => g.attr('x', X).attr('y', Y).attr('width', W).attr('height', H).attr('rx', 86);
  box(phone.append('rect')).attr('fill', C.black ?? '#000').attr('stroke', C.dim).attr('stroke-width', 5); st.defs.append('clipPath').attr('id', cid).append('rect').attr('x', X + 20).attr('y', Y + 20).attr('width', W - 40).attr('height', H - 40).attr('rx', 68);
  const glass = phone.append('g').attr('clip-path', `url(#${cid})`), gx = X + 20, gy = Y + 20, gw = W - 40, bar = (g, x, y, w, h, fill, r = 16) => g.append('rect').attr('x', x).attr('y', y).attr('width', w).attr('height', h).attr('rx', r).attr('fill', fill);
  const show = (g, src) => g.append('image').attr('href', src).attr('x', gx).attr('y', gy).attr('width', gw).attr('height', H - 40).attr('preserveAspectRatio', 'xMidYMin slice');
  // With no screenshot the phone shows blank rows and a button: a shape, never invented figures.
  if (shots[0]) show(glass, shots[0]); else { bar(glass, gx, gy, gw, H, C.white, 0); bar(glass, gx + 56, gy + 110, 250, 40, C.dim); bar(glass, gx + 56, gy + 190, 508, 110, C.bone); bar(glass, gx + 56, gy + 324, 508, 110, C.bone); bar(glass, gx + 56, gy + 462, 508, 130, C.button, 32); }
  const next = blade(glass, st, 240), g2 = next.root; let tick = null;
  if (shots[1]) show(g2, shots[1]); else if (!shots[0] || props.done) {
    bar(g2, gx, gy, gw, H, C.signal, 0); tick = g2.append('path').attr('d', `M${gx + 190} ${gy + 300}l84 84 158-172`).attr('fill', 'none').attr('stroke', C.onSignal).attr('stroke-width', 42).attr('stroke-dasharray', 360);
    if (props.done !== '') type(g2, String(props.done ?? defaults.done), gx + gw / 2, gy + 520, 92, {color: C.onSignal, font: F.sans, weight: 800, anchor: 'middle'});
  }
  const finger = phone.append('circle').attr('fill', C.ink).attr('fill-opacity', .55).attr('stroke', C.white).attr('stroke-width', 8), fx = gx + gw * u, fy = gy + 900 * v;
  return {seek(t) {
    page.seek(t); head?.seek(t, .3); mark?.seek(snap(span(t, .5, .5)));
    phone.attr('transform', `translate(0 ${(1300 * (1 - snap(span(t, .2, .75)))).toFixed(1)})`);
    const come = snap(span(t, tapAt - .45, .45)), press = span(t, tapAt, .12) - span(t, tapAt + .12, .1), go = easeIn(span(t, tapAt + .15, .3)); finger.attr('cx', fx + 120 * (1 - come)).attr('cy', fy + 180 * (1 - come)).attr('r', 64 - 14 * press + 40 * go).attr('opacity', come * (1 - go));
    if (shots[1] || tick) next.seek(io(span(t, tapAt + .2, .42))); tick?.attr('stroke-dashoffset', 360 * (1 - snap(span(t, tapAt + .5, .45))));
  }};
}
