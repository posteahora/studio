import {stage, h, set, esc, span, ease, io, mix, clamp, out, url, hash, F} from '../../kit.js';

// A full-frame cutaway on a dark, filmic field (deep blue-black with a slow film grain and a soft vignette): either a
// screen (a picture of an app or a site) lying in perspective and drifting towards the camera, or a grid of logo tiles
// that pop in one by one and blur away. Not transparent: use it as a cutaway ("cutaway": true).
export const meta = {duration: 3};
export const defaults = {
  image: '', logos: [], label: '', at: 0, tiltX: 18, tiltY: -14, width: 900, y: 860,
};

export function mount(el, props = defaults) {
  const p = {...defaults, ...props};
  const root = stage(el);
  set(root, {background: '#0b0f18', overflow: 'hidden'});
  // Grain: a few hundred specks, moved every frame by a seeded jump (24 looks a second).
  const grain = h(root, '', {inset: 0});
  const specks = Array.from({length: 220}, (_, i) => h(grain, '', {width: 2 + hash(i, 4) * 3, height: 2 + hash(i, 5) * 3, borderRadius: '50%', background: 'rgba(255,255,255,.22)'}));
  h(root, '', {inset: 0, background: 'radial-gradient(ellipse 70% 55% at 50% 45%, rgba(40,52,78,.55), transparent 70%)'});
  const scene = h(root, '', {left: 540, top: p.y, width: 0, height: 0, perspective: '1800px'});
  let card = null, tiles = [];
  if (p.logos.length) {
    const n = p.logos.length, cols = n <= 2 ? n : n <= 4 ? 2 : 3, size = n <= 2 ? 300 : 230, gap = 46;
    const rows = Math.ceil(n / cols);
    tiles = p.logos.map((src, i) => {
      const r = Math.floor(i / cols), c = i % cols, inRow = Math.min(cols, n - r * cols);
      const x = (c - (inRow - 1) / 2) * (size + gap), y = (r - (rows - 1) / 2) * (size + gap);
      const t = h(scene, '', {left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: size * .24, overflow: 'hidden', background: '#ffffff'},
        `<img src="${url(src)}" style="width:100%;height:100%;object-fit:cover;display:block">`);
      return {t, at: p.at + i * .16};
    });
  } else if (p.image) {
    card = h(scene, '', {left: -p.width / 2, top: -p.width * .7, width: p.width, borderRadius: 26, overflow: 'hidden', background: '#ffffff', transformOrigin: '50% 50%'},
      `<img src="${url(p.image)}" style="width:100%;display:block">`);
  }
  const label = p.label ? h(root, '', {left: 0, width: 1080, top: 1470, textAlign: 'center', font: `400 46px/1.1 ${F.serif}`, color: '#ffffff'}, esc(p.label)) : null;
  return {
    seek(t) {
      const frame = Math.floor(t * 24);
      specks.forEach((s, i) => set(s, {left: hash(i, frame) * 1080, top: hash(i + 999, frame) * 1920, opacity: .3 + .7 * hash(i, frame + 7)}));
      const o = out(p, t, .3);
      if (card) {
        const q = io(span(t, p.at, (p.life ?? 3)));
        set(card, {transform: `rotateX(${mix(p.tiltX, p.tiltX * .55, q).toFixed(2)}deg) rotateY(${mix(p.tiltY, p.tiltY * .4, q).toFixed(2)}deg) translateZ(${mix(-260, 40, q).toFixed(1)}px)`,
          opacity: ease(span(t, p.at, .4)) * (1 - o), filter: o > 0 ? `blur(${(o * 16).toFixed(1)}px)` : 'none'});
      }
      for (const T of tiles) {
        const q = span(t, T.at, .4);
        set(T.t, {opacity: clamp(q * 3) * (1 - o), transform: `scale(${mix(.8, 1, ease(q)).toFixed(3)})`,
          filter: q < 1 || o > 0 ? `blur(${((1 - ease(q)) * 18 + o * 22).toFixed(1)}px)` : 'none'});
      }
      if (label) set(label, {opacity: ease(span(t, p.at + .3, .4)) * (1 - o)});
    },
  };
}
