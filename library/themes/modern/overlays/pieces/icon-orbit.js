import {clip, cut, dark, light, list, main, mark, object, photo, place, ring} from '../../objects.js';

// App tiles circle the speaker: "it connects to everything", "we run all your channels".
export const meta = {duration: 3, live: true, wraps: true};
export const defaults = {items: ['play', 'bars', 'chat', 'camera', 'mail', 'heart', 'check', 'person'], images: []};

export const mount = object('around', [], (t, props) => {
  const shots = list(props.images, 8),
    items = list(props.items, 8),
    n = Math.max(3, shots.length || items.length);
  return ring(
    t,
    n,
    c => {
      const i = c.k,
        b = [main, dark, light][i % 3],
        tile = q => `<rect x="-92" y="-92" width="184" height="184" rx="42" fill="${q}"/>`;
      return shots[i] ? clip(tile('#000'), place(-92, -92, 0, 1, photo(i, 184, 184))) : cut(tile, b, 200, i % 3 == 1 ? 0 : 0.14, 10) + place(0, 0, 0, 0.96, mark(items[i], i, b == dark ? main : dark, b));
    },
    850,
    500,
    -1,
  );
});
