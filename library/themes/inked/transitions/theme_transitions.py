"""Comic's transitions: eighteen of its own, six for each of its looks. Each stands between two different pictures.
No picture is cut across a face into strips: a picture moves whole, is covered whole, or turns into a drawing.
Pure functions of the two frames and progress; the sheet they are drawn on is library/_shared/transition_sheet.py."""
from transition_sheet import DRAWN

# Colours for the shared transitions (first row) and this theme's own names.
PALETTE = {
    'BG': '#14131F', 'EDGE': '#FFD02E', 'ACCENT': '#1FB5E8', 'HEAT': '#FFD02E', 'HOT': '#FFFFFF', 'BACK': '#1FB5E8', 'GRID': '#14131F', 'EDGE_MIX': 1, 'VIGNETTE': 0,
    'MAIN': '#1FB5E8', 'DARK': '#14131F', 'LIGHT': '#FBF3E2', 'SECOND': '#FFD02E',
}
# The same names in the video's own colour set (theme.json "palettes"); the values above are the first one's.
PALETTE_ROLES = {'BG': 'dark', 'EDGE': 'second', 'ACCENT': 'main', 'HEAT': 'second', 'BACK': 'main', 'GRID': 'dark', 'MAIN': 'main', 'DARK': 'dark', 'LIGHT': 'light', 'SECOND': 'second'}

PIXEL, VERTEX = {}, {}

# ---------------------------------------------------------------- cover

# A jagged burst opens from the middle, a band of the second colour first, the next picture in it.
PIXEL['burst_open'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  float a = 900. * pow(part(0., .82), 1.9), b = 900. * pow(part(.16, .84), 1.9); vec2 q = P - C; float t = .5 * (1. - land(k)); vec3 col = A(P);
  if (a > 0.) col = thick(col, burst(q, a, 15., t), 7., SECOND); return b > 0. ? thick(col, burst(q, b, 15., t + .1), 7., B(P)) : col;
}
'''

# Rays of the main colour grow out of the middle until they cover the picture, turn a little, and part on the next one.
PIXEL['rays'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  vec2 q = P - C; float o = k < .5 ? glide(k * 2.) : glide(2. - k * 2.), a = (atan(q.y, q.x) + k * .8) / (2. * PI) * 12., f = abs(fract(a) - .5), r = length(q);
  vec3 col = k < .5 ? A(P) : B(P); float w = o * .54, d = (f - w) * r * .52; if (o <= 0.) return col; if (d > 0.) return ink(col, d - 4. * min(1., o * 3.), DARK);
  return ink(MAIN, abs(f - .27) * r * .52 - r * .05, mix(MAIN, vec3(1.), .32));
}
'''

# A broad slab of two colours with ink edges slams across on a slant; the next picture is behind it.
PIXEL['slab'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  float x = P.x - (320. - P.y) * .30, lead = mix(-150., 760., glide(k)), d = lead - x; if (d < 0.) return A(P); if (d > 250.) return B(P);
  if (d < 7. || d > 243. || abs(d - 176.) < 3.5) return DARK; return d < 176. ? (dots(P, 11., .30 * smoothstep(176., 60., d)) < 0. ? mix(SECOND, vec3(1.), .45) : SECOND) : MAIN;
}
'''

# Printed dots grow over the picture from a corner until it is all one colour, and shrink away on the next one.
PIXEL['dots_grow'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  float w = (P.x / 360. + (P.y - T) / (2. * half_h())) * .5, t = k < .5 ? clamp((k * 2. * 1.7 - w * .7), 0., 1.) : clamp(1. - ((k * 2. - 1.) * 1.7 - w * .7), 0., 1.); vec3 col = k < .5 ? A(P) : B(P);
  float d = dots(P, 26., t * 1.05); col = ink(col, d - 2.5 * step(.02, t) * (1. - t), DARK); return t > .01 ? ink(col, d, MAIN) : col;
}
'''

# The next issue drops onto the stack: it falls from above, a little askew, bounces and fills the frame.
PIXEL['new_issue'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  float o = bounce(part(.0, .55)), g = even(.55, .45), z = mix(.84, 1.03, g), a = mix(-.07, 0., g) * step(.0001, k) - .10 * (1. - o); vec2 q = turned(P - C - vec2(0., -(half_h() * 2.3) * (1. - o)), -a) / z + C;
  vec3 col = A(P) * (1. - .45 * min(1., part(0., .5))); float e = 14. * (1. - g), d = box(q, vec2(0., T), vec2(360., 2. * half_h())); col = ink(col, box(P - vec2(9., 13.) * (1. - g), vec2(180. * (1. - z), 320. - half_h() * z - half_h() * 2.3 * (1. - o)), vec2(360., 2. * half_h()) * z) , DARK * .6);
  if (d > 1.) return col; return ink(ink(col, d, DARK), max(abs(q.x - 180.) - 180. + 5. * (1. - g), abs(q.y - 320.) - half_h() + 5. * (1. - g)), max(abs(q.x - 180.) - 180. + e, abs(q.y - 320.) - half_h() + e) < 0. ? B(q) : LIGHT);
}
'''

# The picture leaves up along a slant and the next one follows it from below, with a gutter of paper between them.
PIXEL['slant_push'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  float o = glide(k), H = 2. * half_h() + 190., s = (P.x - 180.) * .36, edge = L + 95. - H * o + s, d = P.y - edge; vec2 up = vec2(0., H * o);
  if (d < -26.) return A(P + up * .55); if (d > 26.) return B(P + vec2(0., -(H - H * o)) * .55); return abs(d) > 19. ? DARK : LIGHT;
}
'''

# ---------------------------------------------------------------- novel

# The page is turned from the corner; its back is blank paper.
PIXEL['turn_page'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  float reach = 360. + 2. * half_h() * .30 + 120.; vec2 n = normalize(vec2(1., .30)); float x = dot(P - vec2(0., T), n), fold = reach * (1. - glide(k)), r = 46., d = x - fold;
  if (d > 0.) return B(P) * (1. - .45 * exp(-d / 22.) * step(.001, k)); float a = asin(clamp((d + r) / r, 0., 1.)); 
  if (d > -r) { vec2 back = P + n * (r * (PI - a) - (d + r) + 0.); vec2 s = back; if (on_sheet(s)) { float shade = .74 + .26 * cos(a * 1.2); return LIGHT * shade; } vec2 f = P + n * (r * a - (d + r)); return on_sheet(f) ? A(f) * (.72 + .28 * cos(a)) : B(P) * .7; }
  vec2 b = P + n * (-2. * (d + r) + r * PI); if (on_sheet(b)) return LIGHT * (.90 + .10 * clamp(-(d + r) / 60., 0., 1.)); return A(P) * (1. - .25 * exp(-(-(d + r)) / 30.));
}
'''

# The eye goes over the gutter to the panel on the right.
PIXEL['over_gutter'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  float W = 360. + 40., x = P.x + W * glide(k); if (x < 360.) return x > 354. ? DARK : A(vec2(x, P.y)); if (x > W) return x < W + 6. ? DARK : B(vec2(x - W, P.y)); return LIGHT;
}
'''

# We step back from the panel, see the page with both of them, and step into the next one.
PIXEL['across_page'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  float z = 1. - .52 * sin(PI * glide(k)), m = even(.16, .68); vec2 H = vec2(180., half_h()), step_ = vec2(396., 150.), cam = C + step_ * m, q = cam + (P - C) / z; vec3 col = LIGHT; vec2 a = q - C, b = q - C - step_;
  float w = 9. * min(1., (1. - z) * 6.); 
  for (int i = 0; i < 4; i++) { vec2 o = i == 0 ? vec2(396., -(2. * H.y - 114.)) : i == 1 ? vec2(0., 2. * H.y + 36.) : i == 2 ? vec2(396., 2. * H.y + 186.) : vec2(-396., 40.); col = thick(col, box(q, C + o - H, 2. * H), w, i == 1 ? mix(LIGHT, MAIN, .85) : i == 2 ? mix(LIGHT, SECOND, .9) : mix(LIGHT, DARK, .16)); }
  col = thick(col, max(abs(a.x) - H.x, abs(a.y) - H.y), w, A(clamp(q, C - H, C + H))); return thick(col, max(abs(b.x) - H.x, abs(b.y) - H.y), w, B(clamp(q - step_, C - H, C + H)));
}
'''

# Ink runs down over the picture in broad drops, and drains away from the next one.
PIXEL['ink_spill'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  float n = rough(P.x / 46. + 2.) * 150. + rough(P.x / 19.) * 34., H = 2. * half_h() + 200.; if (k < .5) { float d = P.y - (T - 190. + H * glide(k * 2.) + n); return ink(A(P), d, DARK); }
  float d = P.y - (T - 190. + H * glide(k * 2. - 1.) + n); return ink(DARK, d, B(P));
}
'''

# The next page is laid on the old one from the side, paper edge and all, and pulled up to the eye.
PIXEL['page_laid'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  float o = land(part(0., .55)), g = even(.5, .5), z = mix(.86, 1., g), a = mix(.05, 0., g) + .16 * (1. - o); vec2 q = turned(P - C - vec2(470. * (1. - o), 40. * (1. - o)), -a) / z, H = vec2(180., half_h()); float e = 16. * (1. - g), d = max(abs(q.x) - H.x, abs(q.y) - H.y);
  vec3 col = A(P) * (1. - .35 * o); vec2 s = q - vec2(-10., 12.) * (1. - g); col = mix(col, DARK, .4 * (1. - smoothstep(-6., 16., max(abs(s.x) - H.x, abs(s.y) - H.y))) * (1. - g)); col = ink(col, d, LIGHT); float i = max(abs(q.x) - H.x, abs(q.y) - H.y) + e; col = ink(col, i - 4. * min(1., e), DARK); return i < 0. ? B(C + q) : col;
}
'''

# The narrator's box grows from the middle of the page to the edges: paper first, then the next picture on it.
PIXEL['box_opens'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  float a = land(part(0., .42)), g = even(.34, .66); vec2 h = mix(vec2(150. * a, 46.), vec2(200., half_h() + 20.), g); vec2 q = abs(P - C) - h; float d = max(q.x, q.y); vec3 col = A(P) * (1. - .3 * a * (1. - g)); if (a <= 0.) return A(P);
  col = thick(col, d, 6., LIGHT); float inner = d + mix(46., 0., pow(g, .6)); return g > 0. ? thick(col, inner, 4. * (1. - g), B(C + (P - C) / mix(.8, 1., g))) : col;
}
'''

# ---------------------------------------------------------------- half

# The filmed picture turns into its drawing, the drawing becomes the next one, and that comes to life.
PIXEL['through_drawing'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  float r = length((P - C) * vec2(1., .8)); float a = part(0., .34) * 520., b = part(.33, .34) * 520., c = part(.66, .34) * 520.;
  vec3 col = r < a ? drawn(P, false) : A(P); if (b > 0. && r < b) col = drawn(P, true); if (c > 0. && r < c) col = B(P);
  float e = b > 0. ? (c > 0. ? c : b) : a; return e > 0. && e < 515. ? ink(col, abs(r - e) - 2.6, DARK) : col;
}
'''

# A broad marker goes over the picture in four strokes to and fro; the next one is under its colour.
PIXEL['marker'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  float n = 5., h = 2. * half_h() / n, y = P.y - T + (P.x - 180.) * .10 + 18., i = floor(y / h), f = y / h - i; float x = mod(i, 2.) < 1. ? P.x : 360. - P.x; float ragged = rough(P.y / 5.) * 22.;
  float on = -40. + 460. * clamp((k * 1.9 - max(i, 0.) * .16) / .36, 0., 1.) + ragged - 22., off = -40. + 460. * clamp((k * 1.9 - .78 - max(i, 0.) * .10) / .5, 0., 1.) + ragged - 22.; if (x < off && off > -39.) return ink(B(P), abs(x - off) - 2., DARK);
  if (x > on || on <= -39.) return A(P); return on - x < 4. ? DARK : (f < .05 || f > .95) ? mix(MAIN, DARK, .22) : MAIN;
}
'''

# The picture is torn away from left to right: a ragged edge of white paper, the next one behind it.
PIXEL['torn_away'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  float n = rough(P.y / 24.) * 26. + rough(P.y / 7. + 9.) * 7., x = P.x + (P.y - 320.) * .16, e = mix(-130., 480., glide(k)), d = x - e - n; vec2 gone = vec2(-34. * glide(k), 0.);
  if (d > 0.) return A(P); float w = 24. + rough(P.y / 15. + 40.) * 16.; if (d > -w) return ink(LIGHT * (1. - .12 * smoothstep(-w, 0., d)), -d - 1.4, DARK); return B(P) * (1. - .4 * exp((d + w) / 12.));
}
'''

# A thick loop of the pen goes round the middle of the picture, and what is inside it is the next one.
PIXEL['pen_loop'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  vec2 q = P - C; float a = mod(atan(q.y, q.x) + 1.9, 2. * PI) / (2. * PI), t = land(part(0., .42)), o = pow(part(.36, .64), 2.), R = 112. + 620. * o, r = length(q * vec2(1., .86)) + 7. * sin(a * 12.6 + 1.) ; vec3 col = A(P); if (o > 0.) col = ink(col, r - R, B(P));
  float w = 1. + o * 1.5; if (a < t * 1.02) { col = ink(col, abs(r - R - 9. * a) - 8. * w, DARK); col = ink(col, abs(r - R - 9. * a) - 4.4 * w, SECOND); } return col;
}
'''

# Slanted strokes of ink thicken until they meet, and thin out over the next picture.
PIXEL['hatching'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  float x = (P.x + P.y * .8) * .78, u = 21., i = floor(x / u), f = abs(fract(x / u) - .5) * u, along = (P.y - P.x * .8) / 900. + .3, o = k < .5 ? k * 2. : 2. - k * 2.; float w = clamp(o * 1.75 - along * .5 - rnd(vec2(i, 1.)) * .22, 0., 1.) * (u * .5 + 1.); vec3 col = k < .5 ? A(P) : B(P);
  return w > .05 ? ink(col, f - w, DARK) : col;
}
'''

# A flash of lightning, drawn thick, falls across the picture and widens into the next one.
PIXEL['bolt'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  float y = (P.y - T) / (2. * half_h()), z = 180. + 70. * (abs(fract(y * 1.5 + .25) - .5) * 4. - 1.) * (y < .5 ? 1. : 1.) + (y - .5) * -60., fall = part(0., .3), w = 13. * land(fall) * (1. - .4 * part(.3, .1)) + 460. * pow(part(.34, .66), 2.); if (y > glide(fall) * 1.05) return A(P);
  float d = abs(P.x - z) * .84 - w; vec3 col = thick(A(P), d - 9., 6., SECOND); float o = part(.34, .1); return o > 0. ? thick(col, d + 13. * (1. - o), 5., B(P)) : col;
}
'''
