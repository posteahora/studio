import {PICTURES, fall, glide, land, mix, out, plain, scene, span, PI} from '/library/_shared/scene3d.js';

// A quarter grows out of the ground, your building in the main colour, and a pin with your photo drops on it. For a cafe, a clinic, homes. The
// streets are made up: it says "we are here", not where. Props: image (the photo in the pin), text (the name), note ("3 minutes on foot"). times: when the pin lands, the name, the note.
export const meta = {duration: 4, live: true, opens: true};
export const defaults = {image: PICTURES[2], text: 'North Cafe', note: '3 minutes on foot'};

const any = n => { const x = Math.sin(n * 127.1 + 7) * 43758.5; return x - Math.floor(x); };
export const mount = scene(defaults, {beats: [1.68, 1.8, 2.05], lift: 130}, (k, p, s) => {
  const {C} = k, {T} = s, city = s.group(), blocks = []; s.scene.add(city); city.add(s.put(s.block(60, 0.2, 60, C.soft), 0, -0.1, 0));
  for (let x = -5; x <= 5; x++) for (let z = -5; z <= 5; z++) {
    const n = x * 13 + z * 7, mine = !x && !z; if (!mine && any(n + 3) > 0.9) { city.add(s.put(s.block(2.6, 0.12, 2.6, '#A9BE93'), x * 3.6, 0.06, z * 3.6)); continue; }
    const high = mine ? 4.6 : 0.8 + any(n) * 3.6, block = s.block(2.6 - any(n + 1) * 0.5, high, 2.6 - any(n + 2) * 0.5, mine ? (C.other === C.main ? C.main : C.dark) : any(n + 5) > 0.8 ? C.pale : C.light); block.position.set(x * 3.6, 0, z * 3.6); city.add(block); blocks.push({block, high, away: Math.hypot(x, z)});
  }
  const ball = new T.Mesh(new T.SphereGeometry(1.5, 32, 24), s.material(C.dark)), tip = new T.Mesh(new T.ConeGeometry(1.32, 3.2, 32), s.material(C.dark)); tip.rotation.x = PI; tip.position.y = -2.25; ball.castShadow = tip.castShadow = true;
  const photo = s.flat(2.2, 2.2, 1.099, s.photo(p.image, 330, 330)), turned = s.group(photo), pin = s.group(ball, tip, turned); photo.position.set(0, 0.65, 1.39); photo.rotation.x = -0.44; city.add(pin);
  return t => {
    for (const {block, high, away} of blocks) { const q = Math.max(0.01, land(span(t, 0.1 + away * 0.09, 0.5))); block.scale.y = q; block.position.y = (high / 2) * q; }
    const down = span(t, 1.35, 0.35), turn = mix(0.95, 0.3, glide(span(t, 0, 3.8))); pin.visible = down > 0; pin.position.y = 8.6 + (1 - fall(down)) * 18 + Math.sin(span(t, 1.7, 0.3) * PI) * 0.8; turned.rotation.y = turn;
    s.camera.position.set(Math.sin(turn) * 24, mix(27, 20, glide(span(t, 0, 3.5))), Math.cos(turn) * 24); s.camera.lookAt(0, 2.4, 0);
    return {back: c => k.ground(c, C.soft), front(c) { k.plate(c, plain(p.text, 24), 540, 1180, 146, C.dark, C.light, out(span(t, 1.8, 0.35)), 'center'); k.plate(c, plain(p.note, 30), 540, 1344, 96, C.main, C.onMain, out(span(t, 2.05, 0.35)), 'center'); }};
  };
});
