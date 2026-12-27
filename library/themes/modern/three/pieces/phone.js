import {FACES, glide, land, mix, object, out, plain, range, scene, span, PI} from '/library/_shared/scene3d.js';

// A phone with your app on its screen turns to its side; a message springs off the screen on the word. For an app, a booking service, a
// shop. Props: image (a tall screenshot of the app, or a screen recording), text (the plate), alert ({title, text}: the message). times: the plate, the message.
export const meta = {duration: 4, live: true, opens: true};
export const defaults = {image: '', text: 'Your calendar, sorted', alert: {title: 'New booking', text: 'Clara, today 10:30'}};

/** The sample app of the library's page. In a video the screen is the user's own. */
function sample(k, x, faces) {
  const {C} = k; k.box(x, 0, 0, 430, 900, C.light); k.box(x, 0, 0, 430, 120, C.dark); k.text(x, '9:41', 30, 40, 28, C.light); k.text(x, 'My week', 30, 102, 58, C.light); k.box(x, 360, 58, 48, 48, C.main, 24);
  ['Today', 'Week', 'Month'].forEach((word, i) => { k.box(x, 26 + i * 130, 140, 118, 50, i ? C.pale : C.other, 25); k.text(x, word, 85 + i * 130, 177, 34, i ? C.dark : C.on(C.other), 'center'); });
  [['Clara Ruiz', '10:30'], ['Diego Paz', '12:00'], ['Ana Vega', '15:30']].forEach(([name, when], i) => { const y = 212 + i * 122; k.box(x, 26, y, 378, 108, C.pale, 18); faces[i].fill(x, 40, y + 14, 80, 80, 40); k.text(x, name, 138, y + 52, 42, C.dark); k.text(x, 'Visit', 138, y + 88, 30, C.mute); k.text(x, when, 390, y + 66, 44, C.dark, 'right'); });
  k.box(x, 26, 588, 378, 188, C.dark, 18); k.text(x, 'This week', 46, 632, 34, C.soft); [60, 92, 70, 118, 84].forEach((high, i) => k.box(x, 52 + i * 68, 760 - high, 44, high, i === 3 ? C.main : C.grey, 6)); k.box(x, 26, 796, 378, 80, C.main, 18); k.text(x, 'New booking', 215, 852, 50, C.onMain, 'center');
}

export const mount = scene(defaults, {beats: [1.1, 1.5], lift: 150, stock: p => p.image ? [] : FACES.slice(0, 3)}, (k, p, s) => {
  const {C} = k, {T} = s, own = k.show(p.image, [0.5, 0]), faces = range(3).map(i => k.show({src: FACES[i]}, [0.5, 0.2]));
  const phone = s.group(), body = s.slab(6.2, 12.9, 0.72, '#050507', {r: 0.95, side: C.grey, back: C.dark}), screen = s.flat(5.8, 12.5, 0.78, s.canvas(774, 1668, x => { if (own.held) return own.fill(x, 0, 0, 774, 1668); x.save(); x.scale(1.8, 1668 / 900); sample(k, x, faces); x.restore(); }, own.moving));
  const notch = s.flat(1.7, 0.42, 0.2, '#000000'), hump = s.slab(2.5, 2.6, 0.24, C.grey, {r: 0.5, side: C.mute}); screen.position.z = 0.39; notch.position.set(0, 5.75, 0.4); hump.position.set(1.5, 4.6, -0.45); body.add(screen, notch, hump);
  for (const [x, y] of [[2.05, 5.2], [2.05, 4], [0.95, 4.6]]) { const lens = new T.Mesh(new T.CylinderGeometry(0.42, 0.42, 0.2, 32), s.material('#050507')); lens.rotation.x = PI / 2; lens.position.set(x, y, -0.62); body.add(lens); }
  const alert = object(p.alert), title = plain(alert.title, 26), detail = plain(alert.text, 34);
  const note = title ? s.slab(6.8, 1.5, 0.22, s.canvas(1020, 225, x => { x.save(); x.scale(1.5, 1.5); k.box(x, 0, 0, 680, 150, C.light); k.box(x, 20, 20, 110, 110, C.other, 26); k.poly(x, [[48, 76], [68, 96], [104, 50], [112, 60], [68, 112], [40, 86]], C.on(C.other)); k.text(x, title, 154, 70, 56, C.dark, 'left', 500); k.text(x, detail, 154, 122, 46, C.mute, 'left', 500); x.restore(); }), {r: 0.3, side: C.soft}) : s.group();
  phone.add(body, note); s.scene.add(phone); s.floor(-7.6);
  return t => {
    const e = out(span(t, 0.05, 1)), turn = glide(span(t, 1.7, 1.6)), n = land(span(t, 1.5, 0.45)); phone.rotation.set(mix(0.5, 0.04, e), mix(-7, -0.5, e) + turn * 0.92, mix(0.4, 0.06, e) - turn * 0.1); phone.position.set(0, -0.3 - (1 - e) * 16, -1.5);
    note.position.set(0.5, 2.3, mix(0.4, 2.2, n)); s.size(note, n * 0.94);
    return {back: c => k.ground(c, C.main, C.light, 1140, 940), front: c => k.plate(c, plain(p.text, 28), 540, 1312, 126, C.dark, C.light, out(span(t, 1.1, 0.35)), 'center')};
  };
});
