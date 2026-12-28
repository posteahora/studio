// Label's caption styles. Narrow capitals, straight corners and one thin line. The ways they move are shared with the other restrained themes:
// library/_shared/calm/captions.js. Two rows at most, and one word never takes the whole width.
import {said, point, single, M, D, L, S, SHADE} from '/library/_shared/calm/captions.js';

const PALETTE = {main: '#1D5644', dark: '#14302A', light: '#FBFBF7', second: '#F2D98A'};
/** What every style here has: the colours it starts with, two rows, and its id in front of every rule. */
const own = ({draw: {css, render}, ...rest}) => ({settles: true, overClip: true, backed: true, palette: PALETTE, group: {maxWords: 5, maxChars: 26}, ...rest, render, css: css.replaceAll('&', `.cap-${rest.id}`)});
const CAPS = 'font-family:"Barlow Condensed";font-weight:600;line-height:1.1;letter-spacing:.015em;text-transform:uppercase', SERIF = 'font-family:"Young Serif";font-weight:400;line-height:1.2', FRAME = 'content:"";position:absolute;inset:.9cqw;border:.3cqw solid currentColor';

export const styles = [
  own({id: 'paper', name: 'Paper label', font: 'Barlow Condensed',
    description: 'Dark capitals on a white label with straight corners. The everyday style of the theme.',
    draw: said({face: CAPS, adv: .44, size: 7.6, holder: `padding:.4em .7em .42em;background:${L};color:${D}`, words: 'fade', come: 'up'})}),
  own({id: 'framed', name: 'Label in a frame', font: 'Barlow Condensed',
    description: 'A white label with one thin line inside its edge. For names of dishes, goods, chapters.',
    draw: said({face: CAPS, adv: .44, size: 7.4, room: 60, holder: `padding:.62em .95em .64em;background:${L};color:${M}`, wait: 'opacity:.36', more: `& .p:after{${FRAME}}`})}),
  own({id: 'green', name: 'Coloured label', font: 'Barlow Condensed',
    description: 'Light capitals on a label in the colour, a thin line inside. For the main thought.',
    draw: said({face: CAPS, adv: .44, size: 7.4, room: 60, holder: `padding:.62em .95em .64em;background:${M};color:${L}`, wait: 'opacity:.46', more: `& .p:after{${FRAME};opacity:.7}`})}),
  own({id: 'caps-serif', name: 'Capitals and serif', font: 'Barlow Condensed',
    description: 'The first row in capitals, the second in a warm serif. For a dish and how it is made, a thing and why.',
    draw: said({face: CAPS, adv: .5, size: 7.4, room: 62, holder: `padding:.42em .74em .46em;background:${L};color:${D}`, second: `${SERIF};font-size:.76em;letter-spacing:0;text-transform:none;color:${M}`, words: 'fade'})}),
  own({id: 'serif-line', name: 'Warm serif', font: 'Young Serif',
    description: 'The serif on a white strip, a line in the colour under the word being said. For stories and origins.',
    draw: said({face: SERIF, adv: .56, size: 6, holder: `padding:.46em .74em .56em;background:${L};color:${D}`, mark: `left:0;right:0;bottom:-.04em;height:.1em;background:${M}`})}),
  own({id: 'yellow', name: 'Yellow label', font: 'Barlow Condensed',
    description: 'Dark capitals on a field of the second colour. For prices and the call to act.',
    draw: said({face: CAPS, adv: .44, size: 7.6, holder: `padding:.4em .7em .42em;background:${S};color:${D}`, wait: 'opacity:.4', come: 'up'})}),
  own({id: 'shelf', name: 'Shelf strips', font: 'Barlow Condensed',
    description: 'Each row on a strip of its own, coloured and yellow. For lists, steps, parts.',
    draw: said({face: CAPS, adv: .44, size: 7.6, room: 64, row: `width:max-content;margin:0 auto;padding:.22em .66em .26em;background:${M};color:${L}`, second: `background:${S};color:${D}`, strips: true, come: 'open', words: 'fade'})}),
  own({id: 'stamped', name: 'Marked word', font: 'Barlow Condensed',
    description: 'A white label, the word being said on a field of the colour. For ingredients and facts.',
    draw: said({face: CAPS, adv: .47, size: 7.4, holder: `padding:.38em .58em .42em;background:${L};color:${D}`, word: 'padding:0 .16em;margin:0 -.04em', on: `color:${L}`, mark: `inset:-.02em 0;background:${M}`, grow: 'y'})}),
  own({id: 'open-caps', backed: false, name: 'Capitals on the picture', font: 'Barlow Condensed',
    description: 'White capitals on the picture itself, the word being said in yellow. For a plain background.',
    draw: said({face: CAPS, adv: .44, size: 7.6, room: 74, holder: `color:#fff;${SHADE}`, on: `color:${S}`, wait: 'opacity:.62'})}),
  own({id: 'dish', name: 'Main word', font: 'Barlow Condensed',
    description: 'The main word large in capitals on a white label, the others in the serif over it. For a dish, a product, a price.',
    draw: point({face: `${SERIF};color:${L}`, adv: .58, size: 5.2, small: `padding:.26em .7em .32em;background:${M}`, big: `${CAPS};color:${D}`, wide: .46, large: 12.4, main: `padding:.02em .26em .04em;background:${L}`, come: 'open', more: '& .m small{font-size:.44em}'})}),
  own({id: 'one-label', name: 'One word', font: 'Barlow Condensed', group: {maxWords: 3, maxChars: 16},
    description: 'One word at a time on a label with a thin line. For hooks and short lists.',
    draw: single({face: `${CAPS};color:${M}`, adv: .48, size: 9.6, holder: `padding:.24em .5em .26em;background:${L}`, come: 'fade', more: `& .p:after{${FRAME}}`})}),
  own({id: 'small-print', name: 'Small print', font: 'Young Serif',
    description: 'Small serif words between two thin lines on a white strip. The quietest one, for long explanations.',
    draw: said({face: SERIF, adv: .56, size: 5.5, room: 68, most: 20, holder: `padding:.8em 1em;background:${L};color:${D}`, wait: 'opacity:.36', before: (p, t, {k}) => ['top', 'bottom'].map(side => `<u style="position:absolute;left:1em;right:1em;${side}:.45em;height:.05em;background:${D};transform:scaleX(${k.toFixed(3)})"></u>`).join('')})}),
];
