import {clip, dark, field, group, io, land, light, main, mix, mute, object, paper, poly, shade, soft, span, words} from '../../objects.js';

// A magnifier finds the line that matters in a page: hidden fees, "read the terms". Props: text (the line, short). times[0]: the glass moves.
export const meta = {duration: 3, live: true};
export const defaults = {text: 'Fee 21%'};

export const mount = object('field', [0.6], (t, props) => {
  const q = io(span(t, 0.6, 0.8)),
    x = mix(120, 428, q),
    y = mix(120, 268, q);
  const body = b => {
    let s = '';
    for (let i = 0; i < 7; i++) if (i != 4) s += `<rect x="44" y="${50 + i * 52}" width="${[540, 500, 560, 520, 0, 480, 540][i]}" height="13" fill="${soft}"/>`;
    return (
      s +
      (b
        ? poly(
            [
              [318, 238],
              [548, 238],
              [536, 290],
              [306, 290],
            ],
            main,
          )
        : '') +
      words(props.text, 428, 280, 44, 206, b ? dark : mute, 'middle')
    );
  };
  const lens = clip(
    `<circle cx="${x}" cy="${y}" r="162"/>`,
    `<rect width="700" height="500" x="-60" y="-60" fill="${light}"/>` + group(body(q > 0.9), `transform="translate(${x} ${y}) scale(1.3) translate(${-x} ${-y})"`),
  );
  const s = paper(
    215,
    1150,
    650,
    420,
    body(0) +
      `<g transform="translate(${x} ${y}) rotate(-42)"><rect x="-22" y="170" width="44" height="190" fill="${main}"/><rect x="2" y="170" width="20" height="190" fill="${shade}"/></g>` +
      lens +
      `<circle cx="${x}" cy="${y}" r="168" fill="none" stroke="${dark}" stroke-width="22"/>`,
  );
  return field(t, group(s, `transform="translate(0 ${(1 - land(span(t, 0.12, 0.5))) * 600})"`));
});
