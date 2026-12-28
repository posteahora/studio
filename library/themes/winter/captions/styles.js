// Winter's caption styles, five for each of its looks ("variant" in catalog.json). Patches sewn on wool, thin gold under a garland, cards cut from paper.
// The ways they move are shared: library/_shared/calm/captions.js. Two rows at most, and one word never takes the whole width.
import {said, point, single, M, D, L, S, SHADE, mix, wide} from '/library/_shared/calm/captions.js';

const PALETTE = {main: '#1E4B3E', dark: '#0C231C', light: '#F3EAD6', second: '#E2AE46'};
/** What every style here has: the colours it starts with, two rows, and its id in front of every rule. */
const own = ({draw: {css, render}, ...rest}) => ({settles: true, overClip: true, backed: true, palette: PALETTE, group: {maxWords: 5, maxChars: 26}, ...rest, render, css: css.replaceAll('&', `.cap-${rest.id}`)});
const KNIT = 'font-family:"Jersey 10";font-weight:400;line-height:.86;letter-spacing:.01em;text-transform:uppercase', ROUND = 'font-family:"Fredoka";font-weight:600;line-height:1.14;letter-spacing:-.005em', TREE = 'font-family:"Cormorant";font-weight:600;line-height:1.08;letter-spacing:-.005em', SLANT = 'font-family:"Cormorant Italic";font-weight:600;line-height:1.1';
/** Wool: the slanted halves of the stitches, as light and shade on a colour. */
const wool = c => `background:repeating-linear-gradient(62deg,transparent 0 .1em,rgba(0,0,0,.13) .1em .16em),repeating-linear-gradient(-62deg,transparent 0 .1em,rgba(255,255,255,.1) .1em .16em),${c}`;
const THREAD = `content:"";position:absolute;inset:.2em;border:.07em dashed ${S};border-radius:.14em`, CUT = 'box-shadow:0 .1em .24em rgba(8,20,24,.34)', CARD = '#FCFDFD', GILT = 'text-shadow:0 0 .06em rgba(8,12,10,.95),0 .03em .12em rgba(8,12,10,.9),0 0 .5em rgba(8,12,10,.65)';
/** A garland over the words: a bulb for every word, lit once the word is said. */
const bulbs = (p, t, {now}) => `<u style="position:absolute;left:.1em;right:.1em;top:-.42em;height:.05em;background:${mix(S, 60, D)}"></u><u style="position:absolute;left:.3em;right:.3em;top:-.4em;display:flex;justify-content:space-between">${p.words.map((w, i) => `<b style="width:.2em;height:.3em;border-radius:50% 50% 50% 50%/36% 36% 64% 64%;background:${i <= now ? '#FFE9B4' : mix(S, 45, D)};${i <= now ? `box-shadow:0 0 .3em .06em ${S}` : ''}"></b>`).join('')}</u>`;

export const styles = [
  own({id: 'sewn-patch', name: 'Patch', font: 'Jersey 10',
    description: 'Dark letters on a cream patch sewn on with a yellow thread. The everyday style of the look Knitted.',
    draw: said({face: KNIT, adv: .43, size: 7.6, holder: `padding:.5em .74em .54em;background:${L};color:${M};border-radius:.24em;box-shadow:0 .08em .2em rgba(0,0,0,.3)`, words: 'fade', more: `& .p:after{${THREAD}}`})}),
  own({id: 'scarf', name: 'Scarf', font: 'Jersey 10',
    description: 'A knitted band from edge to edge with a row of zigzags, light letters on it. For a story told in rows.',
    draw: said({face: KNIT, adv: .43, size: 7.4, room: 72, holder: `padding:.62em 0 .66em;color:${L};${wide(M)}`, words: 'fade', come: 'wide', before: () => ['top:.08em', 'bottom:.08em'].map(s => `<u style="position:absolute;left:50%;width:100cqw;margin-left:-50cqw;height:.2em;${s};background:linear-gradient(135deg,${S} 25%,transparent 25%) 0 0/.2em .2em,linear-gradient(225deg,${S} 25%,transparent 25%) 0 0/.2em .2em"></u>`).join('')})}),
  own({id: 'two-patches', name: 'Two patches', font: 'Jersey 10',
    description: 'Each row on wool of its own, green and yellow. For lists, gifts, this and that.',
    draw: said({face: KNIT, adv: .43, size: 7.2, room: 64, row: `width:max-content;margin:0 auto;padding:.26em .54em .3em;border-radius:.18em;color:${L};${wool(M)}`, second: `margin-top:.12em;color:${D};${wool(S)}`, strips: true, words: 'fade'})}),
  own({id: 'stitched-word', name: 'Stitched word', font: 'Fredoka',
    description: 'Round letters on a cream patch, the word being said on yellow. For explaining and lessons.',
    draw: said({face: ROUND, adv: .56, size: 5.8, holder: `padding:.48em .7em .52em;background:${L};color:${D};border-radius:.34em;box-shadow:0 .08em .2em rgba(0,0,0,.3)`, word: 'padding:0 .18em .04em;margin:0 -.08em', mark: `inset:0;border-radius:.2em;background:${S}`, grow: 'pop', wait: 'opacity:.6'})}),
  own({id: 'knit-key', name: 'Main word on a patch', font: 'Jersey 10',
    description: 'The main word large on a sewn patch, the others small over it. For a price, a gift, the point.',
    draw: point({face: `${ROUND};color:#fff;${SHADE}`, adv: .55, size: 4.9, small: 'margin-bottom:.34em', big: `${KNIT};color:${M}`, wide: .46, large: 13, main: `padding:.18em .34em .22em;background:${L};border-radius:.14em`, more: `& .m:after{${THREAD};inset:.09em;border-width:.035em}& .m small{font-size:.5em}`})}),
  own({id: 'garland', name: 'Garland', font: 'Cormorant', backed: false,
    description: 'White letters under a garland; a bulb lights with every word. The everyday style of the look Evening by the tree.',
    draw: said({face: `${TREE};font-weight:700`, adv: .43, size: 7.8, room: 72, holder: `padding-top:.12em;color:#fff;${SHADE}`, words: 'fade', before: bulbs})}),
  own({id: 'fir-plate', name: 'Fir plate', font: 'Cormorant',
    description: 'Light letters on dark fir green with a thin gold line. For any picture.',
    draw: said({face: TREE, adv: .43, size: 7, holder: `padding:.5em .94em .62em;background:${mix(D, 90, 'transparent')};color:${L};border-radius:.8em;box-shadow:inset 0 0 0 .045em ${S}`, on: `color:${S}`, wait: 'opacity:.5'})}),
  own({id: 'gold-ribbon', name: 'Gold ribbon', font: 'Cormorant',
    description: 'Dark letters on a ribbon of gold with cut ends. For greetings, gifts, the main thought.',
    draw: said({face: TREE, adv: .43, size: 6.8, room: 60, holder: `padding:.34em 1.2em .46em;background:${S};color:${D};clip-path:polygon(0 0,100% 0,calc(100% - .5em) 50%,100% 100%,0 100%,.5em 50%)`, words: 'fade', come: 'fade'})}),
  own({id: 'gold-key', name: 'Main word in gold', font: 'Cormorant', backed: false,
    description: 'The main word large and thin in gold, the others small and slanted over it. For a dish, a wish, a name.',
    draw: point({face: `${SLANT};color:#fff;${SHADE}`, adv: .4, size: 6, big: `${TREE};font-weight:700;color:${S};${GILT}`, wide: .47, large: 14})}),
  own({id: 'whispered', name: 'Whisper by the tree', font: 'Cormorant Italic',
    description: 'Slanted letters on a dark plate. The quietest one, for recipes and stories.',
    draw: said({face: SLANT, adv: .39, size: 6.4, room: 70, most: 20, holder: `padding:.36em .9em .48em;background:${mix(D, 84, 'transparent')};color:${L};border-radius:.6em`, wait: 'opacity:.46'})}),
  own({id: 'snow-card', name: 'Snow card', font: 'Fredoka',
    description: 'Dark letters on a white card with a drift of snow along its top. The everyday style of the look Paper winter.',
    draw: said({face: ROUND, adv: .55, size: 6, holder: `padding:.56em .84em .6em;background:${CARD};color:${M};border-radius:.6em;${CUT}`, wait: 'opacity:.4', before: () => [[.4, 1.5], [1.6, 2], [3.2, 1.3]].map(([x, w]) => `<u style="position:absolute;left:${x}em;top:-.16em;width:${w}em;height:.42em;border-radius:1em;background:${CARD}"></u>`).join('')})}),
  own({id: 'gift-tag', name: 'Gift tag', font: 'Fredoka',
    description: 'A tag of a present with a hole and a thread at its left. For names, prices, gifts.',
    draw: said({face: ROUND, adv: .55, size: 5.8, room: 56, holder: `padding:.56em .9em .6em 1.9em;text-align:left;background:${S};color:${D};clip-path:polygon(.9em 0,100% 0,100% 100%,.9em 100%,0 50%)`, words: 'fade', come: 'fade', before: () => `<u style="position:absolute;left:.8em;top:50%;width:.4em;height:.4em;margin-top:-.2em;border-radius:50%;background:${D};box-shadow:0 0 0 .09em ${CARD}"></u>`})}),
  own({id: 'paper-strips', name: 'Paper strips', font: 'Fredoka',
    description: 'Each row on a strip of coloured paper. For lists, steps, crafts.',
    draw: said({face: ROUND, adv: .55, size: 5.9, room: 62, row: `width:max-content;margin:0 auto;padding:.32em .76em .38em;border-radius:.46em;background:${M};color:#fff;${CUT}`, second: `margin-top:.16em;background:${CARD};color:${M}`, strips: true, words: 'fade'})}),
  own({id: 'open-snow', name: 'Letters cut from paper', font: 'Fredoka', backed: false,
    description: 'White letters cut from paper on the picture itself, the word being said in the warm colour. For a plain background.',
    draw: said({face: ROUND, adv: .55, size: 6.8, room: 72, holder: 'color:#fff;text-shadow:0 .07em 0 rgba(10,26,32,.55),0 .12em .3em rgba(0,0,0,.45)', on: `color:${S}`, wait: 'opacity:.72'})}),
  own({id: 'one-tag', name: 'One word', font: 'Fredoka', group: {maxWords: 3, maxChars: 16},
    description: 'One word at a time on a white card. For hooks and quick lists.',
    draw: single({face: `${ROUND};color:${M}`, adv: .59, size: 9.2, holder: `padding:.16em .5em .24em;border-radius:.42em;background:${CARD};${CUT}`})}),
];
