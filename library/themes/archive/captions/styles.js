// Archive's caption styles, five for each of its looks ("variant" in catalog.json). Titles of a documentary, typed sheets of a file, an old map.
// The ways they move are shared: library/_shared/calm/captions.js. Two rows at most, and one word never takes the whole width.
import {said, point, single, M, D, L, S, SHADE, mix} from '/library/_shared/calm/captions.js';

const PALETTE = {main: '#8C5A22', dark: '#17212F', light: '#EBDFC6', second: '#D8A648'};
/** What every style here has: the colours it starts with, two rows, and its id in front of every rule. */
const own = ({draw: {css, render}, ...rest}) => ({settles: true, overClip: true, backed: true, palette: PALETTE, group: {maxWords: 5, maxChars: 26}, ...rest, render, css: css.replaceAll('&', `.cap-${rest.id}`)});
const TITLE = 'font-family:"Oswald";font-weight:500;line-height:1.16;letter-spacing:.035em;text-transform:uppercase', TEXT = 'font-family:"Source Serif 4";font-weight:500;line-height:1.18;letter-spacing:-.005em';
const TYPED = 'font-family:"Special Elite";font-weight:400;line-height:1.2;letter-spacing:-.02em', CARBON = 'font-family:"Courier Prime";font-weight:700;line-height:1.16;letter-spacing:-.045em', STONE = 'font-family:"Cinzel";font-weight:600;line-height:1.16;letter-spacing:.005em', ROMAN = 'font-family:"Alegreya";font-weight:500;line-height:1.12;letter-spacing:-.005em';
const TORN = 'polygon(0 12%,4% 3%,11% 9%,19% 1%,28% 7%,37% 2%,46% 8%,56% 0,65% 6%,74% 1%,83% 8%,92% 2%,100% 9%,99% 36%,100% 62%,98.6% 90%,93% 98%,84% 92%,75% 100%,66% 93%,56% 99%,47% 92%,37% 100%,28% 94%,18% 99%,9% 92%,2% 98%,.8% 66%,1.4% 40%)';
const DEEP = `background:${mix(D, 92, 'transparent')};color:${L}`, SHEET = `background:${mix(L, 55, '#FBF6EA')};color:${D}`;
/** Old paper, darker towards its edges. */
const OLD = `background:radial-gradient(120% 150% at 50% 45%,transparent 50%,${mix(M, 26, 'transparent')}),${L};color:${D}`;

export const styles = [
  own({id: 'chapter-title', name: 'Title of a chapter', font: 'Oswald',
    description: 'Tall capitals on deep blue inside a thin frame. The everyday style of the look Documentary.',
    draw: said({face: TITLE, adv: .53, size: 5.2, holder: `padding:.74em 1em .76em;${DEEP}`, wait: 'opacity:.44', more: `& .p:after{content:"";position:absolute;inset:.24em;border:.045em solid ${S}}`})}),
  own({id: 'narrator', name: 'Voice of the narrator', font: 'Source Serif 4', backed: false,
    description: 'White letters on the picture itself, as in a documentary film. For long stories.',
    draw: said({face: TEXT, adv: .5, size: 6, room: 74, holder: `color:#fff;${SHADE}`, wait: 'opacity:.5'})}),
  own({id: 'brass-line', name: 'Line of brass', font: 'Oswald', backed: false,
    description: 'Capitals on the picture, a thin line of brass grows under them with the voice. For names, places, turns.',
    draw: said({face: TITLE, adv: .53, size: 5.6, room: 72, holder: `padding-bottom:.5em;color:#fff;${SHADE}`, words: 'fade', after: (p, t, {far}) => `<u style="position:absolute;left:0;right:0;bottom:0;height:.08em;background:${S};transform:scaleX(${far.toFixed(3)})"></u>`})}),
  own({id: 'torn-page', name: 'Torn page', font: 'Source Serif 4',
    description: 'Dark letters on a torn page of an old book. For quotes, letters, facts.',
    draw: said({face: TEXT, adv: .5, size: 5.6, holder: `padding:.72em 1em .7em;${OLD};clip-path:${TORN}`, words: 'fade', come: 'fade'})}),
  own({id: 'chapter-key', name: 'Main word of a chapter', font: 'Oswald',
    description: 'The main word large in brass, the others small over it. For a year, a name, a city.',
    draw: point({face: `${TEXT};color:${L}`, adv: .5, size: 5, small: 'padding:.24em .8em .3em;background:color-mix(in srgb,var(--c-dark) 92%,transparent)', big: `${TITLE};letter-spacing:.02em;color:${S}`, wide: .54, large: 10.6, main: `padding:0 .3em .06em;${DEEP};color:${S}`, come: 'open'})}),
  own({id: 'typed-sheet', name: 'Typed sheet', font: 'Special Elite',
    description: 'Letters of an old typewriter come word by word on a sheet of a file. The everyday style of the look The file.',
    draw: said({face: TYPED, adv: .53, size: 5.6, holder: `padding:.64em .9em .54em;text-align:left;${SHEET};box-shadow:0 .06em .24em rgba(0,0,0,.28)`, words: 'fade', after: (p, t) => `<u style="display:inline-block;width:.5em;height:.08em;background:currentColor;opacity:${t % .8 < .45 ? 1 : 0};position:absolute;right:.36em;bottom:.44em"></u>`})}),
  own({id: 'blacked-out', name: 'Blacked out', font: 'Courier Prime',
    description: 'The words to come are blacked out and open as they are said. For secrets, investigations, a turn.',
    draw: said({face: CARBON, adv: .57, size: 5.5, holder: `padding:.62em .86em .62em;${SHEET};box-shadow:0 .06em .24em rgba(0,0,0,.28)`, wait: `color:transparent;background:${D};box-shadow:0 0 0 .02em ${D}`})}),
  own({id: 'file-tab', name: 'Tab of a file', font: 'Courier Prime',
    description: 'A sheet with a coloured tab above it. For cases, facts, lists in order.',
    draw: said({face: CARBON, adv: .57, size: 5.4, holder: `padding:.56em .86em .58em;text-align:left;${SHEET};border-top:.16em solid ${M}`, wait: 'opacity:.4', before: () => `<u style="position:absolute;left:0;top:-.58em;width:3.2em;height:.46em;background:${M};clip-path:polygon(0 0,88% 0,100% 100%,0 100%)"></u>`})}),
  own({id: 'stamped', name: 'Stamped', font: 'Special Elite',
    description: 'The main word large in a frame like a stamp, the others typed small. For a verdict, a date, a place.',
    draw: point({face: TYPED, adv: .55, size: 4.6, small: 'padding:.36em .76em .24em;background:color-mix(in srgb,var(--c-light) 55%,#FBF6EA);color:var(--c-dark)', big: `${TYPED};text-transform:uppercase;color:${M}`, wide: .66, large: 8.6, main: `padding:.26em .4em .1em;background:${mix(L, 55, '#FBF6EA')};box-shadow:inset 0 0 0 .06em ${mix(L, 55, '#FBF6EA')},inset 0 0 0 .12em ${M};transform:rotate(-2deg)`, come: 'fade'})}),
  own({id: 'one-typed', name: 'One word', font: 'Special Elite', group: {maxWords: 3, maxChars: 16},
    description: 'One typed word at a time on a sheet. For hooks and quick facts.',
    draw: single({face: TYPED, adv: .57, size: 8.8, holder: `padding:.24em .46em .08em;${SHEET};box-shadow:0 .03em .16em rgba(0,0,0,.3)`})}),
  own({id: 'map-legend', name: 'Legend of a map', font: 'Cinzel',
    description: 'Capitals cut in stone on old paper inside a double line. The everyday style of the look Old map.',
    draw: said({face: STONE, adv: .68, size: 4.8, holder: `padding:.86em 1.1em .88em;${OLD}`, wait: 'opacity:.42', more: `& .p:after{content:"";position:absolute;inset:.26em;border:.13em double ${mix(M, 80, D)}}`})}),
  own({id: 'dotted-route', name: 'Dotted route', font: 'Alegreya',
    description: 'Old paper with a dotted route under the words; it is walked as they are said. For trips, steps, stories in order.',
    draw: said({face: `${ROMAN};font-weight:700`, adv: .49, size: 6, holder: `padding:.46em 1em 1.02em;${OLD}`, words: 'fade', after: (p, t, {far}) => `<u style="position:absolute;left:1em;right:1.5em;bottom:.5em;height:.12em;background:repeating-linear-gradient(90deg,${M} 0 .22em,transparent .22em .4em);clip-path:inset(0 ${((1 - far) * 100).toFixed(1)}% 0 0)"></u><b style="position:absolute;right:.86em;bottom:.32em;width:.48em;height:.48em;background:${M};opacity:${far > .96 ? 1 : .35};clip-path:polygon(16% 0,50% 34%,84% 0,100% 16%,66% 50%,100% 84%,84% 100%,50% 66%,16% 100%,0 84%,34% 50%,0 16%)"></b>`})}),
  own({id: 'map-note', name: 'Note on a map', font: 'Alegreya',
    description: 'Small letters on a pale strip of old paper. The quietest one, for long explanations.',
    draw: said({face: ROMAN, adv: .46, size: 6, room: 70, most: 20, holder: `padding:.42em .96em .52em;${OLD}`, wait: 'opacity:.46'})}),
  own({id: 'two-lands', name: 'Two lands', font: 'Alegreya',
    description: 'Each row on a field of its own colour, as countries on a map. For this and that, from and to.',
    draw: said({face: `${ROMAN};font-weight:700`, adv: .49, size: 6.2, room: 62, row: `width:max-content;margin:0 auto;padding:.24em .74em .34em;${OLD}`, second: `margin-top:.08em;background:${M};color:${L}`, strips: true, come: 'open', words: 'fade'})}),
  own({id: 'map-key', name: 'Main word on a map', font: 'Cinzel',
    description: 'The main word large in capitals on old paper, the others small over it. For a town, a wine, a year.',
    draw: point({face: `${ROMAN};color:#fff;${SHADE}`, adv: .46, size: 5.8, small: 'margin-bottom:.16em', big: STONE, wide: .72, large: 8.8, main: `padding:.1em .38em .16em;${OLD}`, come: 'open'})}),
];
