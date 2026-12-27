import {circle, clip, dark, fade, land, light, list, main, mute, num, object, place, poly, rect, snap, soft, span, words} from '../../objects.js';
import {page, title, up} from '../../charts.js';

// Things fall into four fields by two questions, and the field to start with fills with the main colour. For priorities,
// choices, advice. Props: title, left and right (the bottom scale), top and bottom (the side scale), word (in the field at the
// top right), items (up to twelve {x, y}, 0 to 1 from the bottom left). times: the things fall, the field fills.
export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {title: 'What to do first', left: 'Little value', right: 'Much value', top: 'Fast', bottom: 'Slow', word: 'TODAY', items: [{x: .14, y: .22}, {x: .3, y: .12}, {x: .69, y: .3}, {x: .17, y: .8}, {x: .62, y: .87}, {x: .79, y: .9}, {x: .9, y: .8}]};

export const mount = object('screen', [.8, 1.9], (t, props) => {
  const x = 124, y = 560, w = 370, h = 390, q = snap(span(t, .35, .5)), z = snap(span(t, 1.9, .45));
  const dots = list(props.items, 12).map((d, i) => { const a = num(d?.x, 0, 1, .5), b = num(d?.y, 0, 1, .5); return circle(x + 40 + a * (2 * w - 80), y + 40 + (1 - b) * (2 * h - 80), 30 * land(span(t, .8 + i * .1, .3)), a > .5 && b > .5 ? dark : mute); });
  const side = (s, top, ink) => place(x - 28, top, -90, 1, words(s, 0, 0, 60, h - 20, ink, 'middle'));
  return page(t, light, title(t, props.title, dark) + rect(x, y, w * 2 * q + 10, h * 2, soft, 'opacity=".45"') + (z > 0 ? clip(rect(x + w + 10, y, w, h, '#000'), poly([[x + w - 200, y - 10], [x + w - 200 + z * 720, y - 10], [x + w - 300 + z * 820, y + h + 100], [x + w - 200, y + h + 100]], main)) : '') + rect(x + w, y, 10, h * 2 * q, dark) + rect(x, y + h, w * 2 * q + 10, 10, dark) + dots.join('') +
    fade(span(t, .7, .3), words(props.left, x + w / 2, y + h * 2 + 72, 60, w - 20, mute, 'middle') + words(props.right, x + w * 1.5, y + h * 2 + 72, 60, w - 20, dark, 'middle') + side(props.top, y + h / 2, dark) + side(props.bottom, y + h * 1.5, mute)) + up(t, 2.05, props.word, x + w * 1.5 + 10, y + h - 34, 130, w - 40, dark, 'middle'));
});
