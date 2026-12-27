import {dark, land, leaving, light, list, main, mix, object, place, poly, rect, span, words} from '../../objects.js';

// Comments pop out from behind the head on both sides: "people keep asking me", "write in the comments". Props: items (up to six, very short).
export const meta = {duration: 3, live: true, wraps: true};
export const defaults = {items: ['How much?', 'I want it!', 'Price?', 'Info', 'Me!', 'Yes!']};

export const mount = object('around', [], (t, props) => {
  const N = [
    [40, 262, 440, light, 0],
    [620, 330, 380, main, 1],
    [24, 560, 262, dark, 0],
    [800, 610, 250, light, 1],
    [24, 850, 250, main, 0],
    [850, 880, 206, dark, 1],
  ];
  return [
    list(props.items, 6)
      .map((s, i) => {
        const [x, y, w, f, r] = N[i];
        const q = land(span(t, 0.15 + i * 0.24, 0.42)),
          l = leaving(t, i);
        if (q <= 0) return '';
        const cx = mix(540, x + w / 2, q),
          cy = mix(720, y + 60, q);
        return place(
          cx,
          cy,
          0,
          q * l,
          rect(-w / 2, -60, w, 120, f) +
            poly(
              r
                ? [
                    [w / 2 - 80, 58],
                    [w / 2 - 16, 58],
                    [w / 2 - 6, 104],
                  ]
                : [
                    [-w / 2 + 16, 58],
                    [-w / 2 + 80, 58],
                    [-w / 2 + 6, 104],
                  ],
              f,
            ) +
            words(s, 0, 26, 76, w - 36, f == dark ? light : dark, 'middle'),
        );
      })
      .join(''),
    '',
  ];
});
