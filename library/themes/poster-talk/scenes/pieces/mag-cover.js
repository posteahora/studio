import {stage, h, set, esc, span, ease, mix, clamp, fit, out, tone, F} from '../../kit.js';

// A magazine cover around the speaker: a small tracked line, a tall thin high-contrast masthead across the frame (its
// letters rise out of a mask one by one), an italic serif note on the left and an "in this issue" list on the right.
// Transparent over the footage; made for "behind": "person", so the head stands in front of the masthead like a cover
// model. White by default.
export const meta = {duration: 3};
export const defaults = {
  kicker: 'To make the text look like a', word: 'MAGAZINE', note: 'The founder\nwho trusted\na prompt.',
  listTitle: 'In this issue', list: ['Captions that read', 'Cuts on the beat', 'Colour, graded', 'Titles behind you'],
  color: 'white', y: 300, noteY: null, at: 0, stretch: 1.3,
};

export function mount(el, props = defaults) {
  const p = {...defaults, ...props};
  const root = stage(el);
  const ink = tone(p.color);
  const word = String(p.word).toUpperCase();
  const size = fit(word, 1000 / 1, 420, F.mag, 400, -.02);
  const kicker = h(root, '', {left: 0, width: 1080, top: p.y - 74, textAlign: 'center', font: `500 30px/1 ${F.ui}`, letterSpacing: '.32em',
    textTransform: 'uppercase', color: ink}, esc(p.kicker));
  const mast = h(root, '', {left: 0, width: 1080, top: p.y, height: size * .9 * p.stretch, textAlign: 'center', overflow: 'hidden'});
  const inner = h(mast, '', {left: 0, right: 0, top: 0, transformOrigin: '50% 0', transform: `scaleY(${p.stretch})`, whiteSpace: 'nowrap',
    font: `400 ${size.toFixed(1)}px/.9 ${F.mag}`, letterSpacing: '-.02em', color: ink});
  const letters = [...word].map(ch => h(inner, '', {position: 'relative', display: 'inline-block'}, ch === ' ' ? '&nbsp;' : esc(ch)));
  const bottom = p.noteY ?? p.y + size * .9 * p.stretch + 66;
  const note = h(root, '', {left: 52, top: bottom, width: 300, font: `400 52px/1.06 ${F.italic}`, color: ink, whiteSpace: 'pre-line'}, esc(p.note));
  const list = h(root, '', {right: 52, top: bottom, width: 340, textAlign: 'right', color: ink},
    `<div style="font:600 26px/1 ${F.ui};letter-spacing:.22em;text-transform:uppercase;margin-bottom:16px">${esc(p.listTitle)}</div>` +
    p.list.map(s => `<div style="font:400 40px/1.2 ${F.italic}">${esc(s)}</div>`).join(''));
  return {
    seek(t) {
      const o = out(p, t);
      set(kicker, {opacity: ease(span(t, p.at, .35)) * (1 - o), transform: `translateY(${(1 - ease(span(t, p.at, .35))) * 16}px)`});
      letters.forEach((n, i) => {
        const q = ease(span(t, p.at + .1 + i * .05, .42));
        set(n, {transform: `translateY(${((1 - q) * 105).toFixed(1)}%)`});
      });
      set(mast, {opacity: 1 - o, filter: o > 0 ? `blur(${(o * 12).toFixed(1)}px)` : 'none'});
      const q2 = ease(span(t, p.at + .55, .45));
      set(note, {opacity: q2 * (1 - o), transform: `translateX(${mix(-30, 0, q2).toFixed(1)}px)`});
      set(list, {opacity: ease(span(t, p.at + .7, .45)) * (1 - o), transform: `translateX(${mix(30, 0, ease(span(t, p.at + .7, .45))).toFixed(1)}px)`});
    },
  };
}
