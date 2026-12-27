import {bye, dark, fall, land, light, list, main, object, poly, rect, shade, soft, span, words} from '../../objects.js';

// Five cards fan out from behind the shoulders: five ways, three plans. Props: items (three to five, a figure or a short word).
export const meta = {duration: 3, live: true, wraps: true};
export const defaults = {items: ['1', '2', '3', '4', '5']};

export const mount = object('around', [], (t, props) => {
  const items = list(props.items, 5),
    n = items.length;
  let s = '';
  for (let i = 0; i < n; i++) {
    const q = land(span(t, 0.12 + i * 0.09, 0.5)),
      a = (i - (n - 1) / 2) * (n > 3 ? 12 : 17) * q,
      o = fall(bye((n - 1 - i) * 0.03, 0.3));
    s +=
      `<g transform="translate(540 ${(1440 + (1 - q) * 500 + o * 900).toFixed(1)}) rotate(${a.toFixed(2)}) translate(0 -1060)">` +
      rect(-124, -170, 248, 360, i % 2 ? main : light) +
      poly(
        [
          [-124, 40],
          [124, 0],
          [124, 190],
          [-124, 190],
        ],
        i % 2 ? shade : soft,
      ) +
      words(items[i], 0, 14, 210, 210, dark, 'middle') +
      '</g>';
  }
  return [s, ''];
});
