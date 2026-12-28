// Nordic's caption styles. See /library/_shared/captions.js for the engine.
//
// Six for each look of the theme (theme.json "variants"): "line", where one hairline carries the words, and "window", where
// they stand on paper, glass or ink. They are drawn in the colours of the video (var(--c-main) and the other shades of
// library/_shared/palette.js), in Albert Sans light. The rules they share:
//   two rows at most, and the rows stand close: the step is 1.07 of the size;
//   a line or a plate fits the rows on screen now, and moves on together with the next row;
//   letters are about 85 px high on a 1080 frame, one big word at most 140;
//   words arrive softly and stay: nothing jumps, nothing blinks.
import {esc, bare, clamp} from '/library/_shared/captions.js';

const PALETTE = {main: '#1D2022', dark: '#1D2022', light: '#EFF1F1', second: '#C3CDD1'};       // the theme's default set
const SIZE = 8.2, ROOM = 72, STEP = 1.07, LONG = 15;       // the letters and the room in cqw; the row step in em; letters in a row before there are two
const tx = w => esc(bare(w.text)), size = list => list.reduce((n, w) => n + [...bare(w.text)].length + 1, -1), n3 = x => Number(x).toFixed(3);
const out = x => 1 - (1 - clamp(x)) ** 4, io = x => { x = clamp(x); return x < .5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2; }, mix = (a, b, k) => a + (b - a) * k;
/** How far something that starts at second `at` has got at `t`, landing softly over `len` seconds; `even` starts softly too. */
const run = (at, t, len = .3) => out((t - at + .05) / len), even = (at, t, len = .4) => io((t - at + .05) / len);
/** The one word a phrase is about: the storyboard's emphasis, else its longest word. */
const main = p => p.words.find(w => (w.emph ?? 0) >= 1) ?? p.words.reduce((a, b) => bare(b.text).length > bare(a.text).length ? b : a);
/** The words in one row, or in the two rows closest in length. */
function rows(words, most = LONG) {
  if (words.length < 2 || size(words) <= most) return [words];
  let at = 1; for (let i = 2; i < words.length; i++) if (Math.abs(size(words.slice(0, i)) - size(words.slice(i))) < Math.abs(size(words.slice(0, at)) - size(words.slice(at)))) at = i;
  return [words.slice(0, at), words.slice(at)];
}
/** Font size in cqw: `most`, or less for a long row; `pad` em of it are the plate's own edges. */
const fit = (list, most = SIZE, pad = 0, adv = .5) => Math.min(most, ROOM / (Math.max(...list.map(size)) * adv + pad)).toFixed(2);
const word = (w, t, from = 0) => `<span style="opacity:${n3(mix(from, 1, run(w.start, t, .28)))}">${tx(w)}</span>`;
const words = (list, t, from) => list.map(w => word(w, t, from)).join(' ');
/** How much of a row has been said, 0 to 1 of its letters; each word is reached softly. */
const said = (list, t) => { const all = size(list); let n = 0, k = 0; for (const w of list) { n += [...bare(w.text)].length; k = mix(k, n / all, run(w.start, t, .35)); n++; } return k; };
/** When the second row takes over: 0 before it, 1 once it is there. */
const turn = (list, t) => list[1] ? even(list[1][0].start - .12, t, .38) : 0;

const BOX = 'left:7%;right:auto;bottom:29.5%;text-align:left;white-space:nowrap;font-family:"Albert Sans";font-weight:300;letter-spacing:-.03em;line-height:1.07';
// White letters stand in a dusk of their own, as wide as the frame, so that it has no edge to see.
const DUSK = '&:not(:empty)::before{content:"";position:absolute;z-index:-1;inset:-11cqw -110cqw -13cqw;border-radius:0;filter:none;background:linear-gradient(transparent,color-mix(in srgb,var(--c-dark) 46%,transparent) 38%,color-mix(in srgb,var(--c-dark) 46%,transparent) 62%,transparent)}&.cap-shade::before{background:linear-gradient(transparent,color-mix(in srgb,var(--c-dark) 72%,transparent) 36%,color-mix(in srgb,var(--c-dark) 72%,transparent) 64%,transparent)}';
const PLAIN = `&{${BOX};color:#fff}${DUSK}`, ROW = '& .r{display:block;position:relative;width:max-content}';
const own = ({css, ...rest}) => ({settles: true, overClip: true, font: 'Albert Sans', palette: PALETTE, group: {maxWords: 7, maxChars: 30}, ...rest, css: css.replaceAll('&', `.cap-${rest.id}`)});

const LINE = [
  own({id: 'line-grows', name: 'The line grows', shade: true, backed: true,
    description: 'A hairline stands close under the row and grows with the voice; with the second row it sinks under it.',
    css: `${PLAIN}${ROW}& i{position:absolute;left:0;bottom:-.1em;height:max(2px,.42cqw);background:#fff}`,
    render: (p, t) => {
      const list = rows(p.words), k = turn(list, t), y = (j, d) => `transform:translateY(${n3(d * STEP)}em)`;
      const under = [`width:${n3(100 * said(list[0], t) * (1 - k))}%;${y(0, k)}`, list[1] && `width:${n3(100 * said(list[1], t))}%;${y(1, k - 1)}`];
      return `<div style="font-size:${fit(list)}cqw">${list.map((r, j) => `<span class="r">${words(r, t)}<i style="${under[j]}"></i></span>`).join('')}</div>`;
    }}),
  own({id: 'above-below', name: 'Above and below', group: {maxWords: 5, maxChars: 30}, shade: true, backed: true,
    description: 'The phrase stands small on the line and its main word comes out from under it, large. For the one word that matters.',
    css: `${PLAIN}& .s{display:block;font-weight:400;letter-spacing:-.01em;line-height:1.25}& .b{display:block;overflow:hidden;letter-spacing:-.045em;line-height:1.16}& .b span{display:inline-block}& .b small{font-size:.48em;font-weight:400;letter-spacing:-.01em}& i{display:block;height:max(2px,.42cqw);background:#fff}`,
    render: (p, t) => {
      const big = main(p), at = p.words.indexOf(big), before = p.words.slice(0, at), after = p.words.slice(at + 1), up = !before.length && after.length;
      const letters = [...bare(big.text)].length, tail = up ? 0 : size(after) + 1, z = Math.min(12.8, ROOM / (letters * .52 + tail * .26)).toFixed(2), k = run(big.start, t, .5), small = up ? after : before;
      const large = `<span class="b" style="font-size:${z}cqw"><span style="transform:translateY(${n3((up ? 1 : -1) * (1 - k))}em);opacity:${n3(clamp(k * 2))}">${tx(big)}</span>${!up && after.length ? ` <small>${words(after, t)}</small>` : ''}</span>`;
      const row = small.length ? `<span class="s" style="font-size:${Math.min(6.1, ROOM / (size(small) * .5)).toFixed(2)}cqw">${words(small, t)}</span>` : '';
      const line = `<i style="width:${n3(100 * even(p.start, t, .6))}%"></i>`;
      return `<div>${up ? large + line + row : row + line + large}</div>`;
    }}),
  own({id: 'ahead', name: 'Ahead of the voice', shade: true, backed: true,
    description: 'The whole phrase is there at once, quiet; each word lights up as it is said. Easy to read ahead: for lists and explanations.',
    css: `${PLAIN}${ROW}`,
    render: (p, t) => { const list = rows(p.words); return `<div style="font-size:${fit(list)}cqw;opacity:${n3(run(p.start, t, .25))}">${list.map(r => `<span class="r">${words(r, t, .45)}</span>`).join('')}</div>`; }}),
  own({id: 'side-rule', name: 'Rule on the left', shade: true, backed: true,
    description: 'An upright hairline exactly as high as the rows beside it: first one, then two. For a quote or a calm statement.',
    css: `${PLAIN}& div{position:relative;padding-left:.46em}& i{position:absolute;left:0;top:.12em;width:max(2px,.42cqw);background:#fff}& .r{display:block;overflow:hidden;width:max-content}& .r span{display:inline-block;white-space:pre}`,
    render: (p, t) => {
      const list = rows(p.words), high = .9 * even(p.start, t, .35) + STEP * turn(list, t);
      return `<div style="font-size:${fit(list, SIZE, .46)}cqw"><i style="height:${n3(high)}em"></i>${list.map(r => { const k = run(r[0].start, t, .45); return `<span class="r"><span style="transform:translateX(${n3(-1.6 * (1 - k))}em);opacity:${n3(k)}">${r.map(tx).join(' ')}</span></span>`; }).join('')}</div>`;
    }}),
  own({id: 'weight', name: 'Weight', shade: true, backed: true,
    description: 'The word being said grows heavier and lets go again; nothing else moves. For a warm, close voice.',
    css: `${PLAIN}&{left:9%;right:9%;text-align:center}& .r{display:block}& b{display:inline-block;font-weight:300;text-align:center}& b::after{content:attr(data-word);display:block;height:0;overflow:hidden;visibility:hidden;font-weight:480}`,
    render: (p, t) => { const list = rows(p.words); return `<div style="font-size:${fit(list, SIZE, 0, .53)}cqw;opacity:${n3(run(p.start, t, .25))}">${list.map(r => `<span class="r">${r.map(w => `<b data-word="${tx(w)}" style="font-weight:${Math.round(300 + 360 * run(w.start, t, .2) * (1 - even(Math.max(w.end, w.start + .3), t, .32)))}">${tx(w)}</b>`).join(' ')}</span>`).join('')}</div>`; }}),
  own({id: 'one-step', name: 'Two rows, one step', shade: true, backed: true,
    description: 'The second row is set over to the right, and every word rises into its place.',
    css: `${PLAIN}& div{display:flex;flex-direction:column;width:${ROOM}cqw}& .r{align-self:flex-start;width:max-content}& .r+.r{align-self:flex-end}& .m{display:inline-block;overflow:hidden;vertical-align:top;line-height:1.24;margin-bottom:-.17em}& .m span{display:inline-block}`,
    render: (p, t) => { const list = rows(p.words, 11); return `<div style="font-size:${fit(list)}cqw">${list.map(r => `<span class="r">${r.map(w => `<span class="m"><span style="transform:translateY(${n3(1.3 * (1 - run(w.start, t, .42)))}em)">${tx(w)}</span></span>`).join(' ')}</span>`).join('')}</div>`; }}),
];

const WINDOW = [
  own({id: 'paper-strip', name: 'Paper strip', backed: true,
    description: 'A strip of paper comes from the left edge of the frame and grows under each word. The look\'s everyday captions: any picture.',
    css: `&{${BOX};color:var(--c-dark);line-height:1.25}& .r{display:block;position:relative;width:max-content;padding-right:.4em}& .r::before{content:"";position:absolute;z-index:-1;inset:-1px 0 -1px -60cqw;background:var(--c-light)}`,
    render: (p, t) => { const list = rows(p.words); return `<div style="font-size:${fit(list, 8, .4)}cqw">${list.map(r => { const k = said(r, t); return `<span class="r" style="clip-path:inset(-2px ${n3(k > .998 ? 0 : 100 - 97 * k)}% -2px -60cqw);opacity:${k > 0 ? 1 : 0}">${words(r, t)}</span>`; }).join('')}</div>`; }}),
  own({id: 'over-edge', name: 'Over the edge', shade: true, backed: true,
    description: 'The edge of a sheet travels with the voice: words are dark on the sheet and white on the picture still ahead of it.',
    css: `${PLAIN}& div{position:relative}& .r{display:block;width:max-content}& .on{position:absolute;inset:0;color:var(--c-dark)}& .on::before{content:"";position:absolute;z-index:-1;inset:-.32em -.4em -.32em -60cqw;background:var(--c-light)}`,
    render: (p, t) => {
      const list = rows(p.words), text = list.map(r => `<span class="r">${r.map(tx).join(' ')}</span>`).join(''), all = p.words, k = all.length > 1 ? said(all, t) : run(p.start, t, .6);
      return `<div style="font-size:${fit(list, SIZE, .4)}cqw;opacity:${n3(run(p.start, t, .2))}">${text}<span class="on" style="clip-path:inset(-.32em ${n3(100 - 106 * k)}% -.32em -60cqw)">${text}</span></div>`;
    }}),
  own({id: 'labels', name: 'Labels', group: {maxWords: 6, maxChars: 28}, backed: true,
    description: 'Two paper labels edge to edge, the second one set over to the right. For names, places, short facts.',
    css: `&{${BOX};color:var(--c-dark);font-weight:400;letter-spacing:-.02em;line-height:1.36}& .r{display:block;width:max-content;overflow:hidden;margin-bottom:-1px}& .r+.r{margin-left:1.5em}& .r span{display:block;padding:0 .46em;background:var(--c-light)}`,
    render: (p, t) => { const list = rows(p.words, 13); return `<div style="font-size:${fit(list, 7.2, 2.4)}cqw">${list.map(r => { const k = run(r[0].start, t, .45); return `<span class="r"><span style="transform:translateY(${n3(101 * (1 - k))}%)">${r.map(tx).join(' ')}</span></span>`; }).join('')}</div>`; }}),
  own({id: 'frosted', name: 'Frosted window', backed: true,
    description: 'The picture is frosted behind the words, in a pane exactly their size that grows with the second row.',
    css: `&{${BOX};color:#fff}& .p{width:max-content;overflow:hidden;background:color-mix(in srgb,var(--c-dark) 44%,transparent);backdrop-filter:blur(3.1cqw);padding:.24em .46em .3em}& .r{display:block;overflow:hidden;width:max-content}`,
    render: (p, t) => {
      const list = rows(p.words), k = turn(list, t), open = run(p.start, t, .4);
      return `<div style="font-size:${fit(list, SIZE, .92)}cqw;height:${n3(list.length * STEP + .54)}em"><div class="p" style="clip-path:inset(0 0 ${n3(100 * (1 - open))}% 0)">${list.map((r, j) => `<span class="r" style="height:${n3(STEP * (j ? k : 1))}em${j && k < 1 ? `;max-width:${n3(size(r) * k)}em` : ''}">${words(r, t)}</span>`).join('')}</div></div>`;
    }}),
  own({id: 'dark-sheet', name: 'Dark sheet', group: {maxWords: 6, maxChars: 34}, backed: true,
    description: 'One row on solid ink; the next one leafs over it upwards and the sheet takes its width. Reads on anything.',
    css: `&{${BOX};color:var(--c-light)}& .p{display:grid;width:max-content;overflow:hidden;background:var(--c-dark);padding:0 .46em}& .r{grid-area:1/1;overflow:hidden;line-height:1.6;height:1.6em}& .r span{display:block;width:max-content}`,
    render: (p, t) => {
      const list = rows(p.words, 17), k = turn(list, t), open = even(p.start, t, .35), wide = (r, x) => x >= 1 ? '' : `max-width:${n3(size(r) * x)}em;`;
      return `<div style="font-size:${fit(list, SIZE, .92)}cqw"><div class="p" style="clip-path:inset(0 ${n3(100 * (1 - open))}% 0 0)">${list.map((r, j) => `<span class="r" style="${list.length < 2 ? '' : wide(r, j ? k : 1 - k)}"><span style="transform:translateY(${n3(100 * (j ? 1 - k : -k))}%)">${r.map(tx).join(' ')}</span></span>`).join('')}</div></div>`;
    }}),
  own({id: 'under-window', name: 'Under the window', backed: true,
    description: 'Dark words straight on the sheet, for the moments when the video lies on it as a window ("layouts"): they stand below the picture and cover nothing of it.',
    css: `&{${BOX};bottom:21%;color:var(--c-dark)}& div{width:max-content;background:var(--c-light);padding:.16em .3em .22em}& .r{display:block;width:max-content}`,
    render: (p, t) => { const list = rows(p.words); return `<div style="font-size:${fit(list, 8, .6)}cqw">${list.map(r => `<span class="r">${words(r, t)}</span>`).join('')}</div>`; }}),
];

export const styles = [...LINE, ...WINDOW];
