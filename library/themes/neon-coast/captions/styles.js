// Neon Coast theme caption styles. See /library/_shared/captions.js for the engine.
// Where a style sits: the engine centres the caption on its "bottom" line (.cap has translateY(50%)), so "bottom" is
// where the MIDDLE of the caption goes. Each style wraps in a lane inside x 35-945 (left of the app's buttons), narrower
// than the frame by what its tilt, skew and pop add, and sits high enough that a two-line phrase ends above y 1660,
// where the app safe zone ends for captions, so a storyboard with "captionPlacement": "fixed" shows it there.
// slam-word slams in from 1.06x (not 2.2x) and sets a long word smaller, for the same reason, but never under .28 of
// its size (29 px, above the 28 px the quality check asks of captions); the shared placement (fitCaption in
// /library/_shared/placement.js) shrinks a word still too wide just enough to fit.
// Each also starts below y 1470, as low as a graphic's words may reach (the text safe zone), so a caption does not run
// into a title card: big type stays on one line, two lines only in smaller type, and an entrance or an emphasised word
// grows inside that band (y 1470-1660).
import {esc, bare, clamp, back, eachWord, activeIndex} from '/library/_shared/captions.js';

const EDGE = '#2a0b45', DEEP = '#12041f', RIM = '#ffe0f7', NIGHT = '#1a0b2e', MAG = '#cd37c2', PINK = '#ff4fa8', ORANGE = '#ff9944', SUN = '#ffd166', AQUA = '#3fe0f0', VIOLET = '#8a3fd8';
const FACE = 'linear-gradient(180deg,#9b4dff 0%,#e13fc0 45%,#ff8a3d 80%,#ffc75a 100%)';
/** Layered lettering for gradient-filled words: a dark outline of w em built from offset copies, then a dark edge extruded downward. */
const edge = (w, depth = w * 1.6) => [[w, 0], [-w, 0], [0, w], [0, -w], [w * .7, w * .7], [-w * .7, w * .7], [w * .7, -w * .7], [-w * .7, -w * .7]].map(([x, y]) => `drop-shadow(${x.toFixed(3)}em ${y.toFixed(3)}em 0 ${EDGE})`).concat(`drop-shadow(0 ${depth.toFixed(3)}em 0 ${DEEP})`).join(' ');
/** The same for plain-coloured words, as text-shadow: an outline ring plus the extruded edge. */
const ring = (w, depth = w * 1.5) => [[1, 0], [-1, 0], [0, 1], [0, -1], [.7, .7], [-.7, .7], [.7, -.7], [-.7, -.7], [.92, .38], [-.92, .38], [.92, -.38], [-.92, -.38], [.38, .92], [-.38, .92], [.38, -.92], [-.38, -.92]].map(([x, y]) => `${(x * w).toFixed(3)}em ${(y * w).toFixed(3)}em 0 ${EDGE}`).concat([.33, .66, 1].map(k => `0 ${(w + depth * k).toFixed(3)}em 0 ${DEEP}`)).join(',');
/** A shape with its corners cut off by c (em), for clip-path. */
const cut = c => `polygon(${c}em 0,calc(100% - ${c}em) 0,100% ${c}em,100% calc(100% - ${c}em),calc(100% - ${c}em) 100%,${c}em 100%,0 calc(100% - ${c}em),0 ${c}em)`;
/** Neon tube light round a word, as text-shadow. */
const glow = c => `0 0 .04em #fff,0 0 .1em ${c},0 0 .22em ${c},0 0 .45em ${c}`;
const BIG = '"Big Shoulders"';

export const styles = [
  {
    id: 'panel-pop', name: 'Neon panel', font: 'Big Shoulders',
    description: 'Tall white capitals with a dark edge; the spoken word lands on a magenta-to-orange plate with cut corners. The theme default — reads cleanly over any footage.',
    group: {maxWords: 3, maxChars: 14},
    css: `.cap-panel-pop{bottom:17.9%;left:12%;right:12%;font:900 9cqw/1.4 ${BIG};color:#fff;text-transform:uppercase;letter-spacing:.01em;text-shadow:${ring(.06)}}
          .cap-panel-pop span{display:inline-block;padding:0 .14em;position:relative}
          .cap-panel-pop span.on{text-shadow:none;transform:rotate(-2deg) scale(1.08)}
          .cap-panel-pop span.on::before{content:"";position:absolute;inset:.06em -.04em .02em;background:${EDGE};clip-path:${cut(.2)};z-index:-2}
          .cap-panel-pop span.on::after{content:"";position:absolute;inset:.12em .02em .08em;background:linear-gradient(90deg,${MAG},${ORANGE});clip-path:${cut(.16)};box-shadow:inset 0 0 0 .035em ${RIM};z-index:-1}`,
    render: (p, t) => eachWord(p, t, (w, i, on) => `<span class="${on ? 'on' : ''}">${esc(bare(w.text))}</span>`),
  },
  {
    id: 'gradient-shout', name: 'Sunset shout', font: 'Big Shoulders',
    description: 'Tall capitals; each word fills with the sunset gradient as it is spoken, inside a dark edge with depth, and stays warm afterwards.',
    group: {maxWords: 3, maxChars: 12},
    css: `.cap-gradient-shout{bottom:17.9%;left:13%;right:13%;font:900 9cqw/1.4 ${BIG};color:#fff;text-transform:uppercase;text-shadow:${ring(.06)}}
          .cap-gradient-shout b{font-weight:900;display:inline-block;text-shadow:none;color:transparent;background:${FACE};-webkit-background-clip:text;background-clip:text;filter:${edge(.055)};transform:scale(1.12) rotate(-2deg)}
          .cap-gradient-shout u{text-decoration:none;color:${SUN}}`,
    render: (p, t) => eachWord(p, t, (w, i, on, spoken) => on ? `<b>${esc(bare(w.text))}</b>` : spoken ? `<u>${esc(bare(w.text))}</u>` : esc(bare(w.text))),
  },
  {
    id: 'marker', name: 'Cyan bar', font: 'Big Shoulders',
    description: 'White capitals with a dark edge; a cyan bar with cut corners jumps under each word as it is said.',
    group: {maxWords: 4, maxChars: 20},
    css: `.cap-marker{bottom:17%;font:900 8cqw/1.5 ${BIG};color:#fff;text-transform:uppercase;letter-spacing:.02em;text-shadow:${ring(.06)}}
          .cap-marker span{display:inline-block;padding:0 .1em;position:relative}
          .cap-marker span.on{color:${DEEP};text-shadow:none}
          .cap-marker span.on::before{content:"";position:absolute;inset:.1em -.06em .06em;background:${AQUA};clip-path:${cut(.14)};box-shadow:inset 0 0 0 .04em ${EDGE};z-index:-1}`,
    render: (p, t) => eachWord(p, t, (w, i, on) => `<span class="${on ? 'on' : ''}">${esc(bare(w.text))}</span>`),
  },
  {
    id: 'neon-sign', name: 'Neon sign', font: 'Momo Signature',
    description: 'A script written in neon tube: the spoken word burns white-hot in pink light, the rest glow softly. For night shots and calmer lines.',
    group: {maxWords: 4, maxChars: 22},
    css: `.cap-neon-sign{bottom:17%;left:10%;right:10%;font:400 7.4cqw/1.45 "Momo Signature";color:#ffd9ef;text-shadow:${glow(VIOLET)}}
          .cap-neon-sign b{font-weight:400;display:inline-block;color:#fff6fc;text-shadow:${glow(PINK)};transform:scale(1.08)}`,
    render: (p, t) => eachWord(p, t, (w, i, on) => on ? `<b>${esc(bare(w.text))}</b>` : esc(bare(w.text))),
  },
  {
    id: 'slam-word', name: 'Slam word', font: 'Big Shoulders',
    description: 'One word at a time, slammed in huge in sunset or cyan fill with a dark edge, overshooting with a tilt that alternates. For punchy, fast lines.',
    group: {maxWords: 1, maxChars: 12},
    css: `.cap-slam-word{bottom:18.5%;font:900 12cqw/1.1 ${BIG};text-transform:uppercase}
          .cap-slam-word b{font-weight:900;display:inline-block;color:transparent;background:${FACE};-webkit-background-clip:text;background-clip:text;filter:${edge(.05)}}
          .cap-slam-word b.alt{background:linear-gradient(180deg,#e9fdff 10%,${AQUA} 55%,#7c8cff 95%);-webkit-background-clip:text;background-clip:text}`,
    render: (p, t) => {
      const w = p.words[Math.max(0, activeIndex(p, t))], q = clamp((t - w.start) / .16), n = Math.round(w.start * 10), size = Math.min(1, Math.max(.28, 5 / Math.max(1, bare(w.text).length)));
      return `<b class="${n % 2 ? 'alt' : ''}" style="font-size:${size}em;transform:scale(${(1.06 - .06 * back(q)).toFixed(3)}) rotate(${n % 2 ? 2 : -2.5}deg)">${esc(bare(w.text))}</b>`;
    },
  },
  {
    id: 'night-strip', name: 'Night strip', font: 'Winky Sans',
    description: 'Chunky rounded capitals typed onto a night-violet strip with cut corners, a dark edge and a light rim; the newest word lights up orange.',
    group: {maxWords: 4, maxChars: 22},
    css: `.cap-night-strip{bottom:17.8%;left:12%;right:12%;font:900 6.4cqw/1.3 "Winky Sans";color:${RIM};text-transform:uppercase}
          .cap-night-strip p{display:inline-block;margin:0;background:${NIGHT};padding:.24em .7em .3em;clip-path:${cut(.3)};box-shadow:inset 0 0 0 .07em ${EDGE},inset 0 0 0 .11em ${RIM};transform:rotate(-2deg)}
          .cap-night-strip b{font-weight:900;color:${ORANGE}} .cap-night-strip i{font-style:normal;opacity:0}`,
    render: (p, t) => `<p>${eachWord(p, t, (w, i, on, spoken) => on ? `<b>${esc(w.text)}</b>` : spoken ? esc(w.text) : `<i>${esc(w.text)}</i>`)}</p>`,
  },
];
