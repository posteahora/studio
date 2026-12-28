// Two doors open and the picture is behind them: an opening, a launch, a new place. Props: images (one of the user's own), title (small), big (one
// word: the day). times: when they open.
import {glide, mix, part, solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const defaults = {images: [], title: 'We open on', big: 'Monday'};

export const mount = solid(defaults, {
  beats: [.7],
  build(k, p, s) {
    s.add(s.put(s.board(9.4, 15.4, .1, s.photo(0, 9.4, 15.4)), 0, 0, -1.2));
    const wings = [-1, 1].map(d => { const m = s.board(4.7, 15.4, .22, k.white, k.side); m.position.x = -d * 2.35; return s.add(s.put(s.group(m, s.rod([-d * 4.2, -1.2, .35], [-d * 4.2, 1.2, .35], .07)), d * 4.7, 0, 0)); });
    for (const x of [-6, 6]) s.add(s.put(s.block(2.5, 20, .6, k.white), x, 0, 0)); for (const y of [-8.8, 8.8]) s.add(s.put(s.block(12, 2.2, .6, k.white), 0, y, 0));
    return (t, now) => { const q = glide(part(t, .6, 1.2)); wings[0].rotation.y = -1.75 * q; wings[1].rotation.y = 1.75 * q; s.camera.position.set(mix(-2.5, 0, q), 0, mix(28, 17.5, glide(part(t, .6, 2.2)))); s.camera.lookAt(0, 0, 0); return {front: k.fade(1 - part(t, .6, .2), k.ups(180, 207, p.title, k.K, now, .05, 'middle') + k.up(180, 260, p.big, 57, k.K, now, .15, {a: 'middle', fit: 250}))}; };
  },
});
