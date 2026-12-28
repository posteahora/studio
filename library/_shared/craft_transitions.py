"""Transitions made of paper, tape and film, for the hand-made themes (grit, cutout, press, days, archive). They stand beside the plain
ways of calm_transitions.py and follow the same rules: a picture moves whole or is covered whole, things glide, and nothing shakes.

    from craft_transitions import taped
    PIXEL['taped_over'] = taped(('SECOND', 'MAIN'))
"""
from calm_transitions import WAYS, _look, _picked

# How far a point is from the edge of the nearest printed dot; at `tone` 1 the dots have closed into one ground.
DOTS = 'float dots(vec2 P, float pitch, float tone) { vec2 q = mat2(.7071, .7071, -.7071, .7071) * P / pitch; return (length(abs(fract(q) - .5)) - sqrt(clamp(tone, 0., 1.)) * .74) * pitch; }\n'


def taped(colours=('SECOND', 'MAIN'), n=6, lean=.10):
    """Strips of tape are pulled over the picture from both sides until it is covered, and pulled off from the next one."""
    return _look(f'''float H = 2. * half_h() / {n}., y = P.y + (P.x - 180.) * {lean:.2f}, i = floor((y - T) / H + .5), f = y - T - (i - .5) * H, x = mod(i, 2.) < .5 ? P.x : 360. - P.x, a = (rnd(vec2(i, 2.)) * .6 + .4 * abs(i) / {n}.) * .16;
  float tooth = 5. * abs(fract(f / 9.) - .5), on = -20. + 400. * glide(part(a, .3)), off = -20. + 400. * glide(part(.52 + a, .3)); vec3 under = k < .5 ? A(P) : B(P); float d = max(x + tooth - on, off - x + tooth);
  float j = mod(i, {len(colours)}.); vec3 tape = {_picked(colours, 'j')} * (.955 + .05 * rough(P.x * .05 + i * 9.) + .03 * rough(f * .4)); under = shadow(under, d, .22); return ink(under, d, tape * (1. - .10 * smoothstep(H * .5 - 5., H * .5, abs(f - H * .5))));''')


def torn_layers(colours=('SECOND', 'MAIN'), way='up'):
    """Torn sheets of coloured paper come one behind another, each with its rough white edge; the last one brings the next picture."""
    at, size, _ = WAYS[way]; along = 'P.y' if way in ('left', 'right') else 'P.x'; n = len(colours)
    out = [f'float S = {size}, u = ({at}) * S, r, o, d, e; vec3 col = A(P);']
    for j, c in enumerate((*colours, 'B(P)')):
        out.append(f' r = 15. * rough({along} * .033 + {j * 7}.) + 6. * rough({along} * .17 + {j * 3}.) + 2.2 * rough({along} * .7 + {j}.); o = (S + 70.) * even({j * .15:.2f}, {1 - n * .15:.2f}) - 24.; d = u - o + r; e = d + 11. + 11. * rough({along} * .06 + {j * 5}.);'
                   f' if (d > 0.) col = shadow(col, d, .34); else col = e > 0. ? vec3(.975, .965, .945) : {c};')
    return _look(''.join(out) + ' return col;')


def cut_out(edge='LIGHT', paper='MAIN', tilt=.06):
    """The next picture is a shape cut with scissors: it is laid on coloured paper with a light edge and grows over the frame."""
    return _look(f'''float p = even(0., .4), e = even(.02, .42), g = even(.46, .54); vec3 col = A(P); vec2 q = turned(P - C, {tilt:.2f} * (1. - g)); float a = atan(q.y * .62, q.x), far = half_h() * 2.6;
  float corner = 1. + .035 * sin(a * 3. + 1.) + .03 * sin(a * 5. + 2.) + .02 * sin(a * 8.), base = 128. * e + far * g, dist = length(q * vec2(1., .66)) / corner, d = dist - base;
  float page = P.x * .3 + (L - P.y) - (2. * half_h() + 110.) * p; col = ink(shadow(col, page, .25), page, {paper}); if (e <= 0.) return col; col = shadow(col, d - 9., .28); col = ink(col, d - 9. * (1. - g), {edge}); return ink(col, d, B(C + (P - C) / mix(.78, 1., g)));''')


def halftone(colour='MAIN', pitch=26., second=None):
    """Printed dots swell from below until they are one ground, and the next picture swells out of it in the same dots."""
    inks = [colour, *([second] if second else []), 'B(P)']; n = len(inks); step = .63 if n == 2 else .46; out = ['float u = (L - P.y) / (2. * half_h()) * .60 + P.x / 1800., t; vec3 col = A(P);']
    for j, c in enumerate(inks):
        out.append(f' t = clamp((k * {.64 + step * (n - 1) + .42:.2f} - u * .8 - {step * j:.2f}) / .42, 0., 1.); if (t > 0.) col = ink(col, dots(P + {pitch * .7 * j:.1f}, {pitch:.1f}, t * 1.1 - .04), {c});')
    return _look(''.join(out) + ' return col;', DOTS)


def film_run(ground='DARK', holes='LIGHT', small=.74):
    """The picture is a frame on a strip of film: the strip runs on by one frame and the next picture fills the screen."""
    return _look(f'''float s = even(0., .34) - even(.66, .34), z = mix(1., {small:.2f}, s), H = 2. * half_h() * z, step_ = H + 26. * s, m = even(.16, .68); vec2 a = vec2(0., -step_ * m), b = a + vec2(0., step_), size = vec2(360., 2. * half_h()) * z;
  vec3 col = {ground}; float y = P.y - a.y, h = 30., side = abs(P.x - 180.) - 180. * z; vec2 hole = vec2(side - (180. - 180. * z) * .5, (fract(y / h) - .5) * h); col = ink(col, box(hole, vec2(-6.5, -8.5), vec2(13., 17.)) - 1.5, mix({ground}, {holes}, .9));
  float r = 7. * s; col = ink(col, rbox(P, C + a - size * .5, size, r), A(undo(P, a, z))); return ink(col, rbox(P, C + b - size * .5, size, r), B(undo(P, b, z)));''')


def snapshot(paper='vec3(.985, .98, .965)', ground=None, tilt=-.05):
    """The next picture is a print with a white edge: it is laid over this one, a little askew, then straightens and fills the frame."""
    back = f'mix(A(P), {ground}, .82 * glide(part(0., .3)))' if ground else 'A(P) * (1. - .35 * glide(part(0., .3)))'
    return _look(f'''float c = even(0., .46), g = even(.5, .5), z = mix(.62, 1., g); vec2 moved = vec2(30. * (1. - c), (half_h() * 2.) * (1. - c) - 14. * (1. - g)), q = turned(P - C - moved, {tilt:.3f} * (1. + 1.6 * (1. - c)) * (1. - g)) / z + C; float edge = 15. * (1. - g) / .62;
  vec2 size = vec2(360., 2. * half_h()); float d = rbox(q, vec2(-edge, T - edge), size + vec2(2. * edge, edge * 4.4), 4.) * z; vec3 col = {back}; if (c <= 0.) return A(P); col = ink(shadow(col, d - 4., .38 * (1. - g)), d, {paper}); return ink(col, box(q, vec2(0., T), size) * z, B(clamp(q, vec2(0., T), vec2(360., L))));''')


def window_light(colour='LIGHT', bars=True):
    """Light from a window moves over the frame, and where it has passed there is the next picture."""
    bar = 'float m = min(abs(fract(u * 3. + .5) - .5) * 60., abs(fract((P.y + P.x * .22) / 150.) - .5) * 150.); glow *= smoothstep(2., 7., m);' if bars else ''
    return _look(f'float u = (P.x + (P.y - 320.) * .34) / 360., o = mix(-.62, 1.62, k), w = u - o; float glow = smoothstep(-.42, -.30, w) * smoothstep(.42, .30, w); {bar} vec3 col = mix(B(P), A(P), smoothstep(-.10, .10, w)); return mix(col, min(col * 1.08 + {colour} * .30, vec3(1.)), glow);')


def unfold(paper='LIGHT', n=3):
    """A folded sheet is opened from the left, part by part; the next picture is on it."""
    return _look(f'''float W = 360. / {n}.; vec3 col = A(P); for (int i = 0; i < {n}; i++) {{ float f = float(i), o = even(f * .24, {1 - (n - 1) * .24:.2f}); if (o <= 0.) continue; float x0 = f * W, w = i == 0 ? 1. : -cos(o * PI), x = P.x - x0, side = w < 0. ? -x : x, span = W * max(abs(w), .004), lift_ = sin(o * PI);
    if (i == 0) {{ float d = P.x - W * o; col = shadow(col, d, .3); if (d < 0.) col = B(P) * (1. - .22 * (1. - o)); }} else {{ float tall = 1. + .10 * lift_ * clamp(side / span, 0., 1.); vec2 q = vec2(x0 + side / abs(w == 0. ? .004 : w), C.y + (P.y - C.y) / tall); float d = max(-side, side - span); if (d < 26.) col = shadow(col, d, .26 * lift_); if (d < 0. && on_sheet(vec2(180., q.y))) col = w < 0. ? {paper} * (.90 + .07 * o) : B(q) * (1. - .28 * lift_); }} }}
  float crease = min(abs(P.x - W), abs(P.x - 2. * W)); return col * (1. - .10 * (1. - even(.8, .2)) * step(.7, k) * smoothstep(3., 0., crease));''')


def scan(colour='LIGHT', way='down', wide=34.):
    """A bar of bright light passes, as in a copier, and leaves the next picture behind it."""
    at, size, _ = WAYS[way]
    return _look(f'float S = {size}, u = ({at}) * S, o = mix(-{wide * 3:.0f}., S + {wide * 3:.0f}., glide(k)), d = u - o; vec3 col = d > 0. ? A(P) : B(P); float glow = exp(-abs(d) / {wide:.1f}) * (d > 0. ? .85 : .55); col = mix(col, {colour}, glow); return mix(col, vec3(1.), smoothstep({wide * .42:.1f}, {wide * .2:.1f}, abs(d)));')


def redacted(colour='DARK', n=15):
    """Lines of text are blacked out one after another until nothing is left to see, and then opened on the next picture."""
    return _look(f'float H = 2. * half_h() / {n}., i = floor((P.y - T) / H), a = i / {n}. * .26, on = -10. + 380. * glide(part(a, .26)), off = -10. + 380. * glide(part(.46 + a, .28)); vec3 under = P.x < off ? B(P) : A(P); return P.x < on && P.x > off ? {colour} * (1. + .25 * rnd(vec2(i, 3.))) : under;')
