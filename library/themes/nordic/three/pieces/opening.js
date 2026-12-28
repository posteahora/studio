// The camera goes through a window in a white wall into the picture behind it: the view, the place, the trip. Props: images (one of the user's own),
// title (small), big (two words, large). times: when we go in.
import {glide, mix, part, solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const defaults = {images: [], title: 'A window on the centre', big: 'Floor 24'};

export const mount = solid(defaults, {
  beats: [1.05],
  build(k, p, s) {
    const {T} = s, wall = new T.Shape(), hole = new T.Path(); wall.moveTo(-30, -30).lineTo(30, -30).lineTo(30, 30).lineTo(-30, 30); hole.moveTo(-2.4, -3).lineTo(-2.4, 3.4).lineTo(2.4, 3.4).lineTo(2.4, -3); wall.holes.push(hole);
    const m = s.add(new T.Mesh(new T.ExtrudeGeometry(wall, {depth: 1.6, bevelEnabled: false}), s.material(k.white))); m.position.z = -1.6; m.castShadow = m.receiveShadow = true; const view = s.sheet(26, 46, s.photo(0, 13, 23), {transparent: false}); s.add(s.put(view, 0, 0, -22));
    return (t, now) => { const q = glide(part(t, 1.05, 1.7)), o = 1 - q / .12; s.camera.position.set(mix(-5.5, 0, glide(part(now, 0, 1.4))), mix(1.6, .1, q), mix(26.4, -1.5, q)); s.camera.lookAt(0, .1, mix(0, -22, Math.min(1, q * 1.2))); return {front: k.fade(Math.max(0, o), k.ups(24, 453, p.title, k.K, now, .2) + k.up(24, 494, p.big, 43, k.K, now, .35))}; };
  },
});
