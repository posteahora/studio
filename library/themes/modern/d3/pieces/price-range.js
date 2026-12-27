import {clamp, clip, dark, deep, fade, land, light, list, main, mix, mute, num, object, place, poly, rect, snap, soft, span, words} from '../../objects.js';
import {figure, page, title} from '../../charts.js';

// A band from the lowest price to the highest, the usual part of it in the main colour, and a marker that slides to the price
// in question. For clinics, repairs, services. Props: title, low, high, usual (from, to), usualLabel, price, prefix, suffix,
// thousands. times: the usual part, the marker.
export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {title: 'What does it cost?', low: 300, high: 2000, usual: [830, 1620], usualLabel: 'the usual', price: 1100, prefix: '$'};

export const mount = object('screen', [.95, 1.5], (t, props) => {
  const low = num(props.low, 0, 1e12, 0), high = Math.max(low + 1, num(props.high, 0, 1e12, 1)), x = v => 90 + 770 * clamp((v - low) / (high - low)), y = v => 1000 - .13 * (v - 90), band = (a, b, fill) => poly([[a, y(a) - 44], [b, y(b) - 44], [b, y(b) + 44], [a, y(a) + 44]], fill);
  const [a, b] = list(props.usual, 2).map(v => x(num(v, 0, 1e12, low))), q = snap(span(t, .4, .6)), price = num(props.price, 0, 1e12, null), p = land(span(t, 1.5, .55)), px = mix(90, x(price ?? low), p), box = clamp(px, 272, 678) - px, tip = clamp(0, box - 122, box + 122);
  return page(t, light, title(t, props.title, dark, 118) + band(90, 90 + 770 * q, soft) + (b > a && t > .95 ? clip(rect(a, 500, (b - a) * snap(span(t, .95, .45)), 800, '#000'), band(a, b, main)) : '') +
    fade(span(t, .7, .2), words(figure(low, props), 90, y(90) + 150, 96, 340, mute)) + fade(span(t, .85, .2), words(figure(high, props), 860, y(860) + 170, 96, 340, mute, 'end')) + (b > a ? fade(span(t, 1.15, .2), words(props.usualLabel, clamp((a + b) / 2, 300, 650), y((a + b) / 2) + 270, 92, 420, deep, 'middle')) : '') +
    (p > 0 && price !== null ? place(px, y(px) - 52, 0, 1, `<path d="M0 0L${(tip - 60).toFixed(1)} -84H${(box - 182).toFixed(1)}V-256H${(box + 182).toFixed(1)}V-84H${(tip + 60).toFixed(1)}Z" fill="${dark}"/>` + words(figure(mix(low, price, clamp(p)), props), box, -128, 130, 320, light, 'middle')) : ''));
});
