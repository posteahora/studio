"""Nordic's transitions: twenty-four of its own. In the first twelve a hairline does it, in the other twelve a window does.
Each stands between two different pictures and lasts about a second. No picture is cut across a face: what parts, parts
below the chin or over the whole height. Pure functions of the two frames and progress."""
# Colours for the shared transitions (first row) and this theme's own names.
PALETTE = {
    'BG': '#1D2022', 'EDGE': '#EFF1F1', 'ACCENT': '#1D2022', 'HEAT': '#C3CDD1', 'HOT': '#FFFFFF', 'BACK': '#C3CDD1', 'GRID': '#000000', 'EDGE_MIX': 1, 'VIGNETTE': .1,
    'PAPER': '#EFF1F1', 'INK': '#1D2022', 'DARK': '#1D2022',
}
# The same names in the video's own colour set (theme.json "palettes"); the values above are the first one's.
PALETTE_ROLES = {'BG': 'dark', 'EDGE': 'light', 'ACCENT': 'main', 'HEAT': 'second', 'BACK': 'second', 'PAPER': 'paper', 'INK': 'ink', 'DARK': 'dark'}

PIXEL, VERTEX = {}, {}

# Drawn on the theme's own sheet: 360 wide, y down, 320 in the middle of the frame whatever its height, so a point of the
# drawings in draw.js is the same point here. Each `look(P, k)` answers the colour at a point of the sheet, `T` and `B` are
# the top and the bottom edge of the frame, and distances are in sheet units, negative inside.
SHEET = '''
#define T (320. - half_h())
#define L (320. + half_h())
#define C vec2(180., 320.)
const float HAIR = 1.6;
float half_h() { return 180. / ratio; }
float part(float a, float d) { return clamp((progress - a) / d, 0., 1.); }
float land(float x) { return 1. - pow(1. - x, 4.); }
float glide(float x) { return x < .5 ? 4. * x * x * x : 1. - pow(2. - 2. * x, 3.) / 2.; }
float even(float a, float d) { return glide(part(a, d)); }
vec2 uv_of(vec2 P) { return vec2(P.x / 360., (P.y - 320.) * ratio / 360. + .5); }
vec3 A(vec2 P) { return getA(uv_of(P)); }
vec3 B(vec2 P) { return getB(uv_of(P)); }
bool on_sheet(vec2 P) { return abs(P.x - 180.) <= 180. && abs(P.y - 320.) <= half_h(); }
// How much of a pixel a shape covers, and the colour over what is there.
float cover(float d) { return clamp(.5 - d * resolution.x / 360., 0., 1.); }
vec3 ink(vec3 under, float d, vec3 colour) { return mix(under, colour, cover(d)); }
float box(vec2 p, vec2 corner, vec2 size) { vec2 q = abs(p - corner - size * .5) - size * .5; return length(max(q, 0.)) + min(max(q.x, q.y), 0.); }
float seg(vec2 p, vec2 a, vec2 b) { vec2 d = b - a; return length(p - a - d * clamp(dot(p - a, d) / max(dot(d, d), 1e-6), 0., 1.)); }
// A hairline from `x`, `width` long, at the height `y`; an upright one is `rule`.
vec3 line(vec3 under, vec2 P, float x, float y, float width, vec3 colour) { return width <= 0. ? under : ink(under, box(P, vec2(x, y - HAIR * .5), vec2(width, HAIR)), colour); }
vec3 rule(vec3 under, vec2 P, float x, float y, float high, vec3 colour) { return high <= 0. ? under : ink(under, box(P, vec2(x - HAIR * .5, y), vec2(HAIR, high)), colour); }
// The soft shadow of a sheet that lies at `corner`.
vec3 shadow(vec3 under, vec2 P, vec2 corner, vec2 size, float much) { return mix(under, vec3(.04, .05, .055), much * (1. - smoothstep(-14., 22., box(P, corner + vec2(0., 8.), size)))); }
// Where a point of the frame lies on a picture that is scaled round the middle of the frame and moved.
vec2 undo(vec2 P, vec2 moved, float scale) { return C + (P - C - moved) / scale; }
// Where a point of a window lies on the picture that fills it: as large as it needs to be, a little more of its top than of its foot.
vec2 fill(vec2 P, vec2 corner, vec2 size) { float z = max(size.x / 360., size.y / (2. * half_h())); vec2 whole = vec2(360., 2. * half_h()) * z; return vec2(0., T) + (P - corner + (whole - size) * vec2(.5, .35)) / z; }
vec3 look(vec2 P, float k);
vec3 transition(vec2 uv) {
  if (progress <= 0.) return getA(uv);
  if (progress >= 1.) return getB(uv);
  return look(vec2(uv.x * 360., (uv.y - .5) * 2. * half_h() + 320.), progress);
}
'''

# ---------------------------------------------------------------- the line
# A line is drawn under the chin and the picture opens along it.
PIXEL['open_on_line'] = SHEET + '''
uniform float cut;
vec3 look(vec2 P, float k) {
  float o = even(.3, .7), y = T + 2. * half_h() * cut, up = (y - T + 3.) * o, down = (L - y + 3.) * o, w = 360. * even(0., .35);
  vec3 col = P.y < y - up ? A(P + vec2(0., up)) : P.y > y + down ? A(P - vec2(0., down)) : B(P);
  col = line(col, P, 180. - w * .5, y - up, w, HOT);
  return o > 0. ? line(col, P, 0., y + down, 360., HOT) : col;
}
'''

# The line is a rail: what is above it runs one way, what is below the other.
PIXEL['rail'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float o = glide(k), y = mix(300., 232., o), in_ = 24. * (1. - sin(o * PI)), way = P.y < y ? 1. : -1., x = P.x + way * 360. * o;
  vec3 col = x >= 0. && x < 360. ? A(vec2(x, P.y)) : B(vec2(x - way * 360., P.y));
  return line(col, P, in_, y, 360. - in_, INK);
}
'''

# A hand turns half a circle and leaves the next picture behind it.
PIXEL['clock_hand'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float g = PI * glide(k); vec2 q = P - C, hand = vec2(cos(g), sin(g)); float a = mod(atan(q.y, q.x) + 2. * PI, PI);
  return ink(a < g ? B(P) : A(P), abs(q.x * hand.y - q.y * hand.x) - HAIR * .5, HOT);
}
'''

# Eight lines, and the next picture rises over each like a blind.
PIXEL['blinds'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float h = 2. * half_h() / 8., i = clamp(floor((P.y - T) / h), 0., 7.), foot = T + (i + 1.) * h, o = even(i * .055, .6);
  vec3 col = P.y > foot - h * o ? B(P) : A(P);
  return o < 1. ? line(col, P, 0., foot - h * o, 360. * land(part(i * .03, .25)), HOT) : col;
}
'''

# The line under the words stays where it is while the picture turns into a sheet round it; it is the first line of the next screen.
PIXEL['shared_line'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float d = even(0., .42), u = even(.36, .64), y = mix(432., 232., u), top = mix(432., T, u);
  vec3 col = P.y > top && P.y < 432. + (L - 432.) * d ? PAPER : A(P);
  if (P.y > y) col = mix(col, B(P - vec2(0., y - 232.)), step(P.y, 432. + (L - 432.) * d) * part(.5, .4)); else if (P.y > top) col = mix(col, B(P), part(.72, .28));
  return mix(col, line(col, P, 24., y, 336., d > .5 ? INK : HOT), 1. - part(.9, .1));
}
'''

# A line opens into a frame, the next picture is in it, and the frame goes out to the edges.
PIXEL['line_to_frame'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float l = even(0., .3), h = even(.25, .5), g = even(.6, .4), z = mix(.62, 1., g); vec2 size = vec2(360. * z * l, 2. * half_h() * z * h);
  float d = box(P, C - size * .5, size);
  vec3 col = h > 0. ? ink(A(P), d, B(undo(P, vec2(0.), z))) : A(P);
  return ink(col, abs(d) - HAIR * .5, HOT);
}
'''

# The next picture comes up as a floor of the same house: both move, the lower one faster, with a line between them.
PIXEL['next_floor'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float o = glide(k), H = 2. * half_h(), y = L - H * o;
  return line(P.y < y ? A(P + vec2(0., H * o * .45)) : B(P - vec2(0., (y - T) * .45)), P, 0., y, 360., HOT);
}
'''

# The picture is a sheet on two rings: its upper half turns over the line in the middle.
PIXEL['flip_sheet'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float p = glide(k), high = max(.001, abs(cos(p * PI))); bool top = p < .5;
  vec3 col = P.y < 320. ? B(P) * (1. - .4 * (1. - p)) : A(P) * (1. - .4 * p);
  vec2 q = vec2(P.x, 320. + (P.y - 320.) / high);
  if (top == (P.y < 320.) && on_sheet(q)) col = mix(top ? A(q) : B(q), DARK, .45 * (1. - high));
  return mix(col, line(col, P, 0., 320., 360., HOT), min(part(0., .12), 1. - part(.86, .14)));
}
'''

# A slanting line crosses the frame.
PIXEL['slant'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float lean = 170. * (P.y - 320.) / half_h(), x = mix(-180., 540., glide(k)) - lean, d = (P.x - x) * .88;
  return ink(d < 0. ? B(P) : A(P), abs(d) - HAIR * .6, HOT);
}
'''

# The last words are underlined, and the line opens up and down into the next picture.
PIXEL['underline_open'] = SHEET + '''
uniform float line_at;
vec3 look(vec2 P, float k) {
  float d = even(0., .34), o = even(.3, .7), y = T + 2. * half_h() * line_at; vec2 corner = vec2(mix(24., 0., o), mix(y - 3., T, o));
  return ink(A(P), box(P, corner, vec2(mix(312., 360., o) * d, mix(y + 3., L, o) - corner.y)), B(P));
}
'''

# Two lines cross and the picture parts into its four quarters.
PIXEL['cross'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float d = even(0., .36), o = even(.32, .68), H = half_h(); vec2 way = sign(P - C + 1e-4), q = P - way * vec2(180., H) * o * 1.02;
  vec3 col = (q.x - 180.) * way.x > 0. && (q.y - 320.) * way.y > 0. ? A(q) : B(P);
  return o > 0. ? col : rule(line(col, P, 180. - 180. * d, 320., 360. * d, HOT), P, 180., 320. - H * d, 2. * H * d, HOT);
}
'''

# A line goes up and pulls the picture out into threads; the next one comes up after it.
PIXEL['pull'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float u = even(0., .62), v = even(.36, .64), y = mix(L, T + .234 * 2. * half_h(), u), z = mix(L, T, v);
  vec3 col = P.y > z ? B(P - vec2(0., 60. * (1. - v))) : P.y > y ? A(vec2(P.x, y - .5)) : A(P);
  if (z > y) col = line(col, P, 0., y, 360., HOT);
  return v > 0. ? line(col, P, 0., z, 360., HOT) : col;
}
'''

# ---------------------------------------------------------------- the window
# The picture steps back to a window, the one beside it slides in, and that one comes up to us.
PIXEL['next_window'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float s = even(0., .4) - even(.6, .4), z = mix(1., .6, s), way = 360. * z + 24., m = even(.2, .6); vec2 a = undo(P, vec2(-m * way, 0.), z), b = undo(P, vec2((1. - m) * way, 0.), z);
  return on_sheet(a) ? A(a) : on_sheet(b) ? B(b) : PAPER;
}
'''

# A window opens in the lower right and grows over the frame.
PIXEL['window_grows'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float o = even(.28, .72), e = land(part(0., .4)), z = mix(.4, 1., o); vec2 at = vec2(mix(192., 0., o), mix(360., T, o)), q = vec2(0., T) + (P - at) / z;
  float hidden = .4 * 2. * half_h() * (1. - e) * (1. - o);
  return on_sheet(q) && P.y > at.y + hidden ? B(q) : mix(A(P), DARK, .25 * e * (1. - o));
}
'''

# Two pictures pass with a white margin between them, as in a book.
PIXEL['white_margin'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float o = glide(k), gap = 104., x = -(360. + gap) * o, b = 360. + gap + x;
  return P.x < 360. + x ? A(P - vec2(x * .55, 0.)) : P.x > b ? B(P - vec2(b * .55, 0.)) : PAPER;
}
'''

# The window of the theme's own page opens over the picture and unfolds to the whole frame.
PIXEL['unfold'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float e = even(0., .34), o = even(.3, .7); vec2 at = mix(vec2(104., T + 84.), vec2(0., T), o), size = mix(vec2(232., 300.), vec2(360., 2. * half_h()), o); float high = size.y * e;
  vec3 col = mix(A(P), PAPER, .8 * e);
  return high > .5 ? ink(col, box(P, at + vec2(0., (size.y - high) * .5), vec2(size.x, high)), B(fill(P, at, size))) : col;
}
'''

# Four shutters of different widths close, by turns from above and from below.
PIXEL['shutters'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float i = P.x < 104. ? 0. : P.x < 184. ? 1. : P.x < 264. ? 2. : 3., o = even(i * .1, .7), H = 2. * half_h(); bool up = mod(i, 2.) > .5;
  return (up ? P.y > L - H * o : P.y < T + H * o) ? B(P + vec2(0., (up ? -60. : 60.) * (1. - o))) : A(P);
}
'''

# The picture steps back into the page's window, a leaf is turned in it, and the next one comes up to us.
PIXEL['leaf_in_window'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float s = even(0., .4) - even(.6, .4), m = even(.28, .44); vec2 at = vec2(104. * s, T + 84. * s), size = mix(vec2(360., 2. * half_h()), vec2(232., 330.), s);
  if (box(P, at, size) > 0.) return PAPER;
  vec2 q = P + vec2(0., m * size.y); return q.y < at.y + size.y ? A(fill(q, at, size)) : B(fill(q - vec2(0., size.y), at, size));
}
'''

# The picture is one window of a wall of them; we go along it to another.
PIXEL['window_wall'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float s = even(0., .42) - even(.58, .42), z = mix(1., .42, s), m = even(.2, .6); vec2 room = vec2(388., 2. * half_h() + 28.), q = P - C; q = C + q / z + room * m;
  vec2 from = q - vec2(0., T), cell = floor(from / room), p = from - cell * room; bool a = cell == vec2(0.), b = cell == vec2(1.);
  if (p.x > 360. || p.y > room.y - 28.) return PAPER;
  p.y += T; vec3 col = a || (!b && mod(cell.x + cell.y, 2.) > .5) ? A(p) : B(p);
  return a || b ? col : mix(col, PAPER, .55);
}
'''

# A window opens in the middle and we fly into it.
PIXEL['fly_in'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float e = even(0., .34), p = even(.3, .7), z = .3 * pow(1. / .3, p), H = half_h(); vec2 size = vec2(360., 2. * H * (p > 0. ? 1. : e)) * z;
  vec3 col = A(undo(P, vec2(0.), z / .3)); vec2 q = undo(P, vec2(0.), z);
  return e > 0. ? ink(col, box(P, vec2(180. - size.x * .5, 320. - H * z), size), B(q)) : col;
}
'''

# We go through the round of a letter of the screen before into the next picture. `eye`: where that round is, shares of the frame.
PIXEL['through_letter'] = SHEET + '''
uniform vec2 eye;
vec3 look(vec2 P, float k) {
  float p = part(.12, .88), z = pow(48., p * p * (3. - 2. * p)), m = even(.12, .6); vec2 from = vec2(360. * eye.x, T + 2. * half_h() * eye.y), at = mix(from, C, m), q = P - at;
  vec3 col = z < 40. ? A(clamp(from + q / z, vec2(0., T), vec2(360., L))) : B(P); float d = (length(q / vec2(10., 13.)) - z) * 10.;
  return mix(col, ink(col, d, B(P)), land(part(0., .2)));
}
'''

# The picture turns out to be a sheet that lies on the next one; it is lifted off.
PIXEL['lift_sheet'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float s = even(0., .4), u = part(.34, .66), v = u * u * (3. - 2. * u), z = mix(1., .8, s), b = mix(.9, 1., even(.3, .7)), H = half_h(); vec2 moved = vec2(0., -(2. * H + 60.) * v), q = undo(P, vec2(0.), b);
  vec3 col = mix(on_sheet(q) ? B(q) : PAPER, DARK, .28 * (1. - v)); vec2 size = vec2(360., 2. * H) * z, at = C + moved - size * .5;
  return ink(shadow(col, P, at, size, .4 * s), box(P, at, size), A(undo(P, moved, z)));
}
'''

# The next screen comes in by halves: it takes the lower one first, waits a moment, then the rest.
PIXEL['by_halves'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float a = even(0., .42), b = even(.56, .44), S = half_h() / 320., y = L - (308. * a + 332. * b) * S, gap = 24. * a;
  if (P.y < y - gap) return A(P + vec2(0., (120. * a + 332. * b) * S));
  vec3 col = P.y > y ? B(P - vec2(0., (y - T) - 100. * S * a * (1. - b))) : PAPER;
  return mix(col, line(col, P, 0., y, 360., INK), 1. - b);
}
'''

# Four windows, one inside another, open from the smallest on; each shows the same next picture a little nearer.
PIXEL['nested_windows'] = SHEET + '''
vec3 look(vec2 P, float k) {
  vec3 col = A(P); float near = glide(k), edge = 1. - part(.75, .25);
  for (int j = 0; j < 4; j++) {
    float z = (1. - .26 * float(j)) * even(float(3 - j) * .13, .61); if (z <= 0.) continue;
    vec2 size = vec2(360., 2. * half_h()) * z; float d = box(P, C - size * .5, size);
    col = ink(col, d, B(undo(P, vec2(0.), mix(1.15 + .38 * float(j), 1., near)))); col = mix(col, ink(col, abs(d) - HAIR * .5, HOT), edge);
  }
  return col;
}
'''

# Shares of the frame: where the picture opens (the pipeline puts it under the chin), where the last line of words stands, and
# the round of the letter we go through.
PARAMS = {'open_on_line': {'cut': .69}, 'underline_open': {'line_at': .8}, 'through_letter': {'eye': (.5, .5)}}
