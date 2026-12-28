// Minimal (Launch Day) caption styles. See /library/_shared/captions.js for the engine.
// The caption IS the headline: one line of narration at the top of the frame, revealed word by word as it is
// spoken (words still to come are not shown), the newest word coming up out of a soft blur. Plain words are a
// medium grey Akt; emphasis level 1 is bold, 2 an upright Redaction serif, 3 the word in white on a solid blue
// highlight with a thin cursor bar. A word with tone "light" (a light picture) is drawn in dark ink; tone "dark" in white.
// Put "captionPlacement": "fixed" in the storyboard so the line stays at the top.
//
// The other styles keep the theme's rules: rounded like its chips and cards, flat (no shadows, outlines or
// gradients), and one electric blue (#2347F5) as the only colour besides white, paper and ink. Each has its own shape
// and face (fonts/catalog.json): a blue chip under the spoken word, a white pill, a growing underline, a chat
// bubble, a search bar, a serif quote, one word on a card and a marker on key words. Bottom styles sit in the lane
// x 70-945 and end above y 1660 (the app safe zone); the engine centres a caption on its "bottom" line.
// Emphasis (w.emph >= 1) is what the marker and word-card styles pick out.
import {esc, bare, clamp, back, eachWord, activeIndex} from '/library/_shared/captions.js';

const BLUE = '#2347F5', INKC = '#15161A', LINE = '#DEDBD3';
/** 0..1 since the word started, over `len` seconds. */
const since = (w, t, len = .18) => clamp((t - w.start) / len);
const key = w => (w.emph ?? 0) >= 1;
const ease = q => 1 - Math.pow(1 - q, 3);
/** Text colour for a phrase without its own plate: ink on the paper stage, white over dark pictures. */
const DARK_TONES = new Set(['dark', 'charcoal', 'uv']);
const tint = p => DARK_TONES.has(p.words[0]?.tone) ? '#ffffff' : INKC;
/** The studio's caption cards play these styles over the sample footage, a dark picture. */
export const sampleTone = 'dark';

const fx = n => n.toFixed(3);
const up = (w, t, len = .2) => 1 - Math.pow(1 - clamp((t - w.start) / len), 3);
const SOLID = '--hl:#2347f5;--hlb:#2347f5;--hlc:#2347f5;';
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
  {
    id: 'top-line', name: 'Top line', font: 'Akt',
    description: 'The theme default: one sentence of narration at the top (one or two balanced lines), revealed word by word out of a soft blur; key words bold (level 1), an upright Redaction serif (level 2) or white on a solid blue highlight with a cursor bar (level 3). Dark ink on light shots (tone "light").',
    group: {maxWords: 11, maxChars: 52, pause: .45},
    css: `.cap-top-line{top:13.6%;bottom:auto;transform:none;font:500 4.6cqw/1.3 Akt;letter-spacing:-.015em;white-space:normal;text-wrap:balance}
          .cap-top-line .w{display:inline-block;position:relative;margin:0 .02em}
          .cap-top-line .bd{font-weight:700}
          .cap-top-line .sf{font:700 1.18em/1 Redaction;letter-spacing:0}
          .cap-top-line .hl{padding:0 .14em}
          .cap-top-line .hl em{position:absolute;inset:-.02em 0 -.04em;background:var(--hl,#2347f5);border:.12cqw solid var(--hlb,#2347f5);box-shadow:none;border-radius:.16em;transform-origin:0 50%}
          .cap-top-line .hl b{position:relative;font-weight:700}
          .cap-top-line .hl u{position:absolute;right:-.06em;top:-.08em;bottom:-.1em;width:.25cqw;background:var(--hlc,#2347f5)}`,
    render: (p, t) => {
      let active = -1; p.words.forEach((w, i) => { if (t >= w.start) active = i; });
      return p.words.map((w, i) => word(w, t, i, i === active)).filter(Boolean).join(' ');
    },
  },

  {
    id: 'blue-chip', name: 'Blue chip', font: 'Firjar',
    description: 'Words in sentence case (ink on the paper stage, white over dark pictures); the spoken word jumps onto a solid blue rounded chip, like the theme\'s chips. Clean over most footage.',
    group: {maxWords: 4, maxChars: 22},
    css: `.cap-blue-chip{bottom:18%;left:7%;right:13%;font:700 7cqw/1.36 Firjar;letter-spacing:-.01em}
          .cap-blue-chip span.on{color:#fff}
          .cap-blue-chip span{display:inline-block;position:relative;padding:0 .16em}
          .cap-blue-chip span.on::before{content:"";position:absolute;inset:.02em -.02em -.02em;background:${BLUE};border-radius:.3em;z-index:-1;transform:scale(var(--q,1))}`,
    render: (p, t) => `<div style="color:${tint(p)}">${eachWord(p, t, (w, i, on) => on ? `<span class="on" style="--q:${back(since(w, t, .2)).toFixed(3)}">${esc(bare(w.text))}</span>` : `<span>${esc(bare(w.text))}</span>`)}</div>`,
  },
  {
    id: 'pill', name: 'White pill', font: 'Miranda Sans',
    description: 'The phrase in ink on one fully rounded white pill; words still to come wait in grey and the spoken word turns blue. Readable on any picture.',
    group: {maxWords: 4, maxChars: 18},
    css: `.cap-pill{bottom:18%;left:7%;right:13%;font:700 7.4cqw/1.2 "Miranda Sans";color:${INKC};letter-spacing:-.005em}
          .cap-pill p{display:inline-block;margin:0;background:#fff;border:.22cqw solid ${LINE};border-radius:999px;padding:.3em .72em .36em;max-width:100%}
          .cap-pill i{font-style:normal;color:#7d7c77} .cap-pill b{font-weight:700;color:${BLUE}}`,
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
      const w = p.words[Math.max(0, activeIndex(p, t))], q = since(w, t, .22), size = Math.min(1, Math.max(.36, 9.5 / Math.max(1, bare(w.text).length)));
      // The card is solid from its first frame: a fade on every word reads as flicker.
      return `<b class="${key(w) ? 'k' : ''}" style="font-size:${size.toFixed(3)}em;transform:translateY(${((1 - ease(q)) * .12).toFixed(3)}em) scale(${(.92 + .08 * back(q)).toFixed(3)})">${esc(bare(w.text))}</b>`;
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
