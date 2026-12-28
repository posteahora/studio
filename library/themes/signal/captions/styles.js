// Signal's caption styles, five for each of its looks ("variant" in catalog.json). Plates of an interface, lines of a terminal, letters of neon.
// The ways they move are shared: library/_shared/calm/captions.js. Two rows at most, and one word never takes the whole width.
import {said, point, single, M, D, L, S, SHADE, mix} from '/library/_shared/calm/captions.js';

const PALETTE = {main: '#1C8CA8', dark: '#07131A', light: '#E4F1F3', second: '#F2B35A'};
/** What every style here has: the colours it starts with, two rows, and its id in front of every rule. */
const own = ({draw: {css, render}, ...rest}) => ({settles: true, overClip: true, backed: true, palette: PALETTE, group: {maxWords: 5, maxChars: 26}, ...rest, render, css: css.replaceAll('&', `.cap-${rest.id}`)});
const DECK = 'font-family:"Oxanium";font-weight:500;line-height:1.16;letter-spacing:-.015em', SMALL = 'font-family:"Share Tech Mono";font-weight:400;line-height:1.18;letter-spacing:-.02em';
const TERM = 'font-family:"JetBrains Mono";font-weight:700;line-height:1.18;letter-spacing:-.05em', NEON = 'font-family:"Tilt Neon";font-weight:400;line-height:1.14;letter-spacing:0', WIDE = 'font-family:"Saira";font-weight:500;line-height:1.16;letter-spacing:-.005em';
/** A plate with two corners cut off and a lit upper edge. */
const PLATE = `background:${mix(D, 88, 'transparent')};color:#fff;clip-path:polygon(.5em 0,100% 0,100% calc(100% - .5em),calc(100% - .5em) 100%,0 100%,0 .5em)`;
const BLACK = `background:${mix(D, 96, '#000')};color:${L}`, NIGHT = `background:${mix(D, 86, 'transparent')};color:#fff;border-radius:.4em`;
/** Light round letters, like a tube of neon. */
const lit = c => `color:${mix(c, 34, '#fff')};text-shadow:0 0 .08em ${c},0 0 .28em ${c},0 .02em .3em rgba(0,0,0,.6),0 0 .9em rgba(0,0,0,.4)`;
/** A cell that blinks behind the last word. */
const cell = (p, t) => `<u style="position:absolute;right:.42em;bottom:.62em;width:.46em;height:.9em;background:${S};opacity:${t % .9 < .5 ? 1 : 0}"></u>`;

export const styles = [
  own({id: 'cut-corners', name: 'Plate with cut corners', font: 'Oxanium',
    description: 'Light letters on a dark plate with two corners cut off, the word being said in the colour. The everyday style of the look Interface.',
    draw: said({face: DECK, adv: .55, size: 5.8, holder: `padding:.56em .9em .6em;${PLATE}`, on: `color:${mix(M, 76, '#fff')}`, wait: 'opacity:.46', before: () => `<u style="position:absolute;left:.5em;top:0;width:2.6em;height:.09em;background:${M}"></u>`})}),
  own({id: 'loading-line', name: 'Line that fills', font: 'Oxanium',
    description: 'A dark plate, and a line under the words that fills with the voice. For steps, processes, explaining.',
    draw: said({face: DECK, adv: .55, size: 5.8, holder: `padding:.5em .9em .92em;${PLATE}`, words: 'fade', after: (p, t, {far}) => `<u style="position:absolute;left:.9em;right:.9em;bottom:.42em;height:.13em;background:rgba(255,255,255,.18)"></u><u style="position:absolute;left:.9em;right:.9em;bottom:.42em;height:.13em;background:repeating-linear-gradient(90deg,${M} 0 .2em,transparent .2em .27em);clip-path:inset(0 ${((1 - far) * 100).toFixed(1)}% 0 0)"></u>`})}),
  own({id: 'marked-target', name: 'Marked', font: 'Oxanium', backed: false,
    description: 'White letters on the picture, corners of a finder round the word being said. For details, figures, choices.',
    draw: said({face: DECK, adv: .57, size: 6.4, room: 72, holder: `color:#fff;${SHADE}`, wait: 'opacity:.7', word: 'padding:.02em .18em .06em;margin:0 -.08em', mark: `inset:0;background:linear-gradient(${M},${M}) 0 0/.26em .07em,linear-gradient(${M},${M}) 0 0/.07em .26em,linear-gradient(${M},${M}) 100% 0/.26em .07em,linear-gradient(${M},${M}) 100% 0/.07em .26em,linear-gradient(${M},${M}) 0 100%/.26em .07em,linear-gradient(${M},${M}) 0 100%/.07em .26em,linear-gradient(${M},${M}) 100% 100%/.26em .07em,linear-gradient(${M},${M}) 100% 100%/.07em .26em;background-repeat:no-repeat`, grow: 'pop'})}),
  own({id: 'system-note', name: 'Note of the system', font: 'Share Tech Mono',
    description: 'Small even letters on a dark plate with one lit square. The quietest one, for long explanations.',
    draw: said({face: SMALL, adv: .53, size: 5, room: 68, most: 20, holder: `padding:.56em .96em .6em 1.9em;text-align:left;${PLATE}`, wait: 'opacity:.44', before: () => `<u style="position:absolute;left:.84em;top:.94em;width:.44em;height:.44em;background:${M}"></u>`})}),
  own({id: 'signal-key', name: 'Main word on the screen', font: 'Oxanium',
    description: 'The main word large on a field of the colour, the others small and even over it. For a figure, a name, the point.',
    draw: point({face: SMALL, adv: .54, size: 4.7, small: `padding:.3em .8em .34em;${PLATE}`, big: DECK, wide: .6, large: 10.2, main: `padding:.02em .3em .08em;background:${M};color:${D};clip-path:polygon(.22em 0,100% 0,100% calc(100% - .22em),calc(100% - .22em) 100%,0 100%,0 .22em)`, come: 'open'})}),
  own({id: 'command-line', name: 'Command line', font: 'JetBrains Mono',
    description: 'Even letters come word by word on black, a cell blinks at the end. The everyday style of the look Terminal.',
    draw: said({face: TERM, adv: .57, size: 5, holder: `padding:.6em 1.1em .64em .84em;text-align:left;${BLACK}`, words: 'fade', after: cell})}),
  own({id: 'chosen-line', name: 'Chosen word', font: 'JetBrains Mono',
    description: 'Black ground, the word being said on a lit field, as a chosen line in a list. For lists and commands.',
    draw: said({face: TERM, adv: .59, size: 5, holder: `padding:.5em .66em .56em;${BLACK}`, word: 'padding:.02em .16em .05em;margin:0 -.08em', mark: `inset:0;background:${S}`, on: `color:${D}`, wait: 'opacity:.56'})}),
  own({id: 'typed-open', name: 'Typed on the picture', font: 'JetBrains Mono', backed: false,
    description: 'White even letters on the picture itself, they come with the voice. For a calm background.',
    draw: said({face: TERM, adv: .57, size: 5.4, room: 72, holder: `color:#fff;${SHADE}`, words: 'fade'})}),
  own({id: 'two-streams', name: 'Two lines of a program', font: 'JetBrains Mono',
    description: 'The first row on black, the second dark on the lit colour. For a question and its answer, wrong and right.',
    draw: said({face: TERM, adv: .57, size: 5, room: 62, row: `width:max-content;padding:.24em .6em .3em;${BLACK}`, second: `background:${S};color:${D}`, strips: true, come: 'open', words: 'fade'})}),
  own({id: 'one-command', name: 'One word', font: 'JetBrains Mono', group: {maxWords: 3, maxChars: 16},
    description: 'One word at a time on black behind a prompt. For hooks and quick lists.',
    draw: single({face: TERM, adv: .62, size: 8, holder: `padding:.16em .5em .22em 1.1em;${BLACK}`, come: 'open', before: () => `<u style="position:absolute;left:.36em;top:.16em;text-decoration:none;color:${S}">&gt;</u>`})}),
  own({id: 'neon-letters', name: 'Letters of neon', font: 'Tilt Neon', backed: false,
    description: 'Letters of warm light on the picture itself; they light up with the voice. The everyday style of the look Coast at night.',
    draw: said({face: NEON, adv: .53, size: 6.8, room: 72, holder: lit(S), wait: 'opacity:.34'})}),
  own({id: 'two-tubes', name: 'Two colours of neon', font: 'Tilt Neon', backed: false,
    description: 'The first row in warm light, the second in cool. For a name and a place, this and that.',
    draw: said({face: NEON, adv: .53, size: 6.8, room: 70, holder: lit(S), second: lit(M), words: 'fade'})}),
  own({id: 'night-sign', name: 'Sign at night', font: 'Saira',
    description: 'White letters on a dark sign in a lit line. For places, times, prices, any picture.',
    draw: said({face: WIDE, adv: .54, size: 5.8, holder: `padding:.52em .86em .58em;${NIGHT};box-shadow:inset 0 0 0 .06em ${mix(S, 74, '#fff')},0 0 .5em ${mix(S, 70, 'transparent')}`, wait: 'opacity:.44'})}),
  own({id: 'neon-key', name: 'Main word in neon', font: 'Tilt Neon', backed: false,
    description: 'The main word large in warm light, the others small and white over it. For the point, a place, an evening.',
    draw: point({face: `${WIDE};color:#fff;${SHADE}`, adv: .54, size: 5.2, small: 'margin-bottom:.16em', big: `${NEON};${lit(S)}`, wide: .57, large: 12})}),
  own({id: 'shore-note', name: 'Quiet line by the sea', font: 'Saira',
    description: 'Small white letters on a soft dark plate. The quietest one, for telling and explaining.',
    draw: said({face: `${WIDE};font-weight:400`, adv: .52, size: 5.2, room: 70, most: 20, holder: `padding:.54em .94em .6em;${NIGHT}`, wait: 'opacity:.44'})}),
];
