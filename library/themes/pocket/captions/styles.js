// Pocket's caption styles, five for each of its looks ("variant" in catalog.json). Frosted panes, bubbles of messages, white lists.
// The ways they move are shared: library/_shared/calm/captions.js. Two rows at most, and one word never takes the whole width.
import {said, point, single, M, D, L, S, SHADE, mix} from '/library/_shared/calm/captions.js';

const PALETTE = {main: '#0A7BF2', dark: '#0B0B0F', light: '#F2F2F7', second: '#34C15B'};
/** What every style here has: the colours it starts with, two rows, and its id in front of every rule. */
const own = ({draw: {css, render}, ...rest}) => ({settles: true, overClip: true, backed: true, palette: PALETTE, group: {maxWords: 5, maxChars: 26}, ...rest, render, css: css.replaceAll('&', `.cap-${rest.id}`)});
const SANS = 'font-family:"Inter";font-weight:600;line-height:1.18;letter-spacing:-.025em', LOCK = 'font-family:"Figtree";font-weight:600;line-height:1.16;letter-spacing:-.015em';
/** Frosted glass over the video: light or dark, with a lit rim. */
const GLASS = `background:${mix(D, 34, 'transparent')};color:#fff;-webkit-backdrop-filter:blur(2.4cqw) saturate(1.5);backdrop-filter:blur(2.4cqw) saturate(1.5);box-shadow:inset 0 0 0 .05em rgba(255,255,255,.42)`;
const DARK = `background:${mix(D, 62, 'transparent')};color:#fff;-webkit-backdrop-filter:blur(2.4cqw);backdrop-filter:blur(2.4cqw)`;

export const styles = [
  own({id: 'frosted', name: 'Frosted pane', font: 'Inter',
    description: 'White letters on a pane of frosted glass with a lit rim. The everyday style of the look Liquid glass.',
    draw: said({face: SANS, adv: .57, size: 6, holder: `padding:.56em .9em .6em;border-radius:.92em;${GLASS}`, wait: 'opacity:.52'})}),
  own({id: 'voice-note', name: 'Voice note', font: 'Inter',
    description: 'A pane of glass with a row of small bars that move with the voice. For a story told in person.',
    draw: said({face: SANS, adv: .57, size: 5.6, room: 56, holder: `padding:.6em .95em .64em 2.5em;text-align:left;border-radius:.92em;${GLASS}`, words: 'fade', before: (p, t, {far}) => `<u style="position:absolute;left:.8em;top:50%;height:1.1em;margin-top:-.55em;display:flex;gap:.12em;align-items:center">${[.4, .8, 1, .6, .36].map((h, i) => `<b style="width:.13em;border-radius:1em;background:${i / 5 < far ? '#fff' : 'rgba(255,255,255,.45)'};height:${(h * (.72 + .28 * Math.sin(t * 9 + i * 1.7))).toFixed(3)}em"></b>`).join('')}</u>`})}),
  own({id: 'two-panes', name: 'Two panes', font: 'Inter',
    description: 'Each row on a pane of its own, the second one in the colour. For a list, this and that.',
    draw: said({face: SANS, adv: .57, size: 5.8, room: 60, row: `width:max-content;margin:0 auto;padding:.36em .8em .42em;border-radius:1em;${GLASS}`, second: `margin-top:.16em;background:${M}`, strips: true, words: 'fade'})}),
  own({id: 'bright-word', name: 'Word on a bright sign', font: 'Inter', backed: false,
    description: 'White letters on the picture, the word being said on a rounded field of the colour. For lists and lessons.',
    draw: said({face: SANS, adv: .6, size: 6.2, room: 72, holder: `color:#fff;${SHADE}`, word: 'padding:.02em .22em .08em;margin:0 -.1em', on: 'text-shadow:none', mark: `inset:0;border-radius:.3em;background:${M}`, grow: 'pop', wait: 'opacity:.7'})}),
  own({id: 'glass-key', name: 'Main word on glass', font: 'Inter',
    description: 'The main word large on a pane of glass, the others small over it. For the point, a number, a price.',
    draw: point({face: `${SANS};color:#fff;${SHADE}`, adv: .57, size: 4.8, small: 'margin-bottom:.36em', big: SANS, wide: .62, large: 10, main: `padding:.1em .34em .16em;border-radius:.34em;${GLASS}`})}),
  own({id: 'notice', name: 'Notice', font: 'Figtree',
    description: 'A message on dark glass: a square of the colour at its left. The everyday style of the look Lock screen.',
    draw: said({face: LOCK, adv: .53, size: 5.8, room: 56, holder: `padding:.6em .95em .66em 2.5em;text-align:left;border-radius:.8em;${DARK}`, words: 'fade', before: (p, t, {k}) => `<u style="position:absolute;left:.66em;top:50%;width:1.32em;height:1.32em;margin-top:-.66em;border-radius:.34em;background:${M};transform:scale(${k.toFixed(3)})"></u><u style="position:absolute;left:1.04em;top:50%;width:.56em;height:.42em;margin-top:-.23em;border-radius:.14em;background:#fff;transform:scale(${k.toFixed(3)})"></u>`})}),
  own({id: 'open-lock', name: 'Words on the screen', font: 'Figtree', backed: false,
    description: 'White letters on the picture itself, from pale to full with the voice. For a calm background.',
    draw: said({face: LOCK, adv: .52, size: 7, room: 74, holder: `color:#fff;${SHADE}`, wait: 'opacity:.44'})}),
  own({id: 'slider', name: 'Slide to open', font: 'Figtree',
    description: 'A dark track under the words, its round knob slides with the voice. For a promise, a line that leads on.',
    draw: said({face: LOCK, adv: .53, size: 5.8, holder: `padding:.56em 1em 1.42em;border-radius:.9em;${DARK}`, words: 'fade', after: (p, t, {far}) => `<u style="position:absolute;left:.8em;right:.8em;bottom:.5em;height:.52em;border-radius:1em;background:rgba(255,255,255,.2)"><b style="position:absolute;top:0;bottom:0;left:0;width:calc(.52em + ${far.toFixed(4)} * (100% - .52em));border-radius:1em;background:linear-gradient(90deg,transparent,${M})"></b><b style="position:absolute;top:0;left:calc(${far.toFixed(4)} * (100% - .52em));width:.52em;height:.52em;border-radius:50%;background:#fff"></b></u>`})}),
  own({id: 'clock-word', name: 'Word as large as the clock', font: 'Figtree', backed: false,
    description: 'The main word large as the time on a locked screen, the others small over it. For a name, a number.',
    draw: point({face: `${LOCK};color:#fff;${SHADE}`, adv: .53, size: 5, big: `${LOCK};color:#fff;letter-spacing:-.03em;${SHADE}`, wide: .56, large: 13})}),
  own({id: 'one-notice', name: 'One word', font: 'Figtree', group: {maxWords: 3, maxChars: 16},
    description: 'One word at a time on dark glass. For hooks and quick lists.',
    draw: single({face: LOCK, adv: .56, size: 9.4, holder: `padding:.16em .48em .22em;border-radius:.42em;${DARK}`})}),
  own({id: 'bubble', name: 'Message', font: 'Inter',
    description: 'A bubble of a message in the colour, its words come as they are said. The everyday style of the look Settings and chat.',
    draw: said({face: `${SANS};font-weight:500`, adv: .55, size: 6, holder: `padding:.5em .84em .56em;text-align:left;border-radius:.86em .86em .2em .86em;background:${M};color:#fff`, words: 'fade'})}),
  own({id: 'talk', name: 'Two messages', font: 'Inter',
    description: 'The first row as a message received, the second as the answer. For questions and answers, doubts.',
    draw: said({face: `${SANS};font-weight:500`, adv: .55, size: 5.8, room: 60, holder: 'min-width:9em', row: `width:max-content;padding:.4em .76em .46em;border-radius:.8em .8em .8em .2em;background:#fff;color:${D}`, second: `margin:.2em -.6em 0 auto;border-radius:.8em .8em .2em .8em;background:${M};color:#fff`, strips: true, words: 'fade'})}),
  own({id: 'switched-on', name: 'Switched on', font: 'Inter',
    description: 'A line of a white list with a switch that turns on at the end. For rules, habits, decisions.',
    draw: said({face: `${SANS};font-weight:500`, adv: .55, size: 5.6, room: 54, holder: `padding:.66em 2.7em .7em .9em;text-align:left;border-radius:.62em;background:#fff;color:${D}`, wait: 'opacity:.4', after: (p, t, {far}) => { const on = Math.min(1, Math.max(0, (far - .55) * 4)); return `<u style="position:absolute;right:.76em;top:50%;width:1.5em;height:.9em;margin-top:-.45em;border-radius:1em;background:${mix(S, Math.round(on * 100), '#DCDCE2')}"><b style="position:absolute;top:.07em;left:${(.07 + .6 * on).toFixed(3)}em;width:.76em;height:.76em;border-radius:50%;background:#fff;box-shadow:0 .04em .1em rgba(0,0,0,.25)"></b></u>`; }})}),
  own({id: 'chosen-part', name: 'Chosen part', font: 'Inter',
    description: 'A grey field, the word being said on a white one. For explaining and comparing.',
    draw: said({face: `${SANS};font-weight:500`, adv: .58, size: 5.8, holder: `padding:.34em .4em .38em;border-radius:.6em;background:${mix(L, 88, D)};color:${D}`, word: 'padding:.16em .3em .22em;margin:0 -.1em', mark: 'inset:0;border-radius:.4em;background:#fff;box-shadow:0 .06em .2em rgba(0,0,0,.16)', grow: 'pop', wait: 'opacity:.6'})}),
  own({id: 'one-bubble', name: 'One word', font: 'Inter', group: {maxWords: 3, maxChars: 16},
    description: 'One word at a time in a bubble of the colour. For hooks and short answers.',
    draw: single({face: `${SANS};color:#fff`, adv: .6, size: 8.8, holder: `padding:.2em .54em .28em;border-radius:.62em .62em .12em .62em;background:${M}`})}),
];
