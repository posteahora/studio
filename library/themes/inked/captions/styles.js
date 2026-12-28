// Comic's caption styles, five for each look. The engine is /library/_shared/captions.js, the small tools caption-tools.js.
//
// They are drawn in the colours of the video (var(--c-main) and its fellows) and in the faces of the look: Luckiest Guy,
// Protest Strike, Comic Neue. The rules they share:
//   two rows at most, close together, in the lower third;
//   the letters stay small enough that one word never takes the whole width;
//   the word being said answers the voice, the ones said before it stay readable;
//   ink edges are thick and even, nothing thin and crooked.
import {tx, aroundKey, n3, run, hop, clamp, nowAt, keyWord, rows, fit, begun, edge, body} from '/library/_shared/caption-tools.js';

const PALETTE = {main: '#1FB5E8', dark: '#14131F', light: '#FBF3E2', second: '#FFD02E'};
const own = ({css, ...rest}) => ({settles: true, overClip: true, backed: true, palette: PALETTE, group: {maxWords: 4, maxChars: 22}, ...rest, css: css.replaceAll('&', `.cap-${rest.id}`)});
const N = 'var(--c-dark)', S = 'var(--c-main)', L = 'var(--c-light)', Y = 'var(--c-second)';
const BOX = 'bottom:27%;white-space:nowrap;text-transform:uppercase', ROW = '& .r{display:block}& .r span{display:inline-block}';
const LUCKY = 'font-family:"Luckiest Guy";font-weight:400;letter-spacing:.015em;line-height:1.06', STRIKE = 'font-family:"Protest Strike";font-weight:400;line-height:1.08', NEUE = 'font-family:"Comic Neue";font-weight:700;line-height:1.14';
const tilt = i => [-2.4, 1.6, -1.2, 2.2][i % 4];
const wait = `color-mix(in srgb,#fff 66%,${N})`;
/** A slanted strip, a rough cut and a jagged splash, as clip-paths of the box they stand in. */
const STRIP = 'polygon(1.6% 8%,100% 0,98.4% 94%,0 100%)', CUTS = ['polygon(3% 6%,98% 0,100% 90%,0 100%)', 'polygon(0 0,96% 8%,100% 100%,4% 93%)', 'polygon(2% 10%,100% 3%,96% 100%,0 92%)'];
const SPLASH = 'polygon(0 46%,9% 34%,3% 14%,17% 20%,25% 0,36% 14%,50% 1%,62% 15%,78% 0,83% 19%,98% 12%,91% 34%,100% 50%,91% 65%,99% 88%,82% 80%,75% 100%,62% 85%,49% 99%,36% 86%,22% 100%,17% 80%,2% 88%,9% 66%)';

const COVER = [
  own({id: 'cut-letters', name: 'Cut letters', font: 'Luckiest Guy', group: {maxWords: 3, maxChars: 16},
    description: 'White letters on a coloured block with a thick ink edge; the word being said jumps up in yellow. For hooks and loud lines.',
    css: `&{${BOX};${LUCKY};color:#fff}${ROW}& .r+.r{margin-top:.1em}& span span{text-shadow:${edge(N, .75, 1.5, S)}}& .q{color:${wait}}& .on{color:${Y}}`,
    render: (p, t) => { const now = nowAt(p.words, t), list = rows(p.words, 12); return body(p, list, fit(list, 8, .64, 70), (w, i) => { const u = clamp((t - w.start + .04) / .26); return `<span class="${i === now ? 'on' : i > now ? 'q' : ''}" style="transform:translateY(${n3(i === now ? -.16 * Math.sin(Math.PI * u) : 0)}em) rotate(${i === now ? n3(tilt(i) * Math.sin(Math.PI * u)) : 0}deg)">${tx(w)}</span>`; }); }}),
  own({id: 'splash', name: 'Splash', font: 'Luckiest Guy', group: {maxWords: 3, maxChars: 15},
    description: 'A jagged splash bursts behind the word being said and goes with the voice from word to word. For numbers, prices, one strong word.',
    css: `&{${BOX};${LUCKY};color:#fff}${ROW}& .r+.r{margin-top:.34em}& .r{word-spacing:.2em}& span span{position:relative;text-shadow:${edge(N, .75)}}& .on{color:${N};text-shadow:none;z-index:1}& i,& u{position:absolute;inset:-.3em -.42em -.24em;clip-path:${SPLASH};z-index:-1}& i{background:${N};inset:-.42em -.56em -.36em}& u{background:${Y}}& .q{color:${wait}}`,
    render: (p, t) => { const now = nowAt(p.words, t), list = rows(p.words, 11); return body(p, list, fit(list, 7.6, .7, 66), (w, i) => { const k = hop(w.start, t, .24), z = `style="transform:scale(${n3(.4 + .6 * k)}) rotate(${n3((1 - k) * -14)}deg)"`; return `<span class="${i === now ? 'on' : i > now ? 'q' : ''}">${i === now ? `<i ${z}></i><u ${z}></u>` : ''}${tx(w)}</span>`; }); }}),
  own({id: 'title-strips', name: 'Title strips', font: 'Luckiest Guy',
    description: 'Each row stands on its own slanted strip that shoots out from the side, dark, then coloured. For explaining and telling.',
    css: `&{${BOX};${LUCKY};color:#fff}& .r{display:block;width:max-content;margin:0 auto;position:relative;padding:.34em .55em .2em}& .r:before{content:"";position:absolute;inset:0;z-index:-1;background:${N};clip-path:${STRIP}}& .r1{margin-top:-.02em;transform:rotate(-1.5deg)}& .r0{transform:rotate(-1.5deg)}& .r span{opacity:.55}& .r .d{opacity:1}& .r .on{opacity:1;color:${Y}}`,
    render: (p, t) => { const all = rows(p.words, 14), [list, room] = begun(all, t, 1.6), now = nowAt(p.words, t); return `<div style="${room};font-size:${fit(all, 6.6, .62, 66)}cqw">${body(p, list, 1, (w, i) => `<span class="${i === now ? 'on' : i < now ? 'd' : ''}">${tx(w)}</span>`, {row: r => { const k = run(r[0].start, t, .22); return `clip-path:inset(-10% ${n3((1 - k) * 100)}% -10% 0);`; }}).replace('font-size:1cqw', '')}</div>`; }}),
  own({id: 'dotted-letters', name: 'Printed dots', font: 'Luckiest Guy', group: {maxWords: 3, maxChars: 16},
    description: 'Letters printed in dots like an old comic; the voice fills each word with solid colour. For stories and warm topics.',
    css: `&{${BOX};${LUCKY}}${ROW}& .r+.r{margin-top:.08em}& span span{position:relative;color:transparent}& b{font-weight:400;position:absolute;inset:0;color:#fff;text-shadow:${edge(N, .85)};z-index:-2}& i{font-style:normal;position:absolute;inset:0;-webkit-background-clip:text;background-clip:text;color:transparent;background-image:radial-gradient(circle at 50% 50%,${S} 34%,transparent 37%);background-size:.17em .17em}& u{text-decoration:none;position:absolute;inset:0;color:${Y}}`,
    render: (p, t) => { const list = rows(p.words, 12); return body(p, list, fit(list, 8, .64, 70), w => { const k = clamp((t - w.start + .04) / Math.max(.18, Math.min(.42, (w.end ?? w.start + .3) - w.start))); return `<span>${tx(w)}<b>${tx(w)}</b><i>${tx(w)}</i><u style="clip-path:inset(-20% ${n3((1 - k) * 100)}% -20% 0)">${tx(w)}</u></span>`; }); }}),
  own({id: 'issue-title', name: 'Issue title', font: 'Luckiest Guy', group: {maxWords: 4, maxChars: 20},
    description: 'The main word large on a coloured block, the rest of the line small above it on a white strip. For promises and names of things.',
    css: `&{${BOX};color:#fff}& .s{${NEUE};display:block;width:max-content;margin:-.1em auto;padding:.12em .55em .1em;background:#fff;color:${N};border:.6cqw solid ${N};position:relative;z-index:1;transform:rotate(-2deg)}& .m{${LUCKY};display:block;text-shadow:${edge(N, .8, 1.7, S)};color:${Y}}& small{font-size:.62em;color:#fff}& .h{opacity:0}`,
    render: (p, t) => {
      const say = list => list.map(w => `<span class="${t >= w.start - .04 ? '' : 'h'}">${tx(w)}</span>`).join(' ');
      return `<div>${aroundKey(p, list => `<span class="s" style="font-size:${fit([list], 4.7, .6, 60)}cqw;opacity:${t >= list[0].start - .05 ? 1 : 0}">${say(list)}</span>`,
        (m, after) => `<span class="m" style="font-size:${fit([[m, ...after]], 11, .68, 62)}cqw;opacity:${t >= m.start - .04 ? 1 : 0};transform:scale(${n3(1.35 - .35 * hop(m.start, t, .26))}) rotate(-2deg)">${tx(m)}${after.length ? ` <small>${say(after)}</small>` : ''}</span>`)}</div>`;
    }}),
];

const NOVEL = [
  own({id: 'narrator', name: "Narrator's box", font: 'Comic Neue', group: {maxWords: 5, maxChars: 26},
    description: 'A cream box with an ink frame, lettered word by word; a stripe of colour lies under the word being said. For stories told calmly.',
    css: `&{${BOX};${NEUE};color:${N}}& .r{display:block}& .p{width:max-content;margin:0 auto;padding:.42em .7em .36em;background:${L};border:.7cqw solid ${N}}& .r span{display:inline-block;padding:0 .1em;margin:0 -.1em}& .q{opacity:.3}& .on{background:linear-gradient(transparent 58%,${Y} 58%,${Y} 92%,transparent 92%)}`,
    render: (p, t) => { const all = rows(p.words, 16), now = nowAt(p.words, t); return `<div class="p" style="font-size:${fit(all, 6, .6, 68)}cqw;transform:scale(${n3(.94 + .06 * run(p.start, t))})">${all.map(r => `<span class="r">${r.map(w => { const i = p.words.indexOf(w); return `<span class="${i === now ? 'on' : i > now ? 'q' : ''}">${tx(w)}</span>`; }).join(' ')}</span>`).join('')}</div>`; }}),
  own({id: 'says', name: 'Balloon', font: 'Comic Neue', group: {maxWords: 5, maxChars: 26},
    description: 'A white balloon whose tail points up at the speaker; the words are lettered in with the voice. For opinions and first person.',
    css: `&{${BOX};${NEUE};color:${N}}& .r{display:block}& .p{position:relative;width:max-content;margin:0 auto;padding:.62em 1.15em .56em;background:#fff;border:.7cqw solid ${N};border-radius:50%/50%}& svg{position:absolute;left:58%;top:-.98em;width:1.2em;height:1.2em;overflow:visible}& .q{opacity:0}`,
    render: (p, t) => { const all = rows(p.words, 14), k = hop(p.start, t, .28); return `<div class="p" style="font-size:${fit(all, 6, .6, 60)}cqw;transform:scale(${n3(.8 + .2 * k)});transform-origin:62% 0"><svg viewBox="0 0 24 24"><path d="M2 22 L20 1 L15 22" fill="#fff" stroke="${N}" stroke-width="2.6" stroke-linejoin="round"/><path d="M0 24.6 L18 24.6 L15 20 L3 20Z" fill="#fff"/></svg>${all.map(r => `<span class="r">${r.map(w => `<span class="${t >= w.start - .04 ? '' : 'q'}">${tx(w)}</span>`).join(' ')}</span>`).join('')}</div>`; }}),
  own({id: 'stepped-boxes', name: 'Stepped boxes', font: 'Comic Neue', group: {maxWords: 5, maxChars: 26},
    description: 'Two boxes one step apart, cream and coloured, as a page leads the eye down. For cause and effect, question and answer.',
    css: `&{${BOX};${NEUE};color:${N}}& .r{display:block;width:max-content;padding:.3em .6em .24em;border:.7cqw solid ${N}}& .r0{background:${L}}& .r1{background:${Y};margin:-.7cqw 0 0 1.4em}& .w{width:max-content;margin:0 auto}& .q{opacity:.32}`,
    render: (p, t) => { const all = rows(p.words, 13), [list, room] = begun(all, t, 1.7), now = nowAt(p.words, t); return `<div class="w" style="font-size:${fit(all, 6, .6, 58)}cqw;${room}">${list.map((r, n) => { const k = run(r[0].start, t, .2); return `<span class="r r${n}" style="transform:translateX(${n3((n ? 1 : -1) * (1 - k) * .7)}em);opacity:${n3(clamp(k * 3))}">${r.map(w => `<span class="${p.words.indexOf(w) > now ? 'q' : ''}">${tx(w)}</span>`).join(' ')}</span>`; }).join('')}</div>`; }}),
  own({id: 'inked-line', name: 'Inked line', font: 'Protest Strike', group: {maxWords: 4, maxChars: 20},
    description: 'Cream letters with an ink edge, no box; a thick stroke of colour runs under the word being said. For any talk over a good picture.',
    css: `&{${BOX};${STRIKE};color:${L}}${ROW}& .r+.r{margin-top:.16em}& span span{position:relative;text-shadow:${edge(N, .7)}}& i{position:absolute;left:-.04em;right:-.04em;bottom:-.06em;height:.2em;background:${Y};border-radius:.1em;box-shadow:0 0 0 .6cqw ${N};transform-origin:0 50%;z-index:-1}& .q{color:${wait}}`,
    render: (p, t) => { const now = nowAt(p.words, t), list = rows(p.words, 14); return body(p, list, fit(list, 7.6, .56, 72), (w, i) => `<span class="${i > now ? 'q' : ''}">${i === now ? `<i style="transform:scaleX(${n3(run(w.start, t, .22))})"></i>` : ''}${tx(w)}</span>`); }}),
  own({id: 'word-panels', name: 'Word by panel', font: 'Protest Strike', group: {maxWords: 3, maxChars: 16},
    description: 'Every word gets a panel of its own, slanted against the next one; the panel being read takes the colour. For lists and short beats.',
    css: `&{${BOX};${STRIKE};color:${N}}& .r{display:flex;justify-content:center;gap:1cqw}& .r+.r{margin-top:1cqw}& b{position:relative;display:block;font-weight:400;padding:.28em .5em .22em}& b:before,& b:after{content:"";position:absolute;inset:0;z-index:-1;clip-path:polygon(.24em 0,100% 0,calc(100% - .24em) 100%,0 100%);background:${N}}& b:after{inset:.7cqw 1cqw;background:${L}}& b.on:after{background:${Y}}`,
    render: (p, t) => { const now = nowAt(p.words, t), list = rows(p.words, 11); return body(p, list, fit(list, 6.8, .8, 68), (w, i) => { const k = run(w.start, t, .18); return `<b class="${i === now ? 'on' : ''}" style="opacity:${n3(clamp(k * 3))};transform:translateX(${n3((1 - k) * -.5)}em)">${tx(w)}</b>`; }, {gap: ''}); }}),
];

const LOOP = 'M6 30 C2 8 34 3 60 4 C92 5 99 16 97 28 C94 46 60 48 38 46 C14 44 1 38 7 20';
const HALF = [
  own({id: 'marker-stroke', name: 'Marker stroke', font: 'Protest Strike', group: {maxWords: 4, maxChars: 20},
    description: 'White letters; a broad marker stroke with an ink edge draws itself behind the word being said. The everyday style of the look.',
    css: `&{${BOX};${STRIKE};color:#fff}${ROW}& .r+.r{margin-top:.22em}& .r{word-spacing:.08em}& span span{position:relative;text-shadow:${edge(N, .6)}}& i,& u{position:absolute;inset:-.1em -.2em -.06em;border-radius:.2em;transform:rotate(-1.4deg);z-index:-1}& i{background:${S};box-shadow:0 0 0 .65cqw ${N}}& .q{color:${wait}}`,
    render: (p, t) => { const now = nowAt(p.words, t), list = rows(p.words, 13); return body(p, list, fit(list, 7.4, .6, 70), (w, i) => { const k = run(w.start, t, .22); return `<span class="${i > now ? 'q' : ''}">${i === now ? `<i style="right:${n3((1 - k) * 90 - .2 * 0)}%;${k > .98 ? 'right:-.2em' : ''}"></i>` : ''}${tx(w)}</span>`; }); }}),
  own({id: 'filmed-to-drawn', name: 'Filmed to drawn', font: 'Protest Strike', group: {maxWords: 4, maxChars: 20},
    description: 'A plain white line, as filmed; the voice turns it into drawn letters with an ink edge and colour, word by word. The idea of the look in one line.',
    css: `&{${BOX};${STRIKE}}${ROW}& .r+.r{margin-top:.1em}& span span{color:#fff;text-shadow:0 0 1.2cqw rgba(0,0,0,.55),0 0 .5cqw rgba(0,0,0,.5)}& .d{color:${Y}!important;text-shadow:${edge(N, .75, 1.1, S)}!important}`,
    render: (p, t) => { const list = rows(p.words, 14); return body(p, list, fit(list, 7.6, .57, 72), (w, i) => { const said = t >= w.start - .04, u = clamp((t - w.start + .04) / .24); return `<span class="${said ? 'd' : ''}" style="transform:scale(${n3(1 + (said ? .12 * Math.sin(Math.PI * u) : 0))}) rotate(${said ? n3(tilt(i) * .5 * u) : 0}deg)">${tx(w)}</span>`; }); }}),
  own({id: 'paper-cuts', name: 'Paper cuts', font: 'Protest Strike', group: {maxWords: 4, maxChars: 20},
    description: 'Words cut out of white paper and laid on the picture one by one; the last one is coloured. For tips and lists.',
    css: `&{${BOX};${STRIKE};color:${N}}& .r{display:flex;justify-content:center;gap:.1em}& .r+.r{margin-top:.06em}& b{position:relative;display:block;font-weight:400;padding:.22em .36em .16em}& b:before,& b:after{content:"";position:absolute;inset:0;z-index:-1;clip-path:var(--cut);background:${N}}& b:before{inset:-.6cqw}& b:after{background:#fff}& b.on:after{background:${Y}}`,
    render: (p, t) => { const now = nowAt(p.words, t), list = rows(p.words, 12); return body(p, list, fit(list, 7, .74, 70), (w, i) => { const k = hop(w.start, t, .22); return `<b class="${i === now ? 'on' : ''}" style="--cut:${CUTS[i % 3]};opacity:${n3(clamp(k * 4))};transform:rotate(${n3(tilt(i) + (1 - k) * 12)}deg) scale(${n3(1.3 - .3 * k)})">${tx(w)}</b>`; }, {gap: ''}); }}),
  own({id: 'pen-loop', name: 'Pen loop', font: 'Protest Strike', group: {maxWords: 4, maxChars: 18},
    description: 'A thick loop of the pen closes round the main word when it is said. For one important word in a calm line.',
    css: `&{${BOX};${STRIKE};color:#fff}${ROW}& .r+.r{margin-top:.34em}& .r{word-spacing:.12em}& span span{position:relative;text-shadow:${edge(N, .65)}}& svg{position:absolute;left:-.36em;top:-.3em;width:calc(100% + .72em);height:calc(100% + .52em);overflow:visible;z-index:-1}& path{fill:none;stroke-linecap:round;vector-effect:non-scaling-stroke}& .q{color:${wait}}`,
    render: (p, t) => { const now = nowAt(p.words, t), list = rows(p.words, 13), m = keyWord(p); return body(p, list, fit(list, 7.4, .6, 66), (w, i) => { const k = run(m.start, t, .42), d = `d="${LOOP}" pathLength="1" stroke-dasharray="${n3(k)} 2"`; return `<span class="${i > now ? 'q' : ''}">${w === m && t >= m.start ? `<svg viewBox="0 0 100 50" preserveAspectRatio="none"><path ${d} stroke="${N}" style="stroke-width:2.7cqw"/><path ${d} stroke="${Y}" style="stroke-width:1.35cqw"/></svg>` : ''}${tx(w)}</span>`; }); }}),
  own({id: 'half-coloured', name: 'Half coloured', font: 'Protest Strike', group: {maxWords: 4, maxChars: 18},
    description: 'Colour rises into the letters to the middle, the upper half stays white. For calm lines with a touch of the drawing.',
    css: `&{${BOX};${STRIKE};color:#fff}${ROW}& .r+.r{margin-top:.08em}& span span{position:relative;text-shadow:${edge(N, .75)}}& u{position:absolute;inset:0;text-decoration:none;text-shadow:none;color:${S}}`,
    render: (p, t) => { const list = rows(p.words, 13); return body(p, list, fit(list, 8, .58, 72), w => { const k = run(w.start, t, .26); return `<span>${tx(w)}<u style="clip-path:polygon(0 ${n3(100 - 50 * k)}%,100% ${n3(100 - 58 * k)}%,100% 110%,0 110%)">${tx(w)}</u></span>`; }); }}),
];

export const styles = [...COVER, ...NOVEL, ...HALF];
