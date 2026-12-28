// A button that is pressed: what the viewer does now. Under the face.
// Props: text (one to three words), note (may be left out), sign (send, cart, chat, heart, play, place, clock…).
import {shared} from '../../parts.js';

export const meta = {duration: 3.4, live: true, over: true, tall: true, says: true};
export const defaults = {text: 'Write to me', note: 'the link is in my profile', sign: 'send'};

export const mount = shared(defaults, {draw(k, {text, note, sign}, t) {
  const {T, M, X, fs, ss, enter, wide, button, block, win, R, Y, H, G, N, W, S, on, icon, finger, g, look, shaded, blink, F, O, part, flash, px, note: under, slide, is, D, sprite} = k, press = Math.max(0, 1 - Math.abs(t - 1.5) / .16), z = fs(34), w = Math.max(190, Math.min(300, wide(text, z) + 92)), x = 180 - w / 2, y = 396, dy = 6 * press, f = is(Y, Y, k.S, G, Y), c = is(on(Y), on(Y), on(k.S), W, on(Y));
  const ground = is(() => R(x - 4, y + 54, w + 8, 10, N) + g({y: dy}, block(x, y, w, 54, f)), () => g({y: dy}, win(x, y, w, 56, f, W)), () => R(x, y + 56, w, 6, shaded(f)) + g({y: dy}, R(x, y, w, 56, f) + R(x + 5, y + 5, w - 10, 3, W, 0, .5)), () => button(x, y, w, 56, f, {down: press}), () => R(x - 2, y - 2, w + 4, 60, N, 0, .4) + R(x, y, w, 56, f) + R(x, y, w * part(t, .7, .8), 56, W, 0, .35))();
  return enter(t, 0, ground + g({y: look === 'world' ? 0 : dy}, icon(sign, x + 34, y + 28, 28, c) + T(x + 60, y + 28 + z * is(.5, .3, .5, .36, .35), text, z, c, {fit: w - 76, ...(look === 'mobile' ? {stroke: N, sw: 4} : {})})), {y: 424}) + (note ? slide(t, .45, 0, 16, under(180, 488, note, 19, W, {a: 'middle', fit: 300})) : '')
    + (t > .9 ? slide(t, .9, 70, 90, k.pixels ? px(['..o.....', '.owo....', '.owo....', '.owooo..', 'oowwwwo.', 'owwwwwwo', '.owwwwwo', '..owwwo.', '..ooooo.'], x + w - 24, y + 34 + dy, 4.4, {o: N, w: W}) : finger(x + w - 34, y + 34 + dy, .72)) : '');
}}, {over: true});
