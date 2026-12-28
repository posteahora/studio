// Lesson's caption styles, five for each of its looks ("variant" in catalog.json). Chalk on a board, markers on white, light lines on blue.
// The ways they move are shared: library/_shared/calm/captions.js. Two rows at most, and one word never takes the whole width.
import {said, point, single, M, D, L, S, SHADE, mix} from '/library/_shared/calm/captions.js';

const PALETTE = {main: '#2A62B0', dark: '#23443A', light: '#F5F4EC', second: '#F4D35E'};
/** What every style here has: the colours it starts with, two rows, and its id in front of every rule. */
const own = ({draw: {css, render}, ...rest}) => ({settles: true, overClip: true, backed: true, palette: PALETTE, group: {maxWords: 5, maxChars: 26}, ...rest, render, css: css.replaceAll('&', `.cap-${rest.id}`)});
const CHALK = 'font-family:"Cabin Sketch";font-weight:700;line-height:1.12;letter-spacing:0', HAND = 'font-family:"Patrick Hand";font-weight:400;line-height:1.08;letter-spacing:0';
const PEN = 'font-family:"Shantell Sans";font-weight:700;line-height:1.16;letter-spacing:-.02em', PLAIN = 'font-family:"Shantell Sans";font-weight:500;line-height:1.18;letter-spacing:-.015em', DRAFT = 'font-family:"Architects Daughter";font-weight:400;line-height:1.16;letter-spacing:-.02em', MONO = 'font-family:"Share Tech Mono";font-weight:400;line-height:1.18;letter-spacing:-.02em';
const BOARD = `background:${D};color:${L}`, WHITE = `background:#FCFCFA;color:${D};box-shadow:0 .06em .3em rgba(0,0,0,.24)`, BLUE = `background:${M};color:#fff`;
/** A frame by hand: its corners are not quite even. */
const RIM = c => `content:"";position:absolute;inset:.2em;border:.055em solid ${c};border-radius:.3em .1em .36em .14em/.12em .34em .1em .3em`;
/** A dimension under the words: a line with two arrows that grows with the voice. */
const size = (p, t, {far}) => `<u style="position:absolute;left:.9em;right:.9em;bottom:.42em;height:.36em;transform:scaleX(${Math.max(.04, far).toFixed(3)});transform-origin:0 50%;background:linear-gradient(${S},${S}) 50% 50%/100% .05em no-repeat,linear-gradient(${S},${S}) 0 50%/.05em 100% no-repeat,linear-gradient(${S},${S}) 100% 50%/.05em 100% no-repeat"></u>`;

export const styles = [
  own({id: 'chalk-board', name: 'Chalk on a board', font: 'Cabin Sketch',
    description: 'Letters of chalk on a piece of a board inside a frame by hand. The everyday style of the look Chalk.',
    draw: said({face: CHALK, adv: .55, size: 6.2, holder: `padding:.6em .9em .66em;border-radius:.16em;${BOARD}`, words: 'fade', more: `& .p:after{${RIM(mix(L, 80, 'transparent'))}}`})}),
  own({id: 'chalk-under', name: 'Underlined with chalk', font: 'Patrick Hand',
    description: 'Letters by hand on a board, a stroke of bright chalk under the word being said. For rules, terms, lists.',
    draw: said({face: HAND, adv: .45, size: 7.4, holder: `padding:.34em .8em .52em;border-radius:.14em;${BOARD}`, wait: 'opacity:.52', mark: `left:-.04em;right:-.04em;bottom:-.02em;height:.1em;background:${S};border-radius:50% 40% 60% 30%`})}),
  own({id: 'chalk-open', name: 'Chalk on the picture', font: 'Cabin Sketch', backed: false,
    description: 'White letters of chalk on the picture itself, the word being said in bright chalk. For a dark plain background.',
    draw: said({face: CHALK, adv: .55, size: 6.8, room: 72, holder: `color:#fff;${SHADE}`, on: `color:${S}`, wait: 'opacity:.62'})}),
  own({id: 'chalk-key', name: 'Main word in chalk', font: 'Cabin Sketch',
    description: 'The main word large in bright chalk on a board, the others small by hand. For a term, a figure, a rule.',
    draw: point({face: `${HAND};color:${L}`, adv: .45, size: 6, small: 'padding:.16em .8em .22em;border-radius:.2em;background:var(--c-dark)', big: `${CHALK};color:${S}`, wide: .58, large: 10.6, main: `padding:.08em .4em .16em;border-radius:.1em;${BOARD};color:${S}`})}),
  own({id: 'desk-note', name: 'Quiet note', font: 'Patrick Hand',
    description: 'Small letters by hand on a dark board. The quietest one, for long explanations.',
    draw: said({face: HAND, adv: .44, size: 6.4, room: 70, most: 21, holder: `padding:.4em .9em .5em;border-radius:.14em;${BOARD}`, wait: 'opacity:.44'})}),
  own({id: 'board-marker', name: 'Marker on white', font: 'Shantell Sans',
    description: 'Letters by marker on white, the word being said in the colour. The everyday style of the look White board.',
    draw: said({face: PEN, adv: .56, size: 5.6, holder: `padding:.54em .86em .62em;border-radius:.16em;${WHITE}`, on: `color:${M}`, wait: 'opacity:.44'})}),
  own({id: 'marker-field', name: 'Marked bright', font: 'Shantell Sans',
    description: 'White ground, a wide bright marker over the words as they are said; it stays. For the point of a sentence.',
    draw: said({face: PLAIN, adv: .56, size: 5.4, holder: `padding:.52em .86em .6em;border-radius:.16em;${WHITE}`, mark: `inset:.16em -.16em .02em;background:${S};border-radius:.12em .3em .16em .24em`, stay: true, wait: 'opacity:.6'})}),
  own({id: 'magnet-rows', name: 'Two cards by marker', font: 'Shantell Sans',
    description: 'The first row on white, the second on the colour. For a question and its answer, wrong and right.',
    draw: said({face: PEN, adv: .56, size: 5.4, room: 60, row: `width:max-content;margin:0 auto;padding:.26em .7em .36em;border-radius:.16em;${WHITE}`, second: `margin-top:.12em;background:${M};color:#fff`, strips: true, words: 'fade'})}),
  own({id: 'marker-key', name: 'Main word by marker', font: 'Shantell Sans',
    description: 'The main word large by marker on white with a bright stroke, the others small on the colour. For a number, a rule.',
    draw: point({face: PLAIN, adv: .56, size: 4.6, small: `padding:.28em .8em .38em;border-radius:.3em;${BLUE}`, big: PEN, wide: .59, large: 9.8, main: `padding:.08em .36em .2em;border-radius:.1em;${WHITE}`, mark: `left:.3em;right:.3em;bottom:.12em;height:.16em;background:${S};border-radius:.1em`})}),
  own({id: 'one-marker', name: 'One word', font: 'Shantell Sans', group: {maxWords: 3, maxChars: 16},
    description: 'One word at a time by marker on the bright colour. For hooks and quick lists.',
    draw: single({face: PEN, adv: .6, size: 8.8, holder: `padding:.1em .44em .2em;border-radius:.14em;background:${S};color:${D}`})}),
  own({id: 'blue-sheet', name: 'Letters on a drawing', font: 'Architects Daughter',
    description: 'White letters on blue inside a thin line. The everyday style of the look Blueprint.',
    draw: said({face: DRAFT, adv: .58, size: 5.4, holder: `padding:.66em 1em .72em;${BLUE}`, wait: 'opacity:.5', more: '& .p:after{content:"";position:absolute;inset:.2em;border:.04em solid rgba(255,255,255,.7)}'})}),
  own({id: 'with-size', name: 'With a dimension', font: 'Architects Daughter',
    description: 'White letters on blue, a dimension with two ends grows under them. For figures, sizes, steps.',
    draw: said({face: DRAFT, adv: .58, size: 5.4, holder: `padding:.48em .9em 1em;${BLUE}`, words: 'fade', after: size})}),
  own({id: 'part-name', name: 'Name of a part', font: 'Share Tech Mono',
    description: 'Even letters on blue, the word being said on the bright colour. For parts, tools, terms.',
    draw: said({face: MONO, adv: .55, size: 5.6, holder: `padding:.5em .7em .56em;${BLUE}`, word: 'padding:.02em .16em .05em;margin:0 -.07em', mark: `inset:0;background:${S}`, on: `color:${D}`, wait: 'opacity:.62'})}),
  own({id: 'draft-open', name: 'By hand on the picture', font: 'Architects Daughter', backed: false,
    description: 'White letters on the picture itself, a thin line under the word being said. For a calm background.',
    draw: said({face: DRAFT, adv: .58, size: 6, room: 72, holder: `color:#fff;${SHADE}`, wait: 'opacity:.6', mark: 'left:0;right:0;bottom:-.02em;height:.05em;background:#fff'})}),
  own({id: 'draft-key', name: 'Main word of a drawing', font: 'Architects Daughter',
    description: 'The main word large on blue, the others small and even over it. For a size, a part, a price.',
    draw: point({face: `${MONO};color:#fff;${SHADE}`, adv: .55, size: 5, small: 'margin-bottom:.22em', big: DRAFT, wide: .62, large: 9.4, main: `padding:.08em .38em .16em;${BLUE};box-shadow:inset 0 0 0 .035em rgba(255,255,255,.75)`, come: 'open'})}),
];
