"""Transitions made of screens, fog and glass, for the themes of light and dark (signal, gloss, midnight). They stand beside the plain ways
of calm_transitions.py and follow the same rules: a picture moves whole or is covered whole, things glide, and nothing shakes.

    from screen_transitions import tape_noise
    PIXEL['tape_ends'] = tape_noise()
"""
from calm_transitions import _look

# A slow cloud, from 0 to 1: three sizes of the same soft noise.
CLOUD = '''float soft2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(rnd(i), rnd(i + vec2(1., 0.)), f.x), mix(rnd(i + vec2(0., 1.)), rnd(i + vec2(1., 1.)), f.x), f.y); }
float cloud(vec2 p) { return soft2(p) * .56 + soft2(p * 2.1 + 7.) * .29 + soft2(p * 4.3 + 19.) * .15; }
'''


def tape_noise(dark='DARK', light='LIGHT', bands=5):
    """The tape of a camcorder runs out: bands of grey noise roll up over the picture, and the next recording stands behind them."""
    return _look(f'''float H = 2. * half_h(), u = (P.y - T) / H, cover = glide(part(0., .5)), open = glide(part(.5, .5)), n = rnd(floor(P / vec2(3., 2.)) + floor(k * 24.) * 3.7), row = floor(u * {bands * 2}. + .5);
  float at = rnd(vec2(row, 4.)) * .3 + (1. - u), a = step(at, cover * 1.32 - .01), b = step(at, open * 1.32 - .01); vec3 snow = mix({dark}, {light}, n * .5 + .08 + .10 * step(.82, fract(u * 7. - k * 2.)));
  return b > .5 ? B(P) : a > .5 ? snow : A(P);''')


def pixels(cells=12, tint=None, much=.35):
    """The picture falls apart into large even squares, and the next one gathers out of them."""
    colour = f'col = mix(col, {tint}, {much:.2f} * h);' if tint else ''
    return _look(f'''float h = sin(PI * k); float s = mix(3., 360. / {cells}., smoothstep(.0, .42, k) * (1. - smoothstep(.58, 1., k))); vec2 q = vec2(180., 320.) + (floor((P - vec2(180., 320.)) / s) + .5) * s; vec2 z = clamp(q, vec2(1., T + 1.), vec2(359., L - 1.));
  if (s < 3.5) z = P; float later = rnd(floor((P - vec2(180., 320.)) / s)) * .16; vec3 col = k < .42 + later ? A(z) : B(z); {colour} return col;''')


def through_fog(colour='LIGHT', much=.94):
    """Fog drifts in from both sides until nothing is seen, and the next picture comes out of it."""
    return _look(f'''vec2 q = P / 150. + vec2(k * .8, k * -.3); float c = cloud(q), in_ = smoothstep(0., 1., clamp(k * 3.1 - (1. - c) * 1.1 + abs(P.x - 180.) / 420. - .08, 0., 1.)), out_ = smoothstep(0., 1., clamp((k - .56) * 3.4 - c * 1.0 + .10, 0., 1.));
  if (k >= .999) return B(P); vec3 mist = {colour} * (.86 + .14 * cloud(q * 1.7)); vec3 under = k < .5 ? A(P) : B(P); return mix(under, mist, clamp(in_ * (1. - out_), 0., 1.) * {much:.2f});''', CLOUD)


def ribbed(n=9, tint='LIGHT', much=.12):
    """A pane of ribbed glass slides over the picture: behind it everything stands in soft strips; once it has passed there is the next one."""
    return _look(f'''float w = 360. / {n}., wide = 210., o = mix(-wide - 14., 374., glide(k)), d = P.x - o, pane = step(0., d) * step(d, wide), f = fract(P.x / w) - .5; if (pane < .5) return d < 0. ? shadow(B(P), -d, .22) : shadow(A(P), d - wide, .22);
  vec2 q = vec2(clamp(P.x - f * w * 1.7 + (f * f * f) * w * 5., 1., 359.), P.y); float mix_ = smoothstep(wide * .30, wide * .70, d); vec3 col = mix(B(q), A(q), mix_); col = mix(col, {tint}, {much:.2f}); col *= 1. + .16 * f; return mix(col, vec3(1.), .55 * smoothstep(2., 0., min(d, wide - d)) + .10 * smoothstep(.04, 0., abs(abs(f) - .47)));''')


def typed(ground='DARK', ink='MAIN', nx=9, ny=16):
    """Letter cells of a terminal fill the screen in no order, go dark, and open on the next picture."""
    return _look(f'''vec2 cell = vec2(360. / {nx}., 2. * half_h() / {ny}.), i = floor(vec2(P.x, P.y - T) / cell), f = fract(vec2(P.x, P.y - T) / cell); float r = rnd(i + 3.), in_ = r * .30 + i.y / {ny}. * .10, out_ = .54 + r * .30 + i.y / {ny}. * .10;
  if (k < in_) return A(P); if (k >= out_ || k > .98) return B(P); float fresh = 1. - clamp((k - in_) / .09, 0., 1.); float last = clamp((k - out_ + .06) / .06, 0., 1.); float block = step(.18, f.x) * step(f.x, .82) * step(.14, f.y) * step(f.y, .86); return mix({ground}, {ink}, block * max(fresh, last * step(.62, rnd(i + 9.))) );''')
