// The shot is on a phone, and the camera pulls back over a wall of phones that all show it. For reach, an audience, "everyone will
// see this". Props: value (a number that counts up), unit ("people"), note (the second line), thousands ("," or ".").
import {moment, plain, number, figure, out, land, glide, span, mix, range} from './_kit.js';
import {makeSolid} from './_solid.js';

export const meta = {duration: 4, live: true, opens: true};
export const defaults = {value: 12480, unit: 'people', note: 'are watching you now', thousands: ','};

export const mount = moment(defaults, {beats: [1.3, 1.6], leave: 3.05}, (k, p, s) => {
  const {C} = k, {T} = s, wall = new T.Group(), phones = []; s.scene.add(wall);
  for (const j of range(7)) for (const i of range(7)) {
    const x = i - 3, y = j - 3, a = x * .3, m = s.slab(11.6, 20, .9, '#050507', {r: 1.4, side: x + y & 1 ? C.main : C.grey, back: C.dark}), screen = s.flat(10.8, 19.2, x || y ? 1.1 : 0, s.shot), notch = s.flat(2.6, .7, .34, '#000000');
    screen.material = new T.MeshBasicMaterial({map: s.shot}); screen.position.z = .48; notch.position.set(0, 8.8, .5); m.add(screen, notch); m.position.set(Math.sin(a) * 45, y * 21.6, 45 - Math.cos(a) * 45 - .48); m.rotation.y = -a; wall.add(m); phones.push({m, notch, far: Math.hypot(x, y)});
  }
  return t => {
    const back = glide(span(t, 3.05, .8)), away = glide(span(t, .05, 1.7)) * (1 - back); s.camera.position.z = mix(26.4, 150, away); wall.rotation.set(-.1 * away, .3 * Math.sin(t * .9) * away, .08 * away);
    for (const {m, notch, far} of phones) { m.scale.setScalar(far ? Math.max(.001, land(span(t, .25 + far * .12, .5))) : 1); if (!far) notch.visible = away > .03; }
    return {back: c => k.ground(c, C.dark), front(c) { if (back > .02) return; k.plate(c, `${figure(number(p.value) * glide(span(t, 1.3, 1.2)), p.thousands)} ${plain(p.unit, 14)}`.trim(), 540, 1160, 170, C.main, C.onMain, out(span(t, 1.3, .35)), 'center'); k.plate(c, plain(p.note, 34), 540, 1360, 110, C.light, C.dark, out(span(t, 1.6, .35)), 'center'); }};
  };
}, makeSolid);
