import {bar, clamp, dark, land, light, main, mute, num, object, place, plain, soft, span, text, words} from '../../objects.js';
import {LEFT, page, up, WIDE} from '../../charts.js';

// A month of plates; day after day they turn to the main colour. For habits, content, training. Props: days (up to 31), done
// (how many of them), word (before the day's number), note. times: the count starts, the note.
export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {days: 30, done: 30, word: 'Day', note: 'Without missing one'};

export const mount = object('screen', [.8, 2.5], (t, props) => {
  const days = Math.round(num(props.days, 5, 31, 30)), done = Math.round(num(props.done, 0, days, days)), step = 1.55 / Math.max(1, done), across = days > 30 ? 7 : days > 12 ? 6 : 5, gap = 792 / across, tall = Math.min(150, 750 / Math.ceil(days / across)), k = Math.min(1, gap / 132);
  const cells = Array.from({length: days}, (_, i) => { const from = .8 + i * step, on = i < done && t > from; return place(LEFT + 62 + (i % across) * gap, 640 + Math.floor(i / across) * tall, 0, k * land(span(t, .3 + i * .012, .3)) * (on ? 1 + .16 * Math.sin(clamp((t - from) / .18) * Math.PI) : 1), bar(-62, -58, 108, 116, on ? main : soft, .13) + text(i + 1, 0, 22, 64, on ? dark : mute, 'middle')); });
  return page(t, light, words(`${plain(props.word)} ${Math.floor(clamp((t - .8) / step + 1, Math.min(1, done), done))}`.trim(), LEFT, 460, 190, WIDE, dark) + cells.join('') + up(t, 2.5, props.note, LEFT, 1445, 88, WIDE, dark));
});
