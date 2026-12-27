import {FACES, clamp, entries, glide, land, mix, number, object, out, plain, range, scene, span, PI} from '/library/_shared/scene3d.js';
import {LAND} from '/library/_shared/land.js';

// The globe turns to your city and lines fly from it to your clients, each with a face. For travel, online courses, delivery. Props: from
// ({lat, lon}), items (1 to 6 of {src, lat, lon}), text (the plate). times: when each client is named, up to 6; the plate comes with the second.
export const meta = {duration: 4, live: true, opens: true};
export const defaults = {from: {lat: -31.4, lon: -64.2}, items: [[19.4, -99.1], [40.4, -3.7], [4.7, -74.1], [40.7, -74], [-23.5, -46.6]].map(([lat, lon], i) => ({src: FACES[i], lat, lon})), text: 'clients in 5 countries'};

const NAMED = [0.9, 1.3, 1.7, 2.1, 2.5, 2.9], R = 5.2;
export const mount = scene(defaults, {beats: NAMED, lift: 90}, (k, p, s) => {
  const {C} = k, {T} = s, ball = s.group(), at = value => { const o = object(value); return [clamp(number(o.lat), -85, 85), clamp(number(o.lon), -180, 180)]; };
  const on = ([lat, lon], r = R) => { const a = ((90 - lat) * PI) / 180, b = ((lon + 180) * PI) / 180; return new T.Vector3(-r * Math.sin(a) * Math.cos(b), r * Math.cos(a), r * Math.sin(a) * Math.sin(b)); };
  const map = s.canvas(2048, 1024, x => { k.box(x, 0, 0, 2048, 1024, C.dark); x.fillStyle = C.mute; for (const ring of LAND) { x.beginPath(); for (let i = 0; i < ring.length; i += 2) x.lineTo(((ring[i] / 10 + 180) / 360) * 2048, ((90 - ring[i + 1] / 10) / 180) * 1024); x.fill(); } });
  ball.add(new T.Mesh(new T.SphereGeometry(R, 96, 64), s.material(map))); s.scene.add(ball);
  const home = at(p.from), items = entries(p.items, 6), line = C.other === C.main ? C.main : C.light, places = items.map(at), middle = [0, 1].map(i => [home, ...places].reduce((sum, place) => sum + place[i], 0) / (places.length + 1));
  const ways = items.map((item, i) => {
    const there = on(places[i]), here = on(home), face = s.slab(1.6, 1.6, 0.16, s.photo(item, 200, 200, {ground: line, inset: [12, 12, 176, 176], r: 88, focus: [0.5, 0.2]}), {r: 0.799, side: C.step}), over = there.clone().add(here).multiplyScalar(0.5); if (over.length() < 0.1) over.set(0, 1, 0); over.normalize().multiplyScalar(R * (1 + (there.distanceTo(here) / R) * 0.36));
    const way = new T.Mesh(new T.TubeGeometry(new T.QuadraticBezierCurve3(here, over, there), 50, 0.055, 8), new T.MeshBasicMaterial({color: line})); face.position.copy(there.multiplyScalar(1.12)); ball.add(way, face); return {way, face, when: NAMED[i]};
  });
  const dot = new T.Mesh(new T.SphereGeometry(0.24, 20, 16), new T.MeshBasicMaterial({color: C.light})); dot.position.copy(on(home)); ball.add(dot);
  const rest = (-(middle[1] + 90) * PI) / 180;
  return t => {
    s.size(ball, out(span(t, 0, 0.8))); ball.rotation.set(clamp((middle[0] * PI) / 180, -0.7, 0.7) * 0.6, rest + mix(-2.4, 0.25, out(span(t, 0, 1.6))) - 0.45 * glide(span(t, 1, 2.6)), 0); ball.position.set(0, 0.6, -1);
    for (const {way, face, when} of ways) { way.geometry.setDrawRange(0, Math.floor(50 * glide(span(t, when - 0.4, 0.5))) * 48); s.size(face, land(span(t, when, 0.35))); face.quaternion.copy(ball.quaternion).invert(); }
    return {back: c => k.ground(c, C.main, C.shade, 1420, 1220), front: c => k.plate(c, plain(p.text, 30), 540, 1306, 132, C.dark, C.light, out(span(t, 1.3, 0.35)), 'center')};
  };
});
