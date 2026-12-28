"""Game's transitions: twenty-four of its own, five or so for each of its looks. Each stands between two different pictures.
No picture is cut across a face into strips: a picture moves whole, is covered whole, or comes back in small squares.
Pure functions of the two frames and progress."""
# Colours for the shared transitions (first row) and this theme's own names.
PALETTE = {
    'BG': '#17182F', 'EDGE': '#FFC42E', 'ACCENT': '#4DB8FF', 'HEAT': '#FFC42E', 'HOT': '#FFFFFF', 'BACK': '#4DB8FF', 'GRID': '#17182F', 'EDGE_MIX': 1, 'VIGNETTE': 0,
    'SKY': '#4DB8FF', 'DARK': '#17182F', 'LIGHT': '#FFF4DA', 'GOLD': '#FFC42E', 'GRASS': '#4CC35A', 'EARTH': '#8A5A3A', 'WARM': '#FF7F32',
}
# The same names in the video's own colour set (theme.json "palettes"); the values above are the first one's.
PALETTE_ROLES = {'BG': 'dark', 'EDGE': 'second', 'ACCENT': 'main', 'HEAT': 'second', 'BACK': 'main', 'GRID': 'dark', 'SKY': 'main', 'DARK': 'dark', 'LIGHT': 'light', 'GOLD': 'second'}

PIXEL, VERTEX = {}, {}

# Drawn on the theme's own sheet: 360 wide, y down, 320 in the middle of the frame whatever its height, so a point of the
# drawings in kit.js is the same point here. Each `look(P, k)` answers the colour at a point of the sheet, `T` and `L` are
# the top and the bottom edge of the frame, and distances are in sheet units, negative inside.
SHEET = '''
#define T (320. - half_h())
#define L (320. + half_h())
#define C vec2(180., 320.)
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
// Where a point of the frame lies on a picture that is scaled round the middle of the frame and moved.
vec2 undo(vec2 P, vec2 moved, float scale) { return C + (P - C - moved) / scale; }
// Things of the games: colours beside the four of the set, past the mark and back, steps as on an old machine.
vec3 deep(vec3 c) { return c * .72; }
vec3 pale(vec3 c) { return mix(c, vec3(1.), .45); }
vec3 night() { return mix(DARK, SKY, .18); }
float bounce(float x) { return x <= 0. ? 0. : x >= 1. ? 1. : 1. + 2.4 * pow(x - 1., 3.) + 1.4 * pow(x - 1., 2.); }
float steps(float x, float n) { return floor(x * n + .001) / n; }
float rnd(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec2 tile(vec2 P, float u) { return floor((P - vec2(0., T)) / u); }
// A shape with the thick dark edge of the games.
vec3 thick(vec3 under, float d, float e, vec3 inside) { return ink(ink(under, d - e, DARK), d, inside); }
vec3 look(vec2 P, float k);
vec3 transition(vec2 uv) {
  if (progress <= 0.) return getA(uv);
  if (progress >= 1.) return getB(uv);
  return look(vec2(uv.x * 360., (uv.y - .5) * 2. * half_h() + 320.), progress);
}
'''

# ---------------------------------------------------------------- platformer

# The camera goes up through a floor of grass and earth to the next level.
PIXEL['next_floor_up'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float g = 96., H = 2. * half_h(), y = (H + g) * glide(k), foot = T + y - g;
  if (P.y > foot + g) return A(P - vec2(0., y));
  if (P.y < foot) return B(P + vec2(0., H - (y - g)));
  vec2 q = vec2(P.x, P.y - foot); vec2 c = floor(q / 6.);
  if (q.y < 5. || q.y > g - 5.) return DARK;
  float fringe = 24. + 6. * floor(rnd(vec2(c.x, 1.)) * 3.);
  if (q.y < 11.) return pale(GRASS); if (q.y < fringe) return GRASS;
  return rnd(floor(q / 12.)) > .86 ? deep(EARTH) : EARTH;
}
'''

# Bricks of the next picture jump into their places, row after row from the ground.
PIXEL['bricks_up'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float u = 45.; vec2 c = tile(P, u); float rows = ceil(2. * half_h() / u), wait = (rows - 1. - c.y) / rows * .55 + rnd(c) * .12, o = part(wait, .3), z = bounce(o);
  vec2 mid = vec2(0., T) + (c + .5) * u, q = (P - mid) / max(z, .001) + mid;
  if (o <= 0.) return A(P); if (o >= 1.) return B(P);
  float d = box(q, mid - u * .5, vec2(u)); return mix(thick(A(P), d + 4., 4., mix(GOLD, B(q), smoothstep(.45, .9, o))), B(P), step(1., o));
}
'''

# A round hole closes on the head in steps, as at the end of a level, and opens on the next picture.
PIXEL['iris'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float u = 6.; vec2 q = (floor(P / u) + .5) * u; float r = k < .5 ? mix(480., 0., steps(glide(k * 2.), 26.)) : mix(0., 480., steps(glide(k * 2. - 1.), 26.));
  float d = length(q - vec2(180., k < .5 ? 250. : 320.)) - r; return d > 0. ? (d < 12. && r > 0. ? GOLD : DARK) : k < .5 ? A(P) : B(P);
}
'''

# The picture is a coin: it turns once on its edge and shows the other side.
PIXEL['coin_flip'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float a = PI * glide(k), c = abs(cos(a)), z = 1. - .3 * sin(k * PI); vec2 q = P - C; q.y /= z; float w = 180. * z * c, edge = 22. * sin(a) * z;
  vec3 col = mix(SKY, DARK, .25); float d = abs(q.x) - w - edge, dy = abs(q.y) - half_h();
  if (dy > 6. || d > 6.) return col; if (d > 0. || dy > 0.) return DARK;
  if (abs(q.x) > w) return mod(P.y, 18.) < 9. ? GOLD : deep(GOLD);
  vec2 s = C + vec2(q.x / max(c, .001) / z, q.y); return k < .5 ? A(s) : B(s);
}
'''

# The next picture jumps up from below, past its place and down onto it, and pushes the old one out.
PIXEL['jump_in'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float x = part(.06, .94), o = x < .62 ? pow(x / .62, 1.5) : 1. + .05 * sin((x - .62) / .38 * PI) * (1. - x) * 1.8, H = 2. * half_h(), y = L - H * o, d = part(.0, .5);
  if (P.y > y - 8. && P.y < y) return DARK; if (P.y >= y) { vec2 q = P - vec2(0., y - T); return B(vec2(q.x, min(q.y, L - .5))); }
  return A(P + vec2(0., max(0., L - y) * .35 - 14. * sin(d * PI) * (1. - o)));
}
'''

# ---------------------------------------------------------------- quest

# The picture falls apart into larger and larger squares, and the next one comes together out of them.
PIXEL['squares'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float n = floor(min(k, 1. - k) * 2. * 6.99), u = n < 1. ? 1. : 4. * pow(1.72, n - 1.); if (n < 1.) return k < .5 ? A(P) : B(P);
  vec2 q = C + (floor((P - C) / u) + .5) * u; q = clamp(q, vec2(1., T + 1.), vec2(359., L - 1.)); return mix(A(q), B(q), smoothstep(.42, .58, k));
}
'''

# Dark squares wind in from the edge to the middle, and unwind on the next picture.
PIXEL['spiral'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float u = 60.; vec2 n = vec2(6., ceil(2. * half_h() / u)), c = tile(P, u); float ring = min(min(c.x, n.x - 1. - c.x), min(c.y, n.y - 1. - c.y)), before = 0.;
  for (float i = 0.; i < ring; i++) before += 2. * (n.x - 2. * i + n.y - 2. * i) - 4.;
  vec2 m = n - 2. * ring, e = c - ring; float at = e.y == 0. ? e.x : e.x == m.x - 1. ? m.x - 1. + e.y : e.y == m.y - 1. ? 2. * (m.x - 1.) + m.y - 1. - e.x : 2. * (m.x - 1.) + 2. * (m.y - 1.) - e.y;
  float o = (before + at) / (n.x * n.y); bool shut = k < .5 ? k * 2.04 > o : k * 2.04 - 1.04 < 1. - o; vec3 col = k < .5 ? A(P) : B(P);
  float near = k < .5 ? k * 2.04 - o : 1. - o - (k * 2.04 - 1.04); return shut ? (near < .035 ? GOLD : mod(c.x + c.y, 2.) < 1. ? DARK : night()) : col;
}
'''

# Two rolls of parchment part from the middle, and the next picture is written between them.
PIXEL['scroll_open'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float o = mix(-24., half_h() + 40., glide(k)), y = abs(P.y - 320.), r = 22. * land(part(0., .15));
  if (o < 0.) { r *= 1.; o = 0.; } float d = y - o - r; if (abs(d) > r) return d < 0. ? B(P) : A(P) * (1. - .35 * exp(-(d - r) / 14.));
  if (abs(d) > r - 4.) return DARK; if (P.x < 16. || P.x > 344.) return abs(P.x - 180.) < 168. ? DARK : deep(EARTH);
  float s = d / r; return LIGHT * (1. - .30 * s * s - .16 * s) * (mod(floor(P.x / 6.) * 7. + floor(P.y / 6.) * 3., 23.) < 1. ? .92 : 1.);
}
'''

# A wooden gate slams shut on the picture and opens on the next one.
PIXEL['gate_shut'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float o = k < .45 ? pow(part(0., .34), 2.) : 1. - glide(part(.52, .48)), shut = k < .45 ? o : o, x = abs(P.x - 180.), edge = 180. * (1. - shut), hit = part(.34, .14);
  vec2 q = P + vec2(0., sin(hit * 20.) * 5. * (1. - hit) * step(.001, hit)); vec3 col = k < .45 ? A(q) : B(P); if (shut <= 0. || x < edge) return col; float w = x - edge, y = P.y - T;
  if (w < 5.) return DARK; vec3 wood = mod(w, 45.) < 3. ? deep(EARTH) * .7 : EARTH * (rnd(vec2(floor(w / 45.), floor(y / 90.))) > .5 ? 1. : .92);
  float band = min(abs(y - 130.), abs(2. * half_h() - y - 130.)); if (band < 21.) wood = band > 16. ? DARK : mod(w, 45.) > 18. && mod(w, 45.) < 27. && band < 5. ? DARK : GOLD;
  float ring = length(vec2(w - 24., P.y - 330.)); if (ring < 17. && ring > 7.) wood = ring > 14. || ring < 10. ? DARK : GOLD; return wood;
}
'''

# The window of the dialogue opens in the middle, holds for a moment with its light frame and grows to the edges.
PIXEL['dialogue_box'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float a = steps(glide(part(0., .3)), 8.), g = steps(glide(part(.42, .58)), 18.); vec2 half_ = mix(vec2(118., 150.) * vec2(a, max(a, .06)), vec2(196., half_h() + 16.), g); if (a <= 0.) return A(P);
  vec2 e = abs(P - C) - half_; float notch = step(-9., e.x) * step(-9., e.y); if (max(e.x, e.y) > 0. || notch > .5) return A(P) * (1. - .35 * a * (1. - g));
  float d = max(e.x, e.y); if (step(-14., e.x) * step(-14., e.y) > .5) return DARK; return d > -5. ? DARK : d > -11. ? LIGHT : d > -15. ? DARK : B(C + (P - C) / mix(.72, 1., g));
}
'''

# ---------------------------------------------------------------- arcade

# The tube is switched off: the picture falls into a line and a dot, and the next one jumps up out of it.
PIXEL['tube_off'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float s = k < .5 ? k * 2. : 2. - k * 2., h = mix(half_h(), 2.5, glide(min(1., s / .62))), w = mix(180., 3., glide(clamp((s - .62) / .38, 0., 1.))); vec2 q = abs(P - C);
  float glow = exp(-max(q.x - w, 0.) / 12. - max(q.y - h, 0.) / 9.) * s; if (q.x > w || q.y > h) return mix(DARK * .4, pale(SKY), glow * .8);
  vec2 p = vec2(C.x + (P.x - C.x) * 180. / max(w, 1.) * 1., C.y + (P.y - C.y) * half_h() / h); return mix(k < .5 ? A(p) : B(p), HOT, smoothstep(.3, .75, s));
}
'''

# A bright beam goes down and draws the next picture behind it, row by row.
PIXEL['drawn_by_beam'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float u = 8., y = T - 20. + (2. * half_h() + 40.) * steps(k, 90.), d = P.y - y; if (d > 0.) return mix(A(P), pale(SKY), .8 * exp(-d / 7.));
  float fresh = exp(d / 60.); vec2 q = vec2(P.x, T + (floor((P.y - T) / u) + .5) * u); vec3 col = mix(B(P), B(q), fresh); col = mix(col, vec3(dot(col, vec3(.3, .59, .11))) * pale(SKY) * 1.25, fresh * .85); return d > -5. ? HOT : col * (1. - fresh * .3 * step(4., mod(P.y, 8.)));
}
'''

# Pieces of four squares fall into their places until the next picture is full.
PIXEL['falling_blocks'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float u = 45.; vec2 c = tile(P, u); float H = 2. * half_h(), rows = ceil(H / u); vec3 col = A(P);
  for (float i = 0.; i < 17.; i++) { float r = rows - 1. - i; if (r < 0.) break; float pair = floor(c.x / 2.), two = floor(i / 2.), wait = (two * 2. + mod(pair * 2. + two * 3., 4.) * .9) / (rows + 3.) * .74, o = part(wait, .24); if (o <= 0.) continue; float y = T + r * u - (rows - 2. * two + 1.) * u * (1. - steps(o, 11.)); vec2 q = P - vec2(c.x * u, y);
    if (q.y < 0. || q.y >= u) continue; if (o >= 1.) { col = B(P); continue; } vec3 f = mod(pair + floor(i / 2.), 4.) < 1. ? GOLD : mod(pair + floor(i / 2.), 4.) < 2. ? SKY : mod(pair + floor(i / 2.), 4.) < 3. ? WARM : GRASS;
    float d = max(abs(q.x - u * .5), abs(q.y - u * .5)) - u * .5; col = d > -4. ? DARK : d > -9. ? pale(f) : f; }
  return col;
}
'''

# A thick line of squares runs along the rows, as the snake does, and leaves the next picture behind it.
PIXEL['snake'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float u = 60.; vec2 c = tile(P, u); float rows = ceil(2. * half_h() / u), x = mod(c.y, 2.) < 1. ? c.x : 5. - c.x, at = c.y * 6. + x, head = k * (rows * 6. + 5.) - .5, d = head - at; if (d < 0.) return A(P); if (d > 5.) return B(P);
  vec2 q = abs(P - vec2(0., T) - (c + .5) * u) - u * .5; float e = max(q.x, q.y); vec3 f = d < 1. ? GOLD : mix(GRASS, deep(GRASS), mod(floor(d), 2.)); return e > -4. ? DARK : e > -9. ? pale(f) : f;
}
'''

# The channel is lost for a moment: grain of large squares, and the next picture is there.
PIXEL['static'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float s = smoothstep(0., .4, k) * (1. - smoothstep(.6, 1., k)), f = floor(k * 24.); vec2 c = floor(P / 6.); float n = rnd(c + f * 17.), hold = rnd(c * .37 + 5.);
  vec3 col = hold < smoothstep(.2, .8, k) ? B(P) : A(P), grain = n < .4 ? DARK : n < .72 ? night() * 1.6 : n < .9 ? SKY : n < .96 ? GOLD : HOT; return rnd(c + 91. + f) < s * 1.15 ? grain : col;
}
'''

# ---------------------------------------------------------------- mobile

# Three broad stripes of the set's colours run across the frame, and the next picture comes after them.
PIXEL['stripes'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float x = P.x + (P.y - 320.) * .32, w = 62., lead = mix(-150. , 540. + 3. * w, glide(k)), d = lead - x; if (d < 0.) return A(P); float i = floor(d / w); if (i > 2.) return B(P);
  float e = mod(d, w); vec3 f = i < 1. ? GOLD : i < 2. ? WARM : SKY; return e < 5. || (i == 2. && e > w - 5.) ? DARK : e < 13. ? pale(f) : f;
}
'''

# A tap: rings of colour run out from the point that is touched, and the next picture is in the last one.
PIXEL['tap'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float r = length(P - vec2(236., 430.)), a = 640. * glide(part(0., .7)), b = 640. * glide(part(.1, .74)), c = 640. * glide(part(.2, .8)); vec3 col = A(P);
  if (a > 0.) col = thick(col, r - a, 6., GOLD); if (b > 0.) col = thick(col, r - b, 6., SKY); return c > 0. ? thick(col, r - c, 6., B(P)) : col;
}
'''

# A star turns, grows and opens on the next picture.
PIXEL['star_open'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float o = pow(part(.04, .96), 1.9), s = 900. * o, a = -PI / 2. + (1. - o) * 1.3; vec2 q = P - C; float an = mod(atan(q.y, q.x) - a, 2. * PI / 5.) - PI / 5.; vec2 p = length(q) * vec2(cos(an), abs(sin(an)));
  float R1 = s, r1 = s * .55; vec2 tip = R1 * vec2(cos(PI / 5.), sin(PI / 5.)), in_ = vec2(r1, 0.), d = tip - in_; float side = ((p.x - in_.x) * d.y - (p.y - in_.y) * d.x) / max(length(d), .001);
  if (o <= 0.) return A(P); vec3 col = ink(A(P), side - 20., DARK); col = ink(col, side - 14., GOLD); col = ink(col, side - 4., DARK); return ink(col, side, B(P));
}
'''

# The picture becomes a card and goes to the back of the pack; the one behind it comes up.
PIXEL['next_card'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float s = even(0., .4) - even(.6, .4), z = mix(1., .7, s), m = glide(part(.18, .64)), r = 26. * min(1., s * 3.); vec2 H = vec2(180., half_h());
  vec2 a = undo(P, vec2(-250. * sin(m * PI), 12. * m), z * mix(1., .86, m)), b = undo(P, vec2(250. * sin(m * PI) * .8, -34. * (1. - m) * min(1., s * 2.)), z * mix(.86, 1., m)); bool front = m < .5;
  vec3 col = mix(SKY, pale(SKY), step(.5, fract(atan(P.y - 320., P.x - 180.) / (2. * PI) * 14.)) * .4); vec2 first = front ? b : a, second = front ? a : b;
  float d1 = box(first, C - H + r * .0, 2. * H), d2 = box(second, C - H, 2. * H); vec2 e1 = abs(first - C) - H + r, e2 = abs(second - C) - H + r; d1 = length(max(e1, 0.)) + min(max(e1.x, e1.y), 0.) - r; d2 = length(max(e2, 0.)) + min(max(e2.x, e2.y), 0.) - r;
  col = thick(col, d1, 7. * min(1., s * 4.), front ? B(first) : A(first)); return thick(col, d2, 7. * min(1., s * 4.), front ? A(second) : B(second));
}
'''

# Round tiles swell in a wave over the picture, burst, and the next one is under them.
PIXEL['match_three'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float u = 60.; vec2 c = tile(P, u), mid = vec2(0., T) + (c + .5) * u; float w = (c.x + c.y) / (5. + ceil(2. * half_h() / u)) * .5, a = part(w, .22), b = part(w + .28, .22), n = mod(c.x * 2. + c.y * 3., 4.); vec3 f = n < 1. ? GOLD : n < 2. ? SKY : n < 3. ? GRASS : WARM, col = b > 0. ? B(P) : A(P);
  if (a <= 0. || b >= 1.) return col; vec2 q = abs(P - mid); float size = b > 0. ? 1. - land(b) : bounce(a); vec2 e = q - 30. * size + 11. * size * (1. - min(1., a * a) * .6); float d = length(max(e, 0.)) + min(max(e.x, e.y), 0.) - 11. * size * (1. - min(1., a * a) * .6);
  col = a >= 1. && b <= 0. ? DARK : col; col = thick(col, d + 4., 4., f); return ink(col, length((P - mid + vec2(0., 11. * size)) / vec2(1., .5)) - 13. * size, pale(f));
}
'''

# ---------------------------------------------------------------- open world

# Dark bands with a bright edge close from above and below and open on the next picture.
PIXEL['mission_bands'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float o = k < .5 ? glide(part(0., .46)) : 1. - glide(part(.52, .48)), h = half_h() * o, d = min(P.y - T, L - P.y) - h; vec3 col = k < .5 ? A(C + (P - C) / mix(1., 1.12, o)) : B(C + (P - C) / mix(1., 1.12, o));
  return o > 0. && d < 0. ? (d > -7. ? GOLD : DARK) : col;
}
'''

# The picture goes up and away until it is a point on the map, the map runs on, and we come down at the next point.
PIXEL['fast_travel'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float out_ = glide(part(0., .42)), in_ = glide(part(.58, .42)), m = glide(part(.2, .6)), high = min(out_, 1. - in_); vec2 q = P + vec2(-210., 330.) * m * 1.4 + vec2(0., 0.); q = C + mat2(.98, .17, -.17, .98) * (q - C) * mix(.35, 1., high);
  vec2 g = abs(mod(q, vec2(96., 128.)) - vec2(48., 64.)); float road = min(g.x, g.y); vec2 cell = floor(q / vec2(96., 128.)); vec3 col = road < 7. ? mix(night(), SKY, .22) : rnd(cell) > .84 ? mix(DARK, GRASS, .4) : night();
  float way = abs((q.x - C.x) * .845 + (q.y - C.y) * .535); if (way < 5.) col = GOLD; else if (way < 9.) col = DARK; float z = k < .5 ? 1. - out_ : in_; if (z <= .02) return ink(ink(col, length(P - C) - 13., DARK), length(P - C) - 9., GOLD);
  vec2 s = C + (P - C) / z, H = vec2(180., half_h()); float d = box(P, C - H * z, 2. * H * z); return thick(col, d, 6. * (1. - z), k < .5 ? A(s) : B(s));
}
'''

# A dark slab with a bright edge cuts across on a slant and takes the picture with it.
PIXEL['slant_cut'] = SHEET + '''
vec3 look(vec2 P, float k) {
  float x = P.x - (320. - P.y) * .42, w = 170., lead = mix(-190., 560. + w, glide(k)), d = lead - x; if (d < 0.) return A(P - vec2(max(0., lead - 60.) * .12, 0.)); if (d > w) return B(P - vec2(40. * (1. - glide(k)), 0.) * -1.);
  return d < 9. || d > w - 9. ? GOLD : d < 15. || d > w - 15. ? DARK : night();
}
'''

# The mark of the goal opens: a diamond grows out of its point, with a ring that runs ahead of it.
PIXEL['waypoint'] = SHEET + '''
vec3 look(vec2 P, float k) {
  vec2 q = abs(P - C); float d = (q.x + q.y) * .7071, a = 620. * pow(part(.0, 1.), 2.2), r = 620. * pow(part(.0, .86), 1.5) + 10. * land(part(0., .1)); vec3 col = mix(A(P), A(P) * .72, part(0., .4)); col = ink(col, abs(d - r) - 2.5, GOLD);
  col = ink(col, d - a - 22. * land(part(0., .15)), DARK); col = ink(col, d - a - 16. * land(part(0., .15)), GOLD); col = ink(col, d - a - 5., DARK); return a > 1. ? ink(col, d - a, B(P)) : col;
}
'''
