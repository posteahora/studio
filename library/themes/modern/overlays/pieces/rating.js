import {bar, clip, cut, dark, grey, land, light, main, num, object, place, poly, snap, span, wipe, words} from '../../objects.js';

// Stars land one by one and the client's words open under them. Only a real review. Props: stars (1 to 5), text. times: the first star, the words.
export const meta = {duration: 3, live: true};
export const defaults = {stars: 5, text: '“Sold in the first month”'};

export const mount = object('chest', [0.4, 1.3], (t, props) => {
  let s = '';
  const star = (x, f) => {
    let p = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 25 : 58,
        a = (i * Math.PI) / 5 - Math.PI / 2;
      p.push([x + r * Math.cos(a), r * Math.sin(a)]);
    }
    return p;
  };
  for (let i = 0; i < 5; i++) {
    const q = i < num(props.stars, 1, 5, 5) ? land(span(t, 0.4 + i * 0.17, 0.3)) : 0;
    s += poly(star(210 + i * 136), grey, 'transform="translate(0 86)"');
    if (q > 0)
      s += place(
        210 + i * 136,
        86,
        (1 - q) * -60,
        q,
        cut(c => poly(star(0), c), main, 90, 0.18, 12),
      );
  }
  return wipe(
    t,
    place(90, 1215, 0, 1, bar(0, 0, 860, 176, dark) + s) +
      (props.text && span(t, 1.3, 0.01)
        ? clip(
            poly(
              [
                [0, 1391],
                [90 + 1000 * snap(span(t, 1.3, 0.4)), 1391],
                [1000 * snap(span(t, 1.3, 0.4)), 1510],
                [0, 1510],
              ],
              '#000',
            ),
            place(60, 1391, 0, 1, bar(0, 0, 800, 104, light) + words(props.text, 412, 75, 72, 740, dark, 'middle')),
          )
        : ''),
  );
});
