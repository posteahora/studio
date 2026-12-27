import {clip, dark, grey, group, light, list, main, mark, object, photo, place, poly, rect, ring, shade, words} from '../../objects.js';

// Cards walk round the speaker and pass behind the head: services, products, topics of a course.
export const meta = {duration: 3, live: true, wraps: true};
export const defaults = {
  items: [
    {text: 'WEB', icon: 'play'},
    {text: 'SALES', icon: 'bars'},
    {text: 'CHAT', icon: 'chat'},
    {text: 'PHOTO', icon: 'camera'},
    {text: 'MAIL', icon: 'mail'},
    {text: 'CARE', icon: 'heart'},
  ],
  images: [],
};

export const mount = object('around', [], (t, props) => {
  const items = list(props.items, 8),
    shots = list(props.images, 8),
    n = Math.max(3, items.length || shots.length);
  const card = (it, i) => {
    const o = i % 3 == 1,
      dk = i % 3 == 2,
      b = o ? main : dk ? dark : light,
      f = o ? dark : dk ? main : dark;
    if (shots[i]) return clip(rect(-118, -150, 236, 300, '#000'), place(-118, -150, 0, 1, photo(i, 236, 300))) + (it ? rect(-118, 78, 236, 72, dark) + words(it?.text ?? it, 0, 132, 60, 210, light, 'middle') : '');
    return (
      rect(-118, -150, 236, 300, b) +
      poly(
        [
          [-118, 48],
          [118, 10.24],
          [118, 150],
          [-118, 150],
        ],
        o ? shade : dk ? grey : main,
      ) +
      place(0, -54, 0, 1.18, mark(it?.icon, i, f, b)) +
      words(it?.text ?? it, 0, 123, 78, 200, o ? dark : dk ? light : dark, 'middle')
    );
  };
  return ring(
    t,
    n,
    c =>
      group(
        card(items[c.k], c.k) + (c.z < 0.3 ? rect(-118, -150, 236, 300, '#000', `opacity="${((0.3 - c.z) * 0.26).toFixed(3)}"`) : ''),
        `transform="scale(${(0.42 + 0.58 * Math.abs(Math.cos(c.angle))).toFixed(3)} 1)"`,
      ),
    985,
    415,
    1.15,
  );
});
