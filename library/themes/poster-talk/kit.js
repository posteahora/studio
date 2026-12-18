// Poster Talk: the drawing kit. Every piece of the theme draws with it.
//
// The look: graphics that live in the speaker's room rather than on a card. Huge condensed capitals in one hot colour
// stand behind the head ("behind": "person"), a thin magazine masthead, grey message bubbles, a chain of rounded
// accent tiles, posters circling the speaker in 3D. Small serif words for the captions. Flat: no shadows, no glows,
// no gradients on the type; depth comes from the person cutting through it and from perspective.
//
// Pieces are HTML: a transparent 1080x1920 root scaled to fit its host. seek(t) only sets styles from t (no timers,
// no randomness: hash() is seeded).

export const W = 1080, H = 1920;
export const SAFE = {left: 40, top: 220, right: 1040, bottom: 1470};

export const C = {
  red: '#f4231b', yellow: '#ffc928', orange: '#ea6a3c', white: '#ffffff', ink: '#0e0f12', paper: '#f4f1ea',
  bubble: 'rgba(236,236,239,.92)', bubbleInk: '#17181c', mute: 'rgba(255,255,255,.72)',
};
/** Named colours a storyboard may pass instead of a hex. */
export const tone = c => C[c] ?? c ?? C.red;

export const F = {cond: '"Sofia Sans Extra Condensed"', mag: '"Playfair Display"', serif: '"Old Standard TT"', italic: '"Old Standard TT Italic"', ui: '"Inter Tight"'};

export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const mix = (a, b, q) => a + (b - a) * q;
export const span = (t, at, d) => d > 0 ? clamp((t - at) / d) : t >= at ? 1 : 0;
export const ease = x => 1 - Math.pow(1 - clamp(x), 3);
export const expo = x => { x = clamp(x); return x >= 1 ? 1 : 1 - Math.pow(2, -10 * x); };
export const io = x => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const back = (x, c = 1.6) => { x = clamp(x); const y = x - 1; return 1 + (c + 1) * y * y * y + c * y * y; };
export const hash = (n, seed = 0) => { const x = Math.sin(n * 127.1 + seed * 311.7 + 74.7) * 43758.5453; return x - Math.floor(x); };
export const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

const UNITLESS = new Set(['opacity', 'zIndex', 'fontWeight', 'flex', 'lineHeight', 'order']);
const px = css => Object.fromEntries(Object.entries(css).map(([k, v]) => [k, typeof v === 'number' && !UNITLESS.has(k) ? `${v}px` : v]));

/** A div with styles (numbers become px), optional class and inner HTML. */
export function h(parent, cls = '', css = {}, html = null) {
  const n = document.createElement('div');
  if (cls) n.className = cls;
  Object.assign(n.style, px({position: 'absolute', ...css}));
  if (html != null) n.innerHTML = html;
  parent?.append(n);
  return n;
}
/** A div in the normal flow (not absolutely placed). */
export const flow = (parent, css = {}, html = null) => h(parent, '', {position: 'relative', ...css}, html);

const last = new WeakMap();
/** Set styles, touching the DOM only when a value changed. */
export function set(node, css) {
  const prev = last.get(node) ?? {}; last.set(node, prev);
  for (const [k, v] of Object.entries(px(css))) if (prev[k] !== v) { node.style[k] = v; prev[k] = v; }
}

/** The transparent stage: a 1080x1920 root, scaled to fit the host. */
export function stage(el) {
  if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
  el.style.overflow = 'hidden';
  el.style.background = 'transparent';
  const root = h(el, 'pt', {left: '50%', top: '50%', width: W, height: H, transformOrigin: '50% 50%', fontFamily: `${F.ui},system-ui,sans-serif`,
    color: C.white, WebkitFontSmoothing: 'antialiased'});
  const fit = () => { const k = Math.min((el.clientWidth || W) / W, (el.clientHeight || H) / H); root.style.transform = `translate(-50%,-50%) scale(${k})`; };
  fit();
  const ro = new ResizeObserver(fit); ro.observe(el);
  el.__dispose = () => ro.disconnect();
  return root;
}

let ctx = null;
/** Width of `str` in frame px at `size`, in `family` and `weight`. */
export function measure(str, size, family = F.cond, weight = 900, track = 0) {
  ctx ??= document.createElement('canvas').getContext('2d');
  ctx.font = `${weight} ${size}px ${family}`;
  return ctx.measureText(str).width + track * size * Math.max(0, [...str].length - 1);
}
/** The largest size up to `max` at which `str` fits `width`. */
export const fit = (str, width, max, family, weight, track) => Math.min(max, max * width / Math.max(1, measure(str, max, family, weight, track)));

/**
 * Where the face is (0..1 of the frame) at the piece's time t, when the compositor tracks it (props.locate);
 * otherwise a face in the upper middle of a selfie shot.
 */
export const face = (p, t) => p.locate ? p.locate((p.origin ?? 0) + t) : {x: .3, y: .16, w: .4, h: .22};

/** How far the piece has gone out: 0 until `life - d`, 1 at `life` (props.life is the overlay's length). */
export const out = (p, t, d = .28) => p.life ? ease(span(t, p.life - d, d)) : 0;

/** Simple line icons, 24x24, drawn in currentColor. */
export const ICONS = {
  play: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>',
  spark: '<path d="M12 2.5v6M12 15.5v6M2.5 12h6M15.5 12h6M5.3 5.3l4.2 4.2M14.5 14.5l4.2 4.2M18.7 5.3l-4.2 4.2M9.5 14.5l-4.2 4.2"/>',
  wave: '<path d="M4 10v4M8 6v12M12 9v6M16 4v16M20 10v4"/>',
  lines: '<path d="M5 9h14M5 15h9"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  question: '<path d="M9 9.2a3 3 0 115 2.2c-1 .7-2 1.3-2 2.8"/><circle cx="12" cy="18" r=".6" fill="currentColor"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5V21"/>',
  scissors: '<circle cx="6" cy="6.5" r="2.5"/><circle cx="6" cy="17.5" r="2.5"/><path d="M8 8.2L20 17M8 15.8L20 7"/>',
  film: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4"/>',
  text: '<path d="M5 6V4.5h14V6M12 4.5v15M9 19.5h6"/>',
  palette: '<path d="M12 3.5a8.5 8.5 0 100 17c1.2 0 1.6-.9 1.2-1.8-.5-1 .1-2.2 1.3-2.2h2a3.5 3.5 0 003.5-3.5c0-5.3-3.6-9.5-8-9.5z"/><circle cx="7.5" cy="11" r="1" fill="currentColor"/><circle cx="10.5" cy="7.2" r="1" fill="currentColor"/><circle cx="15" cy="7.8" r="1" fill="currentColor"/>',
  user: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/>',
  send: '<path d="M4 12l16-8-6 16-2.5-6.5z"/>',
  chat: '<path d="M5 5h14v10H10l-4 4v-4H5z"/>',
  chart: '<path d="M5 19V11M10 19V6M15 19v-5M20 19V9"/>',
  calendar: '<rect x="4" y="5.5" width="16" height="14" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
};
export const icon = (name, size = 48, stroke = 2) => ICONS[name]
  ? `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:block">${ICONS[name]}</svg>`
  : '';

/** A picture path from a storyboard (project assets are relative to the site root). */
export const url = src => !src ? '' : src.startsWith('/') || /^(https?:|data:)/.test(src) ? src : '/' + src;
