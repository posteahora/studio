// PosteAhora's caption styles. See /library/_shared/captions.js for the engine.
//
// The styles of the theme's four looks (theme.json "variants") come first, four for each; catalog.json says which look a
// style belongs to, and the check keeps a video to the captions of its own. They are drawn in the colours of the video
// (var(--c-main) and the other shades of library/_shared/palette.js), in Outfit, and follow the rules of the shared
// family (library/_shared/captions/styles.js): two rows at most, one soft move per word, one accent, inside x 120 to 853.
// The letters are 75 to 95 px high on a 1080 frame and the one big word of a phrase at most 140: larger was too large.
//
// Those below the line "Before the four looks" are the theme's first captions, kept for the storyboards that name them.
//
// The first ones, in the Launch Day look.
// The caption IS the headline: one line of narration at the top of the frame, revealed word by word as it is
// spoken (words still to come are not shown), the newest word coming up out of a soft blur. Plain words are a
// medium grey Akt; emphasis level 1 is bold, 2 an upright Redaction serif, 3 the word in white on a solid blue
// highlight with a thin cursor bar. A word with tone "light" (a light picture) is drawn in dark ink; tone "dark" in white.
// Put "captionPlacement": "fixed" in the storyboard so the line stays at the top.
//
// The other styles keep the theme's rules: rounded like its chips and cards, flat (no shadows, outlines or
// gradients), and one electric blue (#824cff) as the only colour besides white, paper and ink. Each has its own shape
// and face (fonts/catalog.json): a blue chip under the spoken word, a white pill, a growing underline, a chat
// bubble, a search bar, a serif quote, one word on a card and a marker on key words. Bottom styles sit in the lane
// x 70-945 and end above y 1660 (the app safe zone); the engine centres a caption on its "bottom" line.
// Emphasis (w.emph >= 1) is what the marker and word-card styles pick out.
import {esc, bare, clamp, back, eachWord, activeIndex} from '/library/_shared/captions.js';

const BLUE = '#824cff', INKC = '#14161c', LINE = '#e6e8ee';
/** 0..1 since the word started, over `len` seconds. */
const since = (w, t, len = .18) => clamp((t - w.start) / len);
const key = w => (w.emph ?? 0) >= 1;
const ease = q => 1 - Math.pow(1 - q, 3);
/** Text colour for a phrase without its own plate: ink on the paper stage, white over dark pictures. */
const DARK_TONES = new Set(['dark', 'charcoal', 'uv']);
const tint = p => DARK_TONES.has(p.words[0]?.tone) ? '#ffffff' : INKC;
// ---------------------------------------------------------------- the four looks
const OWN = {settles: true, overClip: true, font: 'Outfit', backed: true, palette: {main: '#824CFF', dark: '#14161C', light: '#F6F7F9', second: '#E6F75A'}};      // the theme's default set
const BOX = 'bottom:31.5%;left:11.5%;right:21%;white-space:nowrap;font-family:Outfit;letter-spacing:-.02em', ROOM = 66;      // cqw between the edges
const tx = w => esc(bare(w.text)), size = list => list.reduce((n, w) => n + [...bare(w.text)].length + 1, -1), n3 = x => Number(x).toFixed(3);
/** The one word a phrase is about: the storyboard's emphasis, else its longest word. */
const main = p => p.words.find(key) ?? p.words.reduce((a, b) => bare(b.text).length > bare(a.text).length ? b : a);
/** How far something that starts at second `at` has got at `t`: 0 to 1 over `len` seconds. */
const run = (at, t, len = .3) => ease(clamp((t - at + .05) / len));
const soft = (w, t, from = 0) => `<span style="opacity:${n3(from + (1 - from) * run(w.start, t, .2))}">${tx(w)}</span>`;
const line = (list, t, from) => list.map(w => soft(w, t, from)).join(' ');
/** The words in one row, or in the two rows closest in length when they are more than `most` letters. */
function rows(words, most) {
  if (words.length < 2 || size(words) <= most) return [words];
  let at = 1; for (let i = 2; i < words.length; i++) if (Math.abs(size(words.slice(0, i)) - size(words.slice(i))) < Math.abs(size(words.slice(0, at)) - size(words.slice(at)))) at = i;
  return [words.slice(0, at), words.slice(at)];
}
/** Font size in cqw: `most`, or less for a long row; `pad` em of it are the plate's own edges. */
const fit = (list, most, pad = 0, adv = .49) => Math.min(most, ROOM / (Math.max(...list.map(size)) * adv + pad)).toFixed(2);
/** Opens something from the left edge to the right one. */
const open = (k, html) => `<span class="op" style="clip-path:inset(-30% ${n3((1 - k) * 100)}% -30% -10%)">${html}</span>`;
/** Grows out of a corner, as a message does: `from` is where its tail is. */
const pop = (at, t, from, html, turn = 0) => { const u = clamp((t - at + .05) / .3), k = u ? 1 + 2.1 * (u - 1) ** 3 + 1.1 * (u - 1) ** 2 : 0; return `<span class="pop" style="transform-origin:${from};transform:rotate(${turn}deg) scale(${n3(k)});opacity:${n3(clamp(u * 4))}">${html}</span>`; };
/** The words round the big one: those before it above; with none before it, those after it below. */
const around = p => { const big = main(p), i = p.words.indexOf(big), above = p.words.slice(0, i); return {big, above, below: above.length ? [] : p.words.slice(i + 1), after: above.length ? p.words.slice(i + 1) : []}; };
/** How much of a row has been said, 0 to 1 of its letters. */
const said = (list, t) => { const all = size(list) + 1; let n = 0; for (const w of list) n += (bare(w.text).length + 1) * clamp((t - w.start) / Math.max(.08, w.end - w.start)); return n / all; };
const EDGE = 'paint-order:stroke fill;-webkit-text-stroke:.17em var(--c-dark);stroke-linejoin:round', SIGN = 'M360.335 519.477L568.407 295.728L510.926 450.119H633.964L426.842 673.868L483.373 519.477H360.335Z';
const bolt = '<svg class="bolt" viewBox="330 265 334 439"><path d="' + SIGN + '" fill="var(--c-spark)" stroke="var(--c-dark)" stroke-width="54" stroke-linejoin="round" paint-order="stroke"/></svg>';
/** A plate whose right side is cut by the bolt. */
const CUT = 'clip-path:polygon(.22em 0,100% 0,calc(100% - .34em) 47%,calc(100% - .02em) 43%,calc(100% - .46em) 100%,0 100%)';
/** A tail for a bubble, in the bubble's own colour: `r` on the right, else on the left. */
const tail = (colour, r) => `<svg class="tail" viewBox="0 0 30 24" style="${r ? 'right:.34em' : 'left:.34em;transform:scaleX(-1)'}"><path d="M0 0H27Q25 10 29 19Q30 25 24 22Z" fill="var(--c-${colour})"/></svg>`;
/** A torn outline, the same for the same words. */
const torn = (seed, rough = 5) => { const r = i => { const x = Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453; return x - Math.floor(x); }, pt = [], n = 9;
  for (let i = 0; i < n; i++) pt.push(`${n3(i / n * 100)}% ${n3(r(i) * rough)}%`); for (let i = 0; i < 3; i++) pt.push(`${n3(100 - r(20 + i) * rough / 3)}% ${n3(i / 3 * 100)}%`);
  for (let i = 0; i < n; i++) pt.push(`${n3(100 - i / n * 100)}% ${n3(100 - r(40 + i) * rough)}%`); for (let i = 0; i < 3; i++) pt.push(`${n3(r(60 + i) * rough / 3)}% ${n3(100 - i / 3 * 100)}%`); return `clip-path:polygon(${pt.join(',')})`; };
const seed = p => Math.round(p.start * 100) % 997 + 1;
/** Paper laid down on the picture. */
const lay = (at, t, turn, html) => { const k = run(at, t, .3); return `<span class="lay" style="opacity:${n3(clamp(k * 2.5))};transform:rotate(${n3(turn - (1 - k) * 6)}deg) scale(${n3(1.14 - .14 * k)})">${html}</span>`; };
const strip = (p, i, fill, html) => `<span class="rim" style="${torn(seed(p) + i)}"><span class="torn" style="${torn(seed(p) + i + 7)};background:var(--c-${fill});color:var(--c-${{dark: 'light', second: 'onSecond'}[fill]})">${html}</span></span>`;
const own = ({css, ...rest}) => ({...OWN, ...rest, css: css.replaceAll('&', `.cap-${rest.id}`)});

const LOOKS = [
  // ---------- bolt ----------
  own({id: 'joint', name: 'Joint', group: {maxWords: 5, maxChars: 28},
    css: `&{${BOX};font-weight:800;line-height:1}& .op{display:inline-block;vertical-align:middle}& .pl{display:inline-block;padding:.36em .72em .4em .5em;${CUT}}
      & .a{background:var(--c-dark);color:var(--c-light);font-weight:700}& .b{background:var(--c-second);color:var(--c-onSecond);font-size:1.12em}& .in .op+.op{margin-left:-.3em}& .two .op{display:block;width:max-content}& .two .op+.op{margin:-.06em 0 0 1.1em}`,
    render: (p, t) => {
      const [a, b] = p.words.length > 1 ? rows(p.words, 0) : [[], p.words], one = size(p.words) <= 12, z = one ? fit([p.words], 7.4, 2.6, .52) : fit([a, b], 7.4, 2.6, .55);
      return `<div class="${one ? 'in' : 'two'}" style="font-size:${z}cqw">${a.length ? open(run(p.start, t, .26), `<span class="pl a">${line(a, t, .35)}</span>`) : ''}${open(run(b[0].start, t, .26), `<span class="pl b">${line(b, t, .35)}</span>`)}</div>`;
    }}),
  own({id: 'flash', name: 'Flash', group: {maxWords: 4, maxChars: 22},
    css: `&{${BOX};color:var(--c-light);line-height:1.02}& .sm{font-weight:700;font-size:7cqw;${EDGE}}& .big{display:inline-block;font-weight:800;color:var(--c-spark);${EDGE}}& .bolt{height:1.02em;vertical-align:-.17em;margin-right:.08em;overflow:visible}`,
    render: (p, t) => { const {big, above, below, after} = around(p), k = run(big.start, t, .26);
      return `${above.length ? `<div class="sm">${line(above, t)}</div>` : ''}<div class="big" style="font-size:${fit([[big]], 12.6, .8, .52)}cqw;opacity:${n3(k)};transform:translateX(${n3((1 - k) * -.35)}em)">${bolt}${tx(big)}</div>${below.length || after.length ? `<div class="sm">${line(below.length ? below : after, t)}</div>` : ''}`; }}),
  own({id: 'stroke', name: 'Stroke', group: {maxWords: 5, maxChars: 28},
    css: `&{${BOX};font-weight:700;color:var(--c-light);line-height:1.26}& .op{display:inline-block}& .pl{display:inline-block;padding:.36em .9em .46em .64em;background:var(--c-dark);${CUT}}& .k{position:relative;display:inline-block;font-weight:800}
      & .k i{position:absolute;left:0;right:0;bottom:-.02em;height:.13em;background:var(--c-spark);transform-origin:left}`,
    render: (p, t) => { const list = rows(p.words, 15), big = main(p);
      return `<div style="font-size:${fit(list, 7.4, 1.6)}cqw">${open(run(p.start, t, .26), `<span class="pl">${list.map(row => row.map(w => w === big ? `<span class="k" style="opacity:${n3(.3 + .7 * run(w.start, t, .2))}">${tx(w)}<i style="clip-path:polygon(0 30%,100% 0,98% 70%,1% 100%);transform:scaleX(${n3(run(w.start + .12, t, .3))})"></i></span>` : soft(w, t, .3)).join(' ')).join('<br>')}</span>`)}</div>`; }}),
  own({id: 'charge', name: 'Charge', group: {maxWords: 5, maxChars: 28},
    css: `&{${BOX};font-weight:800;line-height:1}& .row{position:relative;display:block;width:max-content;margin:0 auto .1em}& .pl{display:block;padding:.36em .62em .42em;clip-path:polygon(.2em 0,100% 0,calc(100% - .2em) 100%,0 100%);background:var(--c-dark);color:var(--c-light)}
      & .on{position:absolute;inset:0}& .on .pl{background:var(--c-second);color:var(--c-onSecond)}`,
    render: (p, t) => { const list = rows(p.words, 15), k = run(p.start, t, .2);
      return `<div style="font-size:${fit(list, 7.6, 1.3, .5)}cqw;opacity:${n3(k)}">${list.map(row => { const q = said(row, t), x = `${n3(q * 112)}%`, text = row.map(tx).join(' '); return `<span class="row"><span class="pl">${text}</span>${q > 0 ? `<span class="on" aria-hidden="true" style="clip-path:polygon(0 0,calc(${x} + .1em) 0,calc(${x} - .24em) 47%,calc(${x} + .04em) 43%,calc(${x} - .4em) 100%,0 100%)"><span class="pl">${text}</span></span>` : ''}</span>`; }).join('')}</div>`; }}),
  // ---------- talk ----------
  own({id: 'replies', name: 'Replies', group: {maxWords: 5, maxChars: 28},
    css: `&{${BOX};line-height:1}& .pop{display:inline-block;vertical-align:middle}& .bb{position:relative;display:inline-block;padding:.42em .66em .48em;border-radius:1em}& .a{background:var(--c-dark);color:var(--c-light);font-weight:700}& .b{background:var(--c-second);color:var(--c-onSecond);font-weight:800;font-size:1.14em}
      & .tail{position:absolute;bottom:-.4em;width:.62em;height:.5em}& .in .pop+.pop{margin-left:-.16em}& .two .pop{display:block;width:max-content}& .two .pop+.pop{margin:-.08em 0 0 auto}& .two{display:inline-block}`,
    render: (p, t) => {
      const [a, b] = p.words.length > 1 ? rows(p.words, 0) : [[], p.words], one = size(p.words) <= 12, z = one ? fit([p.words], 7.2, 2.8, .52) : fit([a, b], 7.4, 2.4, .55);
      return `<div class="${one ? 'in' : 'two'}" style="font-size:${z}cqw">${a.length ? pop(p.start, t, '0 100%', `<span class="bb a">${line(a, t, .35)}</span>`) : ''}${pop(b[0].start, t, '100% 100%', `<span class="bb b">${line(b, t, .35)}${tail('second', true)}</span>`, -3)}</div>`;
    }}),
  own({id: 'first-person', name: 'First person', group: {maxWords: 6, maxChars: 32},
    css: `&{${BOX};color:var(--c-dark);line-height:1.12;font-weight:700}& .pop{display:inline-block}& .bb{position:relative;display:inline-block;padding:.52em .9em .6em;border-radius:1.1em;background:var(--c-light)}& .k{color:var(--c-tag);font-weight:800}& .up{position:absolute;left:40%;top:-.62em;width:1.15em;height:.7em}`,
    render: (p, t) => { const list = rows(p.words, 13), hot = list.length > 1 ? Math.max(0, list.findIndex(row => row.includes(main(p)))) : -1;
      return `<div style="font-size:${fit(list, 7.4, 1.9, .5)}cqw">${pop(p.start, t, '46% 0', `<span class="bb"><svg class="up" viewBox="0 0 54 36"><path d="M0 36Q10 18 8 0Q38 16 54 36Z" fill="var(--c-light)"/></svg>${list.map((row, i) => `<span${i === hot || row.length === 1 && list.length === 1 ? ' class="k"' : ''}>${row.map(w => list.length === 1 && w === main(p) ? `<span class="k" style="opacity:${n3(.25 + .75 * run(w.start, t, .2))}">${tx(w)}</span>` : soft(w, t, .25)).join(' ')}</span>`).join('<br>')}</span>`)}</div>`; }}),
  own({id: 'typing', name: 'Typing', group: {maxWords: 4, maxChars: 17},
    css: `&{${BOX};text-align:left;font-weight:700;line-height:1}& .pop{display:inline-block;vertical-align:middle}& .bb{position:relative;display:inline-block;padding:.44em .7em .5em;border-radius:1em;background:var(--c-main);color:var(--c-onMain)}& .tail{position:absolute;bottom:-.4em;width:.62em;height:.5em}
      & .dots{display:inline-block;margin-left:.2em;padding:.5em .5em;border-radius:1em;background:var(--c-second);line-height:0}& .dots i{display:inline-block;width:.24em;height:.24em;margin:0 .07em;border-radius:50%;background:var(--c-onSecond)}`,
    render: (p, t) => { const shown = p.words.filter(w => t >= w.start - .05), rest = shown.length < p.words.length;
      return `<div style="font-size:${fit([p.words], 7.6, 3.4, .5)}cqw">${pop(p.start, t, '0 100%', `<span class="bb">${line(shown.length ? shown : p.words.slice(0, 1), t)}${tail('main', false)}</span>`)}${rest ? pop(p.start + .12, t, '0 50%', `<span class="dots">${[0, 1, 2].map(i => `<i style="transform:translateY(${n3(-Math.max(0, Math.sin(t * 9 - i * .9)) * .16)}em)"></i>`).join('')}</span>`) : ''}</div>`; }}),
  own({id: 'question', name: 'Question and answer', group: {maxWords: 5, maxChars: 26},
    css: `&{${BOX};line-height:1.1}& .pop{display:block;width:max-content}& .bb{position:relative;display:inline-block;padding:.44em .74em .5em;border-radius:.98em;text-align:left}& .q{background:var(--c-light);color:var(--c-dark);font-weight:700}& .r{background:var(--c-second);color:var(--c-onSecond);font-weight:800}& .tail{position:absolute;bottom:-.4em;width:.62em;height:.5em}`,
    render: (p, t) => { const ask = p.words.some(w => /[?¿]/.test(w.text)), list = rows(p.words, 14), z = ask ? 6.9 : 7.8;
      return `<div style="font-size:${fit(list, z, 1.7, .5)}cqw">${pop(p.start, t, ask ? '0 100%' : '100% 100%', `<span class="bb ${ask ? 'q' : 'r'}">${list.map(row => line(row, t, .3)).join('<br>')}${tail(ask ? 'light' : 'second', !ask)}</span>`).replace('style="', `style="margin-${ask ? 'right' : 'left'}:auto;`)}</div>`; }}),
  // ---------- ui ----------
  own({id: 'track', name: 'Track', group: {maxWords: 4, maxChars: 18},
    css: `&{${BOX};line-height:1;font-weight:700}& .tr{position:relative;display:inline-block;padding:.2em .22em;border-radius:.5em;background:var(--c-dark)}& .cl{position:relative;display:inline-block;margin:0 .05em;padding:.4em .46em .46em;border-radius:.34em;background:var(--c-main);color:var(--c-onMain)}
      & .cl.on{background:var(--c-second);color:var(--c-onSecond);font-weight:800}& .cl.on::before,& .cl.on::after{content:"";position:absolute;top:.24em;bottom:.24em;width:.12em;border-radius:.1em;background:var(--c-onSecond);left:.14em}& .cl.on::after{left:auto;right:.14em}
      & .ph{position:absolute;left:-.08em;top:-.54em;bottom:-.34em;width:.07em;background:var(--c-light)}& .ph::before{content:"";position:absolute;left:-.2em;top:-.16em;width:.47em;height:.4em;background:var(--c-light);clip-path:polygon(0 0,100% 0,100% 55%,50% 100%,0 55%)}`,
    render: (p, t) => { const at = activeIndex(p, t);
      return `<div style="font-size:${fit([p.words], 7.2, .6 + p.words.length * .9, .5)}cqw"><span class="tr" style="opacity:${n3(run(p.start, t, .2))}">${p.words.map((w, i) => `<span class="cl${i === at ? ' on' : ''}" style="opacity:${n3(i > at ? .5 : 1)}">${tx(w)}${i === at ? '<span class="ph"></span>' : ''}</span>`).join('')}</span></div>`; }}),
  own({id: 'selection', name: 'Selection', group: {maxWords: 5, maxChars: 28},
    css: `&{${BOX};line-height:1.36;font-weight:700;color:var(--c-light)}& .pl{display:inline-block;padding:.34em .6em .4em;border-radius:.34em;background:var(--c-dark)}& .k{position:relative;display:inline-block;margin:0 .14em;padding:0 .3em .04em;line-height:1.16;font-weight:800}& .k b{position:relative;font-weight:800}
      & .f{position:absolute;inset:0;background:var(--c-main);border:.055em solid var(--c-spark)}& .f i{position:absolute;width:.2em;height:.2em;background:var(--c-light);border:.05em solid var(--c-spark);box-sizing:border-box;transform:translate(-50%,-50%)}`,
    render: (p, t) => { const list = rows(p.words, 14), big = main(p), k = run(big.start, t, .26);
      return `<div style="font-size:${fit(list, 7.4, 2.4)}cqw"><span class="pl" style="opacity:${n3(run(p.start, t, .2))}">${list.map(row => row.map(w => w === big ? `<span class="k"><span class="f" style="opacity:${n3(k)};transform:scale(${n3(1.16 - .16 * k)})">${[[0, 0], [100, 0], [0, 100], [100, 100]].map(([x, y]) => `<i style="left:${x}%;top:${y}%"></i>`).join('')}</span><b style="opacity:${n3(.3 + .7 * k)};color:${k > .5 ? 'var(--c-onMain)' : 'var(--c-light)'}">${tx(w)}</b></span>` : soft(w, t, .3)).join(' ')).join('<br>')}</span></div>`; }}),
  own({id: 'button', name: 'Button', group: {maxWords: 4, maxChars: 22},
    css: `&{${BOX};color:var(--c-light);line-height:1.1}& .sm{font-weight:700;font-size:7.2cqw;${EDGE}}& .bt{position:relative;display:inline-block;margin:.12em 0 .16em;font-weight:800}& .bt b{position:relative;display:inline-block;padding:.3em .8em .36em;border-radius:.52em;background:var(--c-main);color:var(--c-onMain);font-weight:800}
      & .bt::before{content:"";position:absolute;inset:.1em 0 -.13em;border-radius:.52em;background:var(--c-dark)}& .bt svg{position:absolute;right:-.12em;bottom:-.5em;width:.62em;overflow:visible}`,
    render: (p, t) => { const {big, above, below, after} = around(p), k = run(big.start, t, .24), press = Math.sin(clamp((t - big.start - .2) / .22) * Math.PI), low = below.length ? below : after;
      return `${above.length ? `<div class="sm">${line(above, t)}</div>` : ''}<div class="bt" style="font-size:${fit([[big]], 9, 1.9, .52)}cqw;opacity:${n3(k)}"><b style="transform:translateY(${n3(press * .1)}em)">${tx(big)}</b><svg viewBox="0 0 25 35" style="transform:translate(${n3((1 - k) * .9)}em,${n3((1 - k) * .7)}em) scale(${n3(1 - press * .12)})"><path d="M0 0L0 29L7.6 22L12.6 33.5L18.6 30.9L13.6 19.8L23.6 19.2Z" fill="#fff" stroke="var(--c-dark)" stroke-width="2.6" stroke-linejoin="round"/></svg></div>${low.length ? `<div class="sm">${line(low, t)}</div>` : ''}`; }}),
  own({id: 'slider', name: 'Slider', group: {maxWords: 6, maxChars: 32},
    css: `&{${BOX};color:var(--c-dark);font-weight:800;line-height:1.14}& .cd{display:inline-block;padding:.46em .74em .62em;border-radius:.74em;background:var(--c-light)}& .sl{position:relative;display:block;height:.18em;margin-top:.38em;border-radius:.1em;background:var(--c-bone)}
      & .sl i{position:absolute;left:0;top:0;bottom:0;border-radius:.1em;background:var(--c-tag)}& .sl u{position:absolute;top:50%;width:.52em;height:.52em;margin:-.26em 0 0 -.26em;border-radius:50%;background:var(--c-second);border:.09em solid var(--c-dark);box-sizing:border-box}`,
    render: (p, t) => { const list = rows(p.words, 16), q = n3(100 * said(p.words, t));
      return `<div style="font-size:${fit(list, 7.2, 1.6, .5)}cqw"><span class="cd" style="opacity:${n3(run(p.start, t, .2))}">${list.map(row => line(row, t, .4)).join('<br>')}<span class="sl"><i style="width:${q}%"></i><u style="left:${q}%"></u></span></span></div>`; }}),
  // ---------- cutout ----------
  own({id: 'clippings', name: 'Clippings', group: {maxWords: 5, maxChars: 28},
    css: `&{${BOX};line-height:1}& .lay{display:inline-block;vertical-align:middle;filter:drop-shadow(.05em .09em 0 rgba(8,6,16,.28))}& .rim{display:inline-block;padding:.1em;background:#fff}& .torn{display:inline-block;padding:.4em .56em .46em}& .a{font-weight:700}& .b{font-weight:800;font-size:1.14em}& .in .lay+.lay{margin-left:-.14em}
      & .two{display:inline-block}& .two .lay{display:block;width:max-content}& .two .lay+.lay{margin:-.14em 0 0 auto}`,
    render: (p, t) => {
      const [a, b] = p.words.length > 1 ? rows(p.words, 0) : [[], p.words], one = size(p.words) <= 12, z = one ? fit([p.words], 7.2, 2.8, .52) : fit([a, b], 7.4, 2.4, .55);
      return `<div class="${one ? 'in' : 'two'}" style="font-size:${z}cqw">${a.length ? lay(p.start, t, -4, `<span class="a">${strip(p, 1, 'dark', line(a, t, .35))}</span>`) : ''}${lay(b[0].start, t, 3, `<span class="b">${strip(p, 2, 'second', line(b, t, .35))}</span>`)}</div>`;
    }}),
  own({id: 'pen', name: 'Pen', group: {maxWords: 4, maxChars: 22},
    css: `&{${BOX};color:var(--c-light);line-height:1.06}& .sm{font-weight:700;font-size:7cqw;${EDGE}}& .k{position:relative;display:inline-block;margin:.12em .4em .2em;font-weight:800;${EDGE}}& .k svg{position:absolute;left:-.54em;top:-.34em;overflow:visible}& .k path{fill:none;stroke-linecap:round;stroke-dasharray:1 1.2}`,
    render: (p, t) => { const {big, above, below, after} = around(p), k = run(big.start, t, .22), loop = ease(clamp((t - big.start - .1) / .42)), low = below.length ? below : after, wide = [...bare(big.text)].length * .5 + 1.06;
      const x = v => n3(v * wide * 100), d = `M${x(.93)} 34C${x(.82)} 4 ${x(.1)} 0 ${x(.05)} 62C${x(.01)} 128 ${x(.94)} 142 ${x(.98)} 72C${x(1)} 26 ${x(.68)} 6 ${x(.38)} 14`;
      return `${above.length ? `<div class="sm">${line(above, t)}</div>` : ''}<div class="k" style="font-size:${fit([[big]], 11, 1.2, .5)}cqw"><span style="opacity:${n3(k)}">${tx(big)}</span>${loop > 0 ? `<svg viewBox="0 0 ${n3(wide * 100)} 130" preserveAspectRatio="none" style="width:${n3(wide)}em;height:1.72em">${[['dark', 17], ['spark', 8]].map(([c, w]) => `<path d="${d}" pathLength="1" stroke="var(--c-${c})" stroke-width="${w}" stroke-dashoffset="${n3(1 - loop)}"/>`).join('')}</svg>` : ''}</div>${low.length ? `<div class="sm">${line(low, t)}</div>` : ''}`; }}),
  own({id: 'highlighter', name: 'Highlighter', group: {maxWords: 6, maxChars: 32},
    css: `&{${BOX};color:var(--c-dark);line-height:1.3;font-weight:700}& .lay{display:inline-block;filter:drop-shadow(.05em .09em 0 rgba(8,6,16,.28))}& .pp{display:inline-block;padding:.4em .74em .48em;background:var(--c-light)}& .k{position:relative;display:inline-block;font-weight:800}& .k b{position:relative;font-weight:800}
      & .k i{position:absolute;left:-.12em;right:-.12em;top:.14em;bottom:.08em;background:var(--c-second);clip-path:polygon(1% 14%,100% 0,98% 88%,0 100%);transform-origin:left}`,
    render: (p, t) => { const list = rows(p.words, 16), big = main(p);
      return `<div style="font-size:${fit(list, 7.4, 1.7)}cqw">${lay(p.start, t, -2, `<span class="pp" style="${torn(seed(p), 4)}">${list.map(row => row.map(w => w === big ? `<span class="k"><i style="transform:scaleX(${n3(run(w.start + .06, t, .32))})"></i><b style="opacity:${n3(.35 + .65 * run(w.start, t, .2))}${run(w.start, t, .32) > .5 ? ';color:var(--c-onSecond)' : ''}">${tx(w)}</b></span>` : soft(w, t, .35)).join(' ')).join('<br>')}</span>`)}</div>`; }}),
  own({id: 'die-cut', name: 'Die-cut', group: {maxWords: 2, maxChars: 11},
    css: `&{${BOX};line-height:1.1;font-weight:900;color:var(--c-tag)}& .lay{display:inline-block;padding:.1em .14em;filter:drop-shadow(.03em .07em 0 rgba(8,6,16,.32))}& .w{display:inline-block;paint-order:stroke fill;-webkit-text-stroke:.3em var(--c-light);stroke-linejoin:round}`,
    render: (p, t) => `<div style="font-size:${fit([p.words], 12.6, .6, .52)}cqw">${lay(p.start, t, -5, `<span class="w">${p.words.map(w => `<span style="opacity:${n3(run(w.start, t, .16))}">${tx(w)}</span>`).join(' ')}</span>`)}</div>`}),
];

// ---------------------------------------------------------------- before the four looks
/** The studio's caption cards play these styles over the sample footage, a dark picture. */
export const sampleTone = 'dark';

const fx = n => n.toFixed(3);
const up = (w, t, len = .2) => 1 - Math.pow(1 - clamp((t - w.start) / len), 3);
const SOLID = '--hl:#824cff;--hlb:#824cff;--hlc:#824cff;';
const INK = {dark: {plain: '#b9b9be', bold: '#ffffff', serif: '#e9e9ec', hl: SOLID, hlInk: '#ffffff'}, light: {plain: '#6b6b70', bold: '#111113', serif: '#2c2c30', hl: SOLID, hlInk: '#ffffff'},
  charcoal: {plain: 'rgba(250,249,245,.62)', bold: '#faf9f5', serif: '#d97757', hl: '--hl:#d97757;--hlb:#d97757;--hlc:#ffffff;'},
  sky: {plain: 'rgba(16,19,42,.6)', bold: '#10132a', serif: '#c4461c', hl: '--hl:rgba(255,255,255,.9);--hlb:#ffffff;--hlc:#e0652f;'},
  clay: {plain: 'rgba(20,20,19,.62)', bold: '#141413', serif: '#ffffff', glow: 'text-shadow:none;', hl: '--hl:rgba(255,255,255,.85);--hlb:#ffffff;--hlc:#141413;'},
  claude: {plain: '#6b6a64', bold: '#141413', serif: '#c6523a', hl: '--hl:rgba(217,119,87,.32);--hlb:rgba(198,82,58,.75);--hlc:#c6523a;'},
  uv: {plain: '#cbbcff', bold: '#ffffff', serif: '#ff8be6', glow: 'text-shadow:none;', hl: '--hl:rgba(255,61,190,.5);--hlb:rgba(255,130,225,.95);--hlc:#ff6be0;'}};

function word(w, t, i, active) {
  if (t < w.start - .02) return '';
  const q = up(w, t), tone = INK[INK[w.tone] ? w.tone : 'light'], lvl = w.emph ?? 0;
  const st = `opacity:${fx(Math.min(1, q * 1.6))};filter:blur(${fx((1 - q) * .14)}em);transform:translateY(${fx((1 - q) * .18)}em);${tone.glow ?? ''}${tone.hl ?? ''}`;
  const text = esc(bare(w.text));
  if (lvl === 3) {
    const hi = clamp((t - w.start) / .18);
    return `<span class="w hl" style="${st}"><em style="transform:scaleX(${fx(.2 + .8 * hi)});opacity:${fx(hi)}"></em><b style="color:${tone.hlInk ?? tone.bold}">${text}</b>${active ? '<u></u>' : ''}</span>`;
  }
  if (lvl === 2) return `<span class="w sf" style="${st};color:${tone.serif}">${text}</span>`;
  if (lvl === 1) return `<span class="w bd" style="${st};color:${tone.bold}">${text}</span>`;
  return `<span class="w" style="${st};color:${tone.plain}">${text}</span>`;
}

export const styles = [
  ...LOOKS,
  {
    id: 'top-line', name: 'Top line', font: 'Akt',
    description: 'The theme default: one sentence of narration at the top (one or two balanced lines), revealed word by word out of a soft blur; key words bold (level 1), an upright Redaction serif (level 2) or white on a solid blue highlight with a cursor bar (level 3). Dark ink on light shots (tone "light").',
    group: {maxWords: 11, maxChars: 52, pause: .45},
    css: `.cap-top-line{top:13.6%;bottom:auto;transform:none;font:500 4.6cqw/1.3 Akt;letter-spacing:-.015em;white-space:normal;text-wrap:balance}
          .cap-top-line .w{display:inline-block;position:relative;margin:0 .02em}
          .cap-top-line .bd{font-weight:700}
          .cap-top-line .sf{font:700 1.18em/1 Redaction;letter-spacing:0}
          .cap-top-line .hl{padding:0 .14em}
          .cap-top-line .hl em{position:absolute;inset:-.02em 0 -.04em;background:var(--hl,#824cff);border:.12cqw solid var(--hlb,#824cff);box-shadow:none;border-radius:.16em;transform-origin:0 50%}
          .cap-top-line .hl b{position:relative;font-weight:700}
          .cap-top-line .hl u{position:absolute;right:-.06em;top:-.08em;bottom:-.1em;width:.25cqw;background:var(--hlc,#824cff)}`,
    render: (p, t) => {
      let active = -1; p.words.forEach((w, i) => { if (t >= w.start) active = i; });
      return p.words.map((w, i) => word(w, t, i, i === active)).filter(Boolean).join(' ');
    },
  },

  {
    id: 'blue-chip', name: 'Blue chip', font: 'Firjar',
    description: 'Words in sentence case (ink on the paper stage, white over dark pictures); the spoken word jumps onto a solid blue rounded chip, like the theme\'s chips. Clean over most footage.',
    group: {maxWords: 4, maxChars: 22},
    css: `.cap-blue-chip{bottom:18%;left:13%;right:13%;font:700 7cqw/1.36 Firjar;letter-spacing:-.01em}
          .cap-blue-chip span.on{color:#fff}
          .cap-blue-chip span{display:inline-block;position:relative;padding:0 .16em}
          .cap-blue-chip span.on::before{content:"";position:absolute;inset:.02em -.02em -.02em;background:${BLUE};border-radius:.3em;z-index:-1;transform:scale(var(--q,1))}`,
    render: (p, t) => `<div style="color:${tint(p)}">${eachWord(p, t, (w, i, on) => on ? `<span class="on" style="--q:${back(since(w, t, .2)).toFixed(3)}">${esc(bare(w.text))}</span>` : `<span>${esc(bare(w.text))}</span>`)}</div>`,
  },
  {
    id: 'pill', name: 'White pill', font: 'Miranda Sans',
    description: 'The phrase in ink on one fully rounded white pill; words still to come wait in grey and the spoken word turns blue. Readable on any picture.',
    group: {maxWords: 4, maxChars: 22},
    css: `.cap-pill{bottom:18%;left:13%;right:13%;font:700 5.8cqw/1.3 "Miranda Sans";color:${INKC};letter-spacing:-.005em}
          .cap-pill p{display:inline-block;margin:0;background:#fff;border:.22cqw solid ${LINE};border-radius:999px;padding:.34em .9em .4em;max-width:100%}
          .cap-pill i{font-style:normal;color:#a9a8a3} .cap-pill b{font-weight:700;color:${BLUE}}`,
    render: (p, t) => `<p>${eachWord(p, t, (w, i, on, spoken) => on ? `<b>${esc(w.text)}</b>` : spoken ? esc(w.text) : `<i>${esc(w.text)}</i>`)}</p>`,
  },
  {
    id: 'underline', name: 'Underline', font: 'Xmind',
    description: 'Calm words centred low, ink on paper or white over dark pictures; a thick rounded blue line grows under each word as it is spoken. For talking-head and calmer videos.',
    group: {maxWords: 5, maxChars: 28},
    css: `.cap-underline{bottom:18%;left:8%;right:12%;font:600 6.4cqw/1.42 Xmind;letter-spacing:-.01em}
          .cap-underline span{display:inline-block;position:relative}
          .cap-underline span::after{content:"";position:absolute;left:0;right:0;bottom:-.06em;height:.13em;border-radius:.1em;background:${BLUE};transform:scaleX(var(--q,0));transform-origin:0 50%}`,
    render: (p, t) => `<div style="color:${tint(p)}">${eachWord(p, t, (w, i, on) => `<span style="--q:${on ? ease(since(w, t, .22)).toFixed(3) : 0}">${esc(w.text)}</span>`)}</div>`,
  },
  {
    id: 'chat-bubble', name: 'Chat bubble', font: 'Finlandica Headline',
    description: 'The line arrives as a message: a white chat bubble low on the left fills word by word, with three blue typing dots while it waits for the next word. For story and reply videos.',
    group: {maxWords: 7, maxChars: 34},
    css: `.cap-chat-bubble{bottom:17.6%;left:6.5%;right:16%;text-align:left;font:600 5.6cqw/1.3 "Finlandica Headline";color:${INKC}}
          .cap-chat-bubble p{display:inline-block;position:relative;margin:0;background:#fff;border:.22cqw solid ${LINE};border-radius:.9em .9em .9em .22em;padding:.46em .72em .5em;max-width:100%}
          .cap-chat-bubble s{display:inline-flex;gap:.16em;margin-left:.24em;vertical-align:.1em;text-decoration:none}
          .cap-chat-bubble s i{width:.22em;height:.22em;border-radius:50%;background:${BLUE}}`,
    render: (p, t) => {
      const words = eachWord(p, t, (w, i, on, spoken) => spoken ? esc(w.text) : '').trim().replace(/\s+/g, ' ');
      const next = p.words.find(w => w.start > t), wait = next && words && t > (p.words[activeIndex(p, t)]?.end ?? t) + .05;
      const dots = wait ? `<s>${[0, 1, 2].map(k => `<i style="opacity:${(.35 + .65 * (Math.floor(t * 6) % 3 === k)).toFixed(2)}"></i>`).join('')}</s>` : '';
      return words ? `<p>${words}${dots}</p>` : '';
    },
  },
  {
    id: 'search-bar', name: 'Search bar', font: 'SUSE Mono',
    description: 'Typed letter by letter into a white rounded search bar at the top, behind a blue search button, with a blue caret. For how-to, tools and "I asked AI" videos.',
    group: {maxWords: 5, maxChars: 24, pause: .45},
    css: `.cap-search-bar{top:12.8%;bottom:auto;left:6.5%;right:6.5%;transform:none;text-align:left;font:500 4.4cqw/1.36 "SUSE Mono";color:${INKC}}
          .cap-search-bar p{display:flex;align-items:center;gap:.6em;margin:0;background:#fff;border:.22cqw solid ${LINE};border-radius:999px;padding:.4em .5em .4em .9em}
          .cap-search-bar span{flex:1;min-width:0}
          .cap-search-bar u{display:inline-block;width:.12em;height:1.1em;background:${BLUE};vertical-align:-.2em;margin-left:.04em;text-decoration:none}
          .cap-search-bar b{flex:none;display:grid;place-items:center;width:2.1em;height:2.1em;border-radius:50%;background:${BLUE}}
          .cap-search-bar b svg{width:1em;height:1em}`,
    render: (p, t) => {
      const active = activeIndex(p, t);
      const typed = p.words.slice(0, active + 1).map((w, i) => {
        const len = [...w.text].length, d = Math.max(.08, Math.min(.35, (w.end ?? w.start + .3) - w.start));
        return esc([...w.text].slice(0, i < active ? len : Math.ceil(len * clamp((t - w.start) / d))).join(''));
      }).join(' ');
      const icon = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>';
      return `<p><span>${typed}${Math.floor(t * 2.4) % 2 ? '' : '<u></u>'}</span><b>${icon}</b></p>`;
    },
  },
  {
    id: 'serif-quote', name: 'Serif quote', font: 'Libre Caslon Condensed',
    description: 'A quotation at the top, flush left in a condensed serif behind a round blue quote mark; words rise in as they are said and key words go bold. For opinions, reviews and testimonials.',
    group: {maxWords: 8, maxChars: 40, pause: .45},
    css: `.cap-serif-quote{top:12.4%;bottom:auto;left:6.5%;right:8%;transform:none;text-align:left;font:500 8cqw/1.08 "Libre Caslon Condensed";letter-spacing:-.005em}
          .cap-serif-quote .qm{display:inline-grid;place-items:center;width:.86em;height:.86em;margin:0 .22em 0 0;border-radius:50%;background:${BLUE};vertical-align:-.1em}
          .cap-serif-quote .qm svg{width:.44em;height:.44em}
          .cap-serif-quote span{display:inline-block} .cap-serif-quote span.k{font-weight:700}`,
    render: (p, t) => {
      const words = eachWord(p, t, (w, i, on, spoken) => {
        if (!spoken) return '';
        const q = since(w, t, .24);
        return `<span class="${key(w) ? 'k' : ''}" style="opacity:${Math.min(1, q * 2).toFixed(3)};transform:translateY(${((1 - ease(q)) * .28).toFixed(3)}em)">${esc(bare(w.text))}</span>`;
      });
      const mark = '<span class="qm"><svg viewBox="0 0 24 20" fill="#fff"><path d="M0 20V11C0 4.6 3.4.9 9.6 0l1 3.2C7.3 4.2 5.8 6.3 5.6 9.4H10V20zm13.6 0V11c0-6.4 3.4-10.1 9.6-11l1 3.2c-3.3 1-4.8 3.1-5 6.2h4.4V20z"/></svg></span>';
      return `<div style="color:${tint(p)}">${mark}${words}</div>`;
    },
  },
  {
    id: 'word-card', name: 'Word card', font: 'Akt',
    description: 'One word at a time on a rounded white card that pops up with a slight overshoot; key words land on a blue card instead. For fast, punchy lines.',
    group: {maxWords: 1, maxChars: 12},
    css: `.cap-word-card{bottom:19%;left:6%;right:12%;font:800 10cqw/1 Akt;color:${INKC};letter-spacing:-.02em}
          .cap-word-card b{display:inline-block;font-weight:800;background:#fff;border:.22cqw solid ${LINE};border-radius:.26em;padding:.16em .36em .2em}
          .cap-word-card b.k{background:${BLUE};border-color:${BLUE};color:#fff}`,
    render: (p, t) => {
      const w = p.words[Math.max(0, activeIndex(p, t))], q = since(w, t, .22), size = Math.min(1, Math.max(.36, 7 / Math.max(1, bare(w.text).length)));
      return `<b class="${key(w) ? 'k' : ''}" style="font-size:${size.toFixed(3)}em;opacity:${Math.min(1, q * 3).toFixed(3)};transform:translateY(${((1 - ease(q)) * .3).toFixed(3)}em) scale(${(.86 + .14 * back(q)).toFixed(3)})">${esc(bare(w.text))}</b>`;
    },
  },
  {
    id: 'marker', name: 'Key marker', font: 'Akt',
    description: 'Bold words build up low on screen (ink on paper, white over dark pictures); only the key words (emphasis) get a blue marker swept behind them. Keeps the eye on what matters.',
    group: {maxWords: 5, maxChars: 26},
    css: `.cap-marker{bottom:18%;left:7%;right:13%;font:800 7cqw/1.36 Akt;letter-spacing:-.02em}
          .cap-marker span.k{color:#fff}
          .cap-marker span{display:inline-block;position:relative;padding:0 .08em}
          .cap-marker span.k::before{content:"";position:absolute;inset:.08em -.06em .02em;background:${BLUE};border-radius:.2em;z-index:-1;transform:scaleX(var(--q,1));transform-origin:0 50%}`,
    render: (p, t) => `<div style="color:${tint(p)}">${eachWord(p, t, (w, i, on, spoken) => {
      if (!spoken) return '';
      const q = since(w, t, .16);
      return `<span class="${key(w) ? 'k' : ''}" style="opacity:${Math.min(1, q * 2.5).toFixed(3)};--q:${ease(since(w, t, .26)).toFixed(3)}">${esc(bare(w.text))}</span>`;
    })}</div>`,
  },
];
