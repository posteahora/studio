import {stage, h, set, esc, span, ease, back, mix, clamp, out, icon, hash, C, F} from '../../kit.js';

// Requests typed to an assistant: grey message bubbles pop in one by one at the left of the frame and stack upwards,
// the oldest fading at the top, over a small voice-message bar (mic, live waveform). Transparent over the footage, in
// front of the speaker. Each message has its own time (seconds into the piece).
export const meta = {duration: 4};
export const defaults = {
  messages: [{text: 'captions 10% lower', at: 0}, {text: 'cut the pause at 0:03', at: .7}, {text: 'music 30% quieter', at: 1.4}, {text: 'title behind me, not on my face', at: 2.1}],
  x: 56, bottom: 1060, width: 330, keep: 4, voice: true, dark: false,
};

export function mount(el, props = defaults) {
  const p = {...defaults, ...props};
  const root = stage(el);
  const box = h(root, '', {left: p.x, top: 0, width: p.width, height: p.bottom});
  const fill = p.dark ? 'rgba(18,20,26,.88)' : C.bubble, ink = p.dark ? '#ffffff' : C.bubbleInk;
  const items = p.messages.map((m, i) => {
    const n = h(box, '', {left: 0, top: 0, maxWidth: p.width, padding: '16px 24px 18px', borderRadius: 30, background: fill, color: ink,
      font: `600 31px/1.16 ${F.ui}`, letterSpacing: '-.01em', transformOrigin: '0 100%', whiteSpace: 'normal', width: 'max-content'}, esc(m.text));
    return {n, at: m.at ?? i * .7};
  });
  const bar = p.voice ? h(root, '', {left: p.x, top: p.bottom + 14, height: 52, width: 230, borderRadius: 26, background: fill,
    display: 'flex', alignItems: 'center', gap: 10, padding: '0 16px', color: ink}) : null;
  const bars = [];
  if (bar) {
    h(bar, '', {position: 'relative', color: C.red}, icon('mic', 26, 2.4));
    const wave = h(bar, '', {position: 'relative', display: 'flex', alignItems: 'center', gap: 4, height: 30});
    for (let i = 0; i < 16; i++) bars.push(h(wave, '', {position: 'relative', width: 5, height: 8, borderRadius: 3, background: ink}));
  }
  let heights = null;
  return {
    seek(t) {
      heights ??= items.map(it => it.n.offsetHeight || 60);
      const o = out(p, t);
      // Stack from the bottom: every shown message sits above the ones after it.
      const shown = items.map((it, i) => ({...it, i, q: span(t, it.at, .32)})).filter(it => it.q > 0);
      let y = p.bottom;
      for (let k = shown.length - 1; k >= 0; k--) {
        const it = shown[k], hgt = heights[it.i];
        const rank = shown.length - 1 - k, grow = ease(it.q);
        y -= (hgt + 14) * grow;
        const fade = rank >= p.keep ? clamp(1 - (rank - p.keep + 1)) : 1;
        set(it.n, {top: y, opacity: clamp(it.q * 3) * fade * (1 - o), transform: `scale(${back(it.q, 2).toFixed(4)})`});
      }
      for (const it of items) if (t < it.at) set(it.n, {opacity: 0});
      if (bar) {
        set(bar, {opacity: ease(span(t, 0, .3)) * (1 - o)});
        bars.forEach((b, i) => set(b, {height: 6 + 22 * Math.abs(Math.sin(t * 9 + i * 1.7)) * (.4 + .6 * hash(i, 3))}));
      }
    },
  };
}
