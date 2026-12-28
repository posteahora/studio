// Magazine's caption styles. A serif and its italic, a light strip, one yellow line. The ways they move are shared with the other restrained themes:
// library/_shared/calm/captions.js. Two rows at most, and one word never takes the whole width.
import {said, point, single, M, D, L, SHADE, wide} from '/library/_shared/calm/captions.js';

const PALETTE = {main: '#EDB92E', dark: '#1B2140', light: '#F4F5F8', second: '#6A708A'};
/** What every style here has: the colours it starts with, two rows, and its id in front of every rule. */
const own = ({draw: {css, render}, ...rest}) => ({settles: true, overClip: true, backed: true, palette: PALETTE, group: {maxWords: 5, maxChars: 26}, ...rest, render, css: css.replaceAll('&', `.cap-${rest.id}`)});
const ROMAN = 'font-family:"Newsreader";font-weight:400;line-height:1.1;letter-spacing:-.02em', ITALIC = 'font-family:"Newsreader Italic";font-weight:400;line-height:1.1';

export const styles = [
  own({id: 'strip', name: 'Page strip', font: 'Newsreader',
    description: 'A light strip from edge to edge under the face, the second row in italics. The everyday style of the theme.',
    draw: said({face: ROMAN, adv: .45, size: 6.9, room: 74, holder: `width:74cqw;padding:.58em 0 .62em;text-align:left;${wide(L)};color:${D}`, second: ITALIC, words: 'fade', come: 'wide', before: (p, t, {far}) => `<u style="position:absolute;left:0;top:0;height:.09em;width:${(far * 24).toFixed(2)}cqw;background:${M}"></u>`})}),
  own({id: 'line-under', name: 'Line under the word', font: 'Newsreader',
    description: 'A light plate; a yellow line draws itself under the word being said. For explaining and teaching.',
    draw: said({face: ROMAN, adv: .45, size: 7.2, holder: `padding:.42em .7em .5em;background:${L};color:${D}`, mark: `left:0;right:0;bottom:-.02em;height:.13em;background:${M}`})}),
  own({id: 'open-serif', backed: false, name: 'Serif on the picture', font: 'Newsreader',
    description: 'White letters on the picture itself, the word being said in the colour. The quietest one, for a plain background.',
    draw: said({face: ROMAN, adv: .45, size: 7.2, room: 74, holder: `color:#fff;${SHADE}`, on: `color:${M}`, wait: 'opacity:.62'})}),
  own({id: 'italic-key', backed: false, name: 'Italic for the main word', font: 'Newsreader Italic',
    description: 'The main word large in white italics, the others small over it. For a promise, a dish, a name.',
    draw: point({face: `${ROMAN};color:#fff;${SHADE}`, adv: .45, size: 6, big: `${ITALIC};color:#fff;${SHADE}`, wide: .43, large: 13, mark: `left:.04em;right:.04em;bottom:-.02em;height:.06em;background:${M}`})}),
  own({id: 'margin', backed: false, name: 'Margin line', font: 'Newsreader',
    description: 'White lines set to the left of a yellow rule that grows with the voice. For quotes and thoughts.',
    draw: said({face: ROMAN, adv: .45, size: 7.6, room: 68, holder: `padding-left:.7em;text-align:left;color:#fff;${SHADE}`, words: 'rise', before: (p, t, {far}) => `<u style="position:absolute;left:0;top:.1em;bottom:.1em;width:.09em;background:${M};transform:scaleY(${(.25 + .75 * far).toFixed(3)});transform-origin:50% 0"></u>`})}),
  own({id: 'yellow-page', name: 'Yellow page', font: 'Newsreader',
    description: 'Dark words on a field of the colour. For the start, the price, the call to act.',
    draw: said({face: ROMAN, adv: .45, size: 7.2, holder: `padding:.46em .75em .5em;background:${M};color:${D}`, wait: 'opacity:.42', come: 'up'})}),
  own({id: 'navy', name: 'Dark strips', font: 'Newsreader',
    description: 'Each row on a dark strip that opens from the left. For facts over a light picture.',
    draw: said({face: ROMAN, adv: .45, size: 6.9, room: 68, row: `width:max-content;margin:0 auto;padding:.24em .6em .3em;background:${D};color:${L}`, second: 'margin-top:.14em', strips: true, come: 'open', on: `color:${M}`, wait: 'opacity:.5'})}),
  own({id: 'column', name: 'Marked word', font: 'Newsreader',
    description: 'A light plate, the word being said on a yellow field of its own. For lists and steps.',
    draw: said({face: ROMAN, adv: .47, size: 6.9, holder: `padding:.42em .62em .46em;background:${L};color:${D}`, word: 'padding:0 .12em;margin:0 -.06em', mark: `inset:.02em 0 -.04em;background:${M}`, grow: 'y'})}),
  own({id: 'one-word', backed: false, name: 'One word', font: 'Newsreader Italic', group: {maxWords: 3, maxChars: 16},
    description: 'One italic word at a time, in one place. For slow, weighty lines and a hook; not for a whole video.',
    draw: single({face: `${ITALIC};color:#fff;${SHADE}`, adv: .43, size: 11.5, come: 'fade', mark: `left:0;right:0;bottom:-.04em;height:.05em;background:${M}`})}),
  own({id: 'two-rules', name: 'Between two lines', font: 'Newsreader',
    description: 'Small letters between two thin lines on a light plate, like a caption under a photograph.',
    draw: said({face: ROMAN, adv: .46, size: 6, room: 60, holder: `padding:.7em 1em;background:${L};color:${D}`, words: 'fade', before: (p, t, {k}) => ['top', 'bottom'].map(side => `<u style="position:absolute;left:1em;right:1em;${side}:.42em;height:.045em;background:${D};transform:scaleX(${k.toFixed(3)})"></u>`).join('')})}),
  own({id: 'reading', backed: false, name: 'Read along', font: 'Newsreader Italic',
    description: 'White italics that go from pale to full as they are said. For stories and calm voices.',
    draw: said({face: ITALIC, adv: .43, size: 7.2, room: 74, holder: `color:#fff;${SHADE}`, wait: 'opacity:.45'})}),
  own({id: 'pull-quote', name: 'Pulled quote', font: 'Newsreader',
    description: 'A yellow quotation mark over the words on a light plate. For what a client said, a rule, a strong thought.',
    draw: said({face: ROMAN, adv: .45, size: 6.9, holder: `padding:.72em .8em .5em;background:${L};color:${D}`, words: 'fade', before: () => `<u data-label style="position:absolute;left:.5em;top:-.36em;font-size:1.9em;line-height:1;text-decoration:none;color:${M}">\u201C</u>`})}),
];
