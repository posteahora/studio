// Cover's caption styles. Light letters, much air and one dot. The ways they move are shared with the other restrained themes:
// library/_shared/calm/captions.js. Two rows at most, and one word never takes the whole width.
import {said, point, single, M, D, L, SHADE, mix, wide} from '/library/_shared/calm/captions.js';

const PALETTE = {main: '#DDAE62', dark: '#2A3944', light: '#D8E0E1', second: '#5D6E78'};
/** What every style here has: the colours it starts with, two rows, and its id in front of every rule. */
const own = ({draw: {css, render}, ...rest}) => ({settles: true, overClip: true, backed: true, palette: PALETTE, group: {maxWords: 5, maxChars: 26}, ...rest, render, css: css.replaceAll('&', `.cap-${rest.id}`)});
const THIN = 'font-family:"Jost";font-weight:400;line-height:1.16;letter-spacing:-.005em', DOT = 'width:.3em;height:.3em;border-radius:50%';

export const styles = [
  own({id: 'dot-strip', name: 'Strip with a dot', font: 'Jost',
    description: 'A pale strip from edge to edge; the dot travels along its edge with the voice. The everyday style of the theme.',
    draw: said({face: THIN, adv: .48, size: 6.9, room: 74, holder: `width:74cqw;padding:.58em 0 .62em;text-align:left;${wide(L)};color:${D}`, words: 'fade', come: 'wide', after: (p, t, {far}) => `<u style="position:absolute;${DOT};top:-.15em;left:${(70 * far).toFixed(2)}cqw;background:${M}"></u>`})}),
  own({id: 'open-thin', backed: false, name: 'Thin words on the picture', font: 'Jost',
    description: 'Light white letters on the picture itself, from pale to full with the voice. For a plain background.',
    draw: said({face: THIN, adv: .48, size: 7.2, room: 74, holder: `color:#fff;${SHADE}`, wait: 'opacity:.46'})}),
  own({id: 'under-dot', name: 'Dot under the word', font: 'Jost',
    description: 'A pale plate, one dot under the word being said. For explaining calmly.',
    draw: said({face: THIN, adv: .48, size: 7.2, holder: `padding:.5em .8em .66em;background:${L};color:${D};border-radius:.2em`, mark: `left:50%;bottom:-.16em;margin-left:-.1em;width:.2em;height:.2em;border-radius:50%;background:${M}`, grow: 'pop'})}),
  own({id: 'thin-key', backed: false, name: 'Main word', font: 'Jost',
    description: 'The main word large and light, a dot at its end, the others small over it. For the point of a thought.',
    draw: point({face: `${THIN};color:#fff;${SHADE}`, adv: .48, size: 6, big: `${THIN};color:#fff;${SHADE}`, wide: .5, large: 12, mark: `right:-.2em;bottom:.2em;width:.14em;height:.14em;border-radius:50%;background:${M}`, grow: 'pop'})}),
  own({id: 'dark-field', name: 'Dark field', font: 'Jost',
    description: 'Pale letters on a dark plate, the word being said in the colour. For serious thoughts.',
    draw: said({face: THIN, adv: .48, size: 7.2, holder: `padding:.5em .8em .56em;background:${D};color:${L};border-radius:.2em`, on: `color:${M}`, wait: 'opacity:.5'})}),
  own({id: 'ring', name: 'Filling circle', font: 'Jost',
    description: 'A circle beside the words fills with the voice. For steps, breath, time.',
    draw: said({face: THIN, adv: .48, size: 6.9, room: 58, holder: `padding:.5em .85em .54em 2.1em;text-align:left;background:${L};color:${D};border-radius:.2em`, words: 'fade', before: (p, t, {far}) => `<u style="position:absolute;left:.68em;top:50%;width:.94em;height:.94em;margin-top:-.47em;border-radius:50%;box-shadow:inset 0 0 0 .07em ${M};background:conic-gradient(${M} ${(far * 360).toFixed(1)}deg,transparent 0)"></u>`})}),
  own({id: 'sun', name: 'Warm field', font: 'Jost',
    description: 'Dark letters on a field of the colour. For the main thought and the call to act.',
    draw: said({face: THIN, adv: .48, size: 7.2, holder: `padding:.5em .95em .56em;background:${M};color:${D};border-radius:1.6em`, wait: 'opacity:.44', come: 'fade'})}),
  own({id: 'hairline', backed: false, name: 'Hairline', font: 'Jost',
    description: 'White letters over a thin line that grows with the voice. For quotes and slow lines.',
    draw: said({face: THIN, adv: .48, size: 7.6, room: 74, holder: `padding-bottom:.42em;color:#fff;${SHADE}`, words: 'fade', after: (p, t, {far}) => `<u style="position:absolute;left:0;right:0;bottom:0;height:.05em;background:#fff;transform:scaleX(${far.toFixed(3)});transform-origin:50% 50%"></u>`})}),
  own({id: 'two-fields', name: 'Two fields', font: 'Jost',
    description: 'Each row on a field of its own, pale and dark. For before and after, two sides.',
    draw: said({face: THIN, adv: .48, size: 7.2, room: 64, row: `width:max-content;margin:0 auto;padding:.32em .78em .38em;background:${L};color:${D};border-radius:1.2em`, second: `margin-top:.14em;background:${D};color:${L}`, strips: true, words: 'fade'})}),
  own({id: 'one-thin', backed: false, name: 'One word', font: 'Jost', group: {maxWords: 3, maxChars: 16},
    description: 'One light word at a time with a dot. For hooks and slow, weighty lines.',
    draw: single({face: `${THIN};color:#fff;${SHADE}`, adv: .5, size: 11, mark: `right:-.22em;bottom:.2em;width:.14em;height:.14em;border-radius:50%;background:${M}`, grow: 'pop', come: 'fade'})}),
  own({id: 'frosted', name: 'Frosted glass', font: 'Jost',
    description: 'White letters on a plate of frosted glass. For any picture.',
    draw: said({face: THIN, adv: .48, size: 7.2, holder: `padding:.52em .85em .58em;color:#fff;border-radius:.42em;background:${mix(D, 46, 'transparent')};-webkit-backdrop-filter:blur(2.6cqw);backdrop-filter:blur(2.6cqw)`, wait: 'opacity:.5'})}),
  own({id: 'whisper', name: 'Whisper', font: 'Jost',
    description: 'Small letters on a pale strip. The quietest one, for long explanations.',
    draw: said({face: THIN, adv: .48, size: 6, room: 72, most: 20, holder: `padding:.5em 1em .54em;background:${L};color:${D};border-radius:.2em`, wait: 'opacity:.4'})}),
];
