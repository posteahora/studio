// Grit's caption styles, five for each of its looks ("variant" in catalog.json). Strips from a copier, tape and a marker, torn posters.
// The ways they move are shared: library/_shared/calm/captions.js. Two rows at most, and one word never takes the whole width.
import {said, point, single, M, D, L, S, SHADE} from '/library/_shared/calm/captions.js';

const PALETTE = {main: '#E8641B', dark: '#161513', light: '#EDE8DC', second: '#C6DB3E'};
/** What every style here has: the colours it starts with, two rows, and its id in front of every rule. */
const own = ({draw: {css, render}, ...rest}) => ({settles: true, overClip: true, backed: true, palette: PALETTE, group: {maxWords: 5, maxChars: 26}, ...rest, render, css: css.replaceAll('&', `.cap-${rest.id}`)});
const HEAVY = 'font-family:"Anton";font-weight:400;line-height:1.2;letter-spacing:.012em;text-transform:uppercase', TYPED = 'font-family:"Special Elite";font-weight:400;line-height:1.2;letter-spacing:-.01em';
const PEN = 'font-family:"Permanent Marker";font-weight:400;line-height:1.14;letter-spacing:-.01em', STENCIL = 'font-family:"Stardos Stencil";font-weight:700;line-height:1.12;letter-spacing:-.005em', NARROW = 'font-family:"Barlow Condensed";font-weight:600;line-height:1.14;letter-spacing:.005em';
/** A torn edge all round, and the two toothed ends of a strip of tape. */
const TORN = 'polygon(0 12%,4% 3%,11% 9%,19% 1%,28% 7%,37% 2%,46% 8%,56% 0,65% 6%,74% 1%,83% 8%,92% 2%,100% 9%,99% 36%,100% 62%,98.6% 90%,93% 98%,84% 92%,75% 100%,66% 93%,56% 99%,47% 92%,37% 100%,28% 94%,18% 99%,9% 92%,2% 98%,.8% 66%,1.4% 40%)';
const ENDS = 'polygon(0 0,100% 0,calc(100% - .16em) 12%,100% 25%,calc(100% - .16em) 38%,100% 50%,calc(100% - .16em) 62%,100% 75%,calc(100% - .16em) 88%,100% 100%,0 100%,.16em 88%,0 75%,.16em 62%,0 50%,.16em 38%,0 25%,.16em 12%)';
const SHEET = `background:${L};color:${D}`, BLACK = `background:${D};color:${L}`;

export const styles = [
  own({id: 'copied-strips', name: 'Black strips', font: 'Anton',
    description: 'Each row on a black strip from a copier, a little askew. The everyday style of the look Photocopy.',
    draw: said({face: HEAVY, adv: .47, size: 6, room: 64, row: `width:max-content;margin:0 auto;padding:.1em .44em .14em;${BLACK};transform:rotate(-1.2deg)`, second: `margin-top:.1em;background:${L};color:${D};transform:rotate(.8deg)`, strips: true, words: 'fade'})}),
  own({id: 'typed-scrap', name: 'Typed scrap', font: 'Special Elite',
    description: 'Typewriter letters on a torn piece of white paper. For long explanations and quotes.',
    draw: said({face: TYPED, adv: .54, size: 5.4, room: 68, holder: `padding:.66em .9em .56em;${SHEET};clip-path:${TORN}`, words: 'fade', come: 'fade'})}),
  own({id: 'blacked-in', name: 'Black block', font: 'Anton',
    description: 'White paper, the word being said turned to white on black. For arguments and lists.',
    draw: said({face: HEAVY, adv: .5, size: 5.8, holder: `padding:.3em .42em .34em;${SHEET}`, word: 'padding:0 .14em;margin:0 -.05em', on: `color:${L}`, mark: `inset:.03em 0;background:${D}`, grow: 'y', wait: 'opacity:.42'})}),
  own({id: 'copied-key', name: 'Main word on a strip', font: 'Anton',
    description: 'The main word large on a black strip, the others typed small on paper. For the point, a name, a number.',
    draw: point({face: TYPED, adv: .56, size: 4.6, small: `padding:.34em .7em .24em;${SHEET};transform:rotate(-1deg)`, big: HEAVY, wide: .5, large: 11.4, main: `padding:.02em .24em .06em;${BLACK};transform:rotate(-1deg)`, come: 'open'})}),
  own({id: 'one-strip', name: 'One word', font: 'Anton', group: {maxWords: 3, maxChars: 16},
    description: 'One word at a time on a black strip. For hooks and quick lists.',
    draw: single({face: HEAVY, adv: .5, size: 10, holder: `padding:.04em .3em .08em;${BLACK};transform:rotate(-1.4deg)`, come: 'open'})}),
  own({id: 'taped-line', name: 'Strip of tape', font: 'Permanent Marker',
    description: 'A marker on a strip of bright tape with toothed ends. The everyday style of the look Tape and marker.',
    draw: said({face: PEN, adv: .6, size: 5.4, room: 64, holder: `padding:.34em .72em .4em;background:${S};color:${D};clip-path:${ENDS}`, words: 'fade', come: 'open'})}),
  own({id: 'two-tapes', name: 'Two strips of tape', font: 'Permanent Marker',
    description: 'Each row on tape of its own colour, laid askew. For this and that, lists, before and after.',
    draw: said({face: PEN, adv: .6, size: 5.4, room: 60, row: `width:max-content;margin:0 auto;padding:.16em .62em .22em;background:${S};color:${D};clip-path:${ENDS};transform:rotate(-1.4deg)`, second: `margin-top:.08em;background:${M};color:#fff;transform:rotate(1deg)`, strips: true, come: 'open', words: 'fade'})}),
  own({id: 'marker-line', name: 'Underlined with a marker', font: 'Permanent Marker', backed: false,
    description: 'White marker on the picture itself, a bright stroke under the word being said. For a plain background.',
    draw: said({face: PEN, adv: .6, size: 5.8, room: 72, holder: `color:#fff;${SHADE}`, wait: 'opacity:.62', mark: `left:-.04em;right:-.06em;bottom:-.02em;height:.16em;background:${S};clip-path:polygon(0 38%,30% 8%,68% 26%,100% 0,97% 62%,60% 100%,24% 78%,3% 100%)`})}),
  own({id: 'road-case', name: 'Label on a case', font: 'Barlow Condensed',
    description: 'Narrow letters on black, the word being said on tape. For sport, work, explaining.',
    draw: said({face: `${NARROW};text-transform:uppercase`, adv: .47, size: 6.2, holder: `padding:.42em .56em .46em;${BLACK}`, word: 'padding:0 .16em .03em;margin:0 -.06em', on: `color:${D}`, mark: `inset:0;background:${S}`, wait: 'opacity:.5'})}),
  own({id: 'taped-key', name: 'Main word on tape', font: 'Permanent Marker',
    description: 'The main word large on tape, the others small over it. For the point, a price, an exercise.',
    draw: point({face: `${NARROW};color:#fff;${SHADE}`, adv: .44, size: 5.6, small: 'margin-bottom:.2em', big: PEN, wide: .66, large: 9.8, main: `padding:.04em .36em .1em;background:${S};color:${D};clip-path:${ENDS};transform:rotate(-1.4deg)`, come: 'fade'})}),
  own({id: 'torn-poster', name: 'Torn poster', font: 'Stardos Stencil',
    description: 'Stencil letters on a torn sheet of a poster. The everyday style of the look Torn posters.',
    draw: said({face: STENCIL, adv: .55, size: 5.9, holder: `padding:.62em .86em .58em;${SHEET};clip-path:${TORN}`, words: 'fade', come: 'fade'})}),
  own({id: 'pasted-over', name: 'Pasted one over another', font: 'Stardos Stencil',
    description: 'Each row on a poster of its own, the second one in the colour. For news, dates, this and that.',
    draw: said({face: STENCIL, adv: .55, size: 5.8, room: 62, row: `width:max-content;margin:0 auto;padding:.34em .72em .32em;${SHEET};clip-path:${TORN}`, second: `margin-top:-.06em;background:${M};color:#fff`, strips: true, come: 'fade', words: 'fade'})}),
  own({id: 'through-stencil', name: 'Through a stencil', font: 'Stardos Stencil', backed: false,
    description: 'White stencil letters on the picture itself, the word being said in the bright colour. For a plain background.',
    draw: said({face: STENCIL, adv: .55, size: 6.4, room: 72, holder: `color:#fff;${SHADE}`, on: `color:${S}`, wait: 'opacity:.6'})}),
  own({id: 'street-key', name: 'Main word on a poster', font: 'Stardos Stencil',
    description: 'The main word large on a torn poster in the colour, the others small over it. For an event, a place, a price.',
    draw: point({face: `${NARROW};color:#fff;${SHADE}`, adv: .44, size: 5.6, small: 'margin-bottom:.16em', big: STENCIL, wide: .6, large: 10.4, main: `padding:.16em .36em .14em;background:${M};color:#fff;clip-path:${TORN}`, come: 'fade'})}),
  own({id: 'wall-notice', name: 'Notice on a wall', font: 'Barlow Condensed',
    description: 'Narrow letters on a dark torn strip. The quietest one, for long explanations.',
    draw: said({face: NARROW, adv: .42, size: 6, room: 70, most: 20, holder: `padding:.56em .9em .52em;${BLACK};clip-path:${TORN}`, wait: 'opacity:.46', come: 'fade'})}),
];
