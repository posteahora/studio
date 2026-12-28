// Small tools the caption styles of a theme are written with: which word is being said, how a phrase stands in rows, how
// large its letters may be. The engine is captions.js beside this file.
import {esc, bare, clamp} from './captions.js';

export {esc, bare, clamp};
export const tx = w => esc(bare(w.text)), n3 = x => Number(x).toFixed(3);
/** Letters and spaces of a row. */
export const size = list => list.reduce((n, w) => n + [...bare(w.text)].length + 1, -1);
export const out = x => 1 - (1 - clamp(x)) ** 3, land = x => (x = clamp(x), 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2);
/** 0 to 1 from the moment a word begins: `run` arrives quietly, `hop` goes a little past and comes back. */
export const run = (at, t, len = .2) => out((t - at + .04) / len), hop = (at, t, len = .28) => land((t - at + .04) / len);
/** The word being said: the last one that has begun, or -1. */
export const nowAt = (words, t) => { let k = -1; words.forEach((w, i) => { if (t >= w.start - .04) k = i; }); return k; };
/** The one word a phrase is about: the storyboard's emphasis, else its longest word. */
export const keyWord = p => p.words.find(w => (w.emph ?? 0) >= 1) ?? p.words.reduce((a, b) => bare(b.text).length > bare(a.text).length ? b : a);
/** A phrase with its main word set large, in the order it is said and in two rows at most: small words over the large one,
 *  or under it when it comes first; what follows it in the middle of a phrase stays small beside it. `small(words)` and
 *  `large(word, beside)` draw the two rows. */
export function aroundKey(p, small, large) {
  const m = keyWord(p), at = p.words.indexOf(m), before = p.words.slice(0, at), after = p.words.slice(at + 1);
  return before.length ? small(before) + large(m, after) : large(m, []) + (after.length ? small(after) : '');
}
/** The words in one row, or in the two rows closest in length when there are more than `most` letters. */
export function rows(words, most) {
  if (words.length < 2 || size(words) <= most) return [words];
  const gap = i => Math.abs(size(words.slice(0, i)) - size(words.slice(i)));
  let at = 1;
  for (let i = 2; i < words.length; i++) if (gap(i) < gap(at)) at = i;
  return [words.slice(0, at), words.slice(at)];
}
/** Font size in cqw: `most`, or less for a long row. `adv` is how wide a letter of the face is, `room` what a row may take. */
export const fit = (list, most, adv, room = 76) => Math.min(most, room / (Math.max(...list.map(size)) * adv)).toFixed(2);
/** The rows that have begun, and the room the others will need, in em: a plate fits what is on screen now and the first row never moves. */
export const begun = (list, t, high) => { const now = list.filter((r, i) => !i || t >= r[0].start - .05); return [now, `margin-bottom:${n3((list.length - now.length) * high)}em`]; };
/** An edge of `c`, `w` cqw wide, and a block of `deep` cqw under the letters in the colour `under`, as a text-shadow. */
export const edge = (c, w, deep = 0, under = c) => {
  const ring = Array.from({length: 16}, (_, i) => [Math.cos(i * Math.PI / 8) * w, Math.sin(i * Math.PI / 8) * w]);
  const at = (x, y, colour) => `${n3(x)}cqw ${n3(y)}cqw 0 ${colour}`, all = ring.map(([x, y]) => at(x, y, c));
  if (deep) { for (let d = .35; d <= deep; d += .35) all.push(at(d * .55, d, under)); for (const [x, y] of ring) all.push(at(x + deep * .55, y + deep, c)); }
  return all.join(',');
};
/** The usual body of a style: rows of words, each drawn by `word(w, i, now)`. */
export const body = (p, list, cqw, word, {row = '', gap = ' '} = {}) => `<div style="font-size:${cqw}cqw">${list.map((r, n) => `<span class="r r${n}" style="${typeof row === 'function' ? row(r, n) : row}">${r.map(w => word(w, p.words.indexOf(w))).join(gap)}</span>`).join('')}</div>`;
