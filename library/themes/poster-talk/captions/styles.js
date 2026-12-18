// Poster Talk caption styles. See /library/_shared/captions.js for the engine.
// Captions here are quiet: a few small serif words, centred low, appearing as they are said, no box. The loud moments
// are the key words: in the default style a word with emphasis (level 1 or more) is not small serif but a huge
// condensed capital in the theme's red, on a line of its own. White over the footage; a phrase with tone "light"
// (a pale wall, a white shirt) is set in ink instead. Flat: no outlines, no shadows.
import {esc, bare, clamp, back, eachWord} from '/library/_shared/captions.js';

const RED = '#f4231b', ORANGE = '#ea6a3c', INK = '#0e0f12';
const since = (w, t, len = .2) => clamp((t - w.start) / len);
const ease = q => 1 - Math.pow(1 - q, 3);
const key = w => (w.emph ?? 0) >= 1;
/** White over the footage; ink where the phrase sits on something pale (tone "light"). */
const tint = p => p.words[0]?.tone === 'light' ? INK : '#ffffff';
/** The studio's caption cards play these styles over the sample footage, a dark picture. */
export const sampleTone = 'dark';
const f3 = n => n.toFixed(3);

export const styles = [
  {
    id: 'serif-slam', name: 'Serif and slam', font: 'Old Standard TT',
    description: 'The theme default: two or three small serif words centred low, each fading in as it is said; a key word (emphasis 1 or more) instead slams in as a huge condensed red capital on its own line, like a poster title. White over footage, ink on pale shots (tone "light").',
    group: {maxWords: 3, maxChars: 18, pause: .35},
    css: `.cap-serif-slam{bottom:30%;left:6%;right:6%;font:400 4.7cqw/1.15 "Old Standard TT";letter-spacing:.005em}
          .cap-serif-slam span{display:inline-block}
          .cap-serif-slam span.k{display:block;font:900 19cqw/.84 "Sofia Sans Extra Condensed";letter-spacing:-.005em;color:${RED};text-transform:uppercase;margin:.04em 0}`,
    render: (p, t) => `<div style="color:${tint(p)}">${eachWord(p, t, (w, i, on, spoken) => {
      if (!spoken) return '';
      if (key(w)) {
        const q = since(w, t, .24), e = ease(q);
        return `<span class="k" style="opacity:${f3(Math.min(1, q * 3))};transform:scale(${f3(1.3 - .3 * e)});filter:blur(${f3((1 - e) * .12)}em)">${esc(bare(w.text))}</span>`;
      }
      const q = since(w, t, .22);
      return `<span style="opacity:${f3(ease(q))};filter:blur(${f3((1 - ease(q)) * .08)}em)">${esc(bare(w.text))}</span>`;
    })}</div>`,
  },
  {
    id: 'serif-small', name: 'Small serif', font: 'Old Standard TT',
    description: 'Only the quiet half: one to three small serif words centred low, appearing as they are said; key words in italic. For calm stretches, or over busy graphics.',
    group: {maxWords: 3, maxChars: 18, pause: .35},
    css: `.cap-serif-small{bottom:30%;left:8%;right:8%;font:400 4.7cqw/1.15 "Old Standard TT"}
          .cap-serif-small span{display:inline-block} .cap-serif-small span.k{font-family:"Old Standard TT Italic"}`,
    render: (p, t) => `<div style="color:${tint(p)}">${eachWord(p, t, (w, i, on, spoken) => spoken
      ? `<span class="${key(w) ? 'k' : ''}" style="opacity:${f3(ease(since(w, t, .22)))}">${esc(bare(w.text))}</span>` : '')}</div>`,
  },
  {
    id: 'orange-plate', name: 'Orange plate', font: 'Inter Tight',
    description: 'The phrase on one rounded orange plate in white sans that pops in with a slight overshoot; key words are set in an italic serif with a wavy underline. For a line that needs to stand out over any picture.',
    group: {maxWords: 4, maxChars: 26},
    backed: true,
    css: `.cap-orange-plate{bottom:31%;left:8%;right:8%;font:600 5cqw/1.2 "Inter Tight";color:#fff;letter-spacing:-.01em}
          .cap-orange-plate p{display:inline-block;margin:0;background:${ORANGE};border-radius:.32em;padding:.26em .6em .32em;transform-origin:50% 100%}
          .cap-orange-plate span.k{font:400 1.12em/1 "Old Standard TT Italic";text-decoration:underline wavy rgba(255,255,255,.85);text-decoration-thickness:.06em;text-underline-offset:.16em}`,
    render: (p, t) => {
      const first = p.words[0], q = first ? since(first, t, .3) : 1;
      if (!first || t < first.start - .02) return '';
      const words = eachWord(p, t, (w, i, on, spoken) => `<span class="${key(w) ? 'k' : ''}" style="opacity:${spoken ? 1 : .55}">${esc(bare(w.text))}</span>`);
      return `<p style="transform:scale(${f3(back(q))})">${words}</p>`;
    },
  },
];
