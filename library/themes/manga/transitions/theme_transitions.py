"""Manga's transitions: twelve of its own. Each stands between two different pictures.
No picture is cut across a face into strips: a picture moves whole, is covered whole, or turns into a page.
Pure functions of the two frames and progress; the sheet they are drawn on is library/_shared/transition_sheet.py."""
from transition_sheet import DRAWN

# Colours for the shared transitions (first row) and this theme's own names.
PALETTE = {
    'BG': '#14131F', 'EDGE': '#FF3E86', 'ACCENT': '#FF3E86', 'HEAT': '#FF3E86', 'HOT': '#FFFFFF', 'BACK': '#14131F', 'GRID': '#14131F', 'EDGE_MIX': 1, 'VIGNETTE': 0,
    'MAIN': '#FF3E86', 'DARK': '#14131F', 'LIGHT': '#FFFFFF', 'SECOND': '#FFD02E',
}
# The same names in the video's own colour set (theme.json "palettes"); the values above are the first one's.
PALETTE_ROLES = {'BG': 'dark', 'EDGE': 'main', 'ACCENT': 'main', 'HEAT': 'main', 'BACK': 'dark', 'GRID': 'dark', 'MAIN': 'main', 'DARK': 'dark', 'LIGHT': 'light', 'SECOND': 'second'}

PIXEL, VERTEX = {}, {}

# The picture shoots off sideways in lines of speed, and the next one stops dead in its place.
PIXEL['speed_lines'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  float o = k < .5 ? pow(k * 2., 2.) : 1. - land(k * 2. - 1.), x = k < .5 ? -420. * o : 420. * o; vec3 s = vec3(0.); for (int i = 0; i < 12; i++) { vec2 q = P - vec2(x + (float(i) - 6.) * 14. * o, 0.); q.x = clamp(q.x, 1., 359.); s += k < .5 ? A(q) : B(q); } s /= 12.;
  float row = floor(P.y / 5.), n = rnd(vec2(row, floor(k * 14.))), m = smoothstep(.25, .9, o); s = mix(s, mix(DARK, LIGHT, step(.38, n)), m * step(.18, rnd(vec2(row, 4.)))); return n > .95 ? mix(s, MAIN, m) : s;
}
'''

# One stroke of light across the picture, and it opens into the next one.
PIXEL['slash'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  vec2 q = turned(P - C, -.95); float run = land(part(0., .3)), o = pow(part(.3, .7), 2.4), lens = 1. - pow(abs(q.x) / 520., 2.); if (q.x > -520. + 1040. * run) return A(P); float w = 5.5 * run * max(lens, 0.) + 640. * o * (.35 + .65 * max(lens, 0.)), d = abs(q.y) - w;
  vec3 col = ink(A(P), d - 7., DARK); col = ink(col, d, LIGHT); return o > 0. ? ink(ink(col, d + 5., DARK), d + 9., B(P)) : col;
}
'''

# A black shutter with a bright edge falls on a slant, holds for a breath and goes on down.
PIXEL['black_beat'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  float y = P.y - T + (P.x - 180.) * .42 + 76., H = 2. * half_h() + 170., on = H * glide(part(0., .46)), off = H * glide(part(.54, .46)); if (y > on) return y < on + 12. && on > 1. ? MAIN : A(P); if (y < off) return off - y < 12. ? MAIN : B(P); return DARK;
}
'''

# A screen of black dots thickens from below until the page is black, and thins out over the next picture.
PIXEL['screen'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  float w = (L - P.y) / (2. * half_h()), t = k < .5 ? clamp(k * 3.4 - w * .7, 0., 1.) : clamp(1. - ((k * 2. - 1.) * 1.7 - w * .7), 0., 1.); vec3 col = k < .5 ? A(P) : B(P); return t > .01 ? ink(col, dots(P, 17., t * 1.05), DARK) : col;
}
'''

# Lines of attention rush in from the edges to the middle and out again: what comes next matters.
PIXEL['attention'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  vec2 q = P - C; float r = length(q), a = (atan(q.y, q.x) + PI) / (2. * PI) * 86., i = floor(a), f = abs(fract(a) - .5) * 2., o = k < .5 ? glide(k * 2.) : 1. - glide(k * 2. - 1.), from = 430. - 470. * o + 90. * rnd(vec2(i, 2.)) * (1. - o * .6); vec3 col = k < .5 ? A(P) : B(P);
  col = mix(col, LIGHT, smoothstep(.55, .95, o)); float w = clamp((r - from) / 170., 0., 1.) * mix(.95, .5, smoothstep(.6, 1., o)); return w > 0. ? ink(col, (f - w) * r * .036, rnd(vec2(i, 5.)) > .93 ? MAIN : DARK) : col;
}
'''

# A slanted panel with a white gutter slides over the picture and becomes the whole page.
PIXEL['panel_over'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  float s = (320. - P.y) * .24, e = mix(520., -170., glide(k)), d = e + s - P.x; if (d > 26.) return A(P + vec2(70. * glide(k), 0.)); if (d > 20.) return DARK; if (d > 6.) return LIGHT; if (d > 0.) return DARK; return B(P - vec2((e + 170.) * .35, 0.));
}
'''

# The eye goes over the page the way a manga is read, from right to left.
PIXEL['right_to_left'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  float W = 384., x = P.x - W * glide(k); if (x > 0.) return x < 6. ? DARK : A(vec2(x, P.y)); if (x < -24.) return x > -30. ? DARK : B(vec2(x + W, P.y)); return LIGHT;
}
'''

# A cry: a jagged white burst jumps out and the next picture opens inside it.
PIXEL['cry_open'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  float a = 150. * bounce(part(0., .3)) + 900. * pow(part(.3, .62), 2.), b = 980. * pow(part(.36, .64), 1.9); vec2 q = P - C; vec3 col = a > 0. ? thick(A(P), burst(q, a, 19., .1), 6., LIGHT) : A(P); return b > 0. ? thick(col, burst(q, b, 19., .1), 5., B(P)) : col;
}
'''

# The filmed picture is printed as a page, the page changes, and the next one comes into colour.
PIXEL['through_page'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  float x = P.x + (P.y - 320.) * .24, W = 560., a = -100. + W * part(0., .36), b = -100. + W * part(.32, .36), c = -100. + W * part(.64, .36); vec3 col = x < a ? printed(P, false) : A(P); if (x < b) col = printed(P, true); if (x < c) col = B(P);
  float d = min(abs(x - a), min(abs(x - b), abs(x - c))); return ink(col, d - 2.6, DARK);
}
'''

# For one beat the picture is printed in ink on the colour of the set, then the next one stands there.
PIXEL['struck'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  bool next = k > .5; float z = next ? 1. + .10 * (1. - land(k * 2. - 1.)) : 1. + .10 * pow(k * 2., 2.); vec2 q = C + (P - C) / z; float l = light(printed(q, next)); vec3 back = mix(DARK, MAIN, smoothstep(light(DARK), light(LIGHT), l)); float o = k < .5 ? smoothstep(.24, .34, k) : 1. - smoothstep(.66, .76, k); return mix(next ? B(q) : A(q), back, o);
}
'''

# Three slabs, black, white and the colour, cross on a slant; the next picture follows them.
PIXEL['three_slabs'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  float x = P.x + (P.y - 320.) * .34, lead = mix(-130., 780., glide(k)), d = lead - x; if (d < 0.) return A(P); if (d < 92.) return DARK; if (d < 170.) return LIGHT; if (d < 176.) return DARK; if (d < 254.) return MAIN; return d < 261. ? DARK : B(P);
}
'''

# A narrow panel opens across the middle, holds as if someone looked up, and grows to the whole page.
PIXEL['narrow_panel'] = DRAWN + '''
vec3 look(vec2 P, float k) {
  float a = land(part(0., .34)), g = even(.4, .6), h = 78. * a + (half_h() + 60.) * g, s = (P.x - 180.) * .10 * (1. - g), d = abs(P.y - 320. + 40. * (1. - g) + s) - h; vec3 col = mix(A(P), A(P) * .55, a); if (a <= 0.) return A(P); col = ink(col, d - 16. * (1. - g), DARK); col = ink(col, d - 11. * (1. - g), LIGHT); return thick(col, d, 5. * (1. - g), B(P - vec2(0., -40. * (1. - g))));
}
'''
