import {entries, glide, land, list, mix, number, out, plain, scene, span, clamp, PI} from '/library/_shared/scene3d.js';

// Two or three prices stand up, and the one you advise steps forward and turns. For services, courses, subscriptions. Props: items (2 or 3 of
// {name, price, points}: up to 3 short points each), pick (which one, counted from 1), action (the words on its button), text (the plate above). times: each plan, then the choice.
export const meta = {duration: 4, live: true, opens: true};
export const defaults = {items: [{name: 'Start', price: '$49', points: ['1 video', '1 language']}, {name: 'Pro', price: '$99', points: ['4 videos', '3 languages', 'Scripts']}, {name: 'Team', price: '$240', points: ['12 videos', 'All done for you']}], pick: 2, action: 'Choose', text: 'which one fits you?'};

export const mount = scene(defaults, {beats: [0.1, 0.65, 1.2, 1.75]}, (k, p, s) => {
  const {C} = k, items = entries(p.items, 3), n = Math.max(1, items.length), pick = clamp(Math.round(number(p.pick)), 1, n) - 1, action = plain(p.action, 14), others = [C.other === C.main ? [C.light, C.soft] : [C.soft, C.mute], [C.dark, C.grey]]; let next = 0;
  const cards = items.map((item, i) => {
    const best = i === pick, [ground, side] = best ? [C.main, C.step] : others[next++ % 2], on = C.on(ground), points = list(item.points, 3).map(point => plain(point, 18)), name = plain(item.name, 14), price = plain(item.price, 9);
    const card = s.slab(5.2, 8.2, 0.6, s.canvas(780, 1230, x => { x.save(); x.scale(1.5, 1.5); k.box(x, 0, 0, 520, 820, ground); k.text(x, name, 44, 130, 110, on, 'left', 430); k.text(x, price, 40, 340, 230, on, 'left', 440); points.forEach((point, j) => { k.poly(x, [[48, 452 + j * 96], [66, 470 + j * 96], [100, 424 + j * 96], [108, 434 + j * 96], [66, 492 + j * 96], [40, 462 + j * 96]], ground === C.dark ? C.main : on); k.text(x, point, 130, 486 + j * 96, 72, on, 'left', 350); }); if (best && action) { k.box(x, 44, 700, 432, 86, C.dark, k.lean ? 0 : 20); k.text(x, action, 260, 766, 74, C.light, 'center', 400); } x.restore(); }), {r: k.lean ? 0.05 : 0.3, side, back: side}), holder = s.group(card); s.scene.add(holder); return {card, holder, best};
  }); s.floor(-5.4);
  return t => {
    const chosen = glide(span(t, 1.75, 0.7)); cards.forEach(({card, holder, best}, i) => { const q = land(span(t, [0.1, 0.65, 1.2][i], 0.55)), x = i - (n - 1) / 2, aside = best ? 0 : Math.sign(i - pick); holder.visible = q > 0; holder.position.set(mix(x * 5.05, best ? 0 : aside * 5.05, chosen), -0.8 + (best ? chosen * 0.3 : 0) - (1 - q) * 16, mix(-12, best ? 0.6 : -15, chosen)); card.rotation.set(0, mix(-0.3, -aside * 0.3, chosen) + (best ? chosen * 2 * PI : 0), mix(-x * 0.03, 0, chosen)); });
    return {back: c => k.ground(c, C.pale, C.other === C.main ? C.main : C.soft, 1370, 1170), front: c => k.plate(c, plain(p.text, 26), 540, 300, 150, C.dark, C.light, out(span(t, 0.2, 0.35)), 'center')};
  };
});
