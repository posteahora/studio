// Days's caption styles, five for each of its looks ("variant" in catalog.json). Photographs with a note by hand, a strip of film, light on plaster.
// The ways they move are shared: library/_shared/calm/captions.js. Two rows at most, and one word never takes the whole width.
import {said, point, single, M, D, L, S, SHADE, mix} from '/library/_shared/calm/captions.js';

const PALETTE = {main: '#5D7A52', dark: '#2C2B26', light: '#F6F1E7', second: '#EBAA7C'};
/** What every style here has: the colours it starts with, two rows, and its id in front of every rule. */
const own = ({draw: {css, render}, ...rest}) => ({settles: true, overClip: true, backed: true, palette: PALETTE, group: {maxWords: 5, maxChars: 26}, ...rest, render, css: css.replaceAll('&', `.cap-${rest.id}`)});
const HAND = 'font-family:"Caveat";font-weight:700;line-height:.98;letter-spacing:-.005em', SOFT = 'font-family:"Karla";font-weight:500;line-height:1.18;letter-spacing:-.02em', GROT = 'font-family:"Familjen Grotesk";font-weight:600;line-height:1.14;letter-spacing:-.015em', MONO = 'font-family:"JetBrains Mono";font-weight:500;line-height:1.24;letter-spacing:-.045em';
const FINE = 'font-family:"Instrument Serif";font-weight:400;line-height:1.06;letter-spacing:-.005em', SLANT = 'font-family:"Instrument Serif Italic";font-weight:400;line-height:1.06;letter-spacing:-.005em', CALM = 'font-family:"Instrument Sans";font-weight:500;line-height:1.18;letter-spacing:-.015em';
const PRINT = `background:#FDFCF9;color:${D};box-shadow:0 .08em .34em rgba(30,26,18,.26)`, LINEN = `background:${L};color:${D}`, FILM = `background:${mix(D, 94, '#000')};color:${L}`;
/** The holes along a strip of film. */
const HOLES = c => ['top:.17em', 'bottom:.17em'].map(s => `<u style="position:absolute;left:.3em;right:.3em;${s};height:.2em;background:repeating-linear-gradient(90deg,${c} 0 .24em,transparent .24em .5em)"></u>`).join('');
/** Plaster with a patch of sun on it. */
const PLASTER = `background:linear-gradient(112deg,transparent 30%,${mix('#FFF6E0', 85, 'transparent')} 31% 62%,transparent 63%),${mix(S, 24, L)};color:${D}`;

export const styles = [
  own({id: 'photo-edge', name: 'Edge of a photograph', font: 'Caveat',
    description: 'A note by hand on the white edge of a photograph. The everyday style of the look Instant photographs.',
    draw: said({face: HAND, adv: .41, size: 7.8, holder: `padding:.4em .76em .46em;${PRINT};border-radius:.08em`, words: 'fade'})}),
  own({id: 'paper-tape', name: 'Paper tape', font: 'Caveat',
    description: 'Letters by hand on a piece of soft tape. For names, places, short remarks.',
    draw: said({face: HAND, adv: .41, size: 7.8, room: 62, holder: `padding:.26em .8em .34em;background:${mix(S, 88, 'transparent')};color:${D};clip-path:polygon(0 0,100% 0,calc(100% - .12em) 25%,100% 50%,calc(100% - .12em) 75%,100% 100%,0 100%,.12em 75%,0 50%,.12em 25%)`, words: 'fade', come: 'open'})}),
  own({id: 'album-line', name: 'Line of an album', font: 'Karla',
    description: 'Plain letters on linen, the word being said in the colour. For telling and explaining.',
    draw: said({face: SOFT, adv: .53, size: 5.6, holder: `padding:.56em .88em .62em;${LINEN};border-radius:.24em`, on: `color:${M}`, wait: 'opacity:.42'})}),
  own({id: 'by-hand', name: 'By hand on the picture', font: 'Caveat', backed: false,
    description: 'White letters by hand on the picture itself, a stroke under the word being said. For a calm background.',
    draw: said({face: HAND, adv: .41, size: 8.6, room: 72, holder: `color:#fff;${SHADE}`, wait: 'opacity:.64', mark: 'left:0;right:0;bottom:.02em;height:.07em;background:#fff;border-radius:50% 40% 60% 30%'})}),
  own({id: 'album-key', name: 'Main word by hand', font: 'Caveat',
    description: 'The main word large by hand on the edge of a photograph, the others small over it. For a name, a dish, a date.',
    draw: point({face: `${SOFT};color:#fff;${SHADE}`, adv: .52, size: 4.8, small: 'margin-bottom:.3em', big: `${HAND};color:${M}`, wide: .45, large: 13, main: 'padding:.06em .3em .12em;background:#FDFCF9;box-shadow:0 .03em .14em rgba(30,26,18,.28);transform:rotate(-1.2deg)'})}),
  own({id: 'strip-of-film', name: 'Strip of film', font: 'Familjen Grotesk',
    description: 'Light letters on a strip of film with its holes. The everyday style of the look Film strip.',
    draw: said({face: GROT, adv: .52, size: 5.8, holder: `padding:.72em .9em .76em;${FILM}`, wait: 'opacity:.44', before: () => HOLES(mix(L, 88, 'transparent'))})}),
  own({id: 'frame-number', name: 'Number of the frame', font: 'JetBrains Mono',
    description: 'Small even letters and the number of a frame at the left. For steps, details, the making of things.',
    draw: said({face: MONO, adv: .57, size: 4.6, room: 60, holder: `padding:.62em 1em .66em 3em;text-align:left;${LINEN}`, wait: 'opacity:.4', before: (p, t, {now}) => `<u style="position:absolute;left:0;top:0;bottom:0;width:2.2em;display:grid;place-items:center;background:${M};color:#fff;text-decoration:none">${String(now + 1).padStart(2, '0')}</u>`})}),
  own({id: 'open-frame', name: 'On the frame itself', font: 'Familjen Grotesk', backed: false,
    description: 'White letters on the picture, from pale to full with the voice. For a calm background.',
    draw: said({face: GROT, adv: .52, size: 6.4, room: 74, holder: `color:#fff;${SHADE}`, wait: 'opacity:.46'})}),
  own({id: 'chosen-frame', name: 'Chosen frame', font: 'Familjen Grotesk',
    description: 'Warm paper, a frame of the colour goes round the word being said, as on a contact sheet. For choices and lists.',
    draw: said({face: GROT, adv: .55, size: 5.8, holder: `padding:.5em .66em .54em;${LINEN}`, word: 'padding:.03em .18em .07em;margin:0 -.07em', mark: `inset:0;border:.075em solid ${M};border-radius:.1em`, grow: 'pop', wait: 'opacity:.5'})}),
  own({id: 'film-key', name: 'Main word on film', font: 'Familjen Grotesk',
    description: 'The main word large on a strip of film, the others small and even over it. For a place, a number, the point.',
    draw: point({face: `${MONO};color:#fff;${SHADE}`, adv: .57, size: 4.1, small: 'margin-bottom:.44em', big: GROT, wide: .56, large: 9.8, main: `padding:.08em .34em .14em;${FILM};border-top:.05em dashed ${mix(L, 80, D)};border-bottom:.05em dashed ${mix(L, 80, D)}`, come: 'open'})}),
  own({id: 'sun-on-plaster', name: 'Sun on plaster', font: 'Instrument Serif',
    description: 'Fine letters on warm plaster with a patch of sun. The everyday style of the look Sunlit wall.',
    draw: said({face: FINE, adv: .42, size: 7, holder: `padding:.48em .9em .56em;${PLASTER};border-radius:.12em`, words: 'fade', come: 'fade'})}),
  own({id: 'two-voices', name: 'Two voices', font: 'Instrument Serif', backed: false,
    description: 'White letters on the picture, the second row slanted. For a thought and its turn, slow stories.',
    draw: said({face: FINE, adv: .42, size: 7.8, room: 74, holder: `color:#fff;${SHADE}`, second: SLANT, words: 'fade'})}),
  own({id: 'quiet-wall', name: 'Quiet line', font: 'Instrument Sans',
    description: 'Small letters on a pale wall. The quietest one, for long explanations and care.',
    draw: said({face: CALM, adv: .53, size: 5, room: 70, most: 20, holder: `padding:.58em .96em .64em;background:${mix(L, 92, 'transparent')};color:${D};border-radius:.3em`, wait: 'opacity:.42'})}),
  own({id: 'slanted-key', name: 'Main word slanted', font: 'Instrument Serif Italic', backed: false,
    description: 'The main word large and slanted on the picture, the others small over it. For a name, a feeling, a dish.',
    draw: point({face: `${CALM};color:#fff;${SHADE}`, adv: .52, size: 4.7, big: `${SLANT};color:#fff;${SHADE}`, wide: .44, large: 14, come: 'open'})}),
  own({id: 'one-in-light', name: 'One word', font: 'Instrument Serif', group: {maxWords: 3, maxChars: 16},
    description: 'One fine word at a time on plaster in the sun. For hooks and slow lines.',
    draw: single({face: FINE, adv: .47, size: 11.4, holder: `padding:.02em .36em .1em;${PLASTER};border-radius:.08em`, come: 'fade'})}),
];
