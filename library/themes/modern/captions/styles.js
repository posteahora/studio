// Modern caption styles. See /library/_shared/captions.js for the engine.
// Each style is a pure function of (phrase, time). Heavy off-white Pliant capitals, letters that build through a
// translucent ghost in a seeded scattered order (the kit's word build, redone here without a DOM), charcoal blocks.
// Where a style sits: the engine centres the caption on its "bottom" line (.cap has translateY(50%)), so "bottom" is
// where the MIDDLE of the caption goes. Each style keeps a phrase of two lines above y 1650 of 1920 (the app safe zone
// ends at y 1660 for captions) and wraps inside x 135-945 (left and right 12.5%), the lane left of the app's buttons,
// so a storyboard with "captionPlacement": "fixed" shows every style inside the safe zone. A long word in one-word
// is set smaller to fit that lane.
// Each also starts below y 1470, as low as a graphic's words may reach (the text safe zone), so a caption does not run
// into a title card: big type stays on one line, two lines only in smaller type, and an entrance or an emphasised word
// grows inside that band (y 1470-1660).
import {esc, bare, clamp, eachWord, activeIndex} from '/library/_shared/captions.js';

const WHITE = '#f4f2ed', COAL = '#111111', INK = '#0a0a0a', SIGNAL = '#ffd23f', GHOST = .3;
const hash = (n, seed = 0) => { const x = Math.sin(n * 127.1 + seed * 311.7 + 74.7) * 43758.5453; return x - Math.floor(x); };
/** rank[i]: when letter i of an n-letter word builds (seeded scatter). */
const ranks = (n, seed) => { const seq = [...Array(n).keys()].sort((a, b) => hash(a + 1, seed) - hash(b + 1, seed)), r = Array(n); seq.forEach((i, k) => { r[i] = k; }); return r; };
/** A word as letter spans: hidden -> ghost -> solid, `step` s apart in a scattered order from `start`. */
const build = (text, t, start, step = .035, hold = .06, seed = 1) => {
  const ch = [...text], r = ranks(ch.length, seed + ch.length);
  return ch.map((c, i) => { const a = start + r[i] * step, o = t < a ? 0 : t < a + hold ? GHOST : 1; return `<i style="opacity:${o}">${esc(c)}</i>`; }).join('');
};
const lift = 'none';   // flat style: no shadows under type
const seedOf = w => Math.round((w.start ?? 0) * 100);

export const styles = [
  {
    id: 'heavy', name: 'Heavy', font: 'Pliant',
    description: 'Heavy off-white Pliant capitals, two or three words at a time. The spoken word lights up in signal yellow; words still to come wait as translucent ghosts; said words stay solid. The theme default.',
    group: {maxWords: 3, maxChars: 12},
    css: `.cap-heavy{bottom:16.3%;left:12.5%;right:12.5%;font:900 7cqw/1.15 Pliant;color:${WHITE};text-transform:uppercase;letter-spacing:.02em;text-shadow:none}
          .cap-heavy span{display:inline-block;padding:0 .08em}`,
    render: (p, t) => eachWord(p, t, (w, i, on, said) => `<span style="opacity:${said ? 1 : GHOST}${on ? `;color:${SIGNAL}` : ''}">${esc(bare(w.text))}</span>`),
  },
  {
    id: 'one-word', name: 'One word', font: 'Pliant',
    description: 'One huge word at a time, centred low, its letters building in a scattered order through a ghost to solid as it is spoken — the theme\'s big-word move as captions. For fast, punchy speech.',
    group: {maxWords: 1, maxChars: 12},
    css: `.cap-one-word{bottom:19%;font:900 13cqw/1.1 Pliant;color:${WHITE};text-transform:uppercase;letter-spacing:.02em;text-shadow:none}
          .cap-one-word i{font-style:normal}`,
    render: (p, t) => { const w = p.words[0], fit = Math.min(1, 6.4 / Math.max(1, [...bare(w.text)].length)); return `<span style="font-size:${fit.toFixed(3)}em">${build(bare(w.text), t, w.start, .03, .05, seedOf(w))}</span>`; },
  },
  {
    id: 'outline-word', name: 'Outlined word', font: 'Pliant',
    description: 'One word at a time in heavy white capitals with a black edge, at one fixed spot low in the frame: readable over the speaker, a phone screen or a picture alike, and the eye never has to look for it. Each word appears whole; a word written as typed (a slash command, "/POSTER") is one caption. Use with "captionPlacement": "fixed".',
    group: {maxWords: 1, maxChars: 28},
    // centre at y 1536 of 1920
    css: `.cap-outline-word{bottom:16%;left:5%;right:5%;font:900 5.9cqw/1.1 Pliant;color:#fff;text-transform:uppercase;letter-spacing:.01em}
          .cap-outline-word span{-webkit-text-stroke:.75cqw #000;paint-order:stroke fill;stroke-linejoin:round}`,
    render: p => `<span>${esc(p.words.map(w => w.text.replace(/[,.!?…;:]+$/, '')).join(' '))}</span>`,
  },
  {
    id: 'letter-stagger', name: 'Letter stagger', font: 'Pliant',
    description: 'The phrase in heavy capitals; each word\'s letters arrive one at a time in a scattered order as the word starts (ghost, then solid). Words to come are not shown yet.',
    group: {maxWords: 3, maxChars: 12},
    css: `.cap-letter-stagger{bottom:16.3%;left:12.5%;right:12.5%;font:900 7.4cqw/1.15 Pliant;color:${WHITE};text-transform:uppercase;letter-spacing:.02em;text-shadow:none}
          .cap-letter-stagger span{display:inline-block;padding:0 .08em}.cap-letter-stagger i{font-style:normal}`,
    render: (p, t) => eachWord(p, t, (w, i, on, said) => `<span>${build(bare(w.text), t, w.start, .028, .05, seedOf(w))}</span>`),
  },
  {
    id: 'block', name: 'Yellow block', font: 'Pliant',
    description: 'Heavy white capitals; the spoken word sits on a solid signal-yellow block in black type that snaps to it, the others wait in white. Reads on any footage, even a bright room.',
    group: {maxWords: 3, maxChars: 13},
    css: `.cap-block{bottom:16.3%;left:12.5%;right:12.5%;font:900 6.6cqw/1.4 Pliant;color:${WHITE};text-transform:uppercase;letter-spacing:.02em}
          .cap-block span{display:inline-block;padding:.02em .2em;margin:0 .02em;text-shadow:none}
          .cap-block span.on{background:${SIGNAL};color:${INK};text-shadow:none}`,
    render: (p, t) => eachWord(p, t, (w, i, on, said) => `<span class="${on ? 'on' : ''}" style="opacity:${said ? 1 : .55}">${esc(bare(w.text))}</span>`),
  },
  {
    id: 'credit', name: 'Credit line', font: 'Valley Sans',
    description: 'Quiet subtitles like an opening credit: small widely tracked Valley Sans capitals, typed on with the voice, a short yellow rule above. For long explanations under busy graphics.',
    group: {maxWords: 6, maxChars: 22},
    css: `.cap-credit{bottom:16.3%;left:12.5%;right:12.5%;font:700 3.6cqw/1.6 "Valley Sans";color:${WHITE};text-transform:uppercase;letter-spacing:.22em;text-shadow:none}
          .cap-credit b{display:block;width:8%;height:.5cqw;margin:0 auto .9em;background:${SIGNAL}}`,
    render: (p, t) => {
      const text = p.words.map((w, i) => { const s = bare(w.text), q = clamp((t - w.start) / Math.max(.08, Math.min(.25, w.end - w.start))); return t < w.start ? '' : (i ? ' ' : '') + s.slice(0, Math.max(1, Math.round(s.length * q))); }).join('');
      return `<b></b>${esc(text)}`;
    },
  },
  {
    id: 'ink-tab', name: 'Ink on yellow', font: 'Pliant',
    description: 'For bright footage: the phrase in heavy black capitals on signal-yellow tabs, one tab per word, each tab wiping open from the left as its word is spoken.',
    group: {maxWords: 3, maxChars: 13},
    css: `.cap-ink-tab{bottom:16.3%;left:12.5%;right:12.5%;font:900 6.2cqw/1.5 Pliant;color:${INK};text-transform:uppercase;letter-spacing:.02em}
          .cap-ink-tab span{display:inline-block;padding:.04em .22em;margin:0 .05em;background:${SIGNAL}}`,
    render: (p, t) => eachWord(p, t, (w, i, on, said) => { const q = said ? clamp((t - w.start) / .12) : 0; return `<span style="opacity:${said ? 1 : 0};clip-path:inset(0 ${((1 - q) * 100).toFixed(1)}% 0 0)">${esc(bare(w.text))}</span>`; }),
  },
  {
    id: 'coal-tab', name: 'White on black', font: 'Pliant',
    description: 'Ink-tab reversed, for white screens (a browser page, a document): the phrase in heavy white capitals on charcoal tabs, one tab per word, each wiping open from the left as its word is spoken.',
    group: {maxWords: 3, maxChars: 13},
    css: `.cap-coal-tab{bottom:16.3%;left:12.5%;right:12.5%;font:900 6.2cqw/1.5 Pliant;color:${WHITE};text-transform:uppercase;letter-spacing:.02em}
          .cap-coal-tab span{display:inline-block;padding:.04em .22em;margin:0 .05em;background:${COAL}}`,
    render: (p, t) => eachWord(p, t, (w, i, on, said) => { const q = said ? clamp((t - w.start) / .12) : 0; return `<span style="opacity:${said ? 1 : 0};clip-path:inset(0 ${((1 - q) * 100).toFixed(1)}% 0 0)">${esc(bare(w.text))}</span>`; }),
  },
];
