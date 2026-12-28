// Light, glass and shadow for the calm themes: gradients, glows, soft shadows and frosted glass as marks of the brush (sheet.js).
//
//   Object.assign(k, light(k));
//   k.fade(x, y, w, h, [[0, '#000000', 0], [1, '#000000', .8]])      a gradient from top to bottom ({across: true}: from left to right)
//   k.halo(x, y, r, colour, .5)      a round light that fades to nothing
//   k.glow(marks, colour, 8)         the marks with light round them
//   k.raised(marks, {y, b, o})       the marks on a soft shadow
//   k.frost(x, y, w, h, r, behind, {tint, o})      a pane of frosted glass: `behind` are the marks that are seen through it, blurred
//   k.kept(key, () => marks)      marks that never change (paper, night, wool): drawn once and laid down as a picture; `key` names them
//                                    with everything they depend on
//   k.within(path, marks)            the marks inside a path of an SVG
//   k.phrase(t, text, {...})         a sentence word by word, its key words handed to `key`
import {part, soft} from '/library/_shared/sheet.js';

const seen = (hex, a) => a >= 1 ? hex : `${hex.slice(0, 7)}${Math.round(Math.max(0, a) * 255).toString(16).padStart(2, '0')}`;
const small = [0, 1].map(() => null), BLUR = [72, 128];
const pad = i => { small[i] ??= Object.assign(document.createElement('canvas'), {width: BLUR[0], height: BLUR[1]}); const c = small[i].getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.filter = 'none'; c.globalAlpha = 1; c.clearRect(0, 0, ...BLUR); return c; };

const KEPT = new Map();

export function light(k) {
  const {mark, saved, paint} = k;
  /** A picture of the marks without its small details: drawn small, softened, and stretched again. */
  const blurred = (c, marks, much) => {
    const a = pad(0); a.save(); a.setTransform(BLUR[0] / 360, 0, 0, BLUR[1] / 640, 0, 0); paint(a, marks); a.restore();
    const b = pad(1); b.filter = `blur(${much}px)`; b.drawImage(small[0], -4, -7, BLUR[0] + 8, BLUR[1] + 14); b.filter = 'none';
    c.imageSmoothingQuality = 'high'; c.setTransform(c.canvas.width / 360, 0, 0, c.canvas.height / 640, 0, 0); c.drawImage(small[1], 0, 0, 360, 640);
  };
  return {
    fade: (x, y, w, h, stops, {across = false, o = 1} = {}) => w <= 0 || h <= 0 || o <= 0 ? '' : mark(c => saved(c, () => { const g = c.createLinearGradient(x, y, across ? x + w : x, across ? y : y + h); for (const [at, colour, a = 1] of stops) g.addColorStop(at, seen(colour, a)); c.globalAlpha *= Math.min(1, o); c.fillStyle = g; c.fillRect(x, y, w, h); })),
    halo: (x, y, r, colour, o = 1) => r <= 0 || o <= 0 ? '' : mark(c => saved(c, () => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, seen(colour, .999)); g.addColorStop(.45, seen(colour, .42)); g.addColorStop(1, seen(colour, 0)); c.globalAlpha *= Math.min(1, o); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); })),
    glow: (marks, colour, b = 8) => marks ? mark(c => saved(c, () => { c.shadowColor = colour; c.shadowBlur = b * 3; paint(c, marks); })) : '',
    raised: (marks, {y = 6, b = 14, o = .16} = {}) => marks ? mark(c => saved(c, () => { c.shadowColor = `rgba(10,16,30,${o})`; c.shadowBlur = b * 3; c.shadowOffsetY = y * 3; paint(c, marks); })) : '',
    blur: (behind, much = 2.4) => mark(c => saved(c, () => blurred(c, behind, much))),
    frost: (x, y, w, h, r, behind, {tint = '#FFFFFF', o = .2, much = 2, edge = true} = {}) => w <= 0 || h <= 0 ? '' : mark(c => saved(c, () => {
      const p = new Path2D(); p.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2));
      saved(c, () => { c.clip(p); saved(c, () => blurred(c, behind, much)); c.fillStyle = seen(tint, o); c.fillRect(x, y, w, h); });
      if (edge) { const g = c.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, '#FFFFFFC8'); g.addColorStop(.4, '#FFFFFF30'); g.addColorStop(.7, '#FFFFFF1C'); g.addColorStop(1, '#FFFFFF90'); c.strokeStyle = g; c.lineWidth = 1.4; c.stroke(p); }
    })),
    kept: (key, marks) => mark(c => saved(c, () => {
      let own = KEPT.get(key); if (!own) { own = Object.assign(document.createElement('canvas'), {width: 1080, height: 1920}); const o = own.getContext('2d'); o.scale(3, 3); paint(o, marks()); if (KEPT.size > 11) KEPT.delete(KEPT.keys().next().value); KEPT.set(key, own); }
      c.drawImage(own, 0, 0, 360, 640);
    })),
    within: (d, marks) => k.inside(p => p.addPath(new Path2D(d)), marks),
    /** Rows of a sentence, each word arriving in its turn. key(x, y, word, size, width, q) draws a word of `accent`, word(...) the others. */
    phrase(t, text, {accent = '', x = 28, y = 150, size = 48, room = 304, most = 4, lead = k.lead, a = 'start', at = .25, step = .12, key, word = (u, v, s, z) => k.T(u, v, s, z, k.K), up = s => s} = {}) {
      const w = k.wrap(up(text), size, room, most), keys = up(accent).toLowerCase().split(/\s+/).filter(Boolean); let i = 0;
      return w.rows.map((row, j) => { const long = k.wide(row, w.size), v = y + j * w.size * lead; let u = a === 'middle' ? x - long / 2 : x; return row.split(' ').map(s => { const q = soft(part(t, at + i++ * step, .5)), own = u, l = k.wide(s, w.size); u += k.wide(`${s} `, w.size); return q <= 0 ? '' : k.g({y: 12 * (1 - q), o: q}, (key && keys.includes(s.toLowerCase().replace(/[.,!?¿¡]/g, '')) ? key : word)(own, v, s, w.size, l, soft(part(t, at + .65, .6)))); }).join(''); }).join('');
    },
    /** How deep a phrase stands under its first row. */
    deep: (text, size, room = 304, most = 4, lead = k.lead) => { const w = k.wrap(text, size, room, most); return (w.rows.length - 1) * w.size * lead; },
  };
}
