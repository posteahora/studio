// One word stands on the ground while a day goes over it: its shadow travels and the clock runs. For opening hours, a day's work, patience.
// Props: word (up to seven letters), title (small), from, to (hours, 0 to 24). times: when the word is said.
import {glide, mix, part, solid} from '../../solid.js';

export const meta = {duration: 4, opens: true, says: true};
export const defaults = {word: 'Light', title: 'From nine to nine', from: 9, to: 21};

export const mount = solid(defaults, {
  beats: [.1],
  build(k, p, s) {
    s.add(s.put(s.letters(p.word, 7, .9, 9.2), -.1, -2.2, -1), s.rod([-9, -2.2, -1], [9, -2.2, -1], .04)); s.floor(-2.24, .34);
    return (t, now) => {
      const q = glide(part(t, .1, 3)), a = mix(-1.15, 1.1, q), hour = Math.round(mix(p.from, p.to, q)) % 24; s.light.position.set(Math.sin(a) * 22, 7 + 7 * Math.cos(a), -15); s.light.target.position.set(0, -2, 0); s.camera.position.set(0, 5.5, 25.5); s.camera.lookAt(0, -.7, 0);
      return {front: k.ups(24, 110, p.title, k.K, now, .4, 'start', {fit: 232}) + k.S(336, 110, `${String(hour).padStart(2, '0')}:00`, k.K, 'end', part(now, .4, .3))};
    };
  },
});
