"""What the shaders of a theme's transitions are written with: a sheet 360 wide, y down, 320 in the middle of the frame whatever
its height, so a point of the drawings in kit.js is the same point here. A theme adds its own tools and, for each transition,
`vec3 look(vec2 P, float k)`: the colour at a point of the sheet when the transition is `k` of the way through. `T` and `L` are
the top and the bottom edge of the frame; distances are in sheet units, negative inside.

    from transition_sheet import SHEET
    PIXEL['wipe'] = SHEET + 'vec3 look(vec2 P, float k) { return P.x < 360. * glide(k) ? B(P) : A(P); }'
"""
SHEET = '''
#define T (320. - half_h())
#define L (320. + half_h())
#define C vec2(180., 320.)
float half_h() { return 180. / ratio; }
float part(float a, float d) { return clamp((progress - a) / d, 0., 1.); }
float land(float x) { return 1. - pow(1. - x, 4.); }
float glide(float x) { return x < .5 ? 4. * x * x * x : 1. - pow(2. - 2. * x, 3.) / 2.; }
float even(float a, float d) { return glide(part(a, d)); }
float bounce(float x) { return x <= 0. ? 0. : x >= 1. ? 1. : 1. + 2.4 * pow(x - 1., 3.) + 1.4 * pow(x - 1., 2.); }
vec2 uv_of(vec2 P) { return vec2(P.x / 360., (P.y - 320.) * ratio / 360. + .5); }
vec3 A(vec2 P) { return getA(uv_of(P)); }
vec3 B(vec2 P) { return getB(uv_of(P)); }
bool on_sheet(vec2 P) { return abs(P.x - 180.) <= 180. && abs(P.y - 320.) <= half_h(); }
// How much of a pixel a shape covers, and the colour over what is there.
float cover(float d) { return clamp(.5 - d * resolution.x / 360., 0., 1.); }
vec3 ink(vec3 under, float d, vec3 colour) { return mix(under, colour, cover(d)); }
float box(vec2 p, vec2 corner, vec2 size) { vec2 q = abs(p - corner - size * .5) - size * .5; return length(max(q, 0.)) + min(max(q.x, q.y), 0.); }
float seg(vec2 p, vec2 a, vec2 b) { vec2 d = b - a; return length(p - a - d * clamp(dot(p - a, d) / max(dot(d, d), 1e-6), 0., 1.)); }
// Where a point of the frame lies on a picture that is scaled round the middle of the frame, turned and moved.
vec2 undo(vec2 P, vec2 moved, float scale) { return C + (P - C - moved) / scale; }
vec2 turned(vec2 p, float a) { return mat2(cos(a), -sin(a), sin(a), cos(a)) * p; }
float rnd(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float rough(float x) { float i = floor(x), f = fract(x); return mix(rnd(vec2(i, 3.)), rnd(vec2(i + 1., 3.)), f * f * (3. - 2. * f)); }
vec3 look(vec2 P, float k);
vec3 transition(vec2 uv) {
  if (progress <= 0.) return getA(uv);
  if (progress >= 1.) return getB(uv);
  return look(vec2(uv.x * 360., (uv.y - .5) * 2. * half_h() + 320.), progress);
}
'''
# For the drawn themes: an edge of ink, a screen of dots, a jagged burst, and a picture turned into flat tones with ink lines.
DRAWN = SHEET + '''
vec3 thick(vec3 under, float d, float e, vec3 inside) { return ink(ink(under, d - e, DARK), d, inside); }
float dots(vec2 P, float pitch, float tone) { vec2 q = mat2(.7071, .7071, -.7071, .7071) * P / pitch; vec2 g = abs(fract(q) - .5); float r = sqrt(clamp(tone, 0., 1.)) * .74; return (length(g) - r) * pitch; }
float burst(vec2 q, float r, float n, float turn) { float a = (atan(q.y, q.x) + turn) / (2. * PI) * n, i = floor(a), f = abs(fract(a) - .5) * 2.; float long_ = .86 + .22 * rnd(vec2(mod(i, n), 7.)); return (length(q) - r * mix(.72, long_, 1. - f)) * .75; }
float light(vec3 c) { return dot(c, vec3(.299, .587, .114)); }
vec3 mean(vec2 P, float r, bool next) { vec3 s = vec3(0.); for (int i = 0; i < 8; i++) { float a = float(i) * .7854; vec2 q = P + vec2(cos(a), sin(a)) * r; s += next ? B(q) : A(q); } return (s + (next ? B(P) : A(P))) / 9.; }
float pen(vec2 P, bool next) { float a = light(mean(P, .9, next)), b = light(mean(P, 2.6, next)); return clamp(1. + (a - b * .985) * 26., 0., 1.); }
vec3 drawn(vec2 P, bool next) { vec3 c = mean(P, 2.2, next); float l = light(c), s = l * 4. + .15, f = fract(s), q = (floor(s) + clamp((f - .5) * 7. + .5, 0., 1.) - .15) / 4.; return clamp((mix(q, l, .35) * 1.1 + .02 + (c - l) * 1.3), 0., 1.) * pen(P, next); }
vec3 printed(vec2 P, bool next) { float l = light(mean(P, 2.2, next)), t = l > .58 ? 0. : l < .22 ? 1. : cover(dots(P, 5., 1. - smoothstep(.16, .62, l))); return mix(LIGHT, DARK, max(t, 1. - pen(P, next))); }
'''
