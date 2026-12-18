import {stage, fade, leave, glide, span} from '../../kit.js';
import {deckItems, face, preload, stageG} from './_deck.js';

// Cards on a tilted ring that spins past the camera, slowing to rest with one card in front. Cards at the back are
// higher, smaller and dimmer, so it reads as 3D. Props: items (strings or {label, src}), n, x, y (ring centre), w, h
// (card), radius, tilt (how much the ring leans, px), turns (extra spins), spin (seconds to settle), land (card index
// that stops in front), part ('all', or 'back' / 'front': only the far or the near half of the ring).
// It wraps round the speaker: with "behind": "around" the far cards pass behind the head and hair and the near ones in
// front (the pipeline draws the piece twice, part 'back' behind the person and part 'front' over them).
export const meta = {duration: 4, live: true, wraps: true};
export const defaults = {x: 540, y: 1180, n: 7, w: 340, h: 450, radius: 400, tilt: 300, turns: 1.4, spin: 2.6, land: 0, part: 'all', items: null};

export async function mount(el, props = defaults, {look} = {}) {
  const p = {...defaults, ...props}, st = stageG(el, look, p), g = st.root.append('g'), items = deckItems(p, p.n);
  await preload(items);
  const cards = items.map((it, i) => { const c = g.append('g'); face(c, st, it, i, p.w, p.h); return c; });
  return {
    seek(t) {
      const into = glide(span(t, 0, .5)), q = glide(span(t, 0, p.spin)), off = (1 - q) * p.turns * Math.PI * 2;
      g.attr('opacity', fade(t, 0, .2) * (1 - leave(t, p.life)));
      cards.map((c, i) => { const th = (i - p.land) * 2 * Math.PI / p.n + off; return {c, th, z: Math.cos(th)}; })
        .sort((a, b) => a.z - b.z)
        .forEach(({c, th, z}) => {
          const shown = p.part === 'back' ? z < 0 : p.part === 'front' ? z >= 0 : true;
          c.attr('display', shown ? null : 'none'); if (!shown) return;
          const depth = .58 + .42 * (z + 1) / 2, sx = Math.max(.05, Math.abs(Math.cos(th))) * depth * into, sy = depth * into;
          c.attr('transform', `translate(${p.x + Math.sin(th) * p.radius * into} ${p.y + z * p.tilt * .5}) scale(${sx} ${sy})`).attr('opacity', .45 + .55 * (z + 1) / 2);
          g.node().appendChild(c.node());      // painter's order: far cards first
        });
    },
  };
}
