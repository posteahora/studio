import {C, screen, plate, setIn, rows, capH, fit, up, span, snap} from '../../kit.js';

// What to do next: the word to comment is typed into a field and sent, and under it stands what the viewer gets for it.
// For the last three seconds. Props: say (the verb), word (the word to comment), then (what they get), typeAt (when the
// word is said), sendAt, life.
export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {say: 'COMMENT', word: 'PRICE', then: 'and I will send you the guide', typeAt: .9, sendAt: null};

export function mount(el, props = defaults) {
  const page = screen(el, props, {ground: 'main'}), {root, st} = page, o = {weight: 900, track: 0}, word = up(props.word ?? defaults.word), typeAt = props.typeAt ?? .9, sendAt = props.sendAt ?? typeAt + word.length * .07 + .35;
  const head = rows(root, st, setIn(up(props.say ?? defaults.say), 733, 320, {cap: 210, lines: 2}), 120, 330, {color: C.onSignal}), y = head.bottom + 64, h = 270;
  const box = plate(root, st, '', {x: 104, y, h, width: 812, fill: C.button, color: C.onButton}), size = fit(word, 500, 158 * 100 / capH(100, o), o), text = box.text(word, 96, {size});
  const send = root.append('g'), sx = 784, sy = y + h / 2; send.append('circle').attr('cx', sx).attr('cy', sy).attr('r', 64).attr('fill', C.signal).attr('stroke', C.signal === C.button ? C.onButton : 'none'); send.append('path').attr('d', `M${sx} ${sy + 32}V${sy - 28}M${sx - 28} ${sy}l28-28 28 28`).attr('fill', 'none').attr('stroke', C.onSignal).attr('stroke-width', 13);
  const then = props.then ? rows(root, st, setIn(up(props.then), 733, 1440 - y - h - 80, {cap: 118, lines: 3}), 120, y + h + 80, {color: C.onSignal}) : null;
  return {seek(t) {
    page.seek(t); head.seek(t, .28); box.seek(snap(span(t, .45, .5))); text.text(word.slice(0, Math.max(0, Math.ceil((t - typeAt) / .07))));
    const p = span(t, sendAt, .1) - span(t, sendAt + .1, .2), q = snap(span(t, .75, .35)); send.attr('transform', `translate(${sx} ${sy}) scale(${(q * (1 - .22 * p)).toFixed(4)}) translate(${-sx} ${-sy})`); then?.seek(t, sendAt + .2);
  }};
}
