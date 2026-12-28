import {bar, cut, dark, fall, field, land, light, main, object, place, rect, rise, soft, span, words} from '../../objects.js';

// A guide opens its pages like a fan and gets its label: a free download, a checklist, a book. Props: title, subtitle, tag. times: it opens, the label lands.
export const meta = {duration: 3, live: true};
export const defaults = {title: 'GUIDE', subtitle: 'STEP BY STEP', tag: 'FREE'};

export const mount = object('field', [0.6, 1.35], (t, props) => {
  const w = 280,
    h = 370,
    e = land(span(t, 0.6, 0.55));
  const pg = (r, x) => place(x * e, 0, r * e, 1, rect(-w / 2, -h / 2, w, h, light) + [0, 1, 2, 3, 4, 5, 6].map(i => rect(-w / 2 + 36, -h / 2 + 46 + i * 42, [200, 170, 208, 150, 196, 208, 120][i], 14, soft)).join(''));
  return field(
    t,
    place(
      490,
      1365 + rise(t),
      0,
      1,
      pg(-17, -215) +
        pg(16, 215) +
        pg(8, 110) +
        pg(-8, -110) +
        place(
          0,
          0,
          -2,
          1,
          cut(c => rect(-w / 2, -h / 2, w, h, c), main, 330, 0.16, 30) +
            rect(-w / 2, -h / 2, 26, h, dark) +
            words(props.title, 14, -62, 118, 230, dark, 'middle') +
            words(props.subtitle, 14, -10, 50, 230, dark, 'middle') +
            place(70, 105, -9, props.tag && span(t, 1.35, 0.2) > 0 ? 1.7 - 0.7 * fall(span(t, 1.35, 0.2)) : 0, bar(-110, -46, 220, 92, dark) + words(props.tag, 14, 26, 72, 190, light, 'middle')),
        ),
    ),
  );
});
