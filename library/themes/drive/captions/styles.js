// Drive's caption styles, five for each of its looks ("variant" in catalog.json). Thin figures and quiet cards, one line of light.
// The ways they move are shared: library/_shared/calm/captions.js. Two rows at most, and one word never takes the whole width.
import {said, point, single, M, D, S, SHADE, mix} from '/library/_shared/calm/captions.js';

const PALETTE = {main: '#2C6BED', dark: '#07090D', light: '#ECEEF1', second: '#8FC2FF'};
/** What every style here has: the colours it starts with, two rows, and its id in front of every rule. */
const own = ({draw: {css, render}, ...rest}) => ({settles: true, overClip: true, backed: true, palette: PALETTE, group: {maxWords: 5, maxChars: 26}, ...rest, render, css: css.replaceAll('&', `.cap-${rest.id}`)});
const PANEL = 'font-family:"Geist";font-weight:500;line-height:1.16;letter-spacing:-.02em', NIGHT = 'font-family:"Urbanist";font-weight:500;line-height:1.16;letter-spacing:0', SHOW = 'font-family:"Albert Sans";font-weight:500;line-height:1.16;letter-spacing:-.015em';
/** A line of light, and the glow it throws. */
const BEAM = `background:#fff;border-radius:1em;box-shadow:0 0 .22em ${S},0 0 .7em ${S}`;
const ARROW = 'polygon(0 42%,64% 42%,38% 14%,54% 0,100% 50%,54% 100%,38% 86%,64% 58%,0 58%)';

export const styles = [
  own({id: 'white-card', name: 'White card', font: 'Geist',
    description: 'Dark letters on a white card with a soft shadow, the word being said in the colour. The everyday style of the look Panel.',
    draw: said({face: PANEL, adv: .54, size: 6.2, holder: `padding:.56em .84em .6em;background:#fff;color:${D};border-radius:.4em;box-shadow:0 .1em .5em rgba(10,16,26,.24)`, on: `color:${M}`, wait: 'opacity:.36'})}),
  own({id: 'on-the-way', name: 'On the way', font: 'Geist',
    description: 'A white card with a route under the words; it is passed as they are said. For steps, plans, a story in order.',
    draw: said({face: PANEL, adv: .54, size: 6, holder: `padding:.54em .84em 1.05em;background:#fff;color:${D};border-radius:.4em;box-shadow:0 .1em .5em rgba(10,16,26,.24)`, words: 'fade', after: (p, t, {far}) => `<u style="position:absolute;left:.84em;right:.84em;bottom:.5em;height:.14em;border-radius:1em;background:${mix(D, 14, '#fff')}"><b style="position:absolute;left:0;top:0;bottom:0;width:${(far * 100).toFixed(1)}%;border-radius:1em;background:${M}"></b><b style="position:absolute;left:${(far * 100).toFixed(1)}%;top:50%;width:.42em;height:.42em;margin:-.21em;box-sizing:border-box;border-radius:50%;background:#fff;border:.12em solid ${M}"></b></u>`})}),
  own({id: 'next-turn', name: 'Next turn', font: 'Geist',
    description: 'A plate in the colour with an arrow at its left. For advice: do this, then that.',
    draw: said({face: PANEL, adv: .54, size: 5.8, room: 56, holder: `padding:.6em .84em .64em 2.2em;text-align:left;background:${M};color:#fff;border-radius:.4em;box-shadow:0 .1em .5em rgba(10,16,26,.24)`, words: 'fade', before: (p, t, {k}) => `<u style="position:absolute;left:.72em;top:50%;width:.94em;height:.86em;margin-top:-.43em;background:#fff;clip-path:${ARROW};transform:translateX(${((k - 1) * .4).toFixed(3)}em)"></u>`})}),
  own({id: 'thin-figure', name: 'Thin figure', font: 'Geist',
    description: 'The main word large and thin on a white card, the others small over it. For a price, a number, the point.',
    draw: point({face: `${PANEL};color:#fff;${SHADE}`, adv: .54, size: 4.8, small: 'margin-bottom:.4em', big: `${PANEL};font-weight:200;letter-spacing:-.05em;color:${D}`, wide: .54, large: 12, main: 'padding:.06em .28em .1em;background:#fff;border-radius:.16em;box-shadow:0 .05em .25em rgba(10,16,26,.24)', come: 'up'})}),
  own({id: 'status', name: 'Status line', font: 'Geist',
    description: 'Small letters on a dark line with one lit dot. The quietest one, for long explanations.',
    draw: said({face: `${PANEL};font-weight:400`, adv: .54, size: 5, room: 70, most: 20, holder: `padding:.6em 1em .64em 1.7em;text-align:left;background:${mix(D, 84, 'transparent')};color:#fff;border-radius:.5em`, wait: 'opacity:.46', before: () => `<u style="position:absolute;left:.8em;top:1.02em;width:.34em;height:.34em;border-radius:50%;background:${S}"></u>`})}),
  own({id: 'beam', name: 'Line of light', font: 'Urbanist', backed: false,
    description: 'Light letters on the picture and a line of light under them that grows with the voice. The everyday style of the look Night light.',
    draw: said({face: NIGHT, adv: .5, size: 7, room: 74, holder: `padding-bottom:.46em;color:#fff;${SHADE}`, words: 'fade', after: (p, t, {far}) => `<u style="position:absolute;left:0;right:0;bottom:0;height:.055em;${BEAM};transform:scaleX(${far.toFixed(3)})"></u>`})}),
  own({id: 'dark-glass', name: 'Dark glass', font: 'Urbanist',
    description: 'Light letters on a dark plate with a lit upper edge. For any picture.',
    draw: said({face: NIGHT, adv: .5, size: 6.4, holder: `padding:.56em .9em .62em;color:#fff;background:${mix(D, 82, 'transparent')};border-radius:.16em`, wait: 'opacity:.42', before: (p, t, {k}) => `<u style="position:absolute;left:0;right:0;top:0;height:.05em;${BEAM};transform:scaleX(${k.toFixed(3)})"></u>`})}),
  own({id: 'lit-letters', name: 'Lit letters', font: 'Urbanist',
    description: 'Letters stand dark on the plate and light up with the voice. For a confession, a main thought.',
    draw: said({face: NIGHT, adv: .5, size: 6.8, holder: `padding:.52em .9em .58em;color:#fff;background:${D};border-radius:.16em`, wait: 'opacity:.24', on: `text-shadow:0 0 .3em ${S},0 0 .8em ${S}`})}),
  own({id: 'light-key', name: 'Main word in light', font: 'Urbanist', backed: false,
    description: 'The main word large and thin with a line of light under it, the others small over it. For the point of a thought.',
    draw: point({face: `${NIGHT};color:#fff;${SHADE}`, adv: .5, size: 5.2, big: `${NIGHT};font-weight:300;color:#fff;${SHADE}`, wide: .52, large: 12.4, main: 'padding-bottom:.1em', mark: `left:0;right:0;bottom:0;height:.035em;${BEAM}`})}),
  own({id: 'one-light', name: 'One word', font: 'Urbanist', backed: false, group: {maxWords: 3, maxChars: 16},
    description: 'One thin word at a time over a line of light. For hooks and slow, weighty lines.',
    draw: single({face: `${NIGHT};font-weight:300;color:#fff;${SHADE}`, adv: .52, size: 11, holder: 'padding-bottom:.12em', mark: `left:0;right:0;bottom:0;height:.035em;${BEAM}`, come: 'fade'})}),
  own({id: 'open-title', name: 'Title on the picture', font: 'Albert Sans', backed: false,
    description: 'White letters on the picture itself, the second row lighter. The everyday style of the look Showroom.',
    draw: said({face: SHOW, adv: .53, size: 6.8, room: 74, holder: `color:#fff;${SHADE}`, second: 'font-weight:400', wait: 'opacity:.6'})}),
  own({id: 'white-button', name: 'White button', font: 'Albert Sans',
    description: 'Dark letters on a white plate with small round corners. For what to do and what it costs.',
    draw: said({face: SHOW, adv: .53, size: 5.8, holder: `padding:.62em 1.1em .66em;background:#fff;color:${D};border-radius:.22em`, wait: 'opacity:.4', come: 'up'})}),
  own({id: 'in-a-row', name: 'Facts in a row', font: 'Albert Sans', backed: false,
    description: 'Each row by itself with a thin line at its left. For facts about a thing, a place, a service.',
    draw: said({face: SHOW, adv: .53, size: 6, room: 66, holder: `text-align:left;color:#fff;${SHADE}`, row: 'padding:.06em 0 .1em .56em;margin-top:.24em;border-left:.07em solid #fff', strips: true, come: 'open', words: 'fade'})}),
  own({id: 'grey-button', name: 'Dark button', font: 'Albert Sans',
    description: 'White letters on a dark plate, the word being said on white. For explaining.',
    draw: said({face: SHOW, adv: .55, size: 5.8, holder: `padding:.6em .8em .64em;background:${mix(D, 86, 'transparent')};color:#fff;border-radius:.22em`, word: 'padding:.04em .18em .06em;margin:0 -.06em', on: `color:${D}`, mark: 'inset:0;background:#fff;border-radius:.12em', grow: 'pop', wait: 'opacity:.56'})}),
  own({id: 'show-name', name: 'Name of the thing', font: 'Albert Sans', backed: false,
    description: 'The main word large on the picture, the others small under a thin line. For a name, a place, a price.',
    draw: point({face: `${SHOW};font-weight:400;color:#fff;${SHADE}`, adv: .53, size: 4.9, big: `${SHOW};color:#fff;${SHADE}`, wide: .56, large: 11.4, come: 'up'})}),
];
