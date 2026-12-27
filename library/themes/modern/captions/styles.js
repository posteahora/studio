// Cutline's caption styles. See /library/_shared/captions.js for the engine.
// Each style is a pure function of (phrase, time).
//
// The theme's language is the slanted cut: leaning plates, a slanted edge that opens a plate, a word sliced in two. The
// styles above the line "Before the cut" are drawn in the colours of the video (var(--c-main) and the other shades of
// library/_shared/palette.js), led by Sofia Sans Extra Condensed. They follow the rules of the shared family
// (library/_shared/captions/styles.js): two rows at most, one soft move per word, one accent, inside x 120 to 853.
// A style of plain letters asks for a dark shade over a busy picture (`shade`).
//
// Those below it are the theme's first captions, kept for the storyboards that name them. They sit lower: two lines above
// y 1650 of 1920, wrapped inside x 135-945, and below y 1470, clear of a title card.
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

// ---------------------------------------------------------------- the cut
const CUT = {settles: true, overClip: true, palette: {main: '#FFFFFF', dark: '#111111', light: '#FFFFFF', second: '#C9CCD1'}};      // the theme's default set
const LEFT = 'bottom:31.5%;left:11.5%;right:21%;text-align:left;white-space:nowrap', ROOM = 66;      // cqw between the edges
const HEAD = '"Sofia Sans Extra Condensed"', RU = 'font-feature-settings:"ss01"', CAPS = 'text-transform:uppercase;word-spacing:.07em', ADV = .415;      // ADV: the width of a capital of it, in em. RU: Sofia Sans writes Cyrillic the Bulgarian way unless asked for the Russian letters
const tx = w => esc(bare(w.text)), emph = w => (w.emph ?? 0) >= 1;
const size = list => list.reduce((n, w) => n + [...bare(w.text)].length + 1, -1);
const longest = list => list.reduce((a, b) => [...bare(b.text)].length > [...bare(a.text)].length ? b : a);
const ease = x => 1 - Math.pow(1 - clamp(x), 3);
/** How far something that starts at second `at` has got at `t`: 0 to 1 over `len` seconds. */
const run = (at, t, len = .3) => ease((t - at + .05) / len);
const n3 = x => Number(x).toFixed(3);
/** A word on its way in; `from`: how much of it shows before it is said (on a plate, where an empty place would look like a mistake). */
const soft = (w, t, from = 0) => `<span style="opacity:${n3(from + (1 - from) * run(w.start, t, .22))}">${tx(w)}</span>`;
/** The words in one row, or in the two rows closest in length when they are more than `most` letters. */
function rows({words}, most) {
  if (words.length < 2 || size(words) <= most) return [words];
  let at = 1; for (let i = 2; i < words.length; i++) if (Math.abs(size(words.slice(0, i)) - size(words.slice(i))) < Math.abs(size(words.slice(0, at)) - size(words.slice(at)))) at = i;
  return [words.slice(0, at), words.slice(at)];
}
/** Font size in cqw: `most`, or less for a long row, `pad` em of it being the plate's own edges. */
const fit = (list, most, pad = 0, adv = ADV) => Math.min(most, ROOM / (Math.max(...list.map(size)) * adv + pad)).toFixed(2);
/** The part of a leaning plate between `a` and `b` (0 to 1 of its width), its edges leaning by `lean`. */
const slab = (a, b, lean = '.26em') => { const x = k => `calc(${n3(k)}*(100% - ${lean}))`, top = k => `calc(${lean} + ${n3(k)}*(100% - ${lean}))`; return `clip-path:polygon(${top(a)} 0,${top(b)} 0,${x(b)} 100%,${x(a)} 100%)`; };
/** From `one` to `two` of the video's shades, by `k`. */
const mix = (one, two, k) => `color-mix(in srgb,var(--c-${two}) ${(k * 100).toFixed(0)}%,var(--c-${one}))`;
/** How much word `i` is the one being said: rises as it starts, falls as the next one does. */
const lit = (p, i, t) => run(p.words[i].start, t, .16) * (p.words[i + 1] ? 1 - run(p.words[i + 1].start, t, .16) : 1);

export const styles = [
  {
    ...CUT, id: 'bright-line', name: 'Bright line', font: 'Sofia Sans', shade: true,
    description: 'Plain sentence-case text on the left; words brighten as they are said and the one being said takes the video\'s colour. For ordinary speech and long stories.',
    group: {maxWords: 6, maxChars: 30},
    css: `.cap-bright-line{${LEFT};font:800 8.6cqw/1.14 "Sofia Sans";${RU};letter-spacing:-.01em;color:var(--c-light)}`,
    render: (p, t) => { const list = rows(p, 15); let i = 0; return `<div style="font-size:${fit(list, 8.6, 0, .53)}cqw">${list.map(row => row.map(w => { const at = i++; return `<span style="opacity:${n3(.55 + .45 * run(w.start, t, .2))};color:${mix('light', 'mark', emph(w) ? run(w.start, t, .16) : lit(p, at, t))}">${tx(w)}</span>`; }).join(' ')).join('<br>')}</div>`; },
  },
  {
    ...CUT, id: 'thin-bold', name: 'Thin and bold', font: 'Sofia Sans', shade: true,
    description: 'A thin line and a bold one under it in the video\'s colour, both on the left. The bold line holds the word with emphasis, else it is the second one. Beauty, travel, personal stories.',
    group: {maxWords: 5, maxChars: 26},
    css: `.cap-thin-bold{${LEFT};${RU};color:var(--c-light);font-family:"Sofia Sans"}
          .cap-thin-bold .thin{font-weight:300;font-size:8.3cqw;line-height:1.04}
          .cap-thin-bold .bold{font-weight:900;line-height:1.02;letter-spacing:-.025em;color:var(--c-mark)}`,
    render: (p, t) => {
      const list = rows(p, 9), big = Math.max(list.findIndex(row => row.some(emph)), list.some(row => row.some(emph)) ? 0 : list.length - 1);
      return list.map((row, r) => r === big ? `<div class="bold" style="font-size:${fit([row], 11.7, 0, .53)}cqw">${row.map(w => { const k = run(w.start, t, .34); return `<span style="display:inline-block;opacity:${n3(k)};transform:translateY(${n3((1 - k) * .3)}em)">${tx(w)}</span>`; }).join(' ')}</div>` : `<div class="thin">${row.map(w => soft(w, t)).join(' ')}</div>`).join(' ');
    },
  },
  {
    ...CUT, id: 'slanted-edge', name: 'Slanted edge', font: 'Sofia Sans', backed: true,
    description: 'A dark leaning plate with a slanted edge in the video\'s colour: the edge arrives first and opens the plate. Business and news, or any busy picture.',
    group: {maxWords: 6, maxChars: 30},
    css: `.cap-slanted-edge{${LEFT};font:700 6.9cqw/1.2 "Sofia Sans";${RU};color:var(--c-light)}
          .cap-slanted-edge div{position:relative;display:inline-block}
          .cap-slanted-edge s{position:absolute;left:0;top:0;bottom:0;width:1.2em;background:var(--c-mark)}
          .cap-slanted-edge p{margin:0 0 0 .76em;padding:.48em 1.28em .52em 1.04em;background:var(--c-dark)}`,
    render: (p, t) => { const list = rows(p, 13), edge = run(p.start, t, .22), open = run(p.start + .1, t, .34); return `<div style="font-size:${fit(list, 6.9, 3, .51)}cqw"><s style="${slab(0, edge, '.64em')}"></s><p style="${slab(0, open, '.64em')}">${list.map(row => row.map(w => `<span style="opacity:${n3(.45 + .55 * run(w.start, t, .18))}${emph(w) ? ';color:var(--c-mark)' : ''}">${tx(w)}</span>`).join(' ')).join('<br>')}</p></div>`; },
  },
  {
    ...CUT, id: 'two-plates', name: 'Two plates', font: 'Sofia Sans Extra Condensed', backed: true,
    description: 'The phrase in capitals on two leaning plates, one in the video\'s colour and one dark, each opening from left to right. The theme\'s main captions: any topic, any picture.',
    group: {maxWords: 5, maxChars: 28},
    css: `.cap-two-plates{${LEFT};font:900 9.4cqw/.92 ${HEAD};${CAPS};${RU}}
          .cap-two-plates span.pl{display:block;width:max-content;padding:.16em .42em .12em}
          .cap-two-plates span.pl+span.pl{margin:.12em 0 0 .4em}`,
    render: (p, t) => {
      const list = rows(p, 14), main = Math.max(0, list.findIndex(row => row.some(emph)));
      return `<div style="font-size:${fit(list, 9.4, 1.3)}cqw">${list.map((row, r) => `<span class="pl" style="${r === main ? 'background:var(--c-main);color:var(--c-onMain)' : 'background:var(--c-button);color:var(--c-onButton)'};${slab(0, run(row[0].start, t, .34))}">${row.map(w => soft(w, t, .38)).join(' ')}</span>`).join(' ')}</div>`;
    },
  },
  {
    ...CUT, id: 'live-word', name: 'Live word', font: 'Sofia Sans Extra Condensed', backed: true,
    description: 'Capitals on dark leaning bars; a plate in the video\'s colour moves to the word being said. Fast speech and tips.',
    group: {maxWords: 5, maxChars: 28},
    css: `.cap-live-word{${LEFT};font:900 10cqw/.92 ${HEAD};${CAPS};${RU};word-spacing:.16em;color:var(--c-light)}
          .cap-live-word p{display:block;width:max-content;margin:0;padding:.28em .55em .17em .53em;background:var(--c-dark)}
          .cap-live-word b{position:relative;display:inline-block;font-weight:inherit}
          .cap-live-word i{position:absolute;left:-.24em;top:-.17em;bottom:-.1em;padding:.17em .24em .1em;font-style:normal;background:var(--c-mark);color:var(--c-onMark)}`,
    render: (p, t) => {
      const list = rows(p, 14), open = run(p.start, t, .26);
      return `<div style="font-size:${fit(list, 10, 1.6)}cqw">${list.map(row => `<p style="${slab(0, open, '.3em')}">${row.map(w => {
        const next = p.words[p.words.indexOf(w) + 1], a = next ? run(next.start, t, .16) : 0, b = run(w.start, t, .16);
        return `<b>${tx(w)}${b > 0 && a < 1 ? `<i aria-hidden="true" style="${slab(a, b, '.2em')}">${tx(w)}</i>` : ''}</b>`;
      }).join(' ')}</p>`).join(' ')}</div>`;
    },
  },
  {
    ...CUT, id: 'colour-chase', name: 'Colour chase', font: 'Sofia Sans Extra Condensed', backed: true,
    description: 'Capitals on dark leaning bars that fill with the video\'s colour as the voice goes, behind a slanted edge. Teaching and explanations.',
    group: {maxWords: 5, maxChars: 28},
    css: `.cap-colour-chase{${LEFT};font:900 9.7cqw/.92 ${HEAD};${CAPS};${RU};color:var(--c-light)}
          .cap-colour-chase div{position:relative;display:block;width:max-content}
          .cap-colour-chase div+div{margin-top:.11em}
          .cap-colour-chase p{margin:0;padding:.18em .42em .13em;background:var(--c-dark)}
          .cap-colour-chase i{position:absolute;inset:0;padding:.18em .42em .13em;font-style:normal;background:var(--c-mark);color:var(--c-onMark)}`,
    render: (p, t) => {
      const list = rows(p, 14), open = run(p.start, t, .26);
      return `<section style="font-size:${fit(list, 9.7, 1.3)}cqw">${list.map(row => {
        const all = size(row), text = row.map(tx).join(' ');
        const said = row.reduce((n, w) => n + ([...bare(w.text)].length + 1) * clamp((t - w.start) / Math.max(.08, w.end - w.start)), 0), k = Math.min(1, said / all);
        return `<div style="${slab(0, open, '.3em')}"><p>${text}</p>${k > 0 ? `<i aria-hidden="true" style="${slab(0, k, '.3em')}">${text}</i>` : ''}</div>`;
      }).join(' ')}</section>`;
    },
  },
  {
    ...CUT, id: 'slanted-line', name: 'Slanted line', font: 'Sofia Sans Extra Condensed', shade: true,
    description: 'Capitals without a plate; a slanted line in the video\'s colour is drawn under the words with emphasis, else under the longest one. A phrase with one thought that matters.',
    group: {maxWords: 5, maxChars: 28},
    css: `.cap-slanted-line{${LEFT};font:900 10.6cqw/1.12 ${HEAD};${CAPS};${RU};color:var(--c-light)}
          .cap-slanted-line u{position:relative;display:inline-block;text-decoration:none}
          .cap-slanted-line s{position:absolute;left:-.08em;right:-.13em;bottom:-.02em;height:.2em;background:var(--c-mark)}
          .cap-slanted-line b{position:relative;font-weight:inherit}`,
    render: (p, t) => {
      const list = rows(p, 14), key = p.words.some(emph) ? emph : (w => w === longest(p.words));
      return `<div style="font-size:${fit(list, 10.6)}cqw">${list.map(row => {
        const from = row.findIndex(key), to = row.findLastIndex(key), out = row.map(w => soft(w, t));
        if (from < 0) return out.join(' ');
        return [...out.slice(0, from), `<u><s style="${slab(0, run(row[from].start + .1, t, .4), '.17em')}"></s><b>${out.slice(from, to + 1).join(' ')}</b></u>`, ...out.slice(to + 1)].join(' ');
      }).join('<br>')}</div>`;
    },
  },
  {
    ...CUT, id: 'label', name: 'Label', font: 'Sofia Sans', backed: true, sampleLabel: 'Paso 1',
    description: 'A light plate with a slanted end and a small label over it that stays while the text changes: "label" on the caption-track entry ("Step 1"). Steps, lists, question and answer. Without a label, the plate alone.',
    group: {maxWords: 6, maxChars: 30},
    css: `.cap-label{${LEFT};font:800 6.9cqw/1.14 "Sofia Sans";${RU};letter-spacing:-.01em;color:var(--c-dark)}
          .cap-label s{display:block;width:max-content;text-decoration:none;font-size:4.2cqw;line-height:1;letter-spacing:0;padding:.53em 1.33em .53em .93em;background:var(--c-tag);color:var(--c-onTag);clip-path:polygon(0 0,100% 0,calc(100% - .6em) 100%,0 100%)}
          .cap-label p{display:block;width:max-content;margin:0;padding:.44em 1.12em .48em .56em;background:var(--c-light)}`,
    render: (p, t) => {
      const list = rows(p, 14), open = ease((t - p.start) / .3 + .35), {label} = p.words[0], w = `calc(.64em + ${n3(open)}*(100% - .64em))`;
      return `${label ? `<s data-label>${esc(label)}</s>` : ''}<p style="font-size:${fit(list, 6.9, 1.7, .55)}cqw;clip-path:polygon(0 0,${w} 0,calc(${w} - .64em) 100%,0 100%)">${list.map(row => row.map(w => `<span style="opacity:${n3(.4 + .6 * run(w.start, t, .18))}">${tx(w)}</span>`).join(' ')).join('<br>')}</p>`;
    },
  },
  {
    ...CUT, id: 'cut-word', name: 'Cut word', font: 'Sofia Sans Extra Condensed', shade: true,
    description: 'The words before the key one on a small dark plate, and from it on very large: it lands whole, then a slanted cut goes through it and the halves slide apart. For the hook and the main point, a few words at a time.',
    group: {maxWords: 4, maxChars: 24},
    css: `.cap-cut-word{${LEFT};font:900 15cqw/.86 ${HEAD};${CAPS};${RU}}
          .cap-cut-word s{display:block;width:max-content;text-decoration:none;font-size:7.2cqw;line-height:.92;padding:.16em .42em .12em;background:var(--c-dark);color:var(--c-light)}
          .cap-cut-word div{position:relative;display:block;width:max-content;margin:.09em 0;color:var(--c-mark)}
          .cap-cut-word i{display:block;font-style:normal}
          .cap-cut-word i+i{position:absolute;left:0;top:0}`,
    render: (p, t) => {
      const {words} = p; let at = Math.max(0, words.findIndex(emph)); if (!words.some(emph)) at = words.indexOf(longest(words));
      while (at && at < words.length - 1 && size(words.slice(at)) > 11) at++;
      const big = at ? words.slice(at) : words.slice(0, 1), small = at ? words.slice(0, at) : words.slice(1);
      const part = small.length ? `<s style="${slab(0, run(small[0].start, t, .3))}">${small.map(w => soft(w, t, .38)).join(' ')}</s>` : '';
      const text = big.map(w => soft(w, t)).join(' '), k = run(big.at(-1).start + .25, t, .32), y = v => n3(v) + '%';
      const whole = `<div style="font-size:${fit([big], 15.5, .1, .43)}cqw">${k > 0 ? `<i style="clip-path:polygon(-10% -20%,120% -20%,120% 53%,-10% 65%)">${text}</i><i aria-hidden="true" style="transform:translateX(${n3(k * .085)}em);clip-path:polygon(-10% ${y(64.6 + 3 * k)},120% ${y(52.6 + 3 * k)},120% 130%,-10% 130%)">${text}</i>` : `<i>${text}</i>`}</div>`;
      return at ? `${part} ${whole}` : `${whole} ${part}`;
    },
  },
  {
    ...CUT, id: 'single-word', name: 'Single word', font: 'Sofia Sans Extra Condensed', backed: true,
    description: 'One word at a time on a leaning plate in the video\'s colour, with a dark plate that catches up behind it. Short lines on a beat.',
    group: {maxWords: 1, maxChars: 16},
    css: `.cap-single-word{bottom:31.5%;left:11.5%;right:21%;text-align:center;font:900 15.5cqw/.92 ${HEAD};${CAPS};${RU}}
          .cap-single-word div{position:relative;display:inline-block}
          .cap-single-word s,.cap-single-word p{clip-path:polygon(.25em 0,100% 0,calc(100% - .25em) 100%,0 100%)}
          .cap-single-word s{position:absolute;inset:0;background:var(--c-button)}
          .cap-single-word p{position:relative;margin:0;padding:.1em .36em .04em;background:var(--c-main);color:var(--c-onMain)}`,
    render: (p, t) => { const k = ease((t - p.start) / .16 + .3), late = run(p.start + .1, t, .24); return `<div style="font-size:${fit([p.words], 15.5, 1.1)}cqw;opacity:${n3(Math.min(1, k * 1.5))};transform:translateX(${n3((k - 1) * .35)}em)"><s style="transform:translate(${n3(late * .125)}em,${n3(late * .125)}em)"></s><p>${tx(p.words[0])}</p></div>`; },
  },
  {
    ...CUT, id: 'staircase', name: 'Staircase', font: 'Sofia Sans Extra Condensed', backed: true,
    description: 'Up to three words, each on its own leaning plate one step higher than the last; the last one wears the video\'s colour. Always one row. Lists of three, short claims.',
    group: {maxWords: 3, maxChars: 17},
    css: `.cap-staircase{${LEFT};font:900 10.6cqw/.92 ${HEAD};${CAPS};${RU}}
          .cap-staircase p{display:flex;align-items:flex-start;width:max-content;margin:0}
          .cap-staircase b+b{margin-left:-.12em}
          .cap-staircase b{font-weight:inherit;padding:.16em .42em .12em;clip-path:polygon(.26em 0,100% 0,calc(100% - .26em) 100%,0 100%)}`,
    render: (p, t) => {
      const n = p.words.length, look = i => i === n - 1 ? (n > 2 ? ['tag', 'onTag'] : ['main', 'onMain']) : i ? ['light', 'dark'] : ['button', 'onButton'];
      return `<p style="font-size:${fit([p.words], 10.6, .75 * n)}cqw">${p.words.map((w, i) => { const k = run(w.start, t, .26), [bg, ink] = look(i); return `<b style="background:var(--c-${bg});color:var(--c-${ink});margin-top:${n3((n - 1 - i) * .4)}em;opacity:${n3(k)};transform:translateY(${n3((1 - k) * .4)}em)">${tx(w)}</b>`; }).join(' ')}</p>`;
    },
  },
  {
    ...CUT, id: 'outline-fill', name: 'Outline', font: 'Sofia Sans Extra Condensed', shade: true,
    description: 'Outlined capitals that fill with the video\'s colour, behind a slanted edge, as each word is said. Energetic speech over a calm picture.',
    group: {maxWords: 5, maxChars: 26},
    css: `.cap-outline-fill{${LEFT};font:900 10.8cqw/1.04 ${HEAD};${CAPS};${RU};letter-spacing:.02em}
          .cap-outline-fill b{position:relative;display:inline-block;font-weight:inherit;color:transparent;-webkit-text-stroke:.04em var(--c-light)}
          .cap-outline-fill i{position:absolute;left:-.1em;top:0;padding:0 .1em;font-style:normal;color:var(--c-mark);-webkit-text-stroke:0}`,
    render: (p, t) => { const list = rows(p, 14); return `<div style="font-size:${fit(list, 10.8, 0, .44)}cqw">${list.map(row => row.map(w => { const k = run(w.start, t, .3); return `<b>${k < 1 ? tx(w) : `<span style="-webkit-text-stroke:0;color:var(--c-mark)">${tx(w)}</span>`}${k > 0 && k < 1 ? `<i aria-hidden="true" style="${slab(0, k)}">${tx(w)}</i>` : ''}</b>`; }).join(' ')).join('<br>')}</div>`; },
  },
  {
    ...CUT, id: 'tech-frame', name: 'Tech frame', font: 'Chakra Petch', backed: true,
    description: 'A dark panel with two cut corners: its thin frame is drawn round it while the letters are typed with the voice, the second line in the video\'s colour. Software, gadgets, AI.',
    group: {maxWords: 5, maxChars: 28},
    css: `.cap-tech-frame{${LEFT};font:700 6.7cqw/1.18 "Chakra Petch";color:var(--c-light)}
          .cap-tech-frame div{display:block;width:max-content;padding:.09em}
          .cap-tech-frame div,.cap-tech-frame p{clip-path:polygon(.5em 0,100% 0,100% calc(100% - .5em),calc(100% - .5em) 100%,0 100%,0 .5em)}
          .cap-tech-frame p{margin:0;padding:.5em .75em .54em .67em;background:var(--c-dark)}
          .cap-tech-frame span.row+br+span.row{color:var(--c-mark)}`,
    render: (p, t) => {
      const list = rows(p, 14), typed = w => { const ch = [...bare(w.text)], n = Math.ceil(clamp((t - w.start + .05) / Math.max(.08, (w.end - w.start) * .7)) * ch.length); return `${esc(ch.slice(0, n).join(''))}${n < ch.length ? `<span style="opacity:0">${esc(ch.slice(n).join(''))}</span>` : ''}`; };
      return `<div style="font-size:${fit(list, 6.7, 1.7, .6)}cqw;background:conic-gradient(from 225deg,var(--c-mark) ${(ease((t - p.start) / .5 + .1) * 100).toFixed(1)}%,var(--c-dark) 0)"><p>${list.map(row => `<span class="row">${row.map(typed).join(' ')}</span>`).join('<br>')}</p></div>`;
    },
  },
  {
    ...CUT, id: 'sport-lines', name: 'Sport', font: 'Barlow Condensed Italic', shade: true,
    description: 'Italic capitals: three slanted strokes fly in and bring a small line, the large one under it in the video\'s colour. Training, matches, cars.',
    group: {maxWords: 5, maxChars: 26},
    css: `.cap-sport-lines{${LEFT};font:800 9.2cqw/1 "Barlow Condensed Italic";text-transform:uppercase;color:var(--c-light)}
          .cap-sport-lines .small{display:flex;align-items:center;gap:.24em}
          .cap-sport-lines .big{width:max-content;overflow:hidden;padding:.16em .08em 0 0;margin-top:-.16em;line-height:.98;color:var(--c-mark)}
          .cap-sport-lines i{display:inline-block;width:.27em;height:.9em;margin-right:.03em;background:var(--c-mark);clip-path:polygon(66% 0,100% 0,34% 100%,0 100%)}`,
    render: (p, t) => {
      const list = rows(p, 9), big = list.at(-1), slide = (row, len) => { const k = run(row[0].start, t, len); return `opacity:${n3(k)};transform:translateX(${n3((k - 1) * .8)}em)`; };
      const strokes = [.35, .65, 1].map((o, i) => { const k = run(p.start + (2 - i) * .05, t, .26); return `<i style="opacity:${n3(o * k)};transform:translateX(${n3((1 - k) * 1.2)}em)"></i>`; }).join('');
      const words = row => row.map(w => soft(w, t)).join(' ');
      return `<div class="small">${list.length > 1 ? `<span>${strokes}</span><span style="display:inline-block;${slide(list[0], .3)}">${words(list[0])}</span>` : `<span>${strokes}</span>`}</div> <div class="big" style="font-size:${fit([big], 13, .1, .47)}cqw"><span style="display:inline-block;${slide(big, .34)}">${words(big)}</span></div>`;
    },
  },
  // ---------------------------------------------------------------- Before the cut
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
