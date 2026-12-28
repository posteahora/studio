// Game's caption styles, three for each look. See /library/_shared/captions.js for the engine.
//
// They are drawn in the colours of the video (var(--c-main) and its fellows, library/_shared/palette.js) and in the faces
// of the look: Press Start 2P, Jersey 10, Rubik 900, Saira Condensed. The rules they share:
//   two rows at most, close together, in the lower third;
//   a plate fits the words on screen now;
//   the letters stay small enough that one word never takes the whole width;
//   the word being said answers the voice, the ones said before it stay readable;
//   nothing is added that is not said.
import {esc, bare, clamp} from '/library/_shared/captions.js';

const PALETTE = {main: '#4DB8FF', dark: '#17182F', light: '#FFF4DA', second: '#FFC42E'};       // the theme's default set
const tx = w => esc(bare(w.text)), size = list => list.reduce((n, w) => n + [...bare(w.text)].length + 1, -1), n3 = x => Number(x).toFixed(3);
const out = x => 1 - (1 - clamp(x)) ** 3, land = x => (x = clamp(x), 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2);
const run = (at, t, len = .2) => out((t - at + .04) / len), hop = (at, t, len = .28) => land((t - at + .04) / len);
/** The word being said: the last one that has begun. */
const nowAt = (words, t) => { let k = -1; words.forEach((w, i) => { if (t >= w.start - .04) k = i; }); return k; };
/** The one word a phrase is about: the storyboard's emphasis, else its longest word. */
const main = p => p.words.find(w => (w.emph ?? 0) >= 1) ?? p.words.reduce((a, b) => bare(b.text).length > bare(a.text).length ? b : a);
/** The words in one row, or in the two rows closest in length. */
function rows(words, most) {
  if (words.length < 2 || size(words) <= most) return [words];
  let at = 1; for (let i = 2; i < words.length; i++) if (Math.abs(size(words.slice(0, i)) - size(words.slice(i))) < Math.abs(size(words.slice(0, at)) - size(words.slice(at)))) at = i;
  return [words.slice(0, at), words.slice(at)];
}
/** Font size in cqw: `most`, or less for a long row. `adv` is how wide a letter of the face is, `room` what a row may take. */
const fit = (list, most, adv, room = 76) => Math.min(most, room / (Math.max(...list.map(size)) * adv)).toFixed(2);

const N = 'var(--c-dark)', S = 'var(--c-main)', L = 'var(--c-light)', Y = 'var(--c-second)', deep = c => `color-mix(in srgb,${c} 72%,#000)`, pale = c => `color-mix(in srgb,${c} 50%,#fff)`;
const PRESS = 'font-family:"Press Start 2P";font-weight:400;letter-spacing:-.07em;line-height:1.62', JERSEY = 'font-family:"Jersey 10";font-weight:400;line-height:1', RUBIK = 'font-family:Rubik;font-weight:900;letter-spacing:-.01em;word-spacing:.08em;line-height:1.12', SAIRA = 'font-family:"Saira Condensed";font-weight:800;line-height:1.06';
const EDGE = [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, -1], [-1, 1], [1, 1], [0, 2], [-1, 2], [1, 2]].map(([x, y]) => `${x * .5}cqw ${y * .5}cqw 0 ${N}`).join(',');
/** Words that are still to come: a greyer white, not a see-through one, so that they stay readable on any picture. */
const LATER = `color-mix(in srgb,#fff 66%,${N})`;
/** The rows that have begun, and the room the others will need, in em: a plate fits what is on screen now and the first row never moves. */
const begun = (list, t, high) => { const now = list.filter((r, i) => !i || t >= r[0].start - .05); return [now, `margin-bottom:${n3((list.length - now.length) * high)}em`]; };
const BOX = 'bottom:27%;white-space:nowrap', ROW = '& .r{display:block}';
const own = ({css, ...rest}) => ({settles: true, overClip: true, backed: true, palette: PALETTE, group: {maxWords: 4, maxChars: 22}, ...rest, css: css.replaceAll('&', `.cap-${rest.id}`)});

const PLATFORMER = [
  own({id: 'bricks', name: 'Bricks', font: 'Press Start 2P', group: {maxWords: 3, maxChars: 15},
    description: 'Every word is a brick that jumps into the row; the one being said turns to the signal colour. For hooks and short lines.',
    css: `&{${BOX};${PRESS}}& .r{display:flex;justify-content:center;gap:1.6cqw}& .r+.r{margin-top:1.6cqw}& b{display:block;font-weight:400;line-height:1;padding:.62em .55em .52em .62em;color:${N};background:#fff;box-shadow:inset 0 -.9cqw 0 color-mix(in srgb,${N} 24%,transparent),inset 0 .5cqw 0 rgba(255,255,255,.8),0 0 0 .8cqw ${N},0 1.6cqw 0 .8cqw ${N}}& b.on{background:${Y}}`,
    render: (p, t) => { const list = rows(p.words, 11), now = nowAt(p.words, t); return `<div style="font-size:${fit(list, 5.8, 1.12, 74)}cqw">${list.map(r => `<span class="r">${r.map(w => { const k = hop(w.start, t); return `<b class="${p.words.indexOf(w) === now ? 'on' : ''}" style="opacity:${n3(clamp(k * 4))};transform:translateY(${n3((1 - k) * 1.1)}em)">${tx(w)}</b>`; }).join('')}</span>`).join('')}</div>`; }}),
  own({id: 'coin-words', name: 'Coin over the word', font: 'Press Start 2P', group: {maxWords: 3, maxChars: 14},
    description: 'White letters with a dark edge; a coin hops from word to word with the voice. For explaining and telling.',
    css: `&{${BOX};${PRESS};color:#fff;text-shadow:${EDGE}}${ROW}& span span{position:relative;display:inline-block}& i{position:absolute;left:50%;bottom:1.5em;width:.62em;height:.86em;margin-left:-.31em;background:${Y};border-radius:.24em;box-shadow:inset -.14em 0 0 ${deep(Y)},inset .1em .1em 0 ${pale(Y)},0 0 0 .5cqw ${N}}& .q{color:${LATER}}`,
    render: (p, t) => { const list = [p.words], now = Math.max(0, nowAt(p.words, t)); return `<div style="font-size:${fit(list, 5.8, .95)}cqw">${list.map(r => `<span class="r">${r.map(w => { const i = p.words.indexOf(w), u = clamp((t - w.start + .04) / .3); return `<span class="${i > now ? 'q' : ''}">${tx(w)}${i === now && t >= p.start - .04 ? `<i style="transform:translateY(${n3(-1.1 * Math.sin(Math.PI * u) * (1 - u * .4))}em) scaleX(${n3(.45 + .55 * Math.abs(Math.cos((t - w.start) * 5)))})"></i>` : ''}</span>`; }).join(' ')}</span>`).join('')}</div>`; }}),
  own({id: 'on-turf', name: 'On the turf', font: 'Press Start 2P', group: {maxWords: 3, maxChars: 14},
    description: 'The words drop one by one onto a strip of grass that is as long as they are. For steps, places and calm sentences.',
    css: `&{${BOX};${PRESS};color:#fff;text-shadow:${EDGE}}& .r{display:block;width:max-content;margin:0 auto;padding:0 .5em;line-height:1.5;margin-bottom:-.2em}& .r+.r{margin-top:.2em}& .r span{display:inline-block}& u{display:block;height:3.1cqw;margin:0 -.1em;text-decoration:none;background:linear-gradient(#4CC35A 46%,#8A5A3A 46%);box-shadow:inset 0 .6cqw 0 #8BE08F,0 0 0 .7cqw ${N}}`,
    render: (p, t) => { const [list, room] = begun(rows(p.words, 13), t, 1.5); return `<div style="font-size:${fit(rows(p.words, 13), 5.8, .98, 70)}cqw;width:max-content;margin:0 auto;${room}">${list.map(r => `<span class="r">${r.map(w => { const u = clamp((t - w.start + .04) / .24), y = u < 1 ? -1.6 * (1 - u * u) : -.16 * Math.sin(Math.PI * clamp((t - w.start - .2) / .16)); return `<span style="opacity:${n3(clamp(u * 5))};transform:translateY(${n3(y)}em)">${tx(w)}</span>`; }).join(' ')}</span>`).join('')}<u style="transform:scaleX(${n3(run(p.start, t, .22))})"></u></div>`; }}),
];
const QUEST = [
  own({id: 'speech', name: 'Dialogue window', font: 'Jersey 10', group: {maxWords: 6, maxChars: 30},
    description: 'A dark window with a light frame in which the words are written out letter by letter. For stories, questions and answers.',
    css: `&{${BOX};${JERSEY};color:${L};text-align:left}& div{width:max-content;margin:0 auto;padding:.4em .62em .42em;background:color-mix(in srgb,${N} 92%,${S});box-shadow:inset 0 0 0 .7cqw ${L},0 0 0 .8cqw ${N}}& .r{display:block;line-height:.98}& s{text-decoration:none;opacity:0}& em{font-style:normal;color:${Y}}`,
    render: (p, t) => { const all = rows(p.words, 16), [list, room] = begun(all, t, .98), key = p.words.find(w => (w.emph ?? 0) >= 1); return `<div style="font-size:${fit(all, 9.4, .43, 70)}cqw;${room};opacity:${n3(run(p.start, t, .12))}">${list.map(r => `<span class="r">${r.map(w => { const s = [...bare(w.text)], n = Math.max(0, Math.ceil(s.length * clamp((t - w.start + .06) / Math.min(.3, Math.max(.08, w.end - w.start))))), a = esc(s.slice(0, n).join('')), b = esc(s.slice(n).join('')); return `${w === key ? `<em>${a}</em>` : a}${b ? `<s>${b}</s>` : ''}`; }).join(' ')}</span>`).join('')}</div>`; }}),
  own({id: 'scroll', name: 'Parchment', font: 'Jersey 10', group: {maxWords: 5, maxChars: 26},
    description: 'Dark letters on a strip of parchment that unrolls with the row. For rules, recipes and advice.',
    css: `&{${BOX};${JERSEY};color:${N}}& .r{display:block;width:max-content;margin:0 auto;padding:.14em .5em .2em;background:${L};box-shadow:inset 0 -.8cqw 0 color-mix(in srgb,${L} 72%,#7A5230),0 0 0 .7cqw ${N}}& .r+.r{margin-top:1.1cqw}& span span{display:inline-block}`,
    render: (p, t) => { const list = rows(p.words, 15); return `<div style="font-size:${fit(list, 9.6, .43, 70)}cqw">${list.map(r => { const k = run(r[0].start, t, .26), e = 50 - 50 * k; return `<span class="r" style="opacity:${n3(clamp(k * 6))};clip-path:inset(-2cqw ${n3(e)}% -2cqw ${n3(e)}%)">${r.map(w => `<span style="opacity:${n3(run(w.start, t, .16))}">${tx(w)}</span>`).join(' ')}</span>`; }).join('')}</div>`; }}),
  own({id: 'treasure', name: 'The word found', font: 'Jersey 10', group: {maxWords: 4, maxChars: 22},
    description: 'Light letters with a dark edge; the main word is found in a frame of its own. For one word that matters.',
    css: `&{${BOX};${JERSEY};color:#fff;text-shadow:${EDGE}}& .s,& .b{display:block;width:max-content;margin:0 auto}& .b{margin-top:.12em;margin-bottom:.1em;padding:.06em .34em .1em;color:${N};text-shadow:none;background:${Y};box-shadow:inset 0 -.8cqw 0 ${deep(Y)},inset 0 .5cqw 0 ${pale(Y)},0 0 0 .8cqw ${N}}& span span{display:inline-block}`,
    render: (p, t) => { const big = main(p), at = p.words.indexOf(big), sides = [p.words.slice(0, at), p.words.slice(at + 1)], small = list => list.length ? `<span class="s" style="font-size:${fit([list], 7.4, .43, 74)}cqw">${list.map(w => `<span style="opacity:${n3(run(w.start, t, .14))}">${tx(w)}</span>`).join(' ')}</span>` : '', k = hop(big.start, t); return `<div>${sides[0].length || !sides[1].length ? small(sides[0]) : ''}<span class="b" style="font-size:${fit([[big]], 11.6, .46, 56)}cqw;opacity:${n3(clamp(k * 5))};transform:scale(${n3(.5 + .5 * k)})">${tx(big)}</span>${small(sides[1])}</div>`; }}),
];
const ARCADE = [
  own({id: 'cursor', name: 'Cursor', font: 'Press Start 2P', group: {maxWords: 4, maxChars: 20},
    description: 'Letters on black, typed with the voice, and a block that runs ahead of them. For numbers, facts and tips.',
    css: `&{${BOX};${PRESS};color:#fff}& .r{display:block;width:max-content;margin:0 auto;padding:.36em .7em .22em;background:${N};line-height:1.3}& i{display:inline-block;width:.8em;height:.9em;margin-left:.16em;vertical-align:-.04em;background:${Y}}& s{text-decoration:none;opacity:0}`,
    render: (p, t) => { const list = rows(p.words, 12), now = nowAt(p.words, t); return `<div style="font-size:${fit(list, 5.6, 1.02, 72)}cqw">${list.map(r => `<span class="r" style="opacity:${t >= r[0].start - .05 ? 1 : 0}">${r.map(w => { const i = p.words.indexOf(w), s = [...bare(w.text)], n = i > now ? 0 : i < now ? s.length : Math.max(1, Math.ceil(s.length * clamp((t - w.start + .04) / .18))); return `${esc(s.slice(0, n).join(''))}${i === now ? '<i></i>' : ''}${n < s.length ? `<s>${esc(s.slice(n).join(''))}</s>` : ''}`; }).join(' ')}</span>`).join('')}</div>`; }}),
  own({id: 'select-word', name: 'Chosen word', font: 'Press Start 2P', group: {maxWords: 4, maxChars: 20},
    description: 'The phrase is there at once, and a bright field moves to the word being said, as in the menu of a machine. For lists.',
    css: `&{${BOX};${PRESS};color:#fff;text-shadow:${EDGE}}${ROW}& b{display:inline-block;font-weight:400;line-height:1;padding:.42em .34em .3em .4em;margin:.1em -.34em}& b.on{color:${N};text-shadow:none;background:${Y};box-shadow:0 0 0 .7cqw ${N}}& b.q{color:${LATER}}`,
    render: (p, t) => { const list = rows(p.words, 12), now = Math.max(0, nowAt(p.words, t)); return `<div style="font-size:${fit(list, 5.7, .98)}cqw">${list.map(r => `<span class="r">${r.map(w => { const i = p.words.indexOf(w); return `<b class="${i === now ? 'on' : i > now ? 'q' : ''}">${tx(w)}</b>`; }).join(' ')}</span>`).join('')}</div>`; }}),
  own({id: 'high-score', name: 'High score', font: 'Press Start 2P', group: {maxWords: 3, maxChars: 16},
    description: 'The main word stands in three colours, one behind the other, like the title of a machine. For the strongest line of a video.',
    css: `&{${BOX};${PRESS};color:#fff;text-shadow:${EDGE}}& .s,& .b{display:block}& .b{line-height:1.5;color:${Y};text-shadow:${EDGE},0 1.7cqw 0 ${S},0 2.3cqw 0 ${S},.5cqw 1.7cqw 0 ${S},-.5cqw 1.7cqw 0 ${S},0 2.9cqw 0 ${N},.5cqw 2.7cqw 0 ${N},-.5cqw 2.7cqw 0 ${N};margin-bottom:.3em}& span span{display:inline-block}`,
    render: (p, t) => { const big = main(p), at = p.words.indexOf(big), small = list => list.length ? `<span class="s" style="font-size:${fit([list], 4.4, .95, 74)}cqw">${list.map(w => `<span style="opacity:${t >= w.start - .04 ? 1 : 0}">${tx(w)}</span>`).join(' ')}</span>` : '', k = clamp((t - big.start + .04) / .2), z = 1 + .32 * Math.round((1 - k) * 4) / 4; return `<div>${small(p.words.slice(0, at))}<span class="b" style="font-size:${fit([[big]], 7.8, .95, 58)}cqw;opacity:${k > 0 ? 1 : 0};transform:scale(${n3(z)})">${tx(big)}</span>${small(p.words.slice(at + 1))}</div>`; }}),
];
const STROKE = w => `-webkit-text-stroke:${w}em ${N};paint-order:stroke fill`;
const MOBILE = [
  own({id: 'bounce', name: 'Bounce', font: 'Rubik', group: {maxWords: 4, maxChars: 22},
    description: 'Round heavy letters with a thick edge; each word bounces in and the one being said is in the signal colour. The body of a fast video.',
    css: `&{${BOX};${RUBIK};color:#fff;${STROKE(.2)};filter:drop-shadow(0 .7cqw 0 ${N})}${ROW}& span span{display:inline-block}& .on{color:${Y}}`,
    render: (p, t) => { const list = rows(p.words, 13), now = nowAt(p.words, t); return `<div style="font-size:${fit(list, 7.8, .64)}cqw">${list.map(r => `<span class="r">${r.map(w => { const k = hop(w.start, t); return `<span class="${p.words.indexOf(w) === now ? 'on' : ''}" style="opacity:${n3(clamp(k * 5))};transform:scale(${n3(Math.max(.01, k))})">${tx(w)}</span>`; }).join(' ')}</span>`).join('')}</div>`; }}),
  own({id: 'big-button', name: 'Button', font: 'Rubik', group: {maxWords: 4, maxChars: 20},
    description: 'The phrase stands on a thick button that is pressed with the main word. For a call to act, a price, an answer.',
    css: `&{${BOX};${RUBIK};color:#fff}& div{width:max-content;margin:0 auto;padding:.36em .72em .42em;border-radius:.62em;background:${S};${STROKE(.16)}}& .r{display:block}& span span{display:inline-block}`,
    render: (p, t) => { const all = rows(p.words, 13), [list, room] = begun(all, t, 1.12), k = hop(p.start, t, .3), big = main(p), u = clamp((t - big.start) / .26), down = Math.sin(Math.PI * u); return `<div style="font-size:${fit(all, 7.2, .64, 66)}cqw;${room};opacity:${n3(clamp(k * 5))};transform:translateY(${n3(1.1 * down)}cqw) scale(${n3(.7 + .3 * k)});box-shadow:inset 0 .9cqw 0 ${pale(S)},0 ${n3(1.9 - 1.1 * down)}cqw 0 ${deep(S)},0 0 0 .8cqw ${N},0 ${n3(1.9 - 1.1 * down)}cqw 0 .8cqw ${N}">${list.map(r => `<span class="r">${r.map(w => `<span style="opacity:${n3(run(w.start, t, .14))}">${tx(w)}</span>`).join(' ')}</span>`).join('')}</div>`; }}),
  own({id: 'banner', name: 'Banner', font: 'Rubik', group: {maxWords: 4, maxChars: 22},
    description: 'The main word on a bright band, the rest of the phrase over or under it. For results and praise.',
    css: `&{${BOX};${RUBIK};color:#fff}& .s,& .b{display:block;width:max-content;margin:0 auto}& .s{${STROKE(.2)};filter:drop-shadow(0 .6cqw 0 ${N})}& .b{margin-block:.12em;padding:.12em .62em .18em;color:${N};background:${Y};clip-path:polygon(0 0,100% 0,calc(100% - .32em) 50%,100% 100%,0 100%,.32em 50%)}& span span{display:inline-block}`,
    render: (p, t) => { const big = main(p), at = p.words.indexOf(big), small = list => list.length ? `<span class="s" style="font-size:${fit([list], 6.4, .64, 74)}cqw">${list.map(w => `<span style="opacity:${n3(run(w.start, t, .14))}">${tx(w)}</span>`).join(' ')}</span>` : '', k = hop(big.start, t); return `<div>${small(p.words.slice(0, at))}<span class="b" style="font-size:${fit([[big]], 9, .66, 54)}cqw;opacity:${n3(clamp(k * 5))};transform:scaleX(${n3(Math.max(.01, k))})">${tx(big)}</span>${small(p.words.slice(at + 1))}</div>`; }}),
];
const WORLD = [
  own({id: 'radio', name: 'Radio', font: 'Saira Condensed', group: {maxWords: 6, maxChars: 32},
    description: 'Narrow letters on a dark plate with a bright edge on its left; what is said lights up. The body of a long talk.',
    css: `&{${BOX};${SAIRA};color:#fff;text-align:left}& div{width:max-content;margin:0 auto;padding:.28em .6em .32em .56em;background:color-mix(in srgb,${N} 90%,transparent);border-left:1.6cqw solid ${Y};clip-path:polygon(0 0,100% 0,100% calc(100% - .42em),calc(100% - .42em) 100%,0 100%)}& .r{display:block}`,
    render: (p, t) => { const list = rows(p.words, 18), k = run(p.start, t, .2); return `<div style="font-size:${fit(list, 7.8, .43, 70)}cqw;opacity:${n3(k)};transform:translateX(${n3(-3 * (1 - k))}cqw)">${list.map(r => `<span class="r">${r.map(w => `<span style="opacity:${n3(.42 + .58 * run(w.start, t, .14))}">${tx(w)}</span>`).join(' ')}</span>`).join('')}</div>`; }}),
  own({id: 'mission', name: 'Mission', font: 'Saira Condensed', group: {maxWords: 5, maxChars: 26},
    description: 'The phrase between two short lines, its main word in the signal colour. For the task, the promise and the turn.',
    css: `&{${BOX};${SAIRA};color:#fff;letter-spacing:.005em;text-shadow:0 0 1.2cqw color-mix(in srgb,${N} 80%,transparent),0 .4cqw 0 ${N}}${ROW}& .on{color:${Y}}& u{display:block;height:.9cqw;width:16cqw;margin:.2em auto;background:${Y};text-decoration:none;box-shadow:0 0 0 .4cqw color-mix(in srgb,${N} 70%,transparent)}`,
    shade: true,
    render: (p, t) => { const all = rows(p.words, 16), [list, room] = begun(all, t, 1.06), big = main(p), k = run(p.start, t, .3), u = `<u style="transform:scaleX(${n3(k)})"></u>`; return `<div style="font-size:${fit(all, 9, .45, 74)}cqw;${room}">${u}${list.map(r => `<span class="r">${r.map(w => `<span class="${w === big ? 'on' : ''}" style="opacity:${n3(run(w.start, t, .16))}">${tx(w)}</span>`).join(' ')}</span>`).join('')}${u}</div>`; }}),
  own({id: 'waypoint', name: 'Mark over the word', font: 'Saira Condensed', group: {maxWords: 5, maxChars: 26},
    description: 'A diamond travels along the row and stands over the word being said, like the mark of a goal on a map. For directions and steps.',
    css: `&{${BOX};${SAIRA};color:#fff;text-shadow:${EDGE}}${ROW}& .r{line-height:1.2}& span span{position:relative;display:inline-block}& i{position:absolute;left:50%;bottom:1.16em;width:.3em;height:.3em;margin-left:-.15em;background:${Y};transform-origin:50% 50%;box-shadow:0 0 0 .6cqw ${N}}& .q{color:${LATER}}`,
    render: (p, t) => { const list = rows(p.words, 26), now = Math.max(0, nowAt(p.words, t)); return `<div style="font-size:${fit(list.length > 1 ? [p.words] : list, 8.8, .46, 78)}cqw"><span class="r">${p.words.map((w, i) => `<span class="${i > now ? 'q' : ''}">${tx(w)}${i === now && t >= p.start - .04 ? `<i style="transform:translateY(${n3(-.5 * (1 - run(w.start, t, .22)) - .05 * Math.sin((t - w.start) * 7))}em) rotate(45deg)"></i>` : ''}</span>`).join(' ')}</span></div>`; }}),
];
export const styles = [...PLATFORMER, ...QUEST, ...ARCADE, ...MOBILE, ...WORLD];
