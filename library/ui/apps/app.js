// The one hand all app screens are drawn with. An app is lifted off the phone: its window hangs in front of the room, which goes
// out of focus as if behind frosted glass, and the speaker stands before both. Every app has the same window (corner, margins,
// header, shadow), the same letters (Geist) and the same way of arriving; only its tone and its accent are its own.
//   export const mount = app(defaults, {beats, leave}, {name, icon, tone, accent, h}, (a, p) => (t, c) => { …draw inside the window… });
// Inside build's draw, 0,0 is the window's left top corner, the window is 960 wide, and the header ends at y 116.
// `props.joined` [before, after] is for windows that follow one another on a cut: true where a neighbour stands there already, so the
// window does not arrive (or leave) again and its parts are there at once. `big: true` sets the name in the header larger, where it is the question of the screen.
// `full: true` makes the window a whole phone screen (960 x 1230) with the shot shown inside it by a.shot(), and no person in front.
import {photo} from '../../_shared/samples.js';
import {moment, headOf, glide, out, land, span, mix, clamp, plain, list, object, number, figure, range, PI} from '../../_shared/common/moments/pieces/_kit.js';

export {glide, out, land, span, mix, clamp, plain, list, object, number, figure, range, PI};
export const PLACES = ['kitchen', 'living-room', 'cafe', 'house', 'dish', 'bag'].map(photo);
const UI = '"Geist"', MONO = '"Geist Mono"', SERIF = '"Source Serif 4"';
const TONES = {
  day: {bg: '#FFFFFF', panel: '#F3F3F1', line: '#E5E5E2', ink: '#17181A', soft: '#6C6F74'},
  night: {bg: '#1D1C1A', panel: '#2B2A27', line: '#3D3B37', ink: '#F4F2ED', soft: '#A19E96'},
};
export const W = 960, HEAD = 116;

// 24 x 24, drawn as lines
const ICONS = {
  up: 'M12 19V5M6 11l6-6 6 6', plus: 'M12 5v14M5 12h14', check: 'M5 12.5l4.5 4.5L19 7.5', close: 'M6 6l12 12M18 6L6 18', back: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7', down: 'M5 9l7 7 7-7',
  heart: 'M12 20S4 15 4 9.3A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.3C20 15 12 20 12 20z', chat: 'M12 4c5 0 8.5 3.2 8.5 7.3S17 18.6 12 18.6c-1 0-2-.1-2.9-.4L4.5 20l1.2-3.8C4.3 15 3.5 13.3 3.5 11.3 3.5 7.2 7 4 12 4z',
  send: 'M20.5 3.5L10 14M20.5 3.5L14 20.5 10 14 3.5 10z', save: 'M6 4h12v16l-6-4.5L6 20z', search: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5L20 20', bell: 'M6 17V11a6 6 0 0 1 12 0v6l1.5 1.5h-15zM10 21h4',
  calendar: 'M4 6h16v14H4zM4 10.5h16M8.5 3.5v4M15.5 3.5v4', pin: 'M12 21s-7-6.3-7-11.5a7 7 0 0 1 14 0C19 14.7 12 21 12 21zM12 7a2.6 2.6 0 1 0 0 5.2A2.6 2.6 0 0 0 12 7z', mail: 'M3.5 6h17v12h-17zM3.5 7l8.5 6 8.5-6',
  get: 'M12 4v11M7 10.5l5 5 5-5M5 20h14', user: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4.5 20.5c.8-4 3.8-6 7.5-6s6.7 2 7.5 6', bag: 'M5.5 8h13l1 12.5h-15zM9 10.5V7a3 3 0 0 1 6 0v3.5', card: 'M3 6h18v12.5H3zM3 10.5h18', clock: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM12 7.5V12l3 2',
  note: 'M6 3.5h12v17H6zM9 8.5h6M9 12h6M9 15.5h3.5', table: 'M4 5h16v14H4zM4 9.7h16M4 14.3h16M10 5v14', globe: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM3.5 12h17M12 3.5c5 5.5 5 11.5 0 17M12 3.5c-5 5.5-5 11.5 0 17', code: 'M4.5 7l5 5-5 5M12 18h7.5', film: 'M4 5h16v14H4zM10 9l5 3-5 3z', star: 'M12 4l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z', grid: 'M4 4h6.5v6.5H4zM13.5 4H20v6.5h-6.5zM4 13.5h6.5V20H4zM13.5 13.5H20V20h-6.5z', chart: 'M4 20h16M6.5 16v-4M12 16V6M17.5 16V9', shop: 'M4 10l1.5-6h13L20 10M5 10v10h14V10M4 10h16M10 20v-5.5h4V20', bulb: 'M9 18h6M10 21h4M7.5 14a6 6 0 1 1 9 0c-1 1-1.5 1.8-1.5 3h-6c0-1.2-.5-2-1.5-3z',
};

/** Types a line letter by letter: from second `at`, for `long` seconds. */
export const typed = (s, t, at, long) => { const all = [...s]; return all.slice(0, Math.round(all.length * clamp((t - at) / long))).join(''); };
/** A colour with an alpha, from '#rrggbb'. */
const see = (hex, a) => `${hex}${Math.round(clamp(a) * 255).toString(16).padStart(2, '0')}`;

function hand(k, tone, accent) {
  let c = document.createElement('canvas').getContext('2d');      // for measuring, until there is a frame to draw on
  const face = (z, w, f) => `${w} ${z}px ${f}`, paths = {};
  const a = {...tone, edge: tone.line, accent, mono: MONO, serif: SERIF, k, see, on: canvas => { c = canvas; }};
  a.width = (s, z, w = 500, f = UI) => { c.font = face(z, w, f); return c.measureText(s).width; };
  /** One line, set by its middle; it is made smaller where it is wider than `max`. */
  a.text = (s, x, y, z, {w = 500, fill = tone.ink, al = 'left', max = 880, f = UI} = {}) => {
    if (!s) return 0; const long = a.width(s, z, w, f), q = Math.min(1, max / Math.max(1, long)); if (q < 1) c.font = face(z * q, w, f);
    c.fillStyle = fill; c.textAlign = al; c.textBaseline = 'alphabetic'; c.fillText(s, x, y + z * q * .355); return long * q;
  };
  /** A text broken into rows no wider than `max`. */
  a.rows = (s, z, max, {w = 500, f = UI, most = 4} = {}) => {
    const set = wide => { const rows = ['']; for (const word of plain(s, 240).split(' ')) { const next = `${rows.at(-1)} ${word}`.trim(); if (rows.at(-1) && a.width(next, z, w, f) > wide) rows.push(word); else rows[rows.length - 1] = next; } return rows; };
    // no single word left alone in the last row: the rows are set narrower until it has company
    let rows = set(max); for (let wide = max; rows.length > 1 && !rows.at(-1).includes(' ') && wide > max * .6; wide -= 20) { const next = set(wide); if (next.length > rows.length) break; rows = next; }
    return rows.slice(0, most);
  };
  a.box = (x, y, w, h, r, fill, edge) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), Math.min(r, Math.max(0, w) / 2, Math.max(0, h) / 2)); if (fill) { c.fillStyle = fill; c.fill(); } if (edge) { c.strokeStyle = edge; c.lineWidth = 3; c.stroke(); } };
  a.dot = (x, y, r, fill) => { c.fillStyle = fill; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, 2 * PI); c.fill(); };
  a.rule = (y, x0 = 40, x1 = W - 40) => a.box(x0, y - 1.5, x1 - x0, 3, 0, tone.line);
  a.line = (points, fill, wide = 6) => { c.strokeStyle = fill; c.lineWidth = wide; c.lineCap = c.lineJoin = 'round'; c.beginPath(); points.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.stroke(); };
  /** An icon by its middle, z px high. */
  a.icon = (name, x, y, z, fill = tone.ink, {wide = 2, solid = false} = {}) => { c.save(); c.translate(x - z / 2, y - z / 2); c.scale(z / 24, z / 24); const path = paths[name] ??= new Path2D(ICONS[name]); if (solid) { c.fillStyle = fill; c.fill(path); } c.strokeStyle = fill; c.lineWidth = wide; c.lineCap = c.lineJoin = 'round'; c.stroke(path); c.restore(); };
  a.spark = (x, y, r, turn = 0, fill = accent) => { c.save(); c.translate(x, y); c.rotate(turn); for (let i = 0; i < 12; i++) { const e = i * PI / 6, long = r * (i % 2 ? .78 : 1); a.line([[Math.cos(e) * r * .16, Math.sin(e) * r * .16], [Math.cos(e) * long, Math.sin(e) * long]], fill, r * .2); } c.restore(); };
  a.pic = (show, x, y, w, h, r = 24, fy = .4) => k.picture(c, show.picture, x, y, w, h, r, .5, fy);
  a.shot = (x, y, w, h, r = 24, zoom = 1) => k.lv(x, y, w, h, r, zoom);
  /** The shot in a low, wide box: whole head and shoulders in the middle, the room out of focus at the sides. */
  a.wide = (x, y, w, h, r = 0) => a.clip(x, y, w, h, r, () => { const own = Math.min(w, h * .9); c.drawImage(a.blurred(), 0, 24, 54, 54 * h / w, x, y, w, h); k.lv(x + (w - own) / 2, y, own, h); });
  a.face = (x, y, r) => k.lv(x - r, y - r, 2 * r, 2 * r, r, 1);
  a.show = k.show;
  /** A thing the screen is about: its picture, whole on white when it is a logo (`logo: true`), and without one its first letter. */
  a.thing = (show, e, x, y, w, h, r = 28) => {
    if (e.src && !e.logo) return a.pic(show, x, y, w, h, r);
    a.box(x, y, w, h, r, e.src ? '#FFFFFF' : tone.panel, tone.line);
    if (!e.src) return a.text([...plain(e.title, 30)][0]?.toUpperCase() ?? '', x + w / 2, y + h / 2, h * .5, {w: 700, al: 'center', fill: accent});
    const i = show.picture; if (!i) return; const [iw, ih] = [i.videoWidth || i.naturalWidth || i.width, i.videoHeight || i.naturalHeight || i.height], q = Math.min(w * .78 / iw, h * .78 / ih); c.drawImage(i, x + (w - iw * q) / 2, y + (h - ih * q) / 2, iw * q, ih * q);
  };
  /** Draws something as it comes in: `q` 0 to 1, risen from a little below. */
  a.come = (q, draw, rise = 26) => { if (q <= 0) return; c.save(); c.globalAlpha *= clamp(q); c.translate(0, (1 - q) * rise); draw(); c.restore(); };
  a.clip = (x, y, w, h, r, draw) => { c.save(); c.beginPath(); c.roundRect(x, y, w, h, r); c.clip(); draw(); c.restore(); };
  /** A button; `press` 0 to 1 pushes it in and lets it go. */
  a.button = (s, x, y, w, h, {fill = accent, ink = '#FFFFFF', press = 0, z = 42, r = h / 2} = {}) => { const e = 1 - .05 * Math.sin(clamp(press) * PI); c.save(); c.translate(x + w / 2, y + h / 2); c.scale(e, e); a.box(-w / 2, -h / 2, w, h, r, fill); a.text(s, 0, 0, z, {w: 600, fill: ink, al: 'center', max: w - 40}); c.restore(); };
  a.caret = (x, y, z, t) => { if (Math.floor(t * 2.4) % 2 === 0) a.box(x + 4, y - z * .5, 5, z, 2, accent); };
  return a;
}

/** One app screen. `see`: {name, icon, tone ('day' or 'night'), accent, h, full, note (a word at the right of the header)}; name and note may be functions of the props. */
export function app(defaults, timing, screen, build) {
  return moment(defaults, {leave: 3.35, ...timing}, (k, p) => {
    const {name, icon, tone = 'day', accent = '#17181A', h = 560, full = false, big = false, note = ''} = screen, [before, after] = Array.isArray(p.joined) ? p.joined : [], T = TONES[p.tone] ?? TONES[tone], said = v => plain(typeof v === 'function' ? v(p) : v, 30), leaves = timing.leave ?? 3.35;
    const small = Object.assign(document.createElement('canvas'), {width: 54, height: 96}), s = small.getContext('2d'), a = hand(k, T, accent); a.laid = (t, at, long = .3) => before ? 1 : out(span(t, at, long));      // how far a part of the screen has come in: all there where the window stood before
    const draw = build(a, p);
    a.blurred = () => small;
    const frost = (c, q) => {      // the room out of focus: the shot made tiny, blurred and large again
      s.filter = 'blur(2.2px)'; s.drawImage(k.live, -3, -3, 60, 102); s.filter = 'none';
      c.save(); c.globalAlpha = q; c.imageSmoothingQuality = 'high'; c.drawImage(small, 0, 0, 1080, 1920); c.fillStyle = T === TONES.night ? 'rgba(16,15,14,.42)' : 'rgba(255,255,255,.26)'; c.fillRect(0, 0, 1080, 1920); c.restore();
    };
    return t => ({back(c) {
      a.on(c);
      const q = (before ? 1 : glide(span(t, .02, .5))) * (after ? 1 : 1 - glide(span(t, leaves, .55))), high = full ? 1230 : typeof h === 'function' ? h(p) : h, y0 = 256, sink = full ? 0 : q * Math.max(0, y0 + high - 26 - headOf(k.face)[1] * 1920);
      c.save(); c.translate(0, sink); k.lv(0, 0, 1080, 1920); c.restore(); if (q <= 0) return; frost(c, q);
      const e = (before ? 1 : land(span(t, .1, .5))) * (after ? 1 : 1 - glide(span(t, leaves, .35)));
      if (e > 0) { c.save(); c.globalAlpha = clamp(e * 1.4); c.translate(540, y0 + high * .3 + (1 - e) * 150); const z = mix(.94, 1, e); c.scale(z, z); c.translate(-W / 2, -high * .3);
        c.save(); c.shadowColor = 'rgba(0,0,0,.34)'; c.shadowBlur = 90; c.shadowOffsetY = 34; a.box(0, 0, W, high, 56, T.bg); c.restore();
        a.clip(0, 0, W, high, 56, () => {
          a.box(36, 28, 64, 64, 18, accent); if (icon === 'spark') a.spark(68, 60, 21, 0, '#FFFFFF'); else a.icon(icon, 68, 60, 38, inkOn(accent), {wide: 2.2});
          const right = said(note), used = right ? a.width(right, 34) : 0; a.text(said(name), 122, big ? 64 : 60, big ? 58 : 42, {w: big ? 700 : 600, max: 760 - used}); a.text(right, W - 40, 60, 34, {fill: T.soft, al: 'right'});
          draw(t, c);
        }); if (T === TONES.night) a.box(1.5, 1.5, W - 3, high - 3, 55, null, T.line); c.restore(); }
      if (!full) k.person({dy: sink});
    }});
  });
}
const inkOn = hex => { const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)); return r * .299 + g * .587 + b * .114 > 165 ? '#17181A' : '#FFFFFF'; };
