// Steps that hang in the air, one higher than the other, and the goal on the last. Props: steps (three or four, two or three words each), images (one of the user's own: the goal), title.
// times: when each step is said.
import {PI, glide, land, mix, part, soft, solid} from '../../solid.js';

export const meta = {duration: 4.6, opens: true, says: true};
export const defaults = {images: [], title: 'The way', steps: ['Film', 'Cut', 'Post']};
const BEATS = [.4, 1.3, 2.2, 3];

export const mount = solid(defaults, {
  beats: BEATS,
  build(k, p, s) {
    const names = p.steps.slice(0, 4), n = names.length, stone = k.look === 'arcade' ? k.S : k.look === 'world' ? k.L : k.look === 'mobile' ? k.Y : k.G, under = k.look === 'arcade' ? k.S2 : k.look === 'world' ? k.L2 : k.look === 'mobile' ? k.Y2 : k.B;
    const at = i => [i % 2 ? 1.5 : -1.5, i * 3.6, -i * 2.4], steps = names.map((name, i) => { const g = s.group(s.put(s.box(5, .6, 3, stone), 0, 0, 0), s.put(s.box(4.6, .9, 2.6, [under, under, under, under, s.face(4.6, .9, (W, H) => k.R(0, 0, W, H, under)), under]), 0, -.8, 0)); s.add(s.put(g, ...at(i))); return g; });
    const hero = s.add(s.coin(.8, .3)), goal = s.framed(0, 2.6, 2.6, {d: .35, rim: .22, colour: k.Y}), pole = s.box(.2, 3.2, .2, k.W); s.add(goal, pole);
    return (t, now) => {
      let go = 0; BEATS.slice(1, n).forEach(b => { go += part(t, b - .3, .5); }); const i = Math.min(n - 2, Math.floor(go)), f = go - i, [a, b] = [at(Math.max(0, i)), at(Math.max(0, i) + 1)], pos = n > 1 ? a.map((v, d) => mix(v, b[d], f)) : a;
      hero.position.set(pos[0] - (go >= n - 1 ? .9 : 0), pos[1] + 1.2 + Math.sin(f * PI) * 2.4, pos[2] + .5); hero.rotation.set(PI / 2, 0, -go * PI * 2); steps.forEach((g, j) => { const q = land(part(t, j ? BEATS[j] - .65 : 0, .45)); g.visible = q > 0; g.scale.setScalar(Math.max(.001, q)); g.position.y = at(j)[1] + Math.sin(now * 1.7 + j) * .06; });
      const last = at(n - 1), flag = land(part(t, BEATS[n - 1] + .15, .45)); goal.visible = pole.visible = flag > 0; goal.scale.setScalar(Math.max(.001, flag)); goal.position.set(last[0] + .5, last[1] + 3.4, last[2]); goal.rotation.y = Math.sin(now * 1.5) * .15; pole.position.set(last[0] + .5, last[1] + 1.3, last[2]);
      const h = mix(pos[1], a[1], .15); s.look([0, h + 5.2, pos[2] + 25], [0, h + .9, pos[2]]); const here = Math.min(n - 1, Math.floor(go + .02)); return {front: k.title(p.title, t, .05, {by: k.size * .9}) + k.tag(names[here], 180, 470, t, BEATS[here] - .05, {by: k.size * .78})};
    };
  },
});
