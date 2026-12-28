// Spell's caption styles, five for each of its looks ("variant" in catalog.json). Ink on parchment, gold by candle light, the headings of an old newspaper.
// The ways they move are shared: library/_shared/calm/captions.js. Two rows at most, and one word never takes the whole width.
import {said, point, single, M, D, L, S, SHADE, mix} from '/library/_shared/calm/captions.js';

const PALETTE = {main: '#F2CF7E', dark: '#0A1026', light: '#E6D3A9', second: '#6E4A2A'};
/** What every style here has: the colours it starts with, two rows, and its id in front of every rule. */
const own = ({draw: {css, render}, ...rest}) => ({settles: true, overClip: true, backed: true, palette: PALETTE, group: {maxWords: 5, maxChars: 26}, ...rest, render, css: css.replaceAll('&', `.cap-${rest.id}`)});
const INK = 'font-family:"IM Fell English";font-weight:400;line-height:1.14;letter-spacing:-.005em', SLANT = 'font-family:"IM Fell English Italic";font-weight:400;line-height:1.16', NIGHT = 'font-family:"Almendra";font-weight:700;line-height:1.1', HEADING = 'font-family:"Abril Fatface";font-weight:400;line-height:1.1', PRINT = 'font-family:"Old Standard TT";font-weight:400;line-height:1.18';
const OLD = `background:radial-gradient(130% 150% at 50% 45%,transparent 55%,${mix(S, 34, 'transparent')}),${L};color:${mix(S, 38, '#20140a')}`, GLOW = `text-shadow:0 0 .2em ${mix(M, 80, 'transparent')},0 0 .7em ${M},0 .04em .1em rgba(0,0,0,.6)`, GILT = 'text-shadow:0 0 .06em rgba(8,12,10,.95),0 .03em .12em rgba(8,12,10,.9),0 0 .5em rgba(8,12,10,.65)';
const STAR = 'polygon(50% 0,58% 42%,100% 50%,58% 58%,50% 100%,42% 58%,0 50%,42% 42%)', PAPER = `background:${mix(L, 62, '#F6F1E4')};color:#1a1714`;

export const styles = [
  own({id: 'ink', name: 'Ink on parchment', font: 'IM Fell English',
    description: 'Dark ink on a piece of old parchment, words come as they are said. The everyday style of the look Old parchment.',
    draw: said({face: INK, adv: .46, size: 6.8, holder: `padding:.5em .84em .56em;${OLD};clip-path:polygon(0 4%,8% 0,34% 3%,62% 0,100% 5%,99% 40%,100% 96%,70% 100%,38% 97%,6% 100%,1% 62%)`, words: 'fade', come: 'fade'})}),
  own({id: 'underlined-ink', name: 'Underlined with a quill', font: 'IM Fell English',
    description: 'A piece of parchment; a line of ink draws itself under the word being said. For teaching and telling.',
    draw: said({face: INK, adv: .46, size: 6.8, holder: `padding:.5em .9em .62em;${OLD}`, wait: 'opacity:.46', mark: 'left:-.04em;right:-.04em;bottom:-.02em;height:.09em;background:currentColor;border-radius:60% 40% 70% 30%'})}),
  own({id: 'two-leaves', name: 'Two leaves', font: 'IM Fell English',
    description: 'Each row on a leaf of its own, the second one dark and slanted. For a question and its answer.',
    draw: said({face: INK, adv: .46, size: 6.6, room: 64, row: `width:max-content;margin:0 auto;padding:.28em .74em .34em;${OLD}`, second: `${SLANT};margin-top:.12em;background:${S};color:${L}`, strips: true, come: 'open', words: 'fade'})}),
  own({id: 'ink-key', name: 'Main word in ink', font: 'IM Fell English',
    description: 'The main word large on parchment, the others small and slanted over it. For a name, a herb, the point.',
    draw: point({face: `${SLANT};color:#fff;${SHADE}`, adv: .44, size: 5.6, small: 'margin-bottom:.2em', big: INK, wide: .48, large: 12, main: `padding:0 .3em .1em;${OLD}`, come: 'open'})}),
  own({id: 'margin-hand', name: 'Note in the margin', font: 'IM Fell English Italic',
    description: 'Small slanted letters on a pale strip. The quietest one, for long stories.',
    draw: said({face: SLANT, adv: .43, size: 5.8, room: 70, most: 20, holder: `padding:.44em .96em .5em;${OLD}`, wait: 'opacity:.44'})}),
  own({id: 'candle-light', name: 'Candle light', font: 'Almendra', backed: false,
    description: 'Gold letters on the picture, a warm glow on the word being said. The everyday style of the look Castle at night.',
    draw: said({face: NIGHT, adv: .47, size: 7.4, room: 74, holder: `color:${M};${GILT}`, on: `color:#fff;${GLOW}`, wait: 'opacity:.62'})}),
  own({id: 'night-plate', name: 'Night plate', font: 'Almendra',
    description: 'Gold letters on the blue of night with a thin gold line inside. For any picture.',
    draw: said({face: NIGHT, adv: .47, size: 6.6, holder: `padding:.62em 1em .66em;background:${D};color:${M};border-radius:.2em`, wait: 'opacity:.42', more: `& .p:after{content:"";position:absolute;inset:.22em;border:.04em solid ${mix(M, 60, D)};border-radius:.1em}`})}),
  own({id: 'lit-window', name: 'Lit window', font: 'Almendra',
    description: 'Dark letters in a window full of light. For the main thought and good news.',
    draw: said({face: NIGHT, adv: .47, size: 6.6, holder: `padding:.66em 1.1em .56em;background:radial-gradient(90% 120% at 50% 30%,${mix(M, 60, '#fff')},${M});color:${D};border-radius:1.5em 1.5em .16em .16em;box-shadow:0 0 1em ${mix(M, 60, 'transparent')}`, wait: 'opacity:.44', come: 'fade'})}),
  own({id: 'star-word', name: 'Star over the word', font: 'Almendra',
    description: 'Gold letters on a dark plate, a star lights over the word being said. For lists, signs, wonders.',
    draw: said({face: NIGHT, adv: .47, size: 6.6, holder: `padding:.74em .94em .54em;background:${mix(D, 88, 'transparent')};color:${mix(M, 45, '#fff')};border-radius:.2em`, on: `color:${M}`, mark: `left:50%;top:-.34em;width:.46em;height:.46em;margin-left:-.23em;background:${M};clip-path:${STAR}`, grow: 'pop', wait: 'opacity:.5'})}),
  own({id: 'one-gold', name: 'One word', font: 'Almendra', backed: false, group: {maxWords: 3, maxChars: 16},
    description: 'One gold word at a time in its own light. For hooks and slow, weighty lines.',
    draw: single({face: `${NIGHT};color:${M};${GILT}`, adv: .52, size: 11.4, come: 'fade'})}),
  own({id: 'headline', name: 'Headline', font: 'Abril Fatface',
    description: 'Heavy letters on newspaper between two rules, thick and thin. The everyday style of the look Living newspaper.',
    draw: said({face: HEADING, adv: .53, size: 6.2, holder: `padding:.62em .8em .64em;${PAPER}`, words: 'fade', before: () => ['top:.2em;height:.11em', 'top:.37em;height:.03em', 'bottom:.2em;height:.11em', 'bottom:.37em;height:.03em'].map(s => `<u style="position:absolute;left:.4em;right:.4em;${s};background:currentColor"></u>`).join('')})}),
  own({id: 'clippings', name: 'Clippings', font: 'Abril Fatface',
    description: 'Each row on a clipping of its own, the second one black. For news, lists, this and that.',
    draw: said({face: HEADING, adv: .53, size: 6, room: 64, row: `width:max-content;margin:0 auto;padding:.24em .56em .3em;${PAPER}`, second: `margin-top:.12em;background:#1a1714;color:${mix(L, 62, '#F6F1E4')}`, strips: true, come: 'open', words: 'fade'})}),
  own({id: 'set-in-black', name: 'Set in black', font: 'Abril Fatface',
    description: 'Newspaper, the word being said turned to white on black. For facts and arguments.',
    draw: said({face: HEADING, adv: .56, size: 5.8, holder: `padding:.5em .66em .54em;${PAPER}`, word: 'padding:.02em .14em .08em;margin:0 -.06em', on: `color:${mix(L, 62, '#F6F1E4')}`, mark: 'inset:0;background:#1a1714', grow: 'y'})}),
  own({id: 'extra', name: 'Special issue', font: 'Abril Fatface',
    description: 'The main word large in heavy letters on paper, the others small over it. For a name, a number, news.',
    draw: point({face: `${PRINT};color:${mix(L, 62, '#F6F1E4')}`, adv: .5, size: 4.9, small: 'padding:.2em .7em .26em;background:#1a1714', big: HEADING, wide: .57, large: 10.8, main: `padding:0 .24em .08em;${PAPER}`, come: 'open', more: '& .m small{font-size:.46em}'})}),
  own({id: 'column', name: 'Column', font: 'Old Standard TT',
    description: 'Small letters of a newspaper column on a strip of paper. The quietest one, for long explanations.',
    draw: said({face: PRINT, adv: .49, size: 5.4, room: 72, most: 20, holder: `padding:.5em .96em .56em;${PAPER}`, wait: 'opacity:.42'})}),
];
