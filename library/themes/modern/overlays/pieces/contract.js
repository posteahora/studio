import {bar, clamp, dark, fall, field, group, io, land, main, object, paper, place, soft, span, words} from '../../objects.js';

// A contract is signed and then stamped: a deal, "put it in writing". Props: title, stamp. times: the signature, the stamp.
export const meta = {duration: 3, live: true};
export const defaults = {title: 'CONTRACT', stamp: 'SIGNED'};

export const mount = object('field', [0.75, 1.55], (t, props) => {
  const q = span(t, 0.75, 0.6),
    z = span(t, 1.55, 0.2);
  let s = '';
  [0, 1, 2, 3].forEach(i => (s += `<rect x="50" y="${112 + i * 38}" width="${[470, 430, 460, 250][i]}" height="14" fill="${soft}"/>`));
  s = paper(
    255,
    1160,
    570,
    420,
    words(props.title, 50, 84, 64, 470, dark) +
      s +
      `<rect x="50" y="352" width="250" height="6" fill="${dark}"/><path d="M62 338c30-90 60-70 46-14s40-60 58-36-2 40 26 12 44-30 84-14" fill="none" stroke="${dark}" stroke-width="9" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${100 - 100 * io(q)}"/>` +
      (z > 0 ? place(420, 318, -13, 2.1 - 1.1 * fall(z), group(bar(-150, -52, 280, 104, main) + words(props.stamp, 8, 27, 76, 230, dark, 'middle'), `opacity="${clamp(z * 3)}"`)) : ''),
  );
  return field(t, group(s, `transform="translate(0 ${(1 - land(span(t, 0.12, 0.5))) * 600})"`));
});
