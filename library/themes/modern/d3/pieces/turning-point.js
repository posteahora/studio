import {circle, clamp, dark, group, io, light, line, list, main, mix, mute, num, object, poly, rect, snap, soft, span, words} from '../../objects.js';
import {counted, drawn, LEFT, page, path, pop, tag, title} from '../../charts.js';

// A line goes along level until the day something changed; a post marks that day and the line climbs in the main colour. For
// "we changed the offer and…". Props: title, before and after (two to eight figures each), mark (what changed), note (the
// result). times: the first line, the change, the result.
export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {title: 'Orders a week', before: [40, 46, 36, 49, 44], after: [68, 97, 110, 170], mark: 'New offer', note: '+140%'};

export const mount = object('screen', [.45, 1.3, 2.1], (t, props) => {
  const read = v => list(v, 8).map(n => num(n, 0, 1e12, 0)), A = read(props.before), B = read(props.after), most = Math.max(1e-9, ...A, ...B), y = v => 1400 - 680 * v / most;
  const a = A.map((v, i) => [80 + 390 * (A.length > 1 ? i / (A.length - 1) : 1), y(v)]), turn = a.at(-1) ?? [470, 1400], b = [turn, ...B.map((v, i) => [470 + 330 * (i + 1) / B.length, y(v)])];
  const q = io(span(t, 1.65, .8)), up_ = snap(span(t, 1.3, .4)), way = drawn(b, q), tip = way.at(-1);
  return page(t, light, title(t, props.title, dark, 104) + [1, 2, 3].map(i => rect(LEFT - 16, 1400 - i * 200, 810 * snap(span(t, .3, .6)), 4, soft)).join('') + rect(LEFT - 16, 1400, 810 * snap(span(t, .3, .6)), 8, dark) +
    (q > 0 ? `<path d="${path(way)}L${tip[0].toFixed(1)} 1400L470 1400Z" fill="${main}" opacity=".28"/>` : '') + (a.length ? line(path(drawn(a, span(t, .45, .8))), mute, 20, 'stroke-linejoin="round"') : '') +
    poly([[470, 1400], [482, 1400], [482 + up_ * 92, 1400 - up_ * 700], [470 + up_ * 92, 1400 - up_ * 700]], dark) + tag(400, 640, props.mark, 74, 560, dark, light, pop(t, 1.45, .3)) +
    (q > 0 ? line(path(way), main, 30, 'stroke-linejoin="round"') + circle(tip[0], tip[1], 34, dark) + circle(tip[0], tip[1], 16, main) : '') +
    group(words(counted(props.note, io(span(t, 2.1, .4))), 804, 1376, 118, 300, dark, 'end'), `opacity="${clamp(span(t, 2.1, .25))}"`));
});
