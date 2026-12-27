import {REELS, entries, glide, mix, out, plain, range, scene, span} from '/library/_shared/scene3d.js';

// A leaning wall of your videos slides past in columns, then steps back for the figure. For "we made 240 videos", a content plan, a year
// of work. Props: items (3 to 12 of {src, name, views, likes}), text (the figure), note (the line under it). times: the figure, the line.
export const meta = {duration: 4, live: true, opens: true};
export const defaults = {items: REELS.map((src, i) => ({src, name: 'your.name', views: `${(i + 2) * 47} K`})), text: '240 videos', note: 'in one filming day'};

export const mount = scene(defaults, {beats: [2.55, 2.85]}, (k, p, s) => {
  const {C} = k, items = entries(p.items, 12), n = Math.max(1, items.length), faces = items.map(item => s.reel(item)), wall = s.group(); s.scene.add(wall); wall.rotation.set(-0.62, 0.42, 0.34);
  const columns = range(7).map(x => {
    const column = s.group(); column.position.x = (x - 3) * 4.9; wall.add(column);
    for (const i of range(7)) { const card = s.slab(4.5, 7.93, 0.3, faces[(x * 5 + i * 3 + (x % 2)) % n] ?? C.grey, {r: k.lean ? 0.1 : 0.4, side: C.grey}); card.position.y = (i - 3) * 8.4; column.add(card); }
    return column;
  });
  return (t, now) => {
    const dim = glide(span(t, 2.2, 0.8)); wall.position.z = mix(-9, -14, span(now, 0, 5)); columns.forEach((column, i) => { column.position.y = (i % 2 ? 1 : -1) * (Math.min(now, 5) * 2.1 - 4.4); });
    return {back: c => k.ground(c, C.dark), front(c) {
      c.globalAlpha = 0.62 * dim; k.box(c, -420, 0, 1920, 1920, C.dark); c.globalAlpha = 1;
      k.plate(c, plain(p.text, 16), 540, 760, 250, C.main, C.onMain, out(span(t, 2.55, 0.4)), 'center'); k.plate(c, plain(p.note, 34), 540, 1030, 104, C.light, C.dark, out(span(t, 2.85, 0.4)), 'center');
    }};
  };
});
