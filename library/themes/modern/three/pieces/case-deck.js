import {PICTURES, entries, glide, land, out, plain, range, scene, span} from '/library/_shared/scene3d.js';

// A deck of your work in depth: the front card flies off when you go on to the next one. For a portfolio, homes on sale, clients.
// Props: items (2 to 7 of {src, text, note}), text (the plate above). times: when each card flies off (up to 3).
export const meta = {duration: 4, live: true, opens: true};
export const defaults = {items: ['Garden house', 'Loft Palermo', 'North Cafe', 'Open kitchen', 'Leather shop', 'Lunch menu'].map((text, i) => ({src: PICTURES[i], text, note: `Project ${i + 1}`})), text: 'Our last projects'};

const LEAVE = [1.35, 2.2, 3.05];
export const mount = scene(defaults, {beats: LEAVE}, (k, p, s) => {
  const {C} = k, items = entries(p.items, 7), n = items.length || 1, deck = s.group(); s.scene.add(deck); s.floor(-6.4, 0.45);
  const cards = range(n).map(i => {
    const text = plain(items[i]?.text, 26), note = plain(items[i]?.note, 30);
    const card = s.slab(6.6, 8.6, 0.22, s.photo(items[i], 660, 860, {ground: C.light, inset: [30, 30, 600, 620], over: x => { k.text(x, text, 34, 772, 100, C.dark, 'left', 590); k.text(x, note, 34, 834, 62, C.mute, 'left', 590); }}), {side: i % 2 ? C.other : C.light, back: C.dark, r: k.lean ? 0 : 0.3});
    deck.add(card); return card;
  });
  return t => {
    const e = out(span(t, 0.05, 0.6)), fan = land(span(t, 0.45, 0.7)), gone = LEAVE.slice(0, n - 1).map(when => glide(span(t, when, 0.65))), passed = gone.reduce((a, b) => a + b, 0);
    deck.rotation.set(0.12, -0.62, 0); deck.position.set(-0.5, 0.1 - (1 - e) * 18, -3);
    cards.forEach((card, i) => {
      const deep = Math.max(0, i - passed), off = gone[i] ?? 0;
      card.position.set(-off * 13, deep * 0.28 * fan + off * 2.5, -deep * 1.75 * fan + off * 3.5); card.rotation.set(0, -off * 0.9, off * 0.35); card.visible = off < 1;
    });
    return {back: c => k.ground(c, C.main, C.shade, 1420, 1240), front: c => k.plate(c, plain(p.text, 26), 90, 290, 140, C.dark, C.light, out(span(t, 0.5, 0.35)))};
  };
});
