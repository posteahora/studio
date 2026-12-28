// Press's caption styles, five for each of its looks ("variant" in catalog.json). A front page, printed dots, cuttings with a marker.
// The ways they move are shared: library/_shared/calm/captions.js. Two rows at most, and one word never takes the whole width.
import {said, point, single, M, D, L, S, SHADE} from '/library/_shared/calm/captions.js';

const PALETTE = {main: '#2348B0', dark: '#17161B', light: '#F5E3D6', second: '#F2A99B'};
/** What every style here has: the colours it starts with, two rows, and its id in front of every rule. */
const own = ({draw: {css, render}, ...rest}) => ({settles: true, overClip: true, backed: true, palette: PALETTE, group: {maxWords: 5, maxChars: 26}, ...rest, render, css: css.replaceAll('&', `.cap-${rest.id}`)});
const TITLE = 'font-family:"DM Serif Display";font-weight:400;line-height:1.1;letter-spacing:-.005em', TEXT = 'font-family:"Source Serif 4";font-weight:500;line-height:1.18;letter-spacing:-.005em';
const TALL = 'font-family:"League Gothic";font-weight:400;line-height:1.04;letter-spacing:.012em;text-transform:uppercase', SANS = 'font-family:"Archivo";font-weight:600;line-height:1.16;letter-spacing:-.01em', CASLON = 'font-family:"Libre Caslon Text";font-weight:700;line-height:1.16;letter-spacing:-.02em', PEN = 'font-family:"Caveat";font-weight:700;line-height:1';
const CUT = 'polygon(1% 6%,34% 0,71% 4%,99% 1%,100% 52%,98.4% 97%,62% 100%,27% 96%,.6% 99%,0 48%)';
const PAPER = `background:${L};color:${D}`, DESK = `background:#FBF8F1;color:${D}`;
/** Printed dots that fade out from one edge. */
const DOTS = `background:radial-gradient(circle,${S} 38%,transparent 42%) 0 0/.26em .26em;-webkit-mask:linear-gradient(0deg,#000,transparent);mask:linear-gradient(0deg,#000,transparent)`;

export const styles = [
  own({id: 'first-page', name: 'First page', font: 'DM Serif Display',
    description: 'Serif letters on salmon paper under one firm rule. The everyday style of the look Front page.',
    draw: said({face: TITLE, adv: .5, size: 6.4, holder: `padding:.56em .8em .54em;${PAPER};border-top:.13em solid ${D}`, words: 'fade'})}),
  own({id: 'ink-line', name: 'Line in ink', font: 'DM Serif Display',
    description: 'Salmon paper, a line in the ink of the issue under the word being said. For reviews and reasons.',
    draw: said({face: TITLE, adv: .5, size: 6.4, holder: `padding:.46em .8em .56em;${PAPER}`, wait: 'opacity:.44', on: `color:${M}`, mark: `left:0;right:0;bottom:-.02em;height:.07em;background:${M}`})}),
  own({id: 'leader', name: 'Leading article', font: 'Source Serif 4',
    description: 'Small serif letters beside a rule in the colour. The quietest one, for long explanations.',
    draw: said({face: TEXT, adv: .5, size: 5.2, room: 68, most: 20, holder: `padding:.52em .9em .56em .84em;text-align:left;${PAPER};border-left:.2em solid ${M}`, wait: 'opacity:.44'})}),
  own({id: 'two-columns', name: 'Two headings', font: 'DM Serif Display',
    description: 'The first row on paper, the second in white on the ink. For news and what it means.',
    draw: said({face: TITLE, adv: .5, size: 6.2, room: 62, row: `width:max-content;padding:.2em .56em .3em;${PAPER}`, second: `background:${M};color:#fff`, strips: true, come: 'open', words: 'fade'})}),
  own({id: 'page-key', name: 'Main word of the page', font: 'DM Serif Display',
    description: 'The main word large on paper, the others small on the ink over it. For a figure, a name, news.',
    draw: point({face: TEXT, adv: .52, size: 4.6, small: `padding:.26em .74em .34em;background:${M};color:#fff`, big: TITLE, wide: .52, large: 11.6, main: `padding:0 .26em .1em;${PAPER}`, come: 'open'})}),
  own({id: 'dotted-plate', name: 'Plate with dots', font: 'League Gothic',
    description: 'Tall letters on a plate of ink, printed dots come up from below. The everyday style of the look Printed dots.',
    draw: said({face: TALL, adv: .39, size: 8, holder: `padding:.34em .6em .4em;background:${M};color:#fff`, words: 'fade', before: () => `<u style="position:absolute;z-index:-1;left:0;right:0;bottom:0;height:.8em;opacity:.55;${DOTS}"></u>`})}),
  own({id: 'second-ink', name: 'Second ink', font: 'League Gothic',
    description: 'White paper, the word being said in a block of the second ink. For lists, lines of a song, launches.',
    draw: said({face: TALL, adv: .42, size: 7.8, holder: `padding:.28em .42em .32em;${PAPER}`, word: 'padding:.01em .12em .03em;margin:0 -.04em', mark: `inset:0;background:${S}`, grow: 'y', wait: 'opacity:.46'})}),
  own({id: 'dots-rows', name: 'Rows of a poster', font: 'League Gothic',
    description: 'Each row on a plate of its own ink. For dates, names, this and that.',
    draw: said({face: TALL, adv: .39, size: 8, room: 62, row: `width:max-content;margin:0 auto;padding:.12em .38em .16em;background:${M};color:#fff`, second: `margin-top:.06em;background:${S};color:${D}`, strips: true, come: 'open', words: 'fade'})}),
  own({id: 'dots-key', name: 'Main word of a poster', font: 'League Gothic',
    description: 'The main word tall and large on the ink, the others small and plain. For an event, a number, a price.',
    draw: point({face: SANS, adv: .56, size: 4.4, small: `padding:.34em .76em .4em;${PAPER}`, big: TALL, wide: .42, large: 13.4, main: `padding:.02em .22em .05em;background:${M};color:#fff`, come: 'open'})}),
  own({id: 'one-poster', name: 'One word', font: 'League Gothic', group: {maxWords: 3, maxChars: 16},
    description: 'One tall word at a time on the second ink. For hooks and quick lists.',
    draw: single({face: TALL, adv: .43, size: 12.4, holder: `padding:.02em .24em .06em;background:${S};color:${D}`, come: 'open'})}),
  own({id: 'marked-word', name: 'Under a marker', font: 'Libre Caslon Text',
    description: 'A cut article; a marker goes over the words as they are said and stays. The everyday style of the look Cuttings.',
    draw: said({face: CASLON, adv: .57, size: 5.2, holder: `padding:.56em .8em .6em;${DESK};clip-path:${CUT}`, mark: `inset:.06em -.14em .02em;background:${S};border-radius:.1em .24em .14em .2em`, stay: true, wait: 'opacity:.62', come: 'fade'})}),
  own({id: 'circled', name: 'Circled by pen', font: 'Libre Caslon Text',
    description: 'A cut article; a pen draws a ring round the word being said. For the detail that matters.',
    draw: said({face: CASLON, adv: .57, size: 5.2, holder: `padding:.66em .9em .7em;${DESK};clip-path:${CUT}`, mark: `inset:-.1em -.2em -.12em;border:.07em solid ${M};border-radius:52% 48% 46% 54%/58% 46% 54% 42%;transform:rotate(-2deg)`, grow: 'pop', wait: 'opacity:.5', come: 'fade'})}),
  own({id: 'pen-note', name: 'Note by pen', font: 'Caveat',
    description: 'Letters by pen on a strip of paper. For asides, advice, doubts.',
    draw: said({face: PEN, adv: .41, size: 7.6, room: 66, holder: `padding:.34em .74em .4em;${DESK};color:${M};clip-path:${CUT}`, words: 'fade', come: 'fade'})}),
  own({id: 'two-cuttings', name: 'Two cuttings', font: 'Libre Caslon Text',
    description: 'Each row is a cutting of its own, laid a little askew. For news, facts, this and that.',
    draw: said({face: CASLON, adv: .57, size: 5.2, room: 60, row: `width:max-content;margin:0 auto;padding:.3em .64em .36em;${DESK};transform:rotate(-1deg)`, second: `margin-top:.1em;background:${S};transform:rotate(.8deg)`, strips: true, come: 'open', words: 'fade'})}),
  own({id: 'cutting-key', name: 'Main word under a marker', font: 'Libre Caslon Text',
    description: 'The main word large on a cutting with a marker over it, the others by pen. For a name, a date, the point.',
    draw: point({face: `${PEN};color:#fff;${SHADE}`, adv: .4, size: 7, small: 'margin-bottom:.1em', big: `${CASLON};color:${D}`, wide: .62, large: 9.6, main: 'padding:.12em .3em .18em;background:#FBF8F1', mark: `left:.18em;right:.18em;top:.34em;bottom:.24em;background:${S};z-index:-1;border-radius:.06em .16em .1em .14em`, come: 'fade'})}),
];
