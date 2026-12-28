// Planner's caption styles. Index cards with a tab, soft colours, boxes to tick. The ways they move are shared with the other restrained themes:
// library/_shared/calm/captions.js. Two rows at most, and one word never takes the whole width.
import {said, point, single, M, D, L, S, SHADE, mix} from '/library/_shared/calm/captions.js';

const PALETTE = {main: '#B7D3EE', dark: '#22262E', light: '#DDE4EC', second: '#F7DF8E'};
/** What every style here has: the colours it starts with, two rows, and its id in front of every rule. */
const own = ({draw: {css, render}, ...rest}) => ({settles: true, overClip: true, backed: true, palette: PALETTE, group: {maxWords: 5, maxChars: 26}, ...rest, render, css: css.replaceAll('&', `.cap-${rest.id}`)});
const SANS = 'font-family:"Onest";font-weight:600;line-height:1.16;letter-spacing:-.015em', CARD = '#FDFDFC';

export const styles = [
  own({id: 'tab-card', name: 'Card with a tab', font: 'Onest',
    description: 'A white index card with a tab. The everyday style of the theme.',
    draw: said({face: SANS, adv: .55, size: 6.7, holder: `padding:.52em .78em .56em;text-align:left;background:${CARD};color:${D};border-radius:.36em`, words: 'fade', before: () => `<u style="position:absolute;left:.36em;bottom:calc(100% - .05em);width:2.6em;height:.62em;background:${CARD};clip-path:polygon(0 100%,16% 12%,22% 0,78% 0,84% 12%,100% 100%)"></u>`})}),
  own({id: 'ticked', name: 'Ticked box', font: 'Onest',
    description: 'A box beside the words is ticked when the phrase is said. For lists, steps, promises kept.',
    draw: said({face: SANS, adv: .55, size: 6.5, room: 58, holder: `padding:.5em .75em .54em 2.05em;text-align:left;background:${CARD};color:${D};border-radius:.36em`, words: 'fade', before: (p, t, {far}) => `<u style="position:absolute;left:.62em;top:50%;width:.94em;height:.94em;margin-top:-.47em;box-sizing:border-box;border:.1em solid ${D};border-radius:.24em;background:${far > .85 ? D : 'transparent'}"></u><u style="position:absolute;left:.62em;top:50%;width:.94em;height:.94em;margin-top:-.47em;background:${CARD};clip-path:polygon(22% 50%,30% 41%,44% 56%,72% 26%,80% 35%,44% 74%);opacity:${far > .85 ? 1 : 0}"></u>`})}),
  own({id: 'blocks', name: 'Blocks of time', font: 'Onest', group: {maxWords: 4, maxChars: 20},
    description: 'Every word is a block of its own colour, as in a calendar. For plans, lists, names.',
    draw: said({face: SANS, adv: .8, size: 6.5, room: 74, most: 12, word: `padding:.3em .48em .36em;margin:.05em 0;color:${D};background:${M};border-radius:.3em`, words: 'rise', gap: ' ', more: `& .r .w:nth-child(2n){background:${S}}& .r1 .w:nth-child(2n+1){background:${mix(M, 50, S)}}& .r1 .w:nth-child(2n){background:${CARD}}`})}),
  own({id: 'soft-mark', name: 'Soft mark', font: 'Onest',
    description: 'A white card, a yellow mark behind the word being said. For explaining.',
    draw: said({face: SANS, adv: .57, size: 6.7, holder: `padding:.46em .66em .5em;background:${CARD};color:${D};border-radius:.36em`, word: 'padding:0 .16em;margin:0 -.1em', mark: `inset:-.02em 0 -.06em;background:${S};border-radius:.22em`, grow: 'pop'})}),
  own({id: 'dark-card', name: 'Dark card', font: 'Onest',
    description: 'White words on a dark card, the word being said in yellow. For the main thought.',
    draw: said({face: SANS, adv: .55, size: 6.7, holder: `padding:.5em .76em .56em;background:${D};color:#fff;border-radius:.36em`, on: `color:${S}`, wait: 'opacity:.46'})}),
  own({id: 'two-cards', name: 'Two cards', font: 'Onest',
    description: 'Each row on a card of its own, blue and yellow. For choices and pairs.',
    draw: said({face: SANS, adv: .55, size: 6.7, room: 66, row: `width:max-content;margin:0 auto;padding:.32em .7em .38em;background:${M};color:${D};border-radius:.34em`, second: `margin-top:.12em;background:${S}`, strips: true, words: 'fade'})}),
  own({id: 'open-round', backed: false, name: 'Words on the picture', font: 'Onest',
    description: 'White letters on the picture itself, the word being said in yellow. For a plain background.',
    draw: said({face: SANS, adv: .55, size: 7.4, room: 74, holder: `color:#fff;${SHADE}`, on: `color:${S}`, wait: 'opacity:.62'})}),
  own({id: 'main-task', name: 'Main task', font: 'Onest',
    description: 'The main word large on a yellow card, the others small on a white one. For the one thing to do.',
    draw: point({face: `${SANS};color:${D}`, adv: .56, size: 5.4, small: `padding:.32em .7em .36em;background:${CARD};border-radius:.36em`, big: `${SANS};color:${D}`, wide: .58, large: 10.4, main: `padding:.08em .3em .14em;margin-top:.08em;background:${S};border-radius:.18em`, come: 'open', more: '& .m small{font-size:.46em}'})}),
  own({id: 'steps', name: 'Steps of the day', font: 'Onest',
    description: 'A white card with a row of steps that fill with the voice. For routines and progress.',
    draw: said({face: SANS, adv: .55, size: 6.5, holder: `padding:.48em .76em 1em;background:${CARD};color:${D};border-radius:.36em`, words: 'fade', after: (p, t, {now}) => `<u style="position:absolute;left:.76em;right:.76em;bottom:.46em;height:.2em;display:flex;gap:.18em">${p.words.map((w, i) => `<b style="flex:1;border-radius:.1em;background:${i <= now ? D : mix(D, 14, CARD)}"></b>`).join('')}</u>`})}),
  own({id: 'note-yellow', name: 'Yellow card', font: 'Onest',
    description: 'Dark words on a yellow card. For tips and the call to act.',
    draw: said({face: SANS, adv: .55, size: 6.7, holder: `padding:.5em .76em .56em;background:${S};color:${D};border-radius:.36em`, wait: 'opacity:.36'})}),
  own({id: 'one-card', name: 'One word', font: 'Onest', group: {maxWords: 3, maxChars: 16},
    description: 'One word at a time on a white card. For hooks and short lists.',
    draw: single({face: `${SANS};color:${D}`, adv: .6, size: 8.6, holder: `padding:.24em .5em .32em;background:${CARD};border-radius:.24em`})}),
  own({id: 'quiet-pill', name: 'Quiet pill', font: 'Onest',
    description: 'Small words on a pale pill. The quietest one, for long explanations.',
    draw: said({face: SANS, adv: .55, size: 5.8, room: 72, most: 20, holder: `padding:.5em 1em .54em;background:${L};color:${D};border-radius:1.3em`, wait: 'opacity:.36'})}),
];
