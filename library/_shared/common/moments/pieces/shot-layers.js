// The shot turns aside and comes apart into its layers: the room, a word, the person, the line of captions; then it shuts again.
// For what a thing is made of, editing, quality. Solid. Props: title (the word), labels (4 names), sub (the line in front).
import {moment, list, plain, glide, out, span, mix, PI} from './_kit.js';
import {makeSolid} from './_solid.js';

export const meta = {duration: 4.5, live: true, opens: true, person: true};
export const defaults = {title: 'LAYERS', labels: ['Room', 'Title', 'You', 'Captions'], sub: 'that is all of it'};

export const mount = moment(defaults, {beats: [.1, 1], leave: 3.1}, (k, p, s) => {
  const {C} = k, {T} = s, names = list(p.labels, 4, defaults.labels).map(e => plain(e, 12)), me = s.shotSlab(10.8, 19.2, .12, {side: C.light}); s.scene.add(me);
  const sheet = (paint, lives) => { const m = new T.Mesh(new T.PlaneGeometry(10.8, 19.2), new T.MeshBasicMaterial({map: s.canvas(720, 1280, x => { x.save(); x.scale(2 / 3, 2 / 3); paint(x); x.restore(); }, lives), transparent: true, depthWrite: false})); s.scene.add(m); return m; };
  const frame = (x, name) => { x.strokeStyle = C.light; x.lineWidth = 6; x.strokeRect(3, 3, 1074, 1914); if (name) k.plate(x, name, 30, 1780, 110, C.main, C.onMain); };
  const layers = [sheet(x => { x.globalAlpha = .35; k.box(x, 0, 0, 1080, 1920, C.dark); x.globalAlpha = 1; frame(x, names[0]); }, false), sheet(x => { frame(x, names[1]); const w = plain(p.title, 10); k.text(x, w, 540, 330 + k.sizeFor(420) * k.cap, 420, C.main, 'center', 1000); }, false), sheet(x => { if (k.cut) x.drawImage(k.cut, 0, 0, 1080, 1920); frame(x, names[2]); }, true), sheet(x => { frame(x, names[3]); k.plate(x, plain(p.sub, 24), 540, 1290, 150, C.dark, C.light, 1, 'center'); }, false)];
  layers.forEach((m, i) => { m.renderOrder = i + 1; });
  return t => { const open = glide(span(t, .1, .8)) * (1 - glide(span(t, 3.1, .7))), apart = glide(span(t, .55, .8)) * (1 - glide(span(t, 2.75, .5))), turn = open * (.72 + .12 * Math.sin(t * 1.1));
    s.camera.position.set(Math.sin(turn) * 26.4 * (1 + open * .85), open * 5, Math.cos(turn) * 26.4 * (1 + open * .85)); s.camera.lookAt(0, -open * .6, open * 1.2); layers.forEach((m, i) => { m.position.z = .1 + apart * i * 3.5 - apart * 5; m.material.opacity = Math.min(1, apart * 3) * (i ? 1 : apart); m.visible = apart > .01; }); me.position.z = -apart * 5.4;
    return {back: c => k.ground(c, C.dark, C.floor, 1500, 1400)}; };
}, makeSolid);
