// Collage's caption styles, five for each of its looks ("variant" in catalog.json). Paper cut with scissors, words of other people's magazines, torn sheets.
// The ways they move are shared: library/_shared/calm/captions.js. Two rows at most, and one word never takes the whole width.
import {said, point, single, M, D, L, S, SHADE, mix} from '/library/_shared/calm/captions.js';

const PALETTE = {main: '#2A5BC4', dark: '#1C1B24', light: '#F5EFE2', second: '#F3B92F'};
/** What every style here has: the colours it starts with, two rows, and its id in front of every rule. */
const own = ({draw: {css, render}, ...rest}) => ({settles: true, overClip: true, backed: true, palette: PALETTE, group: {maxWords: 5, maxChars: 26}, ...rest, render, css: css.replaceAll('&', `.cap-${rest.id}`)});
const ROUND = 'font-family:"Londrina Solid";font-weight:400;line-height:1.08;letter-spacing:.01em', PLAIN = 'font-family:"DM Sans";font-weight:700;line-height:1.16;letter-spacing:-.015em', FAT = 'font-family:"Abril Fatface";font-weight:400;line-height:1.1', TALL = 'font-family:"Anton";font-weight:400;line-height:1.16;letter-spacing:.01em';
const SLAB = 'font-family:"Alfa Slab One";font-weight:400;line-height:1.14;letter-spacing:-.01em', BOOK = 'font-family:"Zilla Slab";font-weight:600;line-height:1.14;letter-spacing:-.005em';
/** A shape cut by hand with scissors, and a torn edge. */
const CUT = 'polygon(1% 6%,34% 0,71% 4%,99% 1%,100% 52%,98.4% 97%,62% 100%,27% 96%,.6% 99%,0 48%)';
const TORN = 'polygon(0 12%,4% 3%,11% 9%,19% 1%,28% 7%,37% 2%,46% 8%,56% 0,65% 6%,74% 1%,83% 8%,92% 2%,100% 9%,99% 36%,100% 62%,98.6% 90%,93% 98%,84% 92%,75% 100%,66% 93%,56% 99%,47% 92%,37% 100%,28% 94%,18% 99%,9% 92%,2% 98%,.8% 66%,1.4% 40%)';
const PAPER = `background:${L};color:${D}`, KRAFT = `background:${mix('#B98B5C', 78, L)};color:${D}`;

export const styles = [
  own({id: 'cut-shape', name: 'Cut shape', font: 'Londrina Solid',
    description: 'Light letters on a shape cut from coloured paper. The everyday style of the look Coloured paper.',
    draw: said({face: ROUND, adv: .47, size: 7, holder: `padding:.44em .74em .5em;background:${M};color:${L};clip-path:${CUT}`, wait: 'opacity:.46', come: 'fade'})}),
  own({id: 'cut-rows', name: 'Cut strips', font: 'Londrina Solid',
    description: 'Each row on paper of its own colour. For lists, steps, this and that.',
    draw: said({face: ROUND, adv: .47, size: 7, room: 62, row: `width:max-content;margin:0 auto;padding:.2em .56em .26em;background:${M};color:${L};clip-path:${CUT}`, second: `margin-top:.06em;background:${S};color:${D}`, strips: true, words: 'fade'})}),
  own({id: 'paper-leaf', name: 'Leaf behind the word', font: 'Londrina Solid',
    description: 'Light paper, a bright cut leaf behind the word being said. For teaching and explaining.',
    draw: said({face: ROUND, adv: .5, size: 6.8, holder: `padding:.42em .62em .48em;${PAPER};clip-path:${CUT}`, word: 'padding:0 .14em;margin:0 -.05em', mark: `inset:-.02em -.04em -.04em;background:${S};clip-path:polygon(6% 20%,48% 0,96% 12%,100% 70%,58% 100%,3% 88%)`, grow: 'pop', wait: 'opacity:.55', come: 'fade'})}),
  own({id: 'white-edge', name: 'With a white edge', font: 'Londrina Solid', backed: false,
    description: 'Dark letters cut out with a wide light edge, on the picture itself. For any background.',
    draw: said({face: ROUND, adv: .5, size: 7.4, room: 72, holder: `color:${D};-webkit-text-stroke:.26em ${L};paint-order:stroke fill;stroke-linejoin:round;filter:drop-shadow(0 .05em .06em rgba(0,0,0,.35))`, on: `color:${M}`, wait: 'opacity:.6'})}),
  own({id: 'scissors-key', name: 'Main word cut out', font: 'Londrina Solid',
    description: 'The main word large on bright paper, the others small on light paper. For a dish, a name, the point.',
    draw: point({face: PLAIN, adv: .55, size: 4.4, small: `padding:.3em .7em .34em;${PAPER};clip-path:${CUT}`, big: ROUND, wide: .5, large: 12.4, main: `padding:.04em .3em .1em;background:${S};color:${D};clip-path:${CUT}`, come: 'fade'})}),
  own({id: 'cut-letters', name: 'Words from magazines', font: 'Anton',
    description: 'Every word is cut from another magazine: another letter, another paper. The everyday style of the look Letters from magazines.',
    draw: said({face: PLAIN, adv: .62, size: 5.6, room: 66, word: `padding:.1em .22em .14em;margin:.05em -.05em;${PAPER};box-shadow:0 .04em .1em rgba(0,0,0,.3)`, words: 'rise', more: `& .w:nth-child(2n){${FAT};background:${D};color:${L};transform:rotate(-1.6deg)}& .w:nth-child(3n){${TALL};background:${S};color:${D};transform:rotate(1.4deg)}& .r1 .w:nth-child(1){${FAT};background:${M};color:#fff;transform:rotate(1.2deg)}`})}),
  own({id: 'kraft-strip', name: 'Strip of brown paper', font: 'DM Sans',
    description: 'Plain letters on a strip of brown paper. The quietest one, for long explanations.',
    draw: said({face: PLAIN, adv: .55, size: 5, room: 70, most: 20, holder: `padding:.54em .9em .6em;${KRAFT};clip-path:${CUT}`, wait: 'opacity:.44', come: 'fade'})}),
  own({id: 'two-pages', name: 'From two magazines', font: 'Abril Fatface',
    description: 'The first row from one magazine, the second from another. For a question and its answer, news.',
    draw: said({face: FAT, adv: .53, size: 6, room: 62, row: `width:max-content;margin:0 auto;padding:.2em .5em .28em;${PAPER};transform:rotate(-1deg)`, second: `${TALL};letter-spacing:.03em;margin-top:.1em;background:${M};color:#fff;transform:rotate(1deg)`, strips: true, come: 'open', words: 'fade'})}),
  own({id: 'letters-key', name: 'Main word from a cover', font: 'Abril Fatface',
    description: 'The main word large in fat letters, the others small and plain over it. For a name, a number, the point.',
    draw: point({face: PLAIN, adv: .55, size: 4.4, small: `padding:.34em .74em .4em;background:${D};color:${L};transform:rotate(.8deg)`, big: FAT, wide: .57, large: 10.8, main: `padding:0 .24em .08em;${PAPER};transform:rotate(-1deg)`, come: 'open'})}),
  own({id: 'one-cutting', name: 'One word', font: 'Anton', group: {maxWords: 3, maxChars: 16},
    description: 'One cut word at a time on bright paper. For hooks and quick lists.',
    draw: single({face: `${TALL};text-transform:uppercase`, adv: .52, size: 9.8, holder: `padding:.05em .3em .1em;background:${S};color:${D};transform:rotate(-1.4deg);box-shadow:0 .03em .1em rgba(0,0,0,.3)`})}),
  own({id: 'torn-sheet', name: 'Torn sheet', font: 'Alfa Slab One',
    description: 'Heavy letters on a torn light sheet. The everyday style of the look Torn layers.',
    draw: said({face: SLAB, adv: .66, size: 4.8, holder: `padding:.72em 1em .68em;${PAPER};clip-path:${TORN}`, words: 'fade', come: 'fade'})}),
  own({id: 'sheet-on-sheet', name: 'Sheet on a sheet', font: 'Alfa Slab One',
    description: 'A torn sheet with another one, in the colour, seen under it. For the main thought and new parts.',
    draw: said({face: SLAB, adv: .66, size: 4.8, holder: `padding:.8em 1.1em .8em;color:${D}`, words: 'fade', come: 'fade', before: () => `<u style="position:absolute;z-index:-2;inset:.1em -.12em -.2em .2em;background:${M};clip-path:${TORN};transform:rotate(1.6deg)"></u><u style="position:absolute;z-index:-1;inset:0 .1em 0 0;background:${L};clip-path:${TORN}"></u>`})}),
  own({id: 'torn-rows', name: 'Torn strips', font: 'Zilla Slab',
    description: 'Each row on a torn strip of coloured paper. For lists, stops of a trip, this and that.',
    draw: said({face: BOOK, adv: .52, size: 5.8, room: 60, row: `width:max-content;margin:0 auto;padding:.36em .8em .38em;background:${M};color:#fff;clip-path:${TORN}`, second: `margin-top:-.06em;background:${S};color:${D}`, strips: true, come: 'fade', words: 'fade'})}),
  own({id: 'layers-key', name: 'Main word on a layer', font: 'Alfa Slab One',
    description: 'The main word large on a torn sheet of the bright colour, the others small over it. For a place, a price, a name.',
    draw: point({face: `${BOOK};color:#fff;${SHADE}`, adv: .5, size: 5.2, small: 'margin-bottom:.2em', big: SLAB, wide: .7, large: 9, main: `padding:.2em .42em .2em;background:${S};color:${D};clip-path:${TORN}`, come: 'fade'})}),
  own({id: 'slab-note', name: 'Quiet note', font: 'Zilla Slab',
    description: 'Plain slab letters on a dark torn strip. The quietest one, for telling and explaining.',
    draw: said({face: BOOK, adv: .5, size: 5.4, room: 70, most: 20, holder: `padding:.62em 1em .62em;background:${D};color:${L};clip-path:${TORN}`, wait: 'opacity:.46', come: 'fade'})}),
];
