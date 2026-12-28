import {bar, dark, fade, grey, io, light, list, main, mix, mute, num, object, place, snap, span, words} from '../../objects.js';
import {figure, LEFT, page, title} from '../../charts.js';

// Bars race, and the one that wins comes up past the others in the main colour. For formats, products, channels compared over
// time. Props: title, items (two to six {label, from, to}: where each starts and ends), prefix, suffix, thousands.
// times: when the race starts.
export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {title: 'What sells best', items: [{label: 'Photos', from: 30, to: 38}, {label: 'Carousel', from: 26, to: 52}, {label: 'Stories', from: 22, to: 31}, {label: 'Text', from: 18, to: 16}, {label: 'Short video', from: 8, to: 96}]};

export const mount = object('screen', [.75], (t, props) => {
  const items = list(props.items, 6).map(d => ({label: d?.label ?? '', from: num(d?.from, 0, 1e12, 0), to: num(d?.to, 0, 1e12, 0)})), q = io(span(t, .75, 1.7)), now = items.map(d => mix(d.from, d.to, q * q * .35 + q * .65));
  const end = Math.max(1e-9, ...items.map(d => d.to)), most = Math.max(...now, 1e-9), sharp = 90 / end, win = items.findIndex(d => d.to === end), step = Math.min(178, 930 / Math.max(1, items.length));
  const row = (d, i) => {
    const place_ = now.reduce((s, w, j) => j === i ? s : s + 1 / (1 + Math.exp(clampPower(-(w - now[i]) * sharp - (i < j ? .01 : -.01)))), 0), e = snap(span(t, .4 + i * .06, .45)), w = Math.max(40, now[i] / Math.max(most, end * .4) * 560 * e), hot = i === win;
    return place(0, 510 + place_ * step, 0, 1, fade(e, words(d.label, LEFT + 4, 44, 66, 560, hot ? main : light)) + bar(LEFT, 64, w, 72, hot ? main : grey) + words(figure(now[i] * e, props), LEFT + w + 40, 122, 82, WIDE_ - w, hot ? main : mute));
  };
  return page(t, dark, title(t, props.title, light, 108) + items.map(row).join(''));
});
const WIDE_ = 760, clampPower = v => Math.max(-60, Math.min(60, v));
