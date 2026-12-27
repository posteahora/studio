import {check, clamp, cut, dark, field, io, light, line, main, mix, object, place, plain, rect, rise, soft, span, words} from '../../objects.js';

// A card comes to the terminal and the payment goes through: online payment, instalments. Props: amount, digits (last four, made up). times[0]: the card comes.
export const meta = {duration: 3, live: true};
export const defaults = {amount: '$49', digits: '4821'};

export const mount = object('field', [0.6], (t, props) => {
  const q = io(span(t, 0.6, 0.5)) - io(span(t, 1.75, 0.4)) * 0.13,
    ok = t > 1.3;
  return field(
    t,
    place(
      330,
      1365 + rise(t),
      0,
      1,
      `<rect x="-150" y="-190" width="300" height="420" rx="26" fill="${light}"/>` +
        rect(-116, -154, 232, 170, ok ? main : dark) +
        (ok ? check(-10, -62, 50, dark, 24) : words(props.amount, 0, -36, 130, 210, light, 'middle')) +
        [0, 1, 2, 3, 4, 5].map(i => rect(-112 + (i % 3) * 80, 50 + Math.floor(i / 3) * 68, 64, 46, soft)).join('') +
        [0, 1, 2]
          .map(i => line(`M${182 + i * 34} ${-60 - i * 26}a${70 + i * 36} ${70 + i * 36} 0 0 1 0 ${100 + i * 52}`, main, 12, `opacity="${t > 1 && t < 1.75 ? clamp(Math.sin((t - 1) * 9 - i * 0.9) + 0.4) : 0}"`))
          .join(''),
    ) +
      place(
        mix(1300, 730, q),
        1400,
        -14,
        1,
        cut(c => `<rect x="-190" y="-120" width="380" height="240" rx="22" fill="${c}"/>`, main, 420, 0.17, 40) +
          rect(-190, -74, 380, 46, dark) +
          rect(-150, 14, 62, 46, light) +
          words('**** ' + plain(props.digits), 160, 92, 56, 210, dark, 'end'),
      ),
  );
});
