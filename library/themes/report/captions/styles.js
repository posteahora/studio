// Report's caption styles. A plain grotesque for words, a typewriter face for figures, a dark plate with a short bright tick. The ways they move are shared with the other restrained themes:
// library/_shared/calm/captions.js. Two rows at most, and one word never takes the whole width.
import {said, point, single, M, D, L, SHADE, mix} from '/library/_shared/calm/captions.js';

const PALETTE = {main: '#F2A65A', dark: '#103E34', light: '#DFE9E3', second: '#8FAFA3'};
/** What every style here has: the colours it starts with, two rows, and its id in front of every rule. */
const own = ({draw: {css, render}, ...rest}) => ({settles: true, overClip: true, backed: true, palette: PALETTE, group: {maxWords: 5, maxChars: 26}, ...rest, render, css: css.replaceAll('&', `.cap-${rest.id}`)});
const SANS = 'font-family:"Schibsted Grotesk";font-weight:600;line-height:1.16;letter-spacing:-.015em', MONO = 'font-family:"Spline Sans Mono";font-weight:400;line-height:1.24;letter-spacing:-.02em';

export const styles = [
  own({id: 'plate', name: 'Dark plate', font: 'Schibsted Grotesk',
    description: 'A dark plate with a short bright tick on its edge. The everyday style of the theme.',
    draw: said({face: SANS, adv: .54, size: 6.7, holder: `padding:.5em .72em .54em;text-align:left;background:${D};color:${L}`, words: 'fade', come: 'up', before: (p, t, {k}) => `<u style="position:absolute;left:0;top:0;width:2em;height:.13em;background:${M};transform:scaleX(${k.toFixed(3)});transform-origin:0 50%"></u>`})}),
  own({id: 'typed', name: 'Typed', font: 'Spline Sans Mono',
    description: 'The typewriter face on a pale plate, word after word, with a cursor. For figures, terms, instructions.',
    draw: said({face: MONO, adv: .6, size: 6.3, room: 68, holder: `padding:.55em .75em .58em;text-align:left;background:${L};color:${D}`, words: 'fade', wait: 'opacity:0', mark: `right:-.42em;top:.16em;bottom:.12em;width:.26em;background:${M}`, grow: 'pop'})}),
  own({id: 'accent-word', name: 'Bright word', font: 'Schibsted Grotesk',
    description: 'A dark plate, the word being said in the colour. For arguments and comparisons.',
    draw: said({face: SANS, adv: .54, size: 6.7, holder: `padding:.46em .72em .52em;background:${D};color:${L}`, on: `color:${M}`, wait: 'opacity:.46'})}),
  own({id: 'share', name: 'Filling bar', font: 'Schibsted Grotesk',
    description: 'A pale plate with a bar under the words that fills with the voice. For results, savings, plans.',
    draw: said({face: SANS, adv: .54, size: 6.5, holder: `padding:.5em .74em .92em;background:${L};color:${D}`, words: 'fade', after: (p, t, {far}) => `<u style="position:absolute;left:.74em;right:.74em;bottom:.44em;height:.2em;background:${mix(D, 16, L)}"></u><u style="position:absolute;left:.74em;right:.74em;bottom:.44em;height:.2em;background:${M};transform:scaleX(${far.toFixed(3)});transform-origin:0 50%"></u>`})}),
  own({id: 'rows', name: 'Table rows', font: 'Schibsted Grotesk',
    description: 'Two rows of a table, dark and pale, each coming with the voice. For before and after, plus and minus.',
    draw: said({face: SANS, adv: .54, size: 6.5, room: 62, row: `box-sizing:border-box;min-width:9em;padding:.34em .7em .4em;text-align:left;background:${D};color:${L}`, second: `background:${L};color:${D}`, strips: true, come: 'open', words: 'fade'})}),
  own({id: 'ochre', name: 'Bright field', font: 'Schibsted Grotesk',
    description: 'Dark words on a field of the colour. For the main figure and the call to act.',
    draw: said({face: SANS, adv: .54, size: 6.7, holder: `padding:.46em .72em .52em;background:${M};color:${D}`, wait: 'opacity:.42', come: 'up'})}),
  own({id: 'figure', name: 'Main figure', font: 'Schibsted Grotesk',
    description: 'The main word or number large, the others small in the typewriter face over it. For sums and percentages.',
    draw: point({face: `${MONO};color:${L}`, adv: .6, size: 5.4, small: `padding:.2em .6em .24em;background:${D}`, big: `${SANS};color:${D}`, wide: .56, large: 11, main: `padding:.02em .26em .08em;background:${M}`, come: 'open', more: '& .m small{font-size:.44em}'})}),
  own({id: 'open-sans', backed: false, name: 'Words on the picture', font: 'Schibsted Grotesk',
    description: 'White letters on the picture itself, the word being said in the colour. For a plain background.',
    draw: said({face: SANS, adv: .54, size: 7.4, room: 74, holder: `color:#fff;${SHADE}`, on: `color:${M}`, wait: 'opacity:.62'})}),
  own({id: 'receipt', name: 'Receipt', font: 'Spline Sans Mono',
    description: 'The typewriter face on a pale slip with a torn foot. For prices, costs, lists.',
    draw: said({face: MONO, adv: .6, size: 6, room: 60, holder: `padding:.7em .85em 1em;background:${L};color:${D};clip-path:polygon(0 0,100% 0,100% calc(100% - .35em),95% 100%,90% calc(100% - .35em),85% 100%,80% calc(100% - .35em),75% 100%,70% calc(100% - .35em),65% 100%,60% calc(100% - .35em),55% 100%,50% calc(100% - .35em),45% 100%,40% calc(100% - .35em),35% 100%,30% calc(100% - .35em),25% 100%,20% calc(100% - .35em),15% 100%,10% calc(100% - .35em),5% 100%,0 calc(100% - .35em))`, wait: 'opacity:.3'})}),
  own({id: 'cell', name: 'Lit cell', font: 'Schibsted Grotesk',
    description: 'A pale plate, the word being said in a bright cell of its own. For steps and parts.',
    draw: said({face: SANS, adv: .57, size: 6.5, holder: `padding:.42em .6em .46em;background:${L};color:${D}`, word: 'padding:.02em .18em .06em;margin:0 -.1em', mark: `inset:0;background:${M}`, grow: 'y'})}),
  own({id: 'one-figure', name: 'One word', font: 'Schibsted Grotesk', group: {maxWords: 3, maxChars: 16},
    description: 'One word at a time on a dark plate with a bright foot. For hooks and quick lists.',
    draw: single({face: `${SANS};color:${L}`, adv: .6, size: 8.6, holder: `padding:.24em .5em .34em;background:${D}`, mark: `left:0;right:0;bottom:0;height:.1em;background:${M}`, come: 'fade'})}),
  own({id: 'footnote', name: 'Footnote', font: 'Spline Sans Mono',
    description: 'Small typed words on a dark strip, the said ones bright. The quietest one, for long explanations.',
    draw: said({face: MONO, adv: .6, size: 5.6, room: 72, most: 20, holder: `padding:.5em .8em .54em;background:${D};color:${L}`, wait: 'opacity:.42'})}),
];
