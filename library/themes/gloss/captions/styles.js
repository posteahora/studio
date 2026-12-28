// Gloss's caption styles, five for each of its looks ("variant" in catalog.json). Fine tall letters with gold, strips of a cover, smoked glass.
// The ways they move are shared: library/_shared/calm/captions.js. Two rows at most, and one word never takes the whole width.
import {said, point, single, M, D, L, S, SHADE, mix} from '/library/_shared/calm/captions.js';

const PALETTE = {main: '#6E1F36', dark: '#1C1014', light: '#F3EADF', second: '#D9B45A'};
/** What every style here has: the colours it starts with, two rows, and its id in front of every rule. */
const own = ({draw: {css, render}, ...rest}) => ({settles: true, overClip: true, backed: true, palette: PALETTE, group: {maxWords: 5, maxChars: 26}, ...rest, render, css: css.replaceAll('&', `.cap-${rest.id}`)});
const FINE = 'font-family:"Prata";font-weight:400;line-height:1.2;letter-spacing:-.02em', QUIET = 'font-family:"Jost";font-weight:400;line-height:1.2;letter-spacing:0';
const HUGE = 'font-family:"Big Shoulders";font-weight:800;line-height:1.02;letter-spacing:0;text-transform:uppercase', NOTE = 'font-family:"Hanken Grotesk";font-weight:600;line-height:1.18;letter-spacing:-.015em', SOFT = 'font-family:"Red Hat Display";font-weight:500;line-height:1.18;letter-spacing:-.025em';
const FIELD = `background:${M};color:${L}`, GOLD = `background:linear-gradient(100deg,${mix(S, 78, '#fff')},${S} 55%,${mix(S, 88, '#000')});color:${D}`, PAPER = `background:${L};color:${D}`;
const BLACK = `background:${D};color:#fff`;
/** Smoked glass with a lit rim. */
const GLASS = `background:${mix(D, 58, 'transparent')};color:#fff;-webkit-backdrop-filter:blur(2.2cqw) saturate(1.3);backdrop-filter:blur(2.2cqw) saturate(1.3);box-shadow:inset 0 0 0 .045em rgba(255,255,255,.24),inset 0 .07em 0 -.02em rgba(255,255,255,.5)`;

export const styles = [
  own({id: 'thin-gold', name: 'Line of gold', font: 'Prata',
    description: 'Fine letters on the deep field, a thin line of gold grows under them. The everyday style of the look Atelier.',
    draw: said({face: FINE, adv: .53, size: 5.6, holder: `padding:.56em .96em .86em;${FIELD}`, words: 'fade', after: (p, t, {far}) => `<u style="position:absolute;left:.96em;right:.96em;bottom:.5em;height:.05em;background:${S};transform:scaleX(${far.toFixed(3)});transform-origin:0 50%"></u>`})}),
  own({id: 'gold-word', name: 'Word in gold', font: 'Prata',
    description: 'Fine letters on the deep field, the word being said in gold. For values, reasons, slow stories.',
    draw: said({face: FINE, adv: .53, size: 5.8, holder: `padding:.6em .96em .68em;${FIELD}`, on: `color:${S}`, wait: 'opacity:.5'})}),
  own({id: 'open-serif', name: 'Fine letters on the picture', font: 'Prata', backed: false,
    description: 'White fine letters on the picture itself, from pale to full with the voice. For a calm background.',
    draw: said({face: FINE, adv: .53, size: 6.4, room: 74, holder: `color:#fff;${SHADE}`, wait: 'opacity:.52'})}),
  own({id: 'gold-sheet', name: 'Main word on gold', font: 'Prata',
    description: 'The main word large on a sheet of gold, the others small and plain over it. For a price, a name, the point.',
    draw: point({face: `${QUIET};color:#fff;${SHADE}`, adv: .49, size: 5.4, small: 'margin-bottom:.22em', big: FINE, wide: .56, large: 9.8, main: `padding:.06em .4em .16em;${GOLD}`, come: 'open'})}),
  own({id: 'salon-note', name: 'Quiet note', font: 'Jost',
    description: 'Small plain letters on light paper with a thin line of gold inside. The quietest one, for explaining.',
    draw: said({face: QUIET, adv: .48, size: 5.6, room: 68, most: 20, holder: `padding:.66em 1.06em .72em;${PAPER}`, wait: 'opacity:.44', more: `& .p:after{content:"";position:absolute;inset:.2em;border:.04em solid ${S}}`})}),
  own({id: 'cover-strips', name: 'Strips of a cover', font: 'Big Shoulders',
    description: 'Huge capitals, each row on a strip: black, then white. The everyday style of the look New issue.',
    draw: said({face: HUGE, adv: .45, size: 7.6, room: 62, row: `width:max-content;padding:.1em .34em .14em;${BLACK}`, second: `background:${L};color:${D}`, strips: true, come: 'open', words: 'fade'})}),
  own({id: 'cover-word', name: 'Word on the bright field', font: 'Big Shoulders',
    description: 'White paper, the word being said on the bright field of the cover. For lists, names, reasons.',
    draw: said({face: HUGE, adv: .47, size: 7.2, holder: `padding:.26em .4em .3em;${PAPER}`, word: 'padding:.01em .12em .03em;margin:0 -.04em', mark: `inset:0;background:${S}`, grow: 'y', wait: 'opacity:.5'})}),
  own({id: 'headline', name: 'Heading on the picture', font: 'Big Shoulders', backed: false,
    description: 'Huge white capitals on the picture itself, the second row in the bright colour. For a plain background.',
    draw: said({face: HUGE, adv: .45, size: 8.2, room: 72, holder: `color:#fff;${SHADE}`, second: `color:${S}`, words: 'fade'})}),
  own({id: 'issue-key', name: 'Main word of the issue', font: 'Big Shoulders',
    description: 'The main word huge on the bright field, the others small on black over it. For a figure, a name, a launch.',
    draw: point({face: NOTE, adv: .54, size: 4.6, small: `padding:.34em .8em .42em;${BLACK}`, big: HUGE, wide: .5, large: 13, main: `padding:.02em .22em .05em;background:${S};color:${D}`, come: 'open'})}),
  own({id: 'one-look', name: 'One word', font: 'Big Shoulders', group: {maxWords: 3, maxChars: 16},
    description: 'One huge word at a time on the bright field. For hooks and quick lists.',
    draw: single({face: HUGE, adv: .49, size: 12, holder: `padding:.03em .24em .07em;background:${S};color:${D}`, come: 'open'})}),
  own({id: 'smoked-glass', name: 'Smoked glass', font: 'Red Hat Display',
    description: 'White letters on a card of smoked glass with a lit rim. The everyday style of the look Glass case.',
    draw: said({face: SOFT, adv: .55, size: 5.8, holder: `padding:.58em .94em .66em;border-radius:.7em;${GLASS}`, wait: 'opacity:.46'})}),
  own({id: 'glass-lit', name: 'Lit word on glass', font: 'Red Hat Display',
    description: 'Smoked glass, the word being said on a round field of the warm colour. For lists and choices.',
    draw: said({face: SOFT, adv: .58, size: 5.6, holder: `padding:.5em .66em .58em;border-radius:.8em;${GLASS}`, word: 'padding:.02em .2em .07em;margin:0 -.09em', mark: `inset:0;border-radius:.34em;background:${S}`, on: `color:${D}`, grow: 'pop', wait: 'opacity:.62'})}),
  own({id: 'glass-rows', name: 'Two cards of glass', font: 'Red Hat Display',
    description: 'Each row on a card of its own, the second one warm. For this and that, a list.',
    draw: said({face: SOFT, adv: .55, size: 5.6, room: 62, row: `width:max-content;margin:0 auto;padding:.28em .8em .38em;border-radius:.9em;${GLASS}`, second: `margin-top:.18em;background:${S};color:${D};box-shadow:none`, strips: true, words: 'fade'})}),
  own({id: 'case-key', name: 'Main word in the case', font: 'Red Hat Display',
    description: 'The main word large on smoked glass, the others small over it. For a thing, a price, the point.',
    draw: point({face: `${SOFT};color:#fff;${SHADE}`, adv: .55, size: 4.8, small: 'margin-bottom:.34em', big: SOFT, wide: .58, large: 10, main: `padding:.08em .42em .18em;border-radius:.4em;${GLASS}`})}),
  own({id: 'soft-title', name: 'Soft letters on the picture', font: 'Red Hat Display', backed: false,
    description: 'White letters on the picture itself, they come with the voice. For a calm background, slow stories.',
    draw: said({face: SOFT, adv: .55, size: 6.2, room: 74, holder: `color:#fff;${SHADE}`, words: 'fade'})}),
];
