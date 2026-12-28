// Manga's caption styles. The engine is /library/_shared/captions.js, the small tools caption-tools.js.
// Black, white and one colour; Dela Gothic One for loud lines, M PLUS Rounded 1c for quiet ones. Two rows at most, and the
// letters small enough that one word never takes the whole width.
import {tx, aroundKey, n3, run, hop, clamp, nowAt, rows, fit, begun, edge, body} from '/library/_shared/caption-tools.js';

const PALETTE = {main: '#FF3E86', dark: '#14131F', light: '#FFFFFF', second: '#FFD02E'};
const own = ({css, ...rest}) => ({settles: true, overClip: true, backed: true, palette: PALETTE, group: {maxWords: 4, maxChars: 22}, ...rest, css: css.replaceAll('&', `.cap-${rest.id}`)});
const N = 'var(--c-dark)', S = 'var(--c-main)', W = '#fff';
const BOX = 'bottom:27%;white-space:nowrap', ROW = '& .r{display:block}& .r span{display:inline-block}';
const DELA = 'font-family:"Dela Gothic One";font-weight:400;line-height:1.1;letter-spacing:-.01em', ROUND = 'font-family:"M PLUS Rounded 1c";font-weight:800;line-height:1.16';
const wait = `color-mix(in srgb,#fff 66%,${N})`, SLANT = 'polygon(.36em 0,100% 0,calc(100% - .36em) 100%,0 100%)';
const SPIKES = 'polygon(0 52%,8% 38%,1% 22%,14% 24%,17% 3%,29% 17%,40% 0,50% 15%,63% 1%,71% 17%,86% 4%,87% 25%,100% 24%,92% 40%,100% 55%,92% 66%,99% 82%,85% 79%,80% 98%,68% 84%,57% 100%,46% 85%,33% 99%,28% 82%,12% 95%,13% 76%,1% 78%,8% 64%)';
/** The words of a row: said ones as they are, the one being said marked `on`, the rest `q`. */
const mark = (i, now) => i === now ? 'on' : i > now ? 'q' : '';

export const styles = [
  own({id: 'ink-bar', name: 'Ink bar', font: 'Dela Gothic One',
    description: 'White letters on slanted black bars, the word being said in the colour. The everyday style of the theme.',
    css: `&{${BOX};${DELA};color:${W}}& .r{display:block;width:max-content;margin:0 auto;padding:.26em .8em .3em;background:${N};clip-path:${SLANT}}& .r1{margin-top:.1em}& .q{opacity:.5}& .on{color:${S}}`,
    render: (p, t) => { const all = rows(p.words, 13), [list, room] = begun(all, t, 1.76), now = nowAt(p.words, t); return `<div style="font-size:${fit(all, 5.8, .74, 68)}cqw;${room}">${list.map((r, n) => { const k = run(r[0].start, t, .2); return `<span class="r r${n}" style="transform:translateX(${n3((n ? 1 : -1) * (1 - k) * 1.4 + (n ? .35 : -.35) * (all.length - 1))}em);opacity:${n3(clamp(k * 3))}">${r.map(w => `<span class="${mark(p.words.indexOf(w), now)}">${tx(w)}</span>`).join(' ')}</span>`; }).join('')}</div>`; }}),
  own({id: 'turned-white', name: 'Black on white', font: 'Dela Gothic One',
    description: 'A white slanted plate; the word being said turns over: white letters on black. For lessons and facts.',
    css: `&{${BOX};${DELA};color:${N}}& .p{width:max-content;margin:0 auto;position:relative;padding:.36em .85em .4em}& .p:before,& .p:after{content:"";position:absolute;inset:0;z-index:-2;background:${N};clip-path:${SLANT}}& .p:after{inset:.7cqw 1.1cqw;background:${W};z-index:-1}& .r{display:block}& .r span{display:inline-block;padding:0 .16em .06em;margin:0 -.1em}& .on{background:${N};color:${W}}& .q{opacity:.32}`,
    render: (p, t) => { const all = rows(p.words, 13), now = nowAt(p.words, t); return `<div class="p" style="font-size:${fit(all, 5.6, .76, 64)}cqw;transform:scale(${n3(.92 + .08 * hop(p.start, t))})">${all.map(r => `<span class="r">${r.map(w => `<span class="${mark(p.words.indexOf(w), now)}">${tx(w)}</span>`).join(' ')}</span>`).join('')}</div>`; }}),
  own({id: 'cry', name: 'Cry', font: 'Dela Gothic One', group: {maxWords: 3, maxChars: 14},
    description: 'A jagged balloon that jumps out with the phrase. For surprise, a mistake, a strong word; not for a whole video.',
    css: `&{${BOX};${DELA};color:${N}}& .p{width:max-content;margin:0 auto;position:relative;padding:1em 1.6em 1em}& .p:before,& .p:after{content:"";position:absolute;inset:0;z-index:-2;background:${N};clip-path:${SPIKES}}& .p:after{inset:1cqw 1.3cqw;background:${W};z-index:-1}& .r{display:block}& .q{opacity:0}& .on{color:${S}}`,
    render: (p, t) => { const all = rows(p.words, 9), now = nowAt(p.words, t), k = hop(p.start, t, .24); return `<div class="p" style="font-size:${fit(all, 6, .78, 46)}cqw;transform:scale(${n3(.6 + .4 * k)}) rotate(${n3(-2 - (1 - k) * 6)}deg)">${all.map(r => `<span class="r">${r.map(w => `<span class="${mark(p.words.indexOf(w), now)}">${tx(w)}</span>`).join(' ')}</span>`).join('')}</div>`; }}),
  own({id: 'story-box', name: 'Story box', font: 'M PLUS Rounded 1c', group: {maxWords: 5, maxChars: 26},
    description: 'A quiet white box with a double ink frame, lettered word by word. For telling and explaining.',
    css: `&{${BOX};${ROUND};color:${N}}& .p{width:max-content;margin:0 auto;padding:.5em .8em .48em;background:${W};border:.6cqw solid ${N};box-shadow:0 0 0 .7cqw ${W},0 0 0 1.3cqw ${N}}& .r{display:block}& .q{opacity:.28}& .on{color:${S}}`,
    render: (p, t) => { const all = rows(p.words, 15), now = nowAt(p.words, t); return `<div class="p" style="font-size:${fit(all, 5.8, .62, 64)}cqw;opacity:${n3(run(p.start, t, .12))}">${all.map(r => `<span class="r">${r.map(w => `<span class="${mark(p.words.indexOf(w), now)}">${tx(w)}</span>`).join(' ')}</span>`).join('')}</div>`; }}),
  own({id: 'screentone', name: 'Dots to ink', font: 'Dela Gothic One', group: {maxWords: 3, maxChars: 16},
    description: 'Letters filled with grey dots; the voice fills each one with solid colour. For hooks and headings.',
    css: `&{${BOX};${DELA}}${ROW}& .r+.r{margin-top:.12em}& span span{position:relative;color:transparent}& b{font-weight:400;position:absolute;inset:0;color:${W};text-shadow:${edge(N, .85)};z-index:-2}& i{font-style:normal;position:absolute;inset:0;-webkit-background-clip:text;background-clip:text;color:transparent;background-image:radial-gradient(circle,${N} 30%,transparent 34%);background-size:.13em .13em;opacity:.55}& u{text-decoration:none;position:absolute;inset:0;color:${W}}& .on u{color:${S}}`,
    render: (p, t) => { const list = rows(p.words, 11), now = nowAt(p.words, t); return body(p, list, fit(list, 7, .76, 70), (w, i) => { const k = clamp((t - w.start + .04) / .24); return `<span class="${mark(i, now)}">${tx(w)}<b>${tx(w)}</b><i>${tx(w)}</i><u style="clip-path:inset(-20% ${n3((1 - k) * 100)}% -20% 0)">${tx(w)}</u></span>`; }); }}),
  own({id: 'rush', name: 'Rush', font: 'Dela Gothic One', group: {maxWords: 3, maxChars: 15},
    description: 'Slanted white letters rush in from the left one after another and stop dead. For sport, energy, quick lists.',
    css: `&{${BOX};${DELA};color:${W}}${ROW}& .r+.r{margin-top:.1em}& span span{position:relative;text-shadow:${edge(N, .8)}}& .on{color:${S}}& i{position:absolute;right:92%;top:24%;height:52%;width:1.6em;background:repeating-linear-gradient(${W} 0 .1em,transparent .1em .22em);-webkit-mask-image:linear-gradient(90deg,transparent,#000);mask-image:linear-gradient(90deg,transparent,#000);z-index:-1}`,
    render: (p, t) => { const list = rows(p.words, 11), now = nowAt(p.words, t); return body(p, list, fit(list, 7.2, .76, 70), (w, i) => { const u = clamp((t - w.start + .04) / .2), k = 1 - (1 - u) ** 3; return `<span class="${i === now ? 'on' : ''}" style="opacity:${n3(clamp(u * 5))};transform:translateX(${n3((1 - k) * -1.6)}em) skewX(${n3(-9 - (1 - k) * 18)}deg)">${u < 1 && u > 0 ? `<i style="opacity:${n3(1 - u)}"></i>` : ''}${tx(w)}</span>`; }); }}),
  own({id: 'panel-words', name: 'Panel words', font: 'Dela Gothic One', group: {maxWords: 3, maxChars: 15},
    description: 'Each word stands in a slanted panel, black, white, black; the one being said takes the colour. For lists and comparisons.',
    css: `&{${BOX};${DELA}}& .r{display:flex;justify-content:center;gap:.4cqw}& .r+.r{margin-top:1cqw}& b{position:relative;display:block;font-weight:400;padding:.32em .7em .38em;color:${N}}& b:before,& b:after{content:"";position:absolute;inset:0;z-index:-1;clip-path:${SLANT};background:${N}}& b:after{inset:.65cqw 1.05cqw;background:${W}}& b.k{color:${W}}& b.k:after{background:${N}}& b.on{color:${W}}& b.on:after{background:${S}}`,
    render: (p, t) => { const now = nowAt(p.words, t), list = rows(p.words, 10); return body(p, list, fit(list, 5.8, 1, 72), (w, i) => { const k = run(w.start, t, .18); return `<b class="${i % 2 ? 'k' : ''} ${i === now ? 'on' : ''}" style="opacity:${n3(clamp(k * 3))};transform:translateY(${n3((1 - k) * (i % 2 ? .6 : -.6))}em)">${tx(w)}</b>`; }, {gap: ''}); }}),
  own({id: 'hollow', name: 'Hollow to full', font: 'Dela Gothic One', group: {maxWords: 4, maxChars: 18},
    description: 'Hollow letters with a white edge fill up as they are said. For calm lines over a dark or plain picture.',
    css: `&{${BOX};${DELA}}${ROW}& .r+.r{margin-top:.12em}& span span{position:relative;color:${N};text-shadow:${edge(W, .6)},${edge(N, 1.15)}}& u{text-decoration:none;position:absolute;inset:0;color:${S};text-shadow:none}`,
    render: (p, t) => { const list = rows(p.words, 12); return body(p, list, fit(list, 7, .75, 72), w => { const k = run(w.start, t, .24); return `<span>${tx(w)}<u style="clip-path:inset(${n3((1 - k) * 100)}% 0 -10% 0)">${tx(w)}</u></span>`; }); }}),
  own({id: 'one-big', name: 'One big word', font: 'Dela Gothic One', group: {maxWords: 4, maxChars: 20},
    description: 'The main word large in the colour, the others small on a black line above it. For promises and the point of a thought.',
    css: `&{${BOX}}& .s{${ROUND};display:block;width:max-content;margin:0 auto;padding:.14em .7em .16em;background:${N};color:${W};clip-path:${SLANT}}& .m{${DELA};display:block;margin-top:.06em;color:${S};text-shadow:${edge(W, .6)},${edge(N, 1.25)}}& small{font-size:.62em}& .h{opacity:0}`,
    render: (p, t) => {
      const say = list => list.map(w => `<span class="${t >= w.start - .04 ? '' : 'h'}">${tx(w)}</span>`).join(' ');
      return `<div>${aroundKey(p, list => `<span class="s" style="font-size:${fit([list], 4.8, .62, 60)}cqw;opacity:${t >= list[0].start - .05 ? 1 : 0}">${say(list)}</span>`,
        (m, after) => `<span class="m" style="font-size:${fit([[m, ...after]], 10, .78, 62)}cqw;opacity:${t >= m.start - .04 ? 1 : 0};transform:scale(${n3(1.3 - .3 * hop(m.start, t, .24))}) skewX(-6deg)">${tx(m)}${after.length ? ` <small>${say(after)}</small>` : ''}</span>`)}</div>`;
    }}),
  own({id: 'murmur', name: 'Murmur', font: 'M PLUS Rounded 1c', group: {maxWords: 5, maxChars: 24},
    description: 'Small round white letters with an ink edge and a short bar of the colour under the word being said. The quietest one.',
    css: `&{${BOX};${ROUND};color:${W}}${ROW}& .r+.r{margin-top:.14em}& span span{position:relative;text-shadow:${edge(N, .6)}}& i{position:absolute;left:0;right:0;bottom:-.02em;height:.15em;background:${S};box-shadow:0 0 0 .5cqw ${N};transform-origin:0 50%;z-index:-1}& .q{color:${wait}}`,
    render: (p, t) => { const now = nowAt(p.words, t), list = rows(p.words, 16); return body(p, list, fit(list, 6.6, .62, 74), (w, i) => `<span class="${mark(i, now)}">${i === now ? `<i style="transform:scaleX(${n3(run(w.start, t, .2))})"></i>` : ''}${tx(w)}</span>`); }}),
];
