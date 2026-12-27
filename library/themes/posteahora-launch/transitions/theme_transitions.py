"""PosteAhora's transitions: sixteen of its own, four for each look of the theme (conversation, bolt, large interface, cut
out), each made for one pair of pictures, and after them the four soft cuts the theme had before.
The soft cuts are adapted from the glass/fashion set (soft_zoom builds on the shared zoom_through; see
shader_transitions-NOTICES.md); the rest is original. Pure functions of the two frames and progress."""
# Colours for the shared transitions (first row) and this theme's own names.
PALETTE = {
    'BG': '#14161C', 'EDGE': '#F6F7F9', 'ACCENT': '#824CFF', 'HEAT': '#E6F75A', 'HOT': '#FFFFFF', 'BACK': '#2B2E38', 'GRID': '#000000', 'EDGE_MIX': 1, 'VIGNETTE': .2,
    'MAIN': '#824CFF', 'DARK': '#14161C', 'SECOND': '#E6F75A',
}
# The same names in the video's own colour set (theme.json "palettes"); the values above are the first one's.
PALETTE_ROLES = {'BG': 'dark', 'EDGE': 'light', 'ACCENT': 'main', 'HEAT': 'second', 'MAIN': 'main', 'DARK': 'dark', 'SECOND': 'second'}

HELPERS = '''
float glide(float x) { x = clamp(x, 0., 1.); return 1. - pow(1. - x, 3.); }
vec2 mirror(vec2 uv) { return 1. - abs(mod(uv, 2.) - 1.); }
vec3 vivid(vec3 c, float s) { float l = luma(c); return clamp(vec3(l) + (c - vec3(l)) * s, 0., 1.); }
'''
PIXEL, VERTEX = {}, {}

PIXEL['soft_zoom'] = HELPERS + '''
vec3 transition(vec2 uv) {
  float p = progress, e = ease(p), env = bell(p);
  float dissolve = ease((p - .3) / .4), zoomA = mix(1., 1.55, e * e), zoomB = mix(.7, 1., e * (2. - e));
  vec2 c = vec2(.5, .46), toCentre = c - uv;
  float offset = hash(uv * resolution), total = 0.;
  vec3 col = vec3(0.);
  for (int i = 0; i < 24; i++) {
    float percent = (float(i) + offset) / 24., weight = 4. * (percent - percent * percent);
    vec2 q = uv + toCentre * percent * env * .45 - c;
    col += mix(getA(mirror(q / zoomA + c)), getB(mirror(q / zoomB + c)), dissolve) * weight; total += weight;
  }
  return col / total;
}
'''

PIXEL['blur_dissolve'] = HELPERS + '''
vec3 transition(vec2 uv) {
  float p = progress, env = bell(p), m = ease((p - .3) / .4), radius = .055 * env * env;
  float turn = hash(uv * resolution) * 2. * PI;
  vec2 centre = .5 + (uv - .5) / (1. + .04 * env);
  vec3 col = vec3(0.);
  for (int i = 0; i < 24; i++) {
    float angle = float(i) * 2.39996 + turn, r = sqrt((float(i) + .5) / 24.) * radius;
    vec2 q = centre + vec2(cos(angle), sin(angle) * ratio) * r;
    col += mix(getA(q), getB(q), m);
  }
  return col / 24. * (1. - .12 * env);
}
'''

PIXEL['white_dip'] = HELPERS + '''
vec3 transition(vec2 uv) {
  float p = progress, env = bell(p), m = ease((p - .38) / .24), radius = .022 * env;
  float turn = hash(uv * resolution) * 2. * PI;
  vec3 col = vec3(0.);
  for (int i = 0; i < 12; i++) {
    float angle = float(i) * 2.39996 + turn, r = sqrt((float(i) + .5) / 12.) * radius;
    vec2 q = uv + vec2(cos(angle), sin(angle) * ratio) * r;
    col += mix(getA(q), getB(q), m);
  }
  col /= 12.;
  col = 1. - (1. - col) * (1. - smoothstep(.45, 1., luma(col)) * env * .7);
  return mix(col, vec3(1.), pow(env, 1.6) * .86);
}
'''

PIXEL['punch_zoom'] = HELPERS + '''
vec3 transition(vec2 uv) {
  float p = progress, env = bell(p), m = ease((p - .32) / .18);
  float zoomA = 1. + 1.1 * p * p, zoomB = mix(1.24, 1., glide(p));
  vec2 c = vec2(.5, .46), toCentre = c - uv;
  float offset = hash(uv * resolution), total = 0.;
  vec3 col = vec3(0.);
  for (int i = 0; i < 20; i++) {
    float percent = (float(i) + offset) / 20., weight = 1. - .6 * percent;
    vec2 q = uv + toCentre * percent * env * .6 - c;
    col += mix(getA(mirror(q / zoomA + c)), getB(mirror(q / zoomB + c)), m) * weight; total += weight;
  }
  return col / total;
}
'''

# ---------------------------------------------------------------- the four looks
# Drawn on the theme's own sheet: 360 wide, y down, 320 in the middle of the frame whatever its height, so a point of the
# drawings in draw.js and film.js is the same point here. Each `look(P, k)` answers the colour at a point of the sheet;
# distances are in sheet units, negative inside.
SHEET = '''
float half_h() { return 180. / ratio; }
float part(float a, float d) { return clamp((progress - a) / d, 0., 1.); }
float land(float x) { return 1. - pow(1. - x, 3.); }
float snap(float x) { return 1. - pow(1. - x, 5.); }
float leave(float x) { return x * x * x; }
float glide(float x) { return x < .5 ? 4. * x * x * x : 1. - pow(2. - 2. * x, 3.) / 2.; }
vec2 uv_of(vec2 P) { return vec2(P.x / 360., (P.y - 320.) * ratio / 360. + .5); }
vec3 A(vec2 P) { return getA(uv_of(P)); }
vec3 B(vec2 P) { return getB(uv_of(P)); }
bool on_sheet(vec2 P) { return abs(P.x - 180.) <= 180. && abs(P.y - 320.) <= half_h(); }
// How much of a pixel a shape covers, and the colour over what is there.
float cover(float d) { return clamp(.5 - d * resolution.x / 360., 0., 1.); }
vec3 ink(vec3 under, float d, vec3 colour) { return mix(under, colour, cover(d)); }
vec2 turn(vec2 v, float degrees) { float a = radians(degrees); return vec2(cos(a) * v.x - sin(a) * v.y, sin(a) * v.x + cos(a) * v.y); }
// Where a point of the frame lies on a picture that was moved, turned and scaled round the middle of the sheet.
vec2 undo(vec2 P, vec2 moved, float degrees, float scale) { return vec2(180., 320.) + turn(P - vec2(180., 320.) - moved, -degrees) / scale; }
float seg(vec2 p, vec2 a, vec2 b) { vec2 d = b - a; return length(p - a - d * clamp(dot(p - a, d) / dot(d, d), 0., 1.)); }
float box(vec2 p, vec2 middle, vec2 size, float r) { vec2 q = abs(p - middle) - size * .5 + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
#define POLYGON(NAME, N) float NAME(vec2 p, vec2 v[N]) { float d = 1e9, s = 1.; for (int i = 0, j = N - 1; i < N; j = i, i++) { d = min(d, seg(p, v[i], v[j])); bvec3 c = bvec3(p.y >= v[i].y, p.y < v[j].y, (v[j].x - v[i].x) * (p.y - v[i].y) > (v[j].y - v[i].y) * (p.x - v[i].x)); if (all(c) || all(not(c))) s = -s; } return s * d; }
POLYGON(poly3, 3) POLYGON(poly5, 5) POLYGON(poly6, 6) POLYGON(poly7, 7) POLYGON(poly8, 8)
// The theme's speech bubble: a rounded block with its tail at the bottom left.
float bubble(vec2 p, vec2 at, vec2 size, float r) {
  float s = min(26., size.y * .34), b = at.y + size.y;
  vec2 tail[3] = vec2[3](vec2(at.x + r + s * 1.5, b - 2.), vec2(at.x + r * .16 + 3., b + s * .86), vec2(at.x + r * .3, b - r * .4));
  return min(box(p, at + size * .5, size, r), poly3(p, tail) - 2.);
}
// The arrow of a mouse, its point at `at`.
vec3 cursor(vec3 under, vec2 p, vec2 at, float size) {
  vec2 v[7] = vec2[7](vec2(0.), vec2(0., 29.), vec2(7.6, 22.), vec2(12.6, 33.5), vec2(18.6, 30.9), vec2(13.6, 19.8), vec2(23.6, 19.2));
  float d = poly7((p - at) / size, v) * size;
  return ink(ink(under, d - 1.3 * size, DARK), d + 1.3 * size, HOT);
}
// A photograph's white edge round the frame, `b` wide and three times that at the foot, over its flat shadow.
vec3 print_edge(vec3 under, vec2 q, vec2 shadow, float scale, float b, float shade) {
  vec2 size = vec2(360. + 2. * b, 2. * half_h() + 4. * b), middle = vec2(180., 320. + b);
  under = mix(under, DARK * .5, shade * cover(box(shadow, middle, size, 0.) * scale));
  return ink(under, box(q, middle, size, 0.) * scale, HOT);
}
vec3 look(vec2 P, float k);
vec3 transition(vec2 uv) {
  if (progress <= 0.) return getA(uv);
  if (progress >= 1.) return getB(uv);
  return look(vec2(uv.x * 360., (uv.y - .5) * 2. * half_h() + 320.), progress);
}
'''

# The person, then a full screen ------------------------------------------------
# Conversation: a bubble comes out of the speaker's mouth and is the next picture.
PIXEL['bubble_open'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float e = glide(k); vec2 size = mix(vec2(20., 16.), vec2(760., 1080.), e);
  float d = bubble(P, mix(vec2(200., 410.), vec2(-200., -190.), e), size, min(size.x, size.y) * .36);
  return ink(ink(A(P), d, B(P)), abs(d) - 5. * min(1., k * 12.), HOT);
}
'''

# Bolt: a jagged crack runs under the chin and the picture parts along it, the head leaving whole, upwards.
PIXEL['bolt_crack'] = SHEET + '''
uniform float cut;
float crack(vec2 q, float base, out bool above) {
  vec2 v[6] = vec2[6](vec2(0., 0.), vec2(138., -44.), vec2(120., -6.), vec2(256., -56.), vec2(238., -20.), vec2(360., -68.));
  vec2 p = q - vec2(0., base); float d = 1e9; above = true;
  vec2 up[8] = vec2[8](vec2(-900., -2000.), v[0] - vec2(900., 0.), v[0], v[1], v[2], v[3], v[4], vec2(1300., -400.));
  for (int i = 0; i < 5; i++) d = min(d, seg(p, v[i], v[i + 1]));
  above = poly8(p, up) < 0.;
  return d;
}
vec3 half_of(vec3 under, vec2 q, float base, bool wanted, float drawn, float width) {
  bool above; float d = crack(q, base, above);
  if (above == wanted && on_sheet(q)) under = A(q);
  return q.x < drawn * 380. && on_sheet(vec2(q.x, 320.)) ? ink(under, d - width * .5, HOT) : under;
}
vec3 look(vec2 P, float k) {
  float c = land(part(0., .3)), o = leave(part(.25, .75)) * 560., base = 320. + (cut - .5) * 2. * half_h() + 49., width = mix(5., 13., c);
  vec3 col = half_of(B(P), P - vec2(0., o * .7), base, false, c, width);
  return half_of(col, P + vec2(0., o * 1.05), base, true, c, width);
}
'''

# Large interface: the frame is a layer; it gets its selection border and the cursor drags it away.
PIXEL['layer_drag'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float z = mix(1., .52, land(part(0., .4))), o = leave(part(.42, .58)), H = half_h();
  vec2 q = undo(P, vec2(-430. * o, mix(0., -20., part(0., .4))), 0., z);
  vec3 col = on_sheet(q) ? A(q) : B(P);
  col = ink(col, (abs(box(q, vec2(180., 320.), vec2(360., 2. * H), 0.)) - 3.) * z, SECOND);
  for (int i = 0; i < 9; i++) if (i != 4) {
    float h = box(q, vec2(180. * float(i % 3), 320. + H * float(i / 3 - 1)), vec2(18.), 0.) * z;
    col = ink(ink(col, h, SECOND), h + 3., HOT);
  }
  return cursor(col, P, vec2(180. + 180. * z - 8. - 430. * o, 320. + H * z - 26.), 2.2);
}
'''

# Cut out: the shot turns out to be a photograph, tilts and drops off the table.
PIXEL['photo_drop'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float e = snap(part(0., .4)), f = leave(part(.4, .6)), z = mix(1., .7, e), r = mix(0., -7., e) - 22. * f;
  vec2 moved = vec2(-120., 80. + 2. * half_h()) * f, q = undo(P, moved, r, z);
  vec3 col = print_edge(B(P), q, undo(P, moved + vec2(6., 12.), r, z), z, 18., .3 * min(1., k * 8.));
  return on_sheet(q) ? A(q) : col;
}
'''

# One full screen, then another ---------------------------------------------------
# Conversation: the next screen comes in from below as the next message of a chat.
PIXEL['next_reply'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float o = glide(k), r = bell(k), z = 1. - .16 * r, H = 2. * half_h(), way = (H + 20.) * z;
  vec2 a = undo(P, vec2(0., -way * o), 0., z), b = undo(P, vec2(0., way * (1. - o)), 0., z), size = vec2(360., H);
  vec3 col = ink(DARK, box(a, vec2(180., 320.), size, 86. * r) * z, A(a));
  return ink(col, box(b, vec2(180., 320.), size, 86. * r) * z, B(b));
}
'''

# Bolt: a toothed edge with a bright band crosses the frame.
PIXEL['bolt_edge'] = SHEET + '''
float right_of(vec2 p) {
  vec2 v[8] = vec2[8](vec2(40., -900.), vec2(40., -10.), vec2(-12., 190.), vec2(34., 176.), vec2(-24., 392.), vec2(24., 376.), vec2(-46., 660.), vec2(4000., 660.));
  if (p.y > 640.) p.y = 640.;
  return poly8(p, v);
}
vec3 look(vec2 P, float k) {
  float e = glide(k), x = mix(430., -70., e), d = right_of(P - vec2(x, 0.));
  float band = right_of(P - vec2(x + mix(26., 64., bell(k)), 0.));
  vec3 col = ink(A(P + vec2(90. * e, 0.)), d, SECOND);
  return ink(col, band, B(P + vec2(-40. * (1. - e), 0.)));
}
'''

# Large interface: the shots are clips on a track, and the track moves on by one under the playhead.
PIXEL['next_clip'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float z = mix(1., .62, land(part(0., .35)) - glide(part(.65, .35))), o = glide(part(.2, .6)) * 384., h = bell(k), H = 2. * half_h();
  vec2 a = vec2(180., 320.) + (P - vec2(180., 320.)) / z + vec2(o, 0.), b = a - vec2(384., 0.), size = vec2(360., H);
  vec3 col = ink(DARK, box(a, vec2(180., 320.), size, 34. * h) * z, A(a));
  col = ink(col, box(b, vec2(180., 320.), size, 34. * h) * z, B(b));
  float top = 320. - H * .35;
  vec2 head[5] = vec2[5](vec2(160., top - 18.), vec2(200., top - 18.), vec2(200., top + 2.), vec2(180., top + 20.), vec2(160., top + 2.));
  float play = min(box(P, vec2(180., 320.), vec2(6., H * .7), 0.), poly5(P, head));
  return mix(col, SECOND, cover(play) * min(1., h * 3.));
}
'''

# Cut out: the sheet is torn off from the top; the next one lies under it.
PIXEL['sheet_tear'] = SHEET + '''
float rag(float x, float o) {
  float i = floor((x + 20.) / 15.4), f = fract((x + 20.) / 15.4), H = half_h();
  float slope = mix(mix(260. - H, 440. + H, o), mix(200. - H, 340. + H, o), (x + 20.) / 400.);
  return slope + (mix(hash(vec2(i, 7.)), hash(vec2(i + 1., 7.)), f) - .5) * 19.;
}
vec3 look(vec2 P, float k) {
  float o = glide(part(0., .8)), fall = leave(part(.1, .9));
  vec2 q = turn(P - vec2(-30., 150.) * fall, 5. * fall);
  float d = (rag(q.x, o) - q.y) * .8;
  vec3 col = on_sheet(q) ? ink(B(P), d, A(q)) : B(P);
  return on_sheet(vec2(q.x, 320.)) && q.y < 320. + half_h() ? ink(col, abs(d) - 6.5, HOT) : col;
}
'''

# A full screen, then the person --------------------------------------------------
# Conversation: the screen folds up into a small bubble by the speaker and is gone.
PIXEL['bubble_fold'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float e = glide(part(0., .75)), g = 1. - leave(part(.78, .22)), H = 2. * half_h();
  vec2 size = mix(vec2(372., H + 24.), vec2(118., 186.), e) * g, at = vec2(mix(-6., 46., e), mix(332. + H * .5, 560., e) - size.y), middle = at + size * .5;
  if (size.x < 4.) return B(P);
  float d = bubble(P, at, size, max(.1, mix(.02, .24, e) * min(size.x, size.y))), z = max(size.x / 354., size.y / (H - 6.));
  vec3 col = ink(B(P), d, A(vec2(180., 320.) + (P - middle) / z));
  return ink(col, abs(d) - 4.5 * min(1., e * 3.) * g, HOT);
}
'''

# Bolt: the brand's bolt opens as a window with the person in it.
PIXEL['bolt_window'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float h = mix(0., 5.6 * max(half_h(), 320.) * 2., leave(k) * .96 + .04 * k), z = mix(1.12, 1., land(k));
  vec2 q = turn(P - mix(vec2(180., 300.), vec2(150., 330.), k), 8.) / h * 378.;
  vec2 v[6] = vec2[6](vec2(-136.7, 34.5), vec2(71.4, -189.3), vec2(13.9, -34.9), vec2(137., -34.9), vec2(-70.2, 188.9), vec2(-13.6, 34.5));
  float d = poly6(q, v) * h / 378.;
  vec3 col = ink(A(P), d, B(vec2(180., 250.) + (P - vec2(180., 250.)) / z));
  return ink(col, abs(d) - mix(4., 20., k) * min(1., k * 12.), SECOND);
}
'''

# Large interface: the cursor pulls a curtain with a round handle down over the screen.
PIXEL['curtain_pull'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float y = mix(286. - half_h(), 364. + half_h(), glide(k));
  vec3 col = ink(A(P), P.y - y, B(P));
  col = ink(col, abs(P.y - y) - 4., HOT);
  vec2 q = P - vec2(250., y); vec2 m = vec2(q.x, abs(q.y));
  col = ink(col, length(q) - 30., HOT);
  col = ink(col, min(seg(m, vec2(-11., 7.), vec2(0., 17.)), seg(m, vec2(0., 17.), vec2(11., 7.))) - 3., MAIN);
  return cursor(col, P, vec2(262., y + 6.), 2.);
}
'''

# Cut out: scissors cross the screen, and the two halves fall apart.
PIXEL['scissors'] = SHEET + '''
vec3 blade(vec3 under, vec2 p, float open) {
  vec2 q = turn(p, -open), v[3] = vec2[3](vec2(-14., 0.), vec2(64., -5.), vec2(64., 5.)); float d = poly3(q, v), ring = abs(length(q - vec2(-26., open > 0. ? -14. : 14.)) - 14.);
  under = ink(ink(under, ring - 6.5, HOT), d - 2., HOT);
  return ink(ink(under, ring - 3.5, DARK), d + 2., DARK);
}
vec3 look(vec2 P, float k) {
  float x = mix(-70., 430., part(0., .5)), o = leave(part(.42, .58)), H = half_h(), open = abs(sin(k * 30.)) * 16. + 4.;
  vec2 up = turn(P - vec2(40., -200. - H) * o, -8. * o), down = turn(P - vec2(-30., 200. + H) * o, 7. * o);
  float cut_up = up.y - (334. - 16. * (up.x + 20.) / 400.), cut_down = down.y - (334. - 16. * (down.x + 20.) / 400.);
  vec3 col = B(P);
  if (on_sheet(down)) col = ink(col, -cut_down, A(down));
  if (on_sheet(up)) col = ink(col, cut_up, A(up));
  if (P.x < x + 20.) col = mix(col, HOT, cover(abs(P.y - (334. - 16. * (P.x + 20.) / 400.)) - 3.) * (1. - part(.42, .1)));
  vec2 p = turn(P - vec2(x, 334. - 16. * x / 360.), 2.5) / 1.25;
  return blade(blade(col, p, open), p, -open);
}
'''

# The person wide, then close, or back --------------------------------------------
# Conversation: the frame breathes in as a bubble and out as the next shot.
PIXEL['bubble_breath'] = SHEET + '''
vec3 look(vec2 P, float k) {
  bool b = k >= .45; float e = b ? 1. - snap(part(.45, .55)) : land(part(0., .45)), z = 1. - .34 * e;
  vec2 size = vec2(360., 2. * half_h()) * z, at = vec2(180., 318. + 2. * (1. - e)) - size * .5, q = undo(P, vec2(0., -2. * e), 0., z * 1.004);
  float d = bubble(P, at, size, max(.1, 96. * e));
  return ink(ink(MAIN, d, b ? B(q) : A(q)), abs(d) - 5. * min(1., e * 4.), HOT);
}
'''

# Bolt: a cut on a beat, hidden by a bolt that strikes across the frame.
PIXEL['bolt_strike'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float e = glide(k), x = mix(-420., 780., e), z = e > .5 ? mix(1.1, 1., land(part(.5, .5))) : 1. + .08 * k, s = max(1., half_h() / 320.);
  vec2 c = vec2(180., 260.), q = c + (P - c) / z, p = (P - vec2(x, 320.)) / s + vec2(0., 320.);
  vec2 body[8] = vec2[8](vec2(-330., -30.), vec2(250., -30.), vec2(120., 250.), vec2(230., 236.), vec2(60., 680.), vec2(-470., 680.), vec2(-330., 400.), vec2(-440., 414.));
  vec2 rim[8] = vec2[8](vec2(250., -30.), vec2(306., -30.), vec2(186., 230.), vec2(290., 218.), vec2(112., 680.), vec2(60., 680.), vec2(230., 236.), vec2(120., 250.));
  return ink(ink(e > .5 ? B(q) : A(q), poly8(p, rim) * s, SECOND), poly8(p, body) * s, MAIN);
}
'''

# Large interface: a crop frame closes on the face, and what it holds grows to the whole frame.
PIXEL['crop_in'] = SHEET + '''
uniform vec2 face; uniform float zoom;
vec3 look(vec2 P, float k) {
  float c = glide(part(0., .42)), g = glide(part(.5, .5)), H = 2. * half_h();
  vec2 whole = vec2(360., H), middle = vec2(180., 320.), room = (whole - whole / zoom) * .5;
  vec2 to = middle + clamp((face - .5) * whole, -room, room);
  vec2 q = to * g + (P - middle * g) / mix(1., zoom, g);                              // where the point is on the first shot
  if (g > 0.) q = to + (P - mix(to, middle, g)) / mix(1., zoom, g);
  vec2 size = mix(whole, whole / zoom, c), at = mix(middle, to, c);
  float s = mix(1., zoom, g), d = box(q, at, size, 0.) * s;
  vec3 col = A(q); col = mix(col, DARK, .62 * c * (1. - g) * (1. - cover(d)));
  if (g > 0.) col = ink(col, d, B(middle + (q - at) * zoom));                          // the next shot, as large as the crop
  vec2 m = size * .5 - abs(q - at);                                                    // the four corners
  float corner = min(box(m, vec2(20.8, 0.) / s, vec2(41.6, 9.) / s, 0.), box(m, vec2(0., 20.8) / s, vec2(9., 41.6) / s, 0.)) * s;
  col = mix(col, SECOND, cover(corner) * min(1., (1. - g) * 3.) * min(1., k * 12.));
  if (g < .5) { vec3 with = cursor(col, P, mix(to, middle, g) + (at - to + size * .5) * s - 6., 2.); col = mix(col, with, min(1., k * 12.) * (1. - part(.5, .2))); }
  return col;
}
'''

# Cut out: the next shot is a print, stuck over the one before.
PIXEL['print_on'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float e = snap(part(0., .62)), g = glide(part(.6, .4)), z = mix(.8, 1., g), r = mix(20., -4., e) * (1. - g);
  vec2 moved = mix(vec2(120., 80. + 2. * half_h()), vec2(0.), e), q = undo(P, moved, r, z);
  vec3 col = print_edge(A(P), q, undo(P, moved + vec2(6., 12.), r, z), z, 18., .3);
  return on_sheet(q) ? B(q) : col;
}
'''

# Where the crack runs, 0 at the top and 1 at the bottom (the pipeline puts it under the chin); where the face is in the
# shot that is cropped, shares of the frame, and how much closer the next one is.
PARAMS = {'bolt_crack': {'cut': .63}, 'crop_in': {'face': (.5, .45), 'zoom': 1.22}}
