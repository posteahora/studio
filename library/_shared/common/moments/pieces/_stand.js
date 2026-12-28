// The person before a wall in the theme's colours: the way most calm scenes make room for what they show. The shot sinks until
// the head is under `top`; over it is the wall, and the person stands in front of whatever is drawn on the wall.
import {headOf, glide, out, span, plain} from './_kit.js';

/** Drawn places and things for the samples of scenes that show work, not people. */
export const PLACES = ['kitchen', 'living-room', 'cafe', 'house', 'dish', 'bag'].map(name => `/library/_shared/sample/places/${name}.svg`);

/** How far a scene is open at the piece's second t: in over the first half second, out over the last. */
export const opened = (t, leave = 3.35) => glide(span(t, .05, .5)) * (1 - glide(span(t, leave, .55)));
/** The same for what is drawn on the wall: it is there a little later and gone a little sooner. */
export const shown = (t, at = .4, leave = 3.2) => out(span(t, at, .35)) * (1 - out(span(t, leave, .22)));

/**
 * Tools for one piece. `top`: where the top of the head stands, px. `room`: the height the room still shows from; null for a wall all the way down.
 *   wall(c, q, paint)   the shot, then the wall with what paint() draws on it, then the person; q from `opened`
 */
export function stand(k, {top = 820, room = 1030, fill = k.C.dark, foot = null} = {}) {
  const sink = q => q * Math.max(0, top - headOf(k.face)[1] * 1920);
  return {sink, wall(c, q, paint) {
    if (q <= 0) return k.lv(0, 0, 1080, 1920);
    const dy = sink(q), low = room === null ? 1920 : room, a = k.edge(low + 60, low - 60), b = k.edge(low - 60, low + 60);
    c.save(); c.translate(0, dy); k.lv(0, 0, 1080, 1920); c.restore();
    c.save(); c.beginPath(); c.moveTo(0, 0); c.lineTo(1080, 0); c.lineTo(1080, b * q); c.lineTo(0, a * q); c.clip(); k.ground(c, fill, foot); paint?.(); c.restore();
    k.person({dy});
  }};
}

/** A line of large type with its own size, broken into two rows where it is long. Returns the height it took. */
export function heading(k, c, said, y, {z = 170, fill = k.C.light, most = 940, align = 'left', x = align === 'center' ? 540 : 70} = {}) {
  const line = plain(said, 44), fits = s => k.width(c, s, z) <= most;
  if (fits(line) || !line.includes(' ')) { k.text(c, line, x, y + k.sizeFor(z) * k.cap, z, fill, align, most); return k.sizeFor(z) * k.cap; }
  const words = line.split(' '); let best = 1, gap = Infinity; words.forEach((_, i) => { if (!i) return; const d = Math.abs(k.width(c, words.slice(0, i).join(' '), z) - k.width(c, words.slice(i).join(' '), z)); if (d < gap) { gap = d; best = i; } });
  const step = k.sizeFor(z) * (k.cap + .22); [words.slice(0, best), words.slice(best)].forEach((part, i) => k.text(c, part.join(' '), x, y + k.sizeFor(z) * k.cap + i * step, z, fill, align, most));
  return step + k.sizeFor(z) * k.cap;
}

/** A tick or a cross drawn as a pen draws it; q from 0 to 1. */
export function mark(c, yes, x, y, r, colour, q = 1, wide = r * .28) {
  if (q <= 0) return; const lines = yes ? [[[-.62, .05], [-.16, .5], [.68, -.5]]] : [[[-.5, -.5], [.5, .5]], [[.5, -.5], [-.5, .5]]];
  c.save(); c.translate(x, y); c.strokeStyle = colour; c.lineWidth = wide; c.lineCap = c.lineJoin = 'round';
  if (q >= 1) { c.beginPath(); lines.forEach(points => points.forEach(([a, b], i) => i ? c.lineTo(a * r, b * r) : c.moveTo(a * r, b * r))); c.stroke(); }
  else lines.forEach((points, n) => { const part = Math.max(0, Math.min(1, q * lines.length - n)); if (!part) return; const long = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1])), all = long.reduce((a, b) => a + b) * r; c.setLineDash([all * part, all * 2]); c.beginPath(); points.forEach(([a, b], i) => i ? c.lineTo(a * r, b * r) : c.moveTo(a * r, b * r)); c.stroke(); });
  c.restore();
}
