// Caption engine, shared by every theme. A theme's captions/styles.js exports `styles`;
// each style is a pure function of (phrase, time) -> HTML, so it can be
// previewed live, scrubbed, or rendered frame by frame. Sizes use cqw (percent of the
// video width), so the same style works on a small card and on a 1080-wide frame.
// Words are [{text, start, end}] in seconds, e.g. straight from a Whisper transcript.
// A word may also carry `shotEnd` (seconds): phrases then never run across a cut; `breakBefore` (a new
// phrase starts at this word), `solo` (the word is a phrase on its own), `emph` (an emphasis level a style may draw) and
// `label` (a short label above the caption, for a style that has one).
//
// A style with a `palette` (its default colours) is drawn in the colours of the video: its css and html name them as
// var(--c-main), var(--c-dark), … (every shade of shadesOf in palette.js), and mountCaptions fills them in.
import {shadesOf} from './palette.js';

export const esc = s => s.replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
export const bare = s => s.replace(/[,.…]+$/, '');
export const clamp = x => Math.max(0, Math.min(1, x));
export const back = x => { x = clamp(x); return 1 + 2.70158 * Math.pow(x - 1, 3) + 1.70158 * Math.pow(x - 1, 2); };

/** Group words into short phrases: break on long pauses, sentence ends, or size limits. */
export function phrases(words, {maxWords = 4, maxChars = 20, pause = .3} = {}) {
  const out = [];
  let current = [];
  const flush = () => { if (current.length) { out.push({start: current[0].start, end: current.at(-1).end, words: current}); current = []; } };
  for (const word of words) {
    const prev = current.at(-1), chars = current.reduce((n, w) => n + w.text.length + 1, 0);
    if (prev && (prev.solo || word.solo || word.breakBefore || prev.shotEnd !== word.shotEnd || current.length >= maxWords || chars + word.text.length > maxChars || word.start - prev.end > pause || /[.!?…]$/.test(prev.text))) flush();
    current.push(word);
  }
  flush();
  // Hold each phrase until the next one starts (or a short beat after its last word).
  out.forEach((p, i) => { p.end = Math.min(out[i + 1]?.start ?? Infinity, p.end + .6, p.words.at(-1).shotEnd ?? Infinity); });
  return out;
}

/** Index of the word being spoken at t; a word stays active until the next one starts. */
export const activeIndex = (phrase, t) => { let idx = -1; phrase.words.forEach((w, i) => { if (t >= w.start) idx = i; }); return idx; };
export const eachWord = (phrase, t, fn) => { const active = activeIndex(phrase, t); return phrase.words.map((w, i) => fn(w, i, i === active, i <= active)).join(' '); };

const base = `.cap{position:absolute;left:6%;right:6%;text-align:center;pointer-events:none;transform:translateY(50%)}
.cap-host{container-type:inline-size}
.cap-shade::before{content:"";position:absolute;z-index:-1;inset:-6cqw -7cqw;border-radius:8cqw;background:rgba(9,9,14,.74);filter:blur(4cqw)}`;

/** How many rows of text `el` shows: words whose heights overlap by more than half share a row. A label above the words (data-label) is not one. */
function rowsOf(el) {
  const rows = [], walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), range = document.createRange();
  while (walk.nextNode()) {
    if (!walk.currentNode.data.trim() || walk.currentNode.parentElement.closest('[data-label]')) continue;
    range.selectNodeContents(walk.currentNode);
    for (const r of range.getClientRects()) {
      if (!r.width || !r.height) continue;
      const row = rows.find(q => Math.min(q.bottom, r.bottom) - Math.max(q.top, r.top) > .5 * Math.min(q.bottom - q.top, r.height));
      if (!row) rows.push({top: r.top, bottom: r.bottom});
    }
  }
  return rows.length;
}
/** Whether `el` draws something itself: a box, a line, a picture. A plain wrapper is as wide as its room, not as its words. */
function paints(el) {
  if (el instanceof SVGElement || el instanceof HTMLImageElement || el instanceof HTMLCanvasElement) return true;
  const cs = getComputedStyle(el);
  return !/^(transparent|rgba\(.*, 0\))$/.test(cs.backgroundColor) || cs.backgroundImage !== 'none' || cs.boxShadow !== 'none' || ['Top', 'Right', 'Bottom', 'Left'].some(side => parseFloat(cs[`border${side}Width`]) > 0)
    || ['::before', '::after'].some(part => !['none', 'normal'].includes(getComputedStyle(el, part).content));
}
/** Where the content of a caption is drawn, in page pixels: its letters and boxes, without empty room beside them or what a masked entrance still hides (a word below its own line). */
export function contentRect(box) {
  const range = document.createRange(), clips = [...box.querySelectorAll('*')].filter(el => getComputedStyle(el).overflow === 'hidden');
  let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
  const walk = document.createTreeWalker(box, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  for (let n = walk.nextNode(); n; n = walk.nextNode()) {
    let r;
    if (n.nodeType === Node.TEXT_NODE) { if (!n.textContent.trim()) continue; range.selectNode(n); r = range.getBoundingClientRect(); }
    else if (paints(n)) r = n.getBoundingClientRect();
    else continue;
    let [l, t, x, y] = [r.left, r.top, r.right, r.bottom];
    for (const clip of clips) if (clip !== n && clip.contains(n)) { const c = clip.getBoundingClientRect(); l = Math.max(l, c.left); t = Math.max(t, c.top); x = Math.min(x, c.right); y = Math.min(y, c.bottom); }
    if (x > l && y > t) { left = Math.min(left, l); top = Math.min(top, t); right = Math.max(right, x); bottom = Math.max(bottom, y); }
  }
  return right > left ? new DOMRect(left, top, right - left, bottom - top) : new DOMRect();
}

const MAX_ROWS = 2;
/** Cut a phrase in two at the word that leaves the halves closest in length. */
function halves(phrase) {
  const {words} = phrase, length = list => list.reduce((n, w) => n + w.text.length + 1, 0);
  let at = 1, best = Infinity;
  for (let i = 1; i < words.length; i++) { const gap = Math.abs(length(words.slice(0, i)) - length(words.slice(i))); if (gap < best) { best = gap; at = i; } }
  return [{...phrase, end: words[at].start, words: words.slice(0, at)}, {...phrase, start: words[at].start, words: words.slice(at)}];
}

/** Mount a caption overlay in `el` (which should cover the video). `style` is one entry of a theme's styles. Returns {seek(t)}.
 *  `busy`: the picture behind is too bright or too busy for plain letters, so a style of plain letters (`shade: true`) gets a soft dark shade.
 *  `palette`: the colours of the video ({main, dark, light, second}), for a style that follows them. */
export function mountCaptions(el, style, words, {busy = false, palette = null} = {}) {
  if (!style) throw Error('Unknown caption style');
  const ensure = (id, css) => { if (!document.getElementById(id)) { const tag = document.createElement('style'); tag.id = id; tag.textContent = css; document.head.append(tag); } };
  ensure('cap-base', base); ensure('cap-css-' + style.id, style.css);
  el.classList.add('cap-host');
  if (style.palette) for (const [name, colour] of Object.entries(shadesOf(palette ?? style.palette))) el.style.setProperty(`--c-${name}`, colour);
  const box = document.createElement('div'); box.className = `cap cap-${style.id}`; el.append(box);
  const shade = Boolean(busy && style.shade);
  // A caption never stands in three rows: a phrase that would, at the size this style draws it, is shown as two.
  const inTwoRows = phrase => {
    if (phrase.words.length < 2) return [phrase];
    box.innerHTML = style.render(phrase, Math.max(phrase.words.at(-1).start, phrase.end - .001));
    return rowsOf(box) > MAX_ROWS ? halves(phrase).flatMap(inTwoRows) : [phrase];
  };
  const list = phrases(words, style.group).flatMap(inTwoRows);
  box.innerHTML = '';
  let shown = null, shownPhrase = null;
  const rooms = new Map();
  return {
    box,
    /** The room the phrase on screen needs from its first frame to its last, as [left, top, right, bottom] of a frame `W` px
     *  wide, and null for a style that lets words go again (no `settles`): its box is measured as it is. One room for the whole
     *  phrase, so a word on its way in never moves or resizes the caption and never leaves the place it was given. */
    room(W) {
      const phrase = shownPhrase;
      if (!phrase || !style.settles) return null;
      if (!rooms.has(phrase)) {
        const to = [Infinity, Infinity, -Infinity, -Infinity], host = el.getBoundingClientRect(), last = Math.max(phrase.end, phrase.words.at(-1).start + .6);
        const looks = Math.min(90, Math.ceil((last - phrase.start) * 15));      // 15 a second, and 90 for a phrase of any length
        for (let n = 0; n <= looks; n++) {
          box.innerHTML = style.render(phrase, phrase.start + (last - phrase.start) * n / looks); const r = contentRect(box);
          if (r.width > 0) [r.left - host.left, r.top - host.top, r.right - host.left, r.bottom - host.top].forEach((v, i) => { to[i] = Math[i < 2 ? 'min' : 'max'](to[i], v / host.width); });
        }
        box.innerHTML = shown; rooms.set(phrase, to[2] > to[0] ? to : null);
      }
      return rooms.get(phrase)?.map(v => v * W) ?? null;
    },
    /** The phrase on screen at t (or undefined): lets the footage player keep one placement per phrase. */
    phraseAt: t => list.find(p => t >= p.start && t < p.end),
    seek(t) {
      const phrase = shownPhrase = list.find(p => t >= p.start && t < p.end);
      const html = phrase ? style.render(phrase, t) : '';
      if (html !== shown) { box.innerHTML = html; shown = html; if (shade) box.classList.toggle('cap-shade', Boolean(html)); }
      // A word alone never breaks inside itself (a style that draws each letter as its own box lets the browser break
      // between letters): a long one stays on one line, and the player fits it into the app safe zone.
      const wrap = phrase?.words.length === 1 ? 'nowrap' : '';
      if (box.style.whiteSpace !== wrap) box.style.whiteSpace = wrap;
    },
  };
}
