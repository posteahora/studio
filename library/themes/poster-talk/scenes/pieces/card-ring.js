import {stage, h, set, esc, span, ease, io, mix, clamp, out, url, tone, F} from '../../kit.js';

// Posters circling the speaker: a ring of portrait cards turning slowly in 3D around the head, the far side dimmer and
// softer. Made for "behind": "person", so the cards pass behind the head and shoulders. Cards are pictures (`images`,
// project assets) or, without pictures, flat colour posters with a short word each. The ring opens out from the centre.
export const meta = {duration: 3};
export const defaults = {
  images: [], words: ['HOOK', 'CUT', 'CAPTION', 'GRADE', 'TITLE', 'MUSIC', 'COVER', 'POST'],
  colors: ['red', 'paper', 'ink', 'yellow', 'orange', 'paper', 'red', 'ink'],
  count: 8, radius: 470, y: 560, cardW: 250, cardH: 340, tilt: -10, turns: .12, at: 0,
};

export function mount(el, props = defaults) {
  const p = {...defaults, ...props};
  const root = stage(el);
  const n = p.images.length || p.count;
  const scene = h(root, '', {left: 540, top: p.y, width: 0, height: 0, perspective: '1500px', perspectiveOrigin: '50% 40%'});
  const ring = h(scene, '', {left: 0, top: 0, transformStyle: 'preserve-3d'});
  const cards = Array.from({length: n}, (_, i) => {
    const img = p.images[i];
    const bg = tone(p.colors[i % p.colors.length]);
    const ink = ['#f4f1ea', '#ffc928', '#ffffff'].includes(bg) ? '#0e0f12' : '#ffffff';
    const c = h(ring, '', {left: -p.cardW / 2, top: -p.cardH / 2, width: p.cardW, height: p.cardH, borderRadius: 22, overflow: 'hidden',
      background: img ? '#0e0f12' : bg, backfaceVisibility: 'visible', display: 'flex', alignItems: 'flex-end', padding: 22,
      font: `900 ${Math.round(p.cardW * .26)}px/.86 ${F.cond}`, color: ink},
      img ? `<img src="${url(img)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">` : esc(p.words[i % p.words.length] ?? ''));
    return c;
  });
  return {
    seek(t) {
      const o = out(p, t, .35);
      const open = io(span(t, p.at, .7));
      const spin = (t - p.at) * p.turns * 360;
      set(ring, {transform: `rotateX(${p.tilt}deg) rotateY(${spin.toFixed(2)}deg)`});
      cards.forEach((c, i) => {
        const a = i * 360 / n, r = p.radius * mix(.2, 1, open) * mix(1, 1.25, o);
        // How far round the ring this card faces from the viewer (1 = front, -1 = back), for its dimming.
        const facing = Math.cos((a + spin) * Math.PI / 180);
        set(c, {transform: `rotateY(${a}deg) translateZ(${r.toFixed(1)}px)`, opacity: (clamp(open * 2) * mix(.45, 1, (facing + 1) / 2) * (1 - o)).toFixed(3),
          filter: facing < 0 ? `blur(${(-facing * 3).toFixed(1)}px)` : 'none'});
      });
    },
  };
}
