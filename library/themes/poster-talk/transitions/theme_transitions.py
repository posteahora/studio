"""Poster Talk's cuts: a whip pan, a hard zoom blur, a warm light leak and an RGB split. Original; soft_zoom-style
radial sampling as in the minimal theme. Pure functions of the two frames and progress."""
# Colours for the shared transitions (first row) and this theme's own names (from kit.js).
PALETTE = {
    'BG': '#0B0F18', 'EDGE': '#FFFFFF', 'ACCENT': '#F4231B', 'HEAT': '#EA6A3C', 'HOT': '#FFFFFF', 'BACK': '#0E0F12', 'GRID': '#000000', 'EDGE_MIX': 1, 'VIGNETTE': .25,
    'LEAK': '#FF9A3C', 'GOLD': '#FFC928',
}

HELPERS = '''
float glide(float x) { x = clamp(x, 0., 1.); return 1. - pow(1. - x, 3.); }
vec2 mirror(vec2 uv) { return 1. - abs(mod(uv, 2.) - 1.); }
'''
PIXEL, VERTEX = {}, {}

# The camera whips sideways: the outgoing shot slides out to the left as the next slides in from the right, both
# smeared along the move, hardest in the middle.
PIXEL['whip_pan'] = HELPERS + '''
vec3 transition(vec2 uv) {
  float p = progress, e = smoothstep(0., 1., p), env = bell(p);
  float blur = .22 * env * env + .002;
  float offset = hash(uv * resolution) - .5;
  vec3 col = vec3(0.);
  for (int i = 0; i < 28; i++) {
    float k = (float(i) + offset) / 27. - .5;
    float x = uv.x + e + k * blur;
    vec2 q = vec2(x, uv.y);
    col += x < 1. ? getA(mirror(q)) : getB(mirror(vec2(x - 1., uv.y)));
  }
  return col / 28.;
}
'''

# A hard push into the centre: the outgoing shot zooms in and streaks outwards, the next lands out of the same streaks.
PIXEL['zoom_blur'] = HELPERS + '''
vec3 transition(vec2 uv) {
  float p = progress, env = bell(p), m = smoothstep(.42, .58, p);
  float zoomA = 1. + 1.4 * p * p, zoomB = mix(1.5, 1., glide(p));
  vec2 c = vec2(.5, .42), toCentre = c - uv;
  float offset = hash(uv * resolution), total = 0.;
  vec3 col = vec3(0.);
  for (int i = 0; i < 26; i++) {
    float percent = (float(i) + offset) / 26., weight = 1. - .5 * percent;
    vec2 q = uv + toCentre * percent * env * .8 - c;
    col += mix(getA(mirror(q / zoomA + c)), getB(mirror(q / zoomB + c)), m) * weight; total += weight;
  }
  return col / total;
}
'''

# A warm light leak washes across from one corner (soft orange and gold blobs, added like light), the shots cross under it.
PIXEL['light_leak'] = HELPERS + '''
vec3 transition(vec2 uv) {
  float p = progress, env = bell(p), m = smoothstep(.35, .65, p);
  vec3 base = mix(getA(uv), getB(uv), m);
  vec2 d = uv - vec2(mix(-.2, 1.1, p), mix(.9, .2, p));
  d.y /= ratio;
  float blob = exp(-dot(d, d) * 5.) + .6 * exp(-dot(d - vec2(.25, -.1), d - vec2(.25, -.1)) * 9.);
  float n = vnoise(uv * 3. + p * 2.);
  vec3 leak = mix(LEAK, GOLD, n) * blob * env * 1.5;
  vec3 col = 1. - (1. - base) * (1. - clamp(leak, 0., 1.));
  return mix(col, vec3(1., .93, .82), pow(env, 3.) * .35);
}
'''

# A digital tear: rows jump sideways, the colour channels split, the next shot shows through block by block.
PIXEL['rgb_split'] = HELPERS + '''
vec3 transition(vec2 uv) {
  float p = progress, env = bell(p), tick = floor(p * 10.);
  float row = floor(uv.y * 28.), jump = (hash(vec2(row, tick)) - .5) * .18 * step(.6, hash(vec2(row + 7., tick))) * env;
  vec2 q = vec2(uv.x + jump, uv.y);
  vec2 block = floor(uv * vec2(10., 18.));
  float m = step(hash(block + tick * 3.1) * .8 + .1, p);
  vec2 s = vec2(.018 * env, 0.);
  vec3 a = vec3(getA(q + s).r, getA(q).g, getA(q - s).b);
  vec3 b = vec3(getB(q + s).r, getB(q).g, getB(q - s).b);
  return mix(a, b, m);
}
'''
