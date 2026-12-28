// Midnight's caption styles, five for each of its looks ("variant" in catalog.json). Narrow letters in the fog, a display of a camcorder, notes on a wall.
// The ways they move are shared: library/_shared/calm/captions.js. Two rows at most, and one word never takes the whole width.
import {said, point, single, M, D, L, S, SHADE, mix} from '/library/_shared/calm/captions.js';

const PALETTE = {main: '#A5532B', dark: '#0D1217', light: '#DDE3E6', second: '#D9B36C'};
/** What every style here has: the colours it starts with, two rows, and its id in front of every rule. */
const own = ({draw: {css, render}, ...rest}) => ({settles: true, overClip: true, backed: true, palette: PALETTE, group: {maxWords: 5, maxChars: 26}, ...rest, render, css: css.replaceAll('&', `.cap-${rest.id}`)});
const TALL = 'font-family:"Antonio";font-weight:500;line-height:1.24;letter-spacing:.085em;text-transform:uppercase', BOOK = 'font-family:"EB Garamond";font-weight:500;line-height:1.14;letter-spacing:0';
const DISPLAY = 'font-family:"VT323";font-weight:400;line-height:0.98;letter-spacing:0;text-transform:uppercase', HAND = 'font-family:"Covered By Your Grace";font-weight:400;line-height:1.04;letter-spacing:0', TYPED = 'font-family:"Courier Prime";font-weight:700;line-height:1.16;letter-spacing:-.045em';
const CUT = 'polygon(1% 5%,32% 0,70% 4%,99% 1%,100% 50%,98.6% 97%,60% 100%,28% 96%,.6% 99%,0 48%)';
const DARK = `background:${mix(D, 90, 'transparent')};color:${L}`, NOTE = `background:${mix(L, 88, '#E9DDBE')};color:${D}`;
/** A plate that is lost in the dark at both ends. */
const MIST = `background:linear-gradient(90deg,transparent,${mix(D, 92, 'transparent')} 18% 82%,transparent);color:${L}`;
/** The four corners of a finder. */
const finder = () => ['left:0;top:0;border-width:.07em 0 0 .07em', 'right:0;top:0;border-width:.07em .07em 0 0', 'left:0;bottom:0;border-width:0 0 .07em .07em', 'right:0;bottom:0;border-width:0 .07em .07em 0'].map(s => `<u style="position:absolute;${s};width:.6em;height:.5em;border-style:solid;border-color:#fff"></u>`).join('');

export const styles = [
  own({id: 'in-the-mist', name: 'In the mist', font: 'Antonio',
    description: 'Narrow capitals set wide on a plate that is lost in the dark. The everyday style of the look Fog.',
    draw: said({face: TALL, adv: .5, size: 5.2, holder: `padding:.62em 1.8em .66em;${MIST}`, wait: 'opacity:.36', come: 'fade'})}),
  own({id: 'out-of-dark', name: 'Out of the dark', font: 'Antonio', backed: false,
    description: 'Pale narrow capitals on the picture itself; each word comes out of the dark with the voice. For a dark background.',
    draw: said({face: TALL, adv: .5, size: 5.8, room: 74, holder: `color:${L};${SHADE}`, words: 'fade', come: 'fade'})}),
  own({id: 'old-tale', name: 'Line of an old tale', font: 'EB Garamond',
    description: 'Letters of a book on a dark plate under a thin line. For telling a story, long sentences.',
    draw: said({face: BOOK, adv: .45, size: 6.6, room: 70, most: 19, holder: `padding:.42em .94em .54em;${DARK};border-top:.05em solid ${S}`, wait: 'opacity:.42', come: 'fade'})}),
  own({id: 'fog-key', name: 'Main word in the fog', font: 'Antonio', backed: false,
    description: 'The main word large and wide apart, the others small like in a book over it. For a name, a place, a turn.',
    draw: point({face: `${BOOK};color:${L};${SHADE}`, adv: .45, size: 6, small: 'margin-bottom:.12em', big: `${TALL};color:${S};${SHADE}`, wide: .55, large: 10, come: 'fade'})}),
  own({id: 'one-in-dark', name: 'One word', font: 'Antonio', group: {maxWords: 3, maxChars: 16},
    description: 'One word at a time on a plate that is lost in the dark. For hooks and lines before the worst.',
    draw: single({face: TALL, adv: .56, size: 8.6, holder: `padding:.16em 1.2em .2em;${MIST}`, come: 'fade'})}),
  own({id: 'camcorder', name: 'Display of a camcorder', font: 'VT323', backed: false,
    description: 'Letters of an old display on the picture itself, as a date in the corner of a tape. The everyday style of the look Found footage.',
    draw: said({face: DISPLAY, adv: .42, size: 8, room: 72, holder: `color:#fff;${SHADE}`, words: 'fade'})}),
  own({id: 'in-finder', name: 'In the finder', font: 'VT323',
    description: 'Letters of a display between four corners of a finder. For places, proofs, what is seen in the picture.',
    draw: said({face: DISPLAY, adv: .42, size: 7.6, room: 62, holder: `padding:.34em .74em .4em;background:rgba(0,0,0,.34);color:#fff`, wait: 'opacity:.44', before: finder})}),
  own({id: 'tape-label', name: 'Label of a tape', font: 'VT323',
    description: 'Pale letters on black, the word being said dark on the warm colour. For facts, dates, a list.',
    draw: said({face: DISPLAY, adv: .44, size: 7.4, holder: `padding:.24em .46em .3em;${DARK}`, word: 'padding:0 .14em .02em;margin:0 -.05em', mark: `inset:0;background:${S}`, on: `color:${D}`, wait: 'opacity:.56'})}),
  own({id: 'footage-key', name: 'Main word on the tape', font: 'VT323',
    description: 'The main word large in the warm colour of a display, the others small over it on black. For a time, a place.',
    draw: point({face: `${DISPLAY};color:${L}`, adv: .42, size: 6.6, small: 'padding:.04em .56em .1em;background:rgba(0,0,0,.72)', big: `${DISPLAY};color:${S}`, wide: .45, large: 15, main: 'padding:0 .2em .04em;background:rgba(0,0,0,.72)', come: 'open'})}),
  own({id: 'time-line', name: 'Time of the recording', font: 'VT323',
    description: 'Small letters on black beside a lit dot and the running time. For what happened hour by hour.',
    draw: said({face: DISPLAY, adv: .42, size: 6.8, room: 64, most: 19, holder: `padding:1.06em .74em .34em;text-align:left;${DARK}`, wait: 'opacity:.42', before: (p, t) => `<u style="position:absolute;left:.74em;top:.24em;font-size:.72em;text-decoration:none;color:${S}">\u25CF 00:${String(Math.floor(t / 60)).padStart(2, '0')}:${String(Math.floor(t % 60)).padStart(2, '0')}</u>`})}),
  own({id: 'pinned-note', name: 'Pinned note', font: 'Covered By Your Grace',
    description: 'Letters by hand on a pale note, a pin at its top. The everyday style of the look Wall of clues.',
    draw: said({face: HAND, adv: .42, size: 7.8, holder: `padding:.42em .8em .5em;${NOTE};clip-path:${CUT}`, words: 'fade', before: () => `<u style="position:absolute;left:50%;top:.1em;width:.24em;height:.24em;margin-left:-.12em;border-radius:50%;background:${M}"></u>`})}),
  own({id: 'underlined-clue', name: 'Underlined clue', font: 'Courier Prime',
    description: 'Typed letters on a note, a line by pen under the word being said; it stays. For the detail that matters.',
    draw: said({face: TYPED, adv: .57, size: 5.4, holder: `padding:.6em .86em .68em;${NOTE};clip-path:${CUT}`, wait: 'opacity:.6', mark: `left:0;right:0;bottom:-.02em;height:.09em;background:${M};border-radius:50% 30% 60% 40%`, stay: true})}),
  own({id: 'two-suspects', name: 'Two notes', font: 'Courier Prime',
    description: 'Each row on a note of its own, laid a little askew. For versions, this and that, a question and its answer.',
    draw: said({face: TYPED, adv: .57, size: 5.2, room: 60, row: `width:max-content;margin:0 auto;padding:.32em .66em .34em;${NOTE};transform:rotate(-1.2deg)`, second: `margin-top:.12em;background:${S};color:${D};transform:rotate(1deg)`, strips: true, come: 'open', words: 'fade'})}),
  own({id: 'wall-hand', name: 'By hand on the picture', font: 'Covered By Your Grace', backed: false,
    description: 'White letters by hand on the picture itself, the word being said in the warm colour. For a dark background.',
    draw: said({face: HAND, adv: .42, size: 8.4, room: 72, holder: `color:#fff;${SHADE}`, on: `color:${S}`, wait: 'opacity:.6'})}),
  own({id: 'clue-key', name: 'Main clue', font: 'Covered By Your Grace',
    description: 'The main word large by hand on a note, the others typed small over it. For a name, a time, an object.',
    draw: point({face: `${TYPED};color:#fff;${SHADE}`, adv: .57, size: 4.6, small: 'margin-bottom:.34em', big: `${HAND};color:${M}`, wide: .46, large: 13, main: `padding:.06em .32em .1em;${NOTE};color:${M};transform:rotate(-1.4deg)`})}),
];
