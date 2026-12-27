import {cut, dark, field, io, land, light, main, num, object, place, soft, span} from '../../objects.js';

// A stopwatch counts off its share of the dial: "in five minutes", "an hour a day". Props: share (0 to 1, how much of the dial). times[0]: the hand starts.
export const meta = {duration: 3, live: true};
export const defaults = {share: 0.83};

export const mount = object('field', [0.5], (t, props) => {
  const r = 195,
    p = io(span(t, 0.5, 1.6)),
    turn = p * 360 * num(props.share, 0.05, 0.97, 0.83),
    a = (turn * Math.PI) / 180,
    X = r * 0.8;
  const sec = `<path d="M0 0V${-X}A${X} ${X} 0 ${a > Math.PI ? 1 : 0} 1 ${X * Math.sin(a)} ${-X * Math.cos(a)}Z" fill="${main}"/>`;
  let k = '';
  for (let i = 0; i < 12; i++) k += `<rect x="-5" y="${-r + 16}" width="10" height="${i % 3 ? 18 : 34}" fill="${dark}" transform="rotate(${i * 30})"/>`;
  const s =
    `<rect x="-30" y="${-r - 66}" width="60" height="60" fill="${main}"/><rect x="-20" y="${-r - 40}" width="40" height="46" fill="${soft}" transform="rotate(38)"/><circle r="${r + 16}" fill="${main}"/>` +
    cut(f => `<circle r="${r}" fill="${f}"/>`, light, 600, 0.08) +
    sec +
    k +
    `<rect x="-9" y="${-r * 0.86}" width="18" height="${r * 1.02}" fill="${dark}" transform="rotate(${turn})"/><circle r="22" fill="${dark}"/>`;
  return field(t, place(540, 1375 + (1 - land(span(t, 0.12, 0.5))) * 600, 0, 1, s));
});
