import {field, grey, io, light, main, num, object, place, rise, span, words} from '../../objects.js';
import {arc, up} from '../../charts.js';

// A ring closes to its share on the dark field under the face, with two short lines about it. Props: share (0 to 1), top and
// bottom (the lines beside it). times: the ring, the words.
export const meta = {duration: 3.5, live: true};
export const defaults = {share: .73, top: 'come back', bottom: 'to buy again'};

export const mount = object('field', [.45, 1], (t, props) => {
  const share = num(props.share, 0, 1, .73), q = io(span(t, .45, 1.1));
  return field(t, place(0, rise(t), 0, 1, arc(296, 1330, 170, 66, 0, 2 * Math.PI, grey) + arc(296, 1330, 170, 66, 0, share * 2 * Math.PI * q, main) + words(`${Math.round(share * 100 * q)}%`, 296, 1361, 92, 180, light, 'middle')) + up(t, 1, props.top, 510, 1320, 140, 340, light) + up(t, 1.15, props.bottom, 510, 1430, 110, 340, main));
});
