// Cobalt Grid caption styles. See /library/_shared/captions.js for the engine.
// The caption IS the headline: one line of narration at the top of the frame, set flush left on the grid's left
// column and revealed word by word as it is spoken (words still to come are not shown), the newest word coming up
// out of a soft blur. Plain words are a soft white SN Pro; emphasis level 1 is heavy white, 2 is lime, 3 the word in
// black on a square lime block. A word with tone "light" (a light picture) is drawn in dark ink instead.
// Put "captionPlacement": "fixed" in the storyboard so the line stays at the top.
//
// The other styles keep the theme's rules: square corners, no shadows or outlines, and lime (#D7FF3D) as the only
// colour besides white and ink. Each has its own shape and face (fonts/catalog.json): a lime block under the spoken
// word, an ink bar, a white panel, a single notched word, a row of tags, a terminal line, stacked condensed lines and
// a clean sentence. Bottom styles sit in the lane x 70-945 and end above y 1660 (the app safe zone); the engine centres
// a caption on its "bottom" line. Emphasis (w.emph >= 1) turns a word lime where the style has no other highlight.
import {esc, bare, clamp, back, eachWord, activeIndex} from '/library/_shared/captions.js';

const LIME = '#D7FF3D', INKC = '#121318';
/** 0..1 since the word started, over `len` seconds. */
const since = (w, t, len = .18) => clamp((t - w.start) / len);
const key = w => (w.emph ?? 0) >= 1;

const fx = n => n.toFixed(3);
const up = (w, t, len = .2) => 1 - Math.pow(1 - clamp((t - w.start) / len), 3);
const INK = {cobalt: {plain: 'rgba(255,255,255,.8)', bold: '#ffffff', serif: '#D7FF3D', hlInk: '#121318', hl: '--hl:#D7FF3D;--hlb:#D7FF3D;--hlc:#121318;'}, dark: {plain: '#b9b9be', bold: '#ffffff', serif: '#e9e9ec'}, light: {plain: '#6b6b70', bold: '#111113', serif: '#2c2c30'},
  charcoal: {plain: 'rgba(250,249,245,.62)', bold: '#faf9f5', serif: '#d97757', hl: '--hl:#d97757;--hlb:#d97757;--hlc:#ffffff;'},
  sky: {plain: 'rgba(16,19,42,.6)', bold: '#10132a', serif: '#c4461c', hl: '--hl:rgba(255,255,255,.9);--hlb:#ffffff;--hlc:#e0652f;'},
  clay: {plain: 'rgba(20,20,19,.62)', bold: '#141413', serif: '#ffffff', glow: 'text-shadow:none;', hl: '--hl:rgba(255,255,255,.85);--hlb:#ffffff;--hlc:#141413;'},
  claude: {plain: '#6b6a64', bold: '#141413', serif: '#c6523a', hl: '--hl:rgba(217,119,87,.32);--hlb:rgba(198,82,58,.75);--hlc:#c6523a;'},
  uv: {plain: '#cbbcff', bold: '#ffffff', serif: '#ff8be6', glow: 'text-shadow:none;', hl: '--hl:rgba(255,61,190,.5);--hlb:rgba(255,130,225,.95);--hlc:#ff6be0;'}};

function word(w, t, i, active) {
  if (t < w.start - .02) return '';
  const q = up(w, t), tone = INK[INK[w.tone] ? w.tone : 'cobalt'], lvl = w.emph ?? 0;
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
  {
    id: 'top-line', name: 'Grid line', font: 'SN Pro',
    description: 'The theme default: one sentence of narration at the top, flush left on the grid (one or two balanced lines), revealed word by word out of a soft blur; key words heavy white (level 1), lime (level 2) or black on a square lime block (level 3). Dark ink on light pictures.',
    group: {maxWords: 11, maxChars: 52, pause: .45},
    css: `.cap-top-line{top:13.6%;bottom:auto;left:6.5%;right:6.5%;text-align:left;transform:none;font:500 4.6cqw/1.3 SN Pro;letter-spacing:-.015em;white-space:normal;text-wrap:balance}
          .cap-top-line .w{display:inline-block;position:relative;margin:0 .02em}
          .cap-top-line .bd{font-weight:800}
          .cap-top-line .sf{font-weight:800}
          .cap-top-line .hl{padding:0 .14em}
          .cap-top-line .hl em{position:absolute;inset:-.02em 0 -.04em;background:var(--hl,rgba(59,91,219,.48));border:.12cqw solid var(--hlb,rgba(123,150,255,.7));border-radius:0;transform-origin:0 50%}
          .cap-top-line .hl b{position:relative;font-weight:800}
          .cap-top-line .hl u{position:absolute;right:-.06em;top:-.08em;bottom:-.1em;width:.25cqw;background:var(--hlc,#7b96ff)}`,
    render: (p, t) => {
      let active = -1; p.words.forEach((w, i) => { if (t >= w.start) active = i; });
      return p.words.map((w, i) => word(w, t, i, i === active)).filter(Boolean).join(' ');
    },
  },
  {
    id: 'lime-block', name: 'Lime block', font: 'Stack Sans Headline',
    description: 'White headline type in sentence case; a square lime block slides under each word as it is spoken and the word turns ink. Clean over most footage.',
    group: {maxWords: 4, maxChars: 22},
    css: `.cap-lime-block{bottom:18%;left:7%;right:13%;font:700 7.4cqw/1.34 "Stack Sans Headline";color:#fff;letter-spacing:-.01em}
          .cap-lime-block span{display:inline-block;position:relative;padding:0 .1em}
          .cap-lime-block span.on{color:${INKC}}
          .cap-lime-block span.on::before{content:"";position:absolute;inset:.06em 0 .02em;background:${LIME};z-index:-1;transform:scaleX(var(--q,1));transform-origin:0 50%}`,
    render: (p, t) => eachWord(p, t, (w, i, on) => on ? `<span class="on" style="--q:${since(w, t, .14).toFixed(3)}">${esc(bare(w.text))}</span>` : `<span>${esc(bare(w.text))}</span>`),
  },
  {
    id: 'ink-bar', name: 'Ink bar', font: 'Strichpunkt Sans',
    description: 'The phrase set flush left on solid ink bars, one per line; words still to come wait at half strength and the spoken word lights up lime. Readable on any picture.',
    group: {maxWords: 4, maxChars: 20},
    css: `.cap-ink-bar{bottom:17.6%;left:6.5%;right:12.5%;text-align:left;font:800 7.4cqw/1.55 "Strichpunkt Sans";color:#fff}
          .cap-ink-bar p{display:inline;margin:0;background:${INKC};padding:.16em .34em .2em;-webkit-box-decoration-break:clone;box-decoration-break:clone}
          .cap-ink-bar b{font-weight:800;color:${LIME}} .cap-ink-bar i{font-style:normal;opacity:.62}`,
    render: (p, t) => `<p>${eachWord(p, t, (w, i, on, spoken) => on ? `<b>${esc(w.text)}</b>` : spoken ? esc(w.text) : `<i>${esc(w.text)}</i>`)}</p>`,
  },
  {
    id: 'white-panel', name: 'White panel', font: 'Geomini',
    description: 'Ink words on a square white panel, like the theme\'s cards; the spoken word sits on a lime block. For busy or bright footage.',
    group: {maxWords: 4, maxChars: 22},
    css: `.cap-white-panel{bottom:18%;left:8%;right:14%;font:700 6.4cqw/1.28 Geomini;color:${INKC};letter-spacing:-.01em}
          .cap-white-panel p{display:inline-block;position:relative;z-index:0;margin:0;background:#fff;padding:.3em .46em .36em;max-width:100%}
          .cap-white-panel span{display:inline-block;position:relative;padding:0 .08em}
          .cap-white-panel span.on::before{content:"";position:absolute;inset:.04em -.02em 0;background:${LIME};z-index:-1}`,
    render: (p, t) => `<p>${eachWord(p, t, (w, i, on) => `<span class="${on ? 'on' : ''}">${esc(bare(w.text))}</span>`)}</p>`,
  },
  {
    id: 'notch-word', name: 'Notch word', font: 'Stack Sans Notch',
    description: 'One word at a time in big notched capitals, popping in with a slight overshoot; emphasised words are lime. For fast, punchy lines.',
    group: {maxWords: 1, maxChars: 12},
    css: `.cap-notch-word{bottom:19%;left:6%;right:12%;font:700 13cqw/1 "Stack Sans Notch";color:#fff;text-transform:uppercase;letter-spacing:-.01em}
          .cap-notch-word b{font-weight:700;display:inline-block} .cap-notch-word b.k{color:${LIME}}`,
    render: (p, t) => {
      const w = p.words[Math.max(0, activeIndex(p, t))], q = since(w, t, .2), size = Math.min(1, Math.max(.3, 6.5 / Math.max(1, bare(w.text).length)));
      return `<b class="${key(w) ? 'k' : ''}" style="font-size:${size.toFixed(3)}em;opacity:${Math.min(1, q * 2.5).toFixed(3)};transform:scale(${(.9 + .1 * back(q)).toFixed(3)})">${esc(bare(w.text))}</b>`;
    },
  },
  {
    id: 'tag-row', name: 'Tag row', font: 'Cascadia Mono',
    description: 'Each word drops in as its own rectangular tag in mono capitals, flush left; spoken tags are white, the current one lime. Feels like product UI.',
    group: {maxWords: 5, maxChars: 28},
    css: `.cap-tag-row{bottom:17.4%;left:6.5%;right:12.5%;text-align:left;font:500 4.6cqw/1 "Cascadia Mono";text-transform:uppercase;letter-spacing:.04em;color:${INKC}}
          .cap-tag-row span{display:inline-block;margin:0 .2em .3em 0;padding:.34em .5em;background:#fff}
          .cap-tag-row span.on{background:${LIME}}`,
    render: (p, t) => eachWord(p, t, (w, i, on, spoken) => {
      if (!spoken) return '';
      const q = since(w, t, .16);
      return `<span class="${on ? 'on' : ''}" style="opacity:${Math.min(1, q * 2).toFixed(3)};transform:translateY(${((1 - q) * -.4).toFixed(3)}em)">${esc(bare(w.text))}</span>`;
    }),
  },
  {
    id: 'terminal', name: 'Terminal', font: 'Cascadia Mono',
    description: 'Typed letter by letter at the top of the frame on an ink panel, after a lime prompt, with a blinking lime cursor; emphasised words are lime. For tech and how-to videos.',
    group: {maxWords: 7, maxChars: 34, pause: .45},
    css: `.cap-terminal{top:12.8%;bottom:auto;left:6.5%;right:6.5%;transform:none;text-align:left;font:500 4.6cqw/1.4 "Cascadia Mono";color:#fff}
          .cap-terminal p{display:inline-block;margin:0;background:${INKC};padding:.46em .7em .5em;max-width:100%}
          .cap-terminal s{text-decoration:none;color:${LIME};margin-right:.45em}
          .cap-terminal b{font-weight:500;color:${LIME}}
          .cap-terminal u{display:inline-block;width:.58em;height:1.02em;background:${LIME};vertical-align:-.16em;margin-left:.06em;text-decoration:none}`,
    render: (p, t) => {
      const active = activeIndex(p, t);
      const typed = p.words.slice(0, active + 1).map((w, i) => {
        const len = [...w.text].length, d = Math.max(.08, Math.min(.35, (w.end ?? w.start + .3) - w.start));
        const txt = esc([...w.text].slice(0, i < active ? len : Math.ceil(len * clamp((t - w.start) / d))).join(''));
        return key(w) ? `<b>${txt}</b>` : txt;
      }).join(' ');
      return `<p><s>›</s>${typed}${Math.floor(t * 2.4) % 2 ? '' : '<u></u>'}</p>`;
    },
  },
  {
    id: 'stack-lines', name: 'Stacked lines', font: 'Zalando Sans',
    description: 'Heavy condensed lines stacked flush left at the top, each word rising into place as it is said; emphasised words are lime. A bolder take on the grid line.',
    group: {maxWords: 5, maxChars: 20, pause: .45},
    css: `.cap-stack-lines{top:12.8%;bottom:auto;left:6.5%;right:8%;transform:none;text-align:left;font:900 9.6cqw/1.02 "Zalando Sans";font-variation-settings:"wdth" 75;color:#fff;letter-spacing:-.01em}
          .cap-stack-lines span{display:inline-block} .cap-stack-lines span.k{color:${LIME}}`,
    render: (p, t) => eachWord(p, t, (w, i, on, spoken) => {
      if (!spoken) return '';
      const q = since(w, t, .22), e = 1 - Math.pow(1 - q, 3);
      return `<span class="${key(w) ? 'k' : ''}" style="opacity:${Math.min(1, q * 2).toFixed(3)};transform:translateY(${((1 - e) * .32).toFixed(3)}em)">${esc(bare(w.text))}</span>`;
    }),
  },
  {
    id: 'clean-sentence', name: 'Clean sentence', font: 'Clarity City',
    description: 'A calm round sans, centred low: the whole phrase shows at half strength, spoken words turn white and the current word lime. For talking-head and calmer videos.',
    group: {maxWords: 6, maxChars: 30},
    css: `.cap-clean-sentence{bottom:17.6%;left:8%;right:12%;font:600 6.4cqw/1.32 "Clarity City";color:rgba(255,255,255,.5);letter-spacing:-.005em}
          .cap-clean-sentence span{display:inline-block} .cap-clean-sentence span.s{color:#fff} .cap-clean-sentence span.on{color:${LIME}}`,
    render: (p, t) => eachWord(p, t, (w, i, on, spoken) => `<span class="${on ? 'on' : spoken ? 's' : ''}">${esc(w.text)}</span>`),
  },
];
