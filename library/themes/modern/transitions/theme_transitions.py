"""The Modern theme's own shader transitions, and its colours for the shared ones.
Read by load_theme() in library/_shared/shader_transitions.py; that file explains the two shader families
and the helpers used here (ease, bell, luma, hash, hash2, getA, getB, inside ...).

All original. The look: the cut itself, on the diagonals the theme's screens are built on; fields and plates in the
video's main and dark colours; arrivals are expo-out and land hard, departures accelerate away; no glows, no soft
cross-fades. A person is never cut at the head for longer than an edge takes to pass. Every transition is a pure
function of the two frames and progress; the only randomness is hash() of a cell or pixel and seed.
"""
import cv2
import numpy as np

# Colours for the shared transitions (first two rows) and this theme's own names (theme.json / kit.js).
PALETTE = {
    'BG': '#111111', 'EDGE': '#111111', 'ACCENT': '#ffffff', 'HEAT': '#ffffff', 'HOT': '#ffffff',
    'BACK': '#303030', 'GRID': '#000000', 'EDGE_MIX': 1., 'VIGNETTE': .35,      # mesh tiles: charcoal gutters, no glow
    'CHAR': '#111111', 'INK': '#111111', 'GRAPHITE': '#303030', 'BONE': '#e3e3e3', 'SIGNAL': '#ffffff',
    'MAIN': '#ffffff', 'DARK': '#111111',
}
# The same names in the video's own colour set (theme.json "palettes"); the values above are the default one's.
PALETTE_ROLES = {'BG': 'dark', 'EDGE': 'dark', 'ACCENT': 'main', 'HEAT': 'main', 'HOT': 'light', 'BACK': 'graphite',
                 'CHAR': 'dark', 'INK': 'dark', 'GRAPHITE': 'graphite', 'BONE': 'bone', 'SIGNAL': 'main',
                 'MAIN': 'main', 'DARK': 'dark'}

HELPERS = '''
// The theme's arrival (expo-out, exactly 1 at 1), its departure (cubic in), and the zoom punch (back-out).
float snap(float x) { x = clamp(x, 0., 1.); return x >= 1. ? 1. : 1. - pow(2., -10. * x); }
float leave(float x) { x = clamp(x, 0., 1.); return x * x * x; }
float punch(float x) { x = clamp(x, 0., 1.); float c = 1.4, y = x - 1.; return 1. + (c + 1.) * y * y * y + c * y * y; }
// Moves that happen on the beat: n steps, each one a snap.
float stair(float x, float n) { x = clamp(x, 0., 1.) * n; float k = floor(x); return min(1., (k + snap(x - k)) / n); }
float gpx(float n) { return n * resolution.x / 1080.; }          // n pixels of the 1080-wide frame, in pixels here
// A picture shown through a window: the picture where inside, the charcoal canvas elsewhere.
vec3 frameOf(bool b, vec2 uv) { return inside(uv) > .5 ? (b ? getB(uv) : getA(uv)) : CHAR; }
'''
PIXEL = {}

# The next shot arrives in three vertical strips sliding in from alternate ends (top, bottom, top), in a
# scattered order, each landing hard; thin charcoal gutters stand between them until the last one lands.
PIXEL['strip_wipe'] = HELPERS + '''
vec3 transition(vec2 uv) {
  float p = progress, n = 3., i = min(floor(uv.x * n), n - 1.);
  float delay = (hash(vec2(i, 3.)) * .6 + mod(i, 2.) * .2) * .45;
  float t = snap((p - delay) / .55), dir = mod(i, 2.) < .5 ? 1. : -1.;
  float o = (1. - t) * 1.08 * dir;                                 // the strip's picture slides along y
  float gx = gpx(10.) * (1. - smoothstep(.8, 1., p));
  float lx = (uv.x - i / n) * resolution.x, wx = resolution.x / n;
  bool gut = (i > 0. && lx < gx * .5) || (i < n - 1. && lx > wx - gx * .5);
  vec2 q = uv - vec2(0., o);
  bool onB = q.y >= 0. && q.y <= 1.;
  vec3 a = mix(getA(uv), CHAR, .45 * smoothstep(0., .35, p));
  if (gut) return smoothstep(0., .08, p) > .5 ? CHAR : a;
  return onB ? getB(q) : a;
}
'''

# The shot leaves in three vertical strips that fall away to alternate ends, accelerating, in a scattered
# order; the next shot waits underneath, held down toward the charcoal, and comes up as the last strip goes.
PIXEL['strip_drop'] = HELPERS + '''
vec3 transition(vec2 uv) {
  float p = progress, n = 3., i = min(floor(uv.x * n), n - 1.);
  float delay = hash(vec2(i, 11.)) * .3;
  float t = leave((p - delay) / .55), dir = mod(i, 2.) < .5 ? -1. : 1.;
  vec2 q = uv - vec2(0., t * 1.1 * dir);
  float gx = gpx(10.) * smoothstep(0., .12, p);
  float lx = (uv.x - i / n) * resolution.x, wx = resolution.x / n;
  bool gut = (i > 0. && lx < gx * .5) || (i < n - 1. && lx > wx - gx * .5);
  vec3 b = mix(getB(uv), CHAR, .55 * (1. - smoothstep(.55, 1., p)));
  if (!gut && q.y >= 0. && q.y <= 1.) return getA(q);
  return gut && q.y >= 0. && q.y <= 1. ? CHAR : b;
}
'''

# The frame opens into a 2x2 mosaic with charcoal gutters; the four cells change to the next shot one at a
# time in a scattered order, each pushed in from the side, and the gutters close on the last.
PIXEL['mosaic_flip'] = HELPERS + '''
vec3 transition(vec2 uv) {
  float p = progress;
  vec2 cell = min(floor(uv * 2.), vec2(1.)), l = uv * 2. - cell;
  float id = cell.x + cell.y * 2., h = hash(vec2(id, 5.)), rank = 0.;
  for (int k = 0; k < 4; k++) { float hk = hash(vec2(float(k), 5.)); if (hk < h || (hk == h && float(k) < id)) rank += 1.; }
  float s = snap((p - .14 - rank * .16) / .2), dir = mod(cell.x + cell.y, 2.) < .5 ? 1. : -1.;
  float g = gpx(18.) * smoothstep(0., .12, p) * (1. - smoothstep(.86, 1., p));
  vec2 inner = vec2(cell.x < .5 ? 1. - l.x : l.x, cell.y < .5 ? 1. - l.y : l.y) * resolution * .5;   // pixels to the gutters
  if (min(inner.x, inner.y) < g * .5) return CHAR;
  float lx = dir > 0. ? l.x : 1. - l.x;                            // 0 at the side B pushes in from
  if (lx < s) return getB(uv + vec2(dir * (1. - s) * .5, 0.));    // B slides in, A is pushed out ahead of it
  return getA(uv - vec2(dir * s * .5, 0.));
}
'''

# The shot steps back into a centred card on the charcoal canvas; on the beat the card cuts to the next shot,
# which punches up to full frame with a small overshoot and settles.
PIXEL['card_punch'] = HELPERS + '''
vec3 transition(vec2 uv) {
  float p = progress, s; bool b = p >= .44;
  if (!b) s = mix(1., .56, snap(p / .36));
  else s = mix(.56, 1., punch((p - .44) / .56));
  vec2 q = (uv - .5) / s + .5;
  return frameOf(b, q);
}
'''

# Charcoal closes in from both sides until the shot is a narrow slot; the slot cuts to the next shot and
# widens back out to the full frame, landing hard.
PIXEL['slot_open'] = HELPERS + '''
vec3 transition(vec2 uv) {
  float p = progress, w, h; bool b = p >= .46;
  if (!b) { float k = snap(p / .4); w = mix(1., .17, k); h = mix(1., .72, k); }
  else { float k = snap((p - .46) / .54); w = mix(.17, 1., k); h = mix(.72, 1., snap((p - .5) / .5)); }
  vec2 d = abs(uv - .5);
  if (d.x > w * .5 || d.y > h * .5) return CHAR;
  vec2 q = (uv - .5) * mix(1., .9, (1. - h) / .28) + .5;           // a slight push-in while the window is small
  return b ? getB(q) : getA(q);
}
'''

# Letterbox bars close from top and bottom in three beats to a thin band, which cuts to the next shot and
# opens in three beats. Hairline white rules ride the bar edges.
PIXEL['letterbox_snap'] = HELPERS + '''
vec3 transition(vec2 uv) {
  float p = progress, hh; bool b = p >= .5;
  hh = b ? mix(.03, .5, stair((p - .52) / .48, 3.)) : mix(.5, .03, stair(p / .44, 3.));
  float dy = abs(uv.y - .5) - hh;
  vec3 col = dy > 0. ? CHAR : (b ? getB(uv) : getA(uv));
  float rule = 1. - smoothstep(gpx(1.5), gpx(3.), abs(dy * resolution.y + gpx(6.)));
  return mix(col, HOT, rule * .8 * step(hh, .499) * step(.0001, p) * (1. - step(.9999, p)));
}
'''

# A hard cut on a white flash: the shot pushes in and blows out to white, the next shot hits slightly zoomed
# and in black and white, then settles to itself and its colour.
PIXEL['flash_cut'] = HELPERS + '''
vec3 transition(vec2 uv) {
  float p = progress;
  if (p < .5) {
    float z = 1. + .08 * leave(p / .5), f = smoothstep(.3, .5, p);
    return mix(getA((uv - .5) / z + .5), HOT, f * f);
  }
  float k = 1. - snap((p - .5) / .5), z = 1. + .1 * k;
  vec3 b = getB((uv - .5) / z + .5);
  b = mix(b, vec3(luma(b)), smoothstep(.0, .5, k));
  return mix(b, HOT, k * k * k);
}
'''

# ---------------------------------------------------------------- the slanted cuts
# The theme's transitions now: each made for one pair of pictures (speaker to screen, screen to screen, screen back to
# the speaker, speaker to speaker), along the diagonals the screens are cut on. The ones above are kept for old videos.
SLANT = '''
const float LEAN = .42;                       // how far a cut leans, in frame widths from bottom to top
// Where a pixel is along the cut's way across the frame: 0 at the first cut that touches the frame, 1 at the last.
float along(vec2 uv) { return (uv.x + LEAN * (uv.y - .5) + LEAN * .5) / (1. + LEAN); }
float land(float x) { x = clamp(x, 0., 1.); return x >= 1. ? 1. : 1. - pow(2., -10. * x); }      // arrives fast, lands soft
float leave(float x) { x = clamp(x, 0., 1.); return x * x * x; }
float glide(float x) { x = clamp(x, 0., 1.); return x < .5 ? 8. * x * x * x * x : 1. - pow(-2. * x + 2., 4.) / 2.; }
// A picture that moves shows its own mirror past its edge, never a smear.
vec2 mir(vec2 q) { return 1. - abs(1. - abs(q)); }
float px(float n) { return n / 1080.; }       // n pixels of the 1080-wide frame, in uv.x
// The direction of the cut line itself, bottom to top, in uv.
vec2 cutDir() { return vec2(LEAN, -1.); }
vec3 zoomA(vec2 uv, float z) { return getA((uv - .5) / z + .5); }
vec3 zoomB(vec2 uv, float z) { return getB((uv - .5) / z + .5); }
'''

# A slanted line is drawn under the chin, then the shot parts along it: the head leaves whole, upwards.
PIXEL['frame_cut'] = SLANT + '''
uniform float cut;
vec3 transition(vec2 uv) {
  const float RISE = .13;
  float p = progress, side = uv.y + RISE * (uv.x - .5) - cut, draw = land(p / .32), s = leave((p - .26) / .74);
  float k = side < 0. ? -1. : 1.;
  vec2 q = uv - k * vec2(.10, k < 0. ? cut + .1 : 1.1 - cut) * s;
  float qs = q.y + RISE * (q.x - .5) - cut;
  bool on = qs * k > 0. && q.y >= 0. && q.y <= 1.;
  vec3 col = on ? getA(mir(q)) : zoomB(uv, 1. + .08 * (1. - land((p - .26) / .74)));
  float w = px(9.) * ratio * (1. - leave((p - .26) / .4));
  if (on && abs(qs) < w && q.x < draw * 1.02) col = MAIN;
  return col;
}
'''

# One leaning edge crosses the frame; the next shot is already there behind it and settles.
PIXEL['slant_wipe'] = SLANT + '''
vec3 transition(vec2 uv) {
  float e = glide(progress) * 1.12 - .06, c = along(uv);
  if (c < e) return getB(mir(uv - vec2(.10 * (1. - glide(progress)), 0.)));
  return getA(mir(uv + vec2(.10 * glide(progress), 0.)));
}
'''

# The shot steps back into a leaning card on the dark ground, changes there, and grows back to the whole frame.
PIXEL['slant_card'] = SLANT + '''
vec3 transition(vec2 uv) {
  float p = progress; bool b = p >= .46;
  float k = b ? 1. - glide((p - .46) / .54) : land(p / .42), s = mix(1., .62, k), lean = .34 * k;
  vec2 q = (uv - .5) / s; q.x += lean * q.y;
  if (abs(q.x) <= .5 && abs(q.y) <= .5) { vec2 v = q + .5; v.x -= lean * q.y * .55; return b ? getB(mir(v)) : getA(mir(v)); }
  vec2 r = (uv - .5 - vec2(px(34.), px(34.) * ratio) * k) / s; r.x += lean * r.y;
  return abs(r.x) <= .5 && abs(r.y) <= .5 ? MAIN : DARK;
}
'''

# The shot is pushed out along a leaning seam and pulls the next one in behind it; both stretch a little at full speed.
PIXEL['slant_push'] = SLANT + '''
vec3 transition(vec2 uv) {
  float s = glide(progress), v = bell(progress) * .16, x = uv.x + LEAN * (uv.y - .5), edge = mix(1. + LEAN * .5, -LEAN * .5, s);
  vec3 col = vec3(0.);
  for (int k = 0; k < 32; k++) {                                    // motion blur along the push
    float o = ((float(k) + hash(uv * resolution)) / 32. - .5) * v;
    col += x + o < edge ? getA(mir(vec2(uv.x + o + s * .55, uv.y))) : getB(mir(vec2(uv.x + o - (1. - s) * .55, uv.y)));
  }
  return col / 32.;
}
'''

# The marked plate of a screen grows along its own lean until it is the ground of the next one.
PIXEL['plate_open'] = SLANT + '''
uniform vec4 box;
vec3 transition(vec2 uv) {
  float p = progress, k = glide((p - .06) / .66), over = clamp((p - .52) / .2, 0., 1.);
  vec2 mid = mix(box.xy, vec2(.5), k), size = mix(box.zw, vec2(2.1, 1.1), k);
  float lean = LEAN * .55, y = (uv.y - mid.y) / size.y, x = (uv.x - mid.x + lean * (uv.y - mid.y)) / size.x;
  vec3 a = getA(uv);
  if (p <= 0.) return a;
  if (abs(x) > .5 || abs(y) > .5) return a;
  return mix(mix(a, MAIN, clamp(p / .1, 0., 1.)), getB(uv), over);
}
'''

# The next shot comes in whole, in a leaning window, and the window grows to the frame: made for a face coming back.
PIXEL['slant_window'] = SLANT + '''
vec3 transition(vec2 uv) {
  float p = progress, in_ = land(p / .46), g = glide((p - .34) / .66), s = mix(.56, 1., g), lean = .30 * (1. - g);
  vec2 off = vec2(LEAN * 1.1, 1.1) * vec2(-1., 1.) * (1. - in_) * .95, q = (uv - .5 - off) / s; q.x += lean * q.y;
  if (abs(q.x) <= .5 && abs(q.y) <= .5) { vec2 v = q + .5; v.x -= lean * q.y * .55; return getB(mir(v)); }
  vec2 r = (uv - .5 - off - vec2(px(34.), px(34.) * ratio) * (1. - g)) / s; r.x += lean * r.y;
  if (abs(r.x) <= .5 && abs(r.y) <= .5 && p > 0.) return MAIN;
  return zoomA(uv, 1. + .05 * p);
}
'''

# Two leaning plates, the video's colour and its dark, sweep across; the next shot comes out from behind the second.
PIXEL['plate_sweep'] = SLANT + '''
vec3 transition(vec2 uv) {
  float c = along(uv), p = progress;
  float a = glide(p / .72) * 1.1 - .05, b = glide((p - .12) / .74) * 1.1 - .05, d = glide((p - .26) / .74) * 1.1 - .05;
  if (c < d) return getB(mir(uv - vec2(.12 * (1. - land((p - .26) / .74)), 0.)));
  if (c < b) return DARK;
  if (c < a) return MAIN;
  return getA(mir(uv + vec2(.12 * leave(p / .72), 0.)));
}
'''

# A cut on a beat: a narrow leaning plate of the video's colour flies across, and the next shot lands from slightly closer.
PIXEL['slant_flash'] = SLANT + '''
vec3 transition(vec2 uv) {
  float p = progress, c = along(uv), a = glide(p / .5) * 1.1 - .05, b = glide((p - .13) / .5) * 1.1 - .05;
  if (c < b) return zoomB(uv, 1. + .12 * (1. - land((p - .3) / .7)));
  return c < a ? MAIN : zoomA(uv, 1. + .06 * leave(p / .5));
}
'''

# Where the line runs, 0 at the top and 1 at the bottom (the pipeline puts it under the chin), and the plate that grows:
# its middle, width and height, shares of the frame (found in the picture when not given).
PARAMS = {'frame_cut': {'cut': .62}, 'plate_open': {'box': (.5, .5, .6, .08)}}

def plate_in(frame, palette):
    """The largest solid plate in the main colour: a block whose top and bottom edges are unbroken, unlike a line of type."""
    small = cv2.resize(frame, (270, round(270 * frame.shape[0] / frame.shape[1])), interpolation=cv2.INTER_AREA); h, w = small.shape[:2]
    main = [int(palette['MAIN'][i:i + 2], 16) for i in (5, 3, 1)]
    mask = (np.abs(small.astype(np.int16) - np.int16(main)).max(axis=2) < 26).astype(np.uint8)
    _, _, blocks, _ = cv2.connectedComponentsWithStats(mask, connectivity=4)
    best = None
    for x, y, bw, bh, _ in blocks[1:]:
        if not (.15 * w < bw < .97 * w and .025 * h < bh < .4 * h): continue
        rows = [np.flatnonzero(mask[y + int((bh - 1) * k), x:x + bw]) for k in (.06, .94)]
        if any(len(r) < .55 * bw or len(r) < .95 * (r[-1] - r[0] + 1) for r in rows): continue
        if best is None or bw * bh > best[2] * best[3]: best = (x, y, bw, bh)
    if best is None: return {}
    x, y, bw, bh = best
    return {'box': ((x + bw / 2) / w, (y + bh / 2) / h, bw / w - .23 * bh / h, bh / h)}
AIM = {'plate_open': plate_in}
