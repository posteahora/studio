import {dark, grey, io, land, light, main, mute, object, poly, span, words} from '../../objects.js';
import {entries, largest, LEFT, page, pop, shown, tag, title} from '../../charts.js';

// Two columns as wide as half the frame: how it was, and how it is, each as tall as its figure. For income, time, a price.
// Props: title, before and after ({label, value, show}), note (how many times), prefix, suffix, thousands. times: before, after, note.
export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {title: 'Income a month', before: {label: 'BEFORE', value: 900}, after: {label: 'NOW', value: 4200}, note: '×4.6', prefix: '$'};

export const mount = object('screen', [.45, 1.3, 2.35], (t, props) => {
  const [A] = entries(props.before, 1), [B] = entries(props.after, 1); if (!A || !B) return page(t, dark, title(t, props.title));
  const most = largest([A, B]), tall = d => 330 + 910 * Math.max(0, d.value / most * 1240 - 330) / 910, ends = [1920 - tall(A), 1920 - tall(B)];      // never lower than its own words need
  const side = (d, i) => {
    const q = land(span(t, [.45, 1.3][i], [.5, .6][i])), y = 2130 - (2130 - ends[i]) * q, [x0, x1, x, ink] = i ? [520, 1300, 556, dark] : [-200, 520, LEFT, light];
    return q <= 0 ? '' : poly([[x0, y + (i ? 35 : 78)], [x1, y - (i ? 74 : 38)], [x1, 2200], [x0, 2200]], i ? main : grey) + words(d.label, x, y + 150, 76, i ? 316 : 400, i ? dark : mute) + words(shown(d, props, io(span(t, [.5, 1.4][i], .8))), x - 4, y + 312, i ? 176 : 190, i ? 330 : 410, ink);
  };
  const low = ends[0] > ends[1] ? 0 : 1, gap = Math.abs(ends[0] - ends[1]);
  return page(t, dark, title(t, props.title) + side(A, 0) + side(B, 1) + (gap > 260 ? tag(low ? 716 : 300, (ends[0] + ends[1]) / 2 + 40, props.note, 120, low ? 320 : 400, light, dark, pop(t, 2.35)) : ''));
});
