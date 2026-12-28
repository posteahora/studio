// Signs's caption styles. Yellow signs, black words, an arrow. The ways they move are shared with the other restrained themes:
// library/_shared/calm/captions.js. Two rows at most, and one word never takes the whole width.
import {said, point, single, M, D, L, SHADE} from '/library/_shared/calm/captions.js';

const PALETTE = {main: '#FFC72E', dark: '#15181B', light: '#F5F6F6', second: '#15181B'};
/** What every style here has: the colours it starts with, two rows, and its id in front of every rule. */
const own = ({draw: {css, render}, ...rest}) => ({settles: true, overClip: true, backed: true, palette: PALETTE, group: {maxWords: 5, maxChars: 26}, ...rest, render, css: css.replaceAll('&', `.cap-${rest.id}`)});
const BOLD = 'font-family:"Overpass";font-weight:800;line-height:1.14;letter-spacing:-.015em', TEXT = 'font-family:"Overpass";font-weight:500;line-height:1.16', ARROW = 'polygon(0 42%,64% 42%,38% 14%,54% 0,100% 50%,54% 100%,38% 86%,64% 58%,0 58%)';

export const styles = [
  own({id: 'sign', name: 'Yellow sign', font: 'Overpass',
    description: 'Black words on a yellow sign. The everyday style of the theme.',
    draw: said({face: BOLD, adv: .56, size: 6.7, holder: `padding:.52em .74em .46em;background:${M};color:${D}`, wait: 'opacity:.4', come: 'up'})}),
  own({id: 'arrow-sign', name: 'Sign with an arrow', font: 'Overpass',
    description: 'A black square with an arrow, a yellow sign beside it. For advice: do this, go there.',
    draw: said({face: BOLD, adv: .56, size: 6.3, room: 54, holder: `padding:.56em .74em .5em 2.7em;text-align:left;background:${M};color:${D}`, words: 'fade', come: 'open', before: (p, t, {k}) => `<u style="position:absolute;left:0;top:0;bottom:0;width:2em;background:${D}"></u><u style="position:absolute;left:.5em;top:50%;width:1em;height:.9em;margin-top:-.45em;background:${M};clip-path:${ARROW};transform:translateX(${((k - 1) * .4).toFixed(3)}em)"></u>`})}),
  own({id: 'night-sign', name: 'Black sign', font: 'Overpass',
    description: 'White words on a black sign, the word being said in yellow. For facts and arguments.',
    draw: said({face: BOLD, adv: .56, size: 6.7, holder: `padding:.52em .74em .46em;background:${D};color:#fff`, on: `color:${M}`, wait: 'opacity:.5'})}),
  own({id: 'route', name: 'Route', font: 'Overpass',
    description: 'A line of stops under the words: a stop for every word, passed as it is said. For steps and plans.',
    draw: said({face: BOLD, adv: .56, size: 6.5, holder: `padding:.52em .8em 1.1em;background:${M};color:${D}`, words: 'fade', after: (p, t, {now, far}) => `<u style="position:absolute;left:.9em;right:.9em;bottom:.6em;height:.09em;background:${D}"></u><u style="position:absolute;left:.9em;right:.9em;bottom:.42em;height:.45em;display:flex;justify-content:space-between">${p.words.map((w, i) => `<b style="width:.45em;height:.45em;box-sizing:border-box;border-radius:50%;border:.1em solid ${D};background:${i <= now ? D : M}"></b>`).join('')}</u>`})}),
  own({id: 'boards', name: 'Two boards', font: 'Overpass',
    description: 'Each row on a board of its own, yellow and black. For choices, before and after.',
    draw: said({face: BOLD, adv: .56, size: 6.7, room: 64, row: `width:max-content;margin:0 auto;padding:.36em .66em .3em;background:${M};color:${D}`, second: `background:${D};color:${M}`, strips: true, come: 'open', words: 'fade'})}),
  own({id: 'lit-word', name: 'Lit word', font: 'Overpass',
    description: 'A white sign, the word being said on yellow. For explaining and lists.',
    draw: said({face: BOLD, adv: .59, size: 6.5, holder: `padding:.46em .56em .4em;background:${L};color:${D}`, word: 'padding:.08em .18em 0;margin:0 -.08em', mark: `inset:0;background:${M}`, grow: 'y'})}),
  own({id: 'open-bold', backed: false, name: 'Words on the picture', font: 'Overpass',
    description: 'White letters on the picture itself, the word being said in yellow. For a plain background.',
    draw: said({face: BOLD, adv: .56, size: 7.4, room: 74, holder: `color:#fff;${SHADE}`, on: `color:${M}`, wait: 'opacity:.64'})}),
  own({id: 'exit', name: 'Main word', font: 'Overpass',
    description: 'The main word large on yellow, the others small on black over it. For the main thing, a price, a number.',
    draw: point({face: `${TEXT};color:#fff`, adv: .54, size: 5.4, small: `padding:.42em .7em .32em;background:${D}`, big: `${BOLD};color:${D}`, wide: .6, large: 10.4, main: `padding:.16em .28em .02em;background:${M}`, come: 'open', more: '& .m small{font-size:.44em}'})}),
  own({id: 'white-sign', name: 'White sign', font: 'Overpass',
    description: 'Black words on a white sign with a yellow edge. For names, places, terms.',
    draw: said({face: BOLD, adv: .56, size: 6.5, holder: `padding:.52em .74em .46em 1em;text-align:left;background:${L};color:${D};box-shadow:inset .3em 0 0 ${M}`, words: 'fade', come: 'open'})}),
  own({id: 'underway', backed: false, name: 'Under way', font: 'Overpass',
    description: 'White letters with a yellow line under what has been said. For a calm explanation.',
    draw: said({face: BOLD, adv: .56, size: 7.2, room: 74, holder: `color:#fff;${SHADE}`, wait: 'opacity:.64', word: 'padding-bottom:.02em', mark: `left:-.14em;right:-.14em;bottom:-.04em;height:.12em;background:${M}`, stay: true})}),
  own({id: 'one-sign', name: 'One word', font: 'Overpass', group: {maxWords: 3, maxChars: 16},
    description: 'One word at a time on a yellow sign. For hooks and quick lists.',
    draw: single({face: `${BOLD};color:${D}`, adv: .62, size: 8.4, holder: `padding:.36em .5em .22em;background:${M}`})}),
  own({id: 'small-sign', name: 'Small sign', font: 'Overpass',
    description: 'Small words on a black strip. The quietest one, for long explanations.',
    draw: said({face: TEXT, adv: .53, size: 5.8, room: 72, most: 20, holder: `padding:.58em .9em .48em;background:${D};color:#fff`, wait: 'opacity:.46'})}),
];
