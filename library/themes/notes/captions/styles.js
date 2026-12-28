// Notes's caption styles. A bookish serif, a hand that writes beside it, a marker. The ways they move are shared with the other restrained themes:
// library/_shared/calm/captions.js. Two rows at most, and one word never takes the whole width.
import {said, point, single, M, D, L, S, SHADE, mix} from '/library/_shared/calm/captions.js';

const PALETTE = {main: '#2F5BD0', dark: '#1E2A44', light: '#FBFCFE', second: '#FFE362'};
/** What every style here has: the colours it starts with, two rows, and its id in front of every rule. */
const own = ({draw: {css, render}, ...rest}) => ({settles: true, overClip: true, backed: true, palette: PALETTE, group: {maxWords: 5, maxChars: 26}, ...rest, render, css: css.replaceAll('&', `.cap-${rest.id}`)});
const BOOK = 'font-family:"Literata";font-weight:500;line-height:1.16;letter-spacing:-.01em', HAND = 'font-family:"Shantell Sans";font-weight:400;line-height:1.18', SQUARES = `background-image:linear-gradient(${mix(M, 14, 'transparent')} .16cqw,transparent .16cqw),linear-gradient(90deg,${mix(M, 14, 'transparent')} .16cqw,transparent .16cqw);background-size:4cqw 4cqw`, UNEVEN = 'clip-path:polygon(0 12%,3% 2%,60% 5%,99% 0,100% 84%,97% 98%,40% 94%,1% 100%)';

export const styles = [
  own({id: 'marker', name: 'Marker', font: 'Literata',
    description: 'Every row on its own stroke of a marker, drawn as it is said. The everyday style of the theme.',
    draw: said({face: BOOK, adv: .53, size: 6.7, room: 68, holder: `color:${D}`, row: 'width:max-content;padding:.14em .5em .2em', second: 'margin:.1em 0 0 -.2em', strips: true, come: 'open', words: 'fade', more: `& .r:before{content:"";position:absolute;inset:0;z-index:-1;background:${S};${UNEVEN}}`})}),
  own({id: 'taped', name: 'Taped slip', font: 'Literata',
    description: 'A slip of squared paper held by a piece of tape; the marker runs behind the word being said. For lessons.',
    draw: said({face: BOOK, adv: .53, size: 6.5, room: 62, holder: `padding:.62em .7em .52em;background-color:${L};${SQUARES};color:${D};rotate:-1deg`, mark: `inset:.12em -.08em .02em;background:${S};${UNEVEN}`, before: () => `<u style="position:absolute;left:50%;top:-.34em;width:2.1em;height:.6em;margin-left:-1.05em;background:${mix(S, 88, 'transparent')};rotate:-2deg"></u>`})}),
  own({id: 'handwriting', backed: false, name: 'By hand', font: 'Shantell Sans',
    description: 'White handwriting on the picture itself, written word by word. For remarks, jokes, a friendly voice.',
    draw: said({face: HAND, adv: .54, size: 7, room: 74, holder: `color:#fff;${SHADE}`, words: 'rise'})}),
  own({id: 'blue-pen', name: 'Blue pen', font: 'Shantell Sans',
    description: 'Handwriting in the colour of the pen on a white slip, the said word underlined. For steps and reminders.',
    draw: said({face: HAND, adv: .54, size: 6.7, holder: `padding:.4em .7em .46em;background:${L};color:${M}`, mark: `left:-.04em;right:-.04em;bottom:-.02em;height:.09em;border-radius:50%;background:${M};rotate:-1deg`})}),
  own({id: 'circled', name: 'Circled word', font: 'Literata',
    description: 'The word being said is circled with the pen. For terms, numbers, the word to remember.',
    draw: said({face: BOOK, adv: .55, size: 6.5, room: 62, holder: `padding:.62em .9em .64em;background:${L};color:${D}`, word: 'margin:0 .06em', mark: `inset:-.1em -.26em -.12em;border:.07em solid ${M};border-radius:50% 46% 52% 44%/58% 50% 56% 48%;rotate:-3deg`, grow: 'pop'})}),
  own({id: 'margin-note', name: 'Margin note', font: 'Literata',
    description: 'Words to the right of the margin line of an exercise book. For definitions and longer thoughts.',
    draw: said({face: BOOK, adv: .53, size: 6.5, room: 62, holder: `padding:.5em .8em .52em 1.15em;text-align:left;background-color:${L};${SQUARES};color:${D};box-shadow:inset .7em 0 0 ${L},inset .75em 0 0 ${M}`, words: 'fade'})}),
  own({id: 'hand-key', backed: false, name: 'Heading and remark', font: 'Literata',
    description: 'The main word large in the book face over a stroke of the marker, the others small by hand. For the point of a lesson.',
    draw: point({face: `${HAND};color:#fff;${SHADE}`, adv: .54, size: 6, big: `${BOOK};color:${D}`, wide: .56, large: 10.5, main: `padding:0 .22em .06em;margin-top:.12em;background:${S};${UNEVEN}`, come: 'open', more: `& small{font-weight:500}`})}),
  own({id: 'sticky', name: 'Sticky note', font: 'Shantell Sans',
    description: 'Handwriting on a yellow note. For tips and things to do.',
    draw: said({face: HAND, adv: .54, size: 6.7, room: 58, holder: `padding:.7em .85em .72em;background:${S};color:${D};rotate:-1.4deg;box-shadow:0 .5cqw 1.6cqw rgba(0,0,0,.18)`, wait: 'opacity:.36', come: 'rise'})}),
  own({id: 'underline', backed: false, name: 'Underlined as said', font: 'Literata',
    description: 'White letters on the picture; the pen underlines what has been said. For a calm explanation.',
    draw: said({face: BOOK, adv: .53, size: 7.4, room: 74, holder: `color:#fff;${SHADE}`, wait: 'opacity:.62', mark: `left:-.02em;right:-.02em;bottom:-.02em;height:.1em;border-radius:50%;background:${S}`, stay: true})}),
  own({id: 'kept-marker', name: 'Marker that stays', font: 'Literata',
    description: 'A white slip where the marker goes over the words after the voice. For reading a rule aloud.',
    draw: said({face: BOOK, adv: .53, size: 6.5, holder: `padding:.46em .7em .5em;background:${L};color:${D}`, mark: `inset:.12em -.16em .02em;background:${S}`, stay: true, wait: 'opacity:.5'})}),
  own({id: 'one-by-hand', name: 'One word', font: 'Literata', group: {maxWords: 3, maxChars: 16},
    description: 'One word at a time on a stroke of the marker. For hooks and short lists.',
    draw: single({face: `${BOOK};color:${D}`, adv: .58, size: 9, holder: 'padding:.06em .34em .12em', mark: `inset:0;background:${S};${UNEVEN}`, come: 'fade'})}),
  own({id: 'pencil', name: 'Pencil lines', font: 'Shantell Sans',
    description: 'Quiet dark handwriting on a white strip with a pen line that runs with the voice.',
    draw: said({face: HAND, adv: .54, size: 6.5, holder: `padding:.42em .7em .62em;background:${L};color:${D}`, words: 'fade', after: (p, t, {far}) => `<u style="position:absolute;left:.7em;right:.7em;bottom:.34em;height:.07em;border-radius:50%;background:${M};transform:scaleX(${far.toFixed(3)});transform-origin:0 50%"></u>`})}),
];
