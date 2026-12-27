import {bar, clip, dark, deep, fade, light, main, mute, object, poly, rect, shade, snap, span, words} from '../../objects.js';
import {entries, page, pop, shown, tag, title} from '../../charts.js';

// Bars get shorter from step to step, down to the few who bought. For a funnel, a launch, a shop. The bars stand for the
// order of the steps, not for the figures. Props: title, items (three to five {label, value, show}), note (the share that got
// there), prefix, suffix, thousands. times: each step, then the note.
export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {title: 'From views to sales', items: [{label: 'Saw it', value: 10000}, {label: 'Came in', value: 800}, {label: 'Wrote', value: 120}, {label: 'Bought', value: 30}], note: '0.3%'};
const at = p => { const n = Math.max(1, entries(p.items, 5).length); return Array.from({length: n + 1}, (_, i) => .45 + i * .42 + (i === n ? .17 : 0)); };

export const mount = object('screen', at, (t, props, m) => {
  const items = entries(props.items, 5), n = items.length, step = Math.min(222, 890 / Math.max(1, n)), h = step - 34, wide = i => 790 - 490 * i / Math.max(1, n - 1);
  const draw = (d, i) => {
    const q = snap(span(t, m[i], .4)), y = 510 + i * step, w = wide(i), hot = i === n - 1; if (q <= 0) return '';
    return (i ? fade(q, poly([[470 - wide(i - 1) * .45, y - 34], [470 + wide(i - 1) * .49, y - 34], [470 + w / 2 + 20, y], [470 - w / 2 + 20, y]], shade)) : '') +
      clip(rect(470 - w / 2 * q - 30, y - 4, w * q + 80, h + 8, '#000'), bar(470 - w / 2, y, w, h, hot ? light : dark, .2) + words(shown(d, props), 488, y + h * .55, h * .65, w - 60, hot ? dark : light, 'middle') + words(d.label, 482, y + h * .88, h * .31, w - 40, hot ? deep : mute, 'middle'));
  };
  return page(t, main, title(t, props.title, dark, 104) + items.map(draw).join('') + tag(735, 510 + n * step + 24, props.note, 96, 290, dark, main, pop(t, m[n])));
});
