"""The ways one picture gives place to the next in the restrained themes (magazine, notes, report, planner, label, cover, signs) and
in the mood themes (drive, pocket, spell, winter). The hand-made themes (grit, cutout, press, days, archive) add craft_transitions.py.
A theme's theme_transitions.py names its own and says what they are made of:

    from calm_transitions import field, push
    PIXEL['yellow_field'] = field('MAIN', 'up', line='LIGHT')

Every maker answers a shader for shader_transitions.py, drawn on the sheet of transition_sheet.py: 360 wide, y down, 320 in the
middle. Colours are names of the theme's PALETTE. A picture moves whole or is covered whole, and a face is never cut into strips
that travel apart. Things glide; nothing jumps, flashes or shakes.
"""
from transition_sheet import SHEET

CALM = SHEET + '''
float rbox(vec2 p, vec2 corner, vec2 size, float r) { r = min(r, min(size.x, size.y) * .5); return box(p, corner + r, size - 2. * r) - r; }
vec3 shadow(vec3 under, float d, float much) { return mix(under, vec3(.05, .055, .07), much * (1. - smoothstep(-14., 24., d))); }
// Where a point of a window lies on the picture that fills it, a little more of its top than of its foot.
vec2 fill(vec2 P, vec2 corner, vec2 size) { float z = max(size.x / 360., size.y / (2. * half_h())); vec2 whole = vec2(360., 2. * half_h()) * z; return vec2(0., T) + (P - corner + (whole - size) * vec2(.5, .35)) / z; }
'''
WAYS = {'up': ('(L - P.y) / (2. * half_h())', '(2. * half_h())', 'vec2(0., -1.)'), 'down': ('(P.y - T) / (2. * half_h())', '(2. * half_h())', 'vec2(0., 1.)'),
        'right': ('P.x / 360.', '360.', 'vec2(1., 0.)'), 'left': ('1. - P.x / 360.', '360.', 'vec2(-1., 0.)')}


def _look(body, uniforms=''): return CALM + uniforms + 'vec3 look(vec2 P, float k) {\n' + body + '\n}\n'
def _picked(names, i='i'): return ''.join(f'{i} < {n + .5} ? {c} : ' for n, c in enumerate(names[:-1])) + names[-1]


def field(colour, way='up', line=None, wide=5., slant=0.):
    """A field of colour comes over the picture, holds for a breath and goes on; the next one is behind it."""
    at, size, _ = WAYS[way]; edge = f'if (u > on) return (u - on) * S < {wide:.1f} && on > 0. ? {line} : A(P); if (u < off) return (off - u) * S < {wide:.1f} && off < 1.2 ? {line} : B(P);' if line else 'if (u > on) return A(P); if (u < off) return B(P);'
    return _look(f'float S = {size}, u = {at} + (P.x - 180.) * {slant:.2f} / 360., on = {1 + abs(slant):.2f} * glide(part(0., .56)) - {abs(slant) / 2:.2f}, off = {1 + abs(slant):.2f} * glide(part(.44, .56)) - {abs(slant) / 2:.2f}; {edge} return {colour};')


def push(gap='LIGHT', way='left', wide=40., slow=.5, rail=None, dot=None):
    """The next picture pushes the old one out, with a margin between them. `rail`: a thin line along the way, with a stop in the margin."""
    _, size, to = WAYS[way]
    mark = (f'float r = {"abs(P.y - 320.)" if way in ("left", "right") else "abs(P.x - 180.)"}; vec3 col = ink({gap}, r - 3., {rail}); vec2 stop = {"vec2(P.x, 320.)" if way in ("up", "down") else "vec2(180., P.y)"}; float e = abs(u - S * o + .5 * W);'
            f' col = ink(col, length(vec2(r, e)) - 11., {rail}); return ink(col, length(vec2(r, e)) - 6., {dot or gap});') if rail else f'return {gap};'
    return _look(f'float S = {size}, W = {wide:.1f}, o = glide(k), u = dot(P - C, {to}) + S * .5; o = o * (S + W) / S;'
                 f' if (u > S * o) return A(P - {to} * S * o * {slow:.2f}); if (u < S * o - W) return B(P + {to} * (S + W - S * o) * {slow:.2f}); {mark}')


def step_back(ground='LIGHT', way='left', small=.66, gap=24., r=0., shade=.25):
    """The picture steps back to a window on the page, the next one takes its place, and that one comes up to us."""
    _, size, to = WAYS[way]
    return _look(f'''float s = even(0., .38) - even(.62, .38), z = mix(1., {small:.2f}, s), m = even(.18, .64), S = {size} * z + {gap:.1f}, r = {r:.1f} * s; vec2 to = {to}, size = vec2(360., 2. * half_h()) * z, a = to * m * S, b = -to * (1. - m) * S;
  float da = rbox(P, C + a - size * .5, size, r), db = rbox(P, C + b - size * .5, size, r); vec3 col = shadow(shadow({ground}, da - 2., {shade:.2f} * s), db - 2., {shade:.2f} * s); return ink(ink(col, da, A(undo(P, a, z))), db, B(undo(P, b, z)));''')


def bands(n=4, upright=False, colours=('MAIN',), lead=.2, step=.07, order=None, back=False, line=None):
    """Bands of colour run over the frame one after another and the next picture comes right behind them. The picture under them stays still."""
    order = order or list(range(n)); turn = ''.join(f'i < {j + .5} ? {float(v)} : ' for j, v in enumerate(order[:-1])) + f'{float(order[-1])}'; long_ = .98 - lead - step * max(order)
    at = '(L - P.y) / (2. * half_h())' if upright else ('1. - P.x / 360.' if back else 'P.x / 360.'); cell = 'P.x / 360.' if upright else '(P.y - T) / (2. * half_h())'
    edge = f' if (o1 < 1. && o1 - u < .012) return {line};' if line else ''
    return _look(f'float i = clamp(floor({cell} * {n}.), 0., {n - 1}.), a = ({turn}) * {step:.3f}, o1 = even(a, {long_:.3f}), o2 = even(a + {lead:.3f}, {long_:.3f}), u = {at}; if (u > o1) return A(P);{edge} if (u > o2) return {_picked(colours, f"mod(i, {len(colours)}.)")}; return B(P);')


def turn(back='LIGHT', up=False):
    """A page is turned: over the left edge, as in a book, or up over the rings, as in a pad."""
    return _look(f'''float p = glide(k), w = cos(min(p, 1.) * PI * .5), H = 2. * half_h(), S = {"H" if up else "360."}, u = {"P.y - T" if up else "P.x"}, far = u / S;
  vec3 next = B(P) * (1. - .34 * (1. - p) * smoothstep(1.5, 0., (u - S * w) / (S * .5) + .4)); if (w < .003) return B(P); float depth = 1. + .16 * sin(p * PI * .5) * (u / (S * w)); vec2 q = {"vec2(180. + (P.x - 180.) / depth, T + u / w)" if up else "vec2(u / w, 320. + (P.y - 320.) / depth)"};
  if (u > S * w || !on_sheet(q)) return next; return mix(A(q) * (1. - .3 * p), {back}, .5 * p * p);''')


def lift(way='up', ground='LIGHT', lean=0., small=.86):
    """The picture turns out to be a sheet that lies on the next one; it is taken off."""
    _, size, to = WAYS[way]
    return _look(f'''float s = even(0., .36), v = part(.28, .72); v = v * v * (3. - 2. * v); float z = mix(1., {small:.2f}, s), b = mix(.93, 1., even(.3, .7)); vec2 size = vec2(360., 2. * half_h()), moved = {to} * ({size} + 80.) * v, q = undo(P, vec2(0.), b), a = C + turned(P - C - moved, {lean:.3f} * (s * .4 + v)) / z;
  vec3 col = mix(on_sheet(q) ? B(q) : {ground}, DARK, .22 * (1. - v) * s); float d = box(a, vec2(0., T), size) * z; return ink(shadow(col, d - 4., .4 * s), d, A(a));''')


def grow(corner=(28., 250.), size=(304., 200.), ground=None, line=None, r=0., draw=.3):
    """A window opens at the place where the theme sets its pictures, and grows over the frame. `ground`: the page that comes round it first; `line`: a thin frame."""
    x, y = corner; w, h = size
    return _look(f'''float e = even(0., {draw:.2f}), o = even({draw - .04:.2f}, {1.04 - draw:.2f}); vec2 at = mix(vec2({x:.1f}, {y:.1f}), vec2(0., T), o), size = mix(vec2({w:.1f}, {h:.1f}), vec2(360., 2. * half_h()), o); float high = size.y * e, r = {r:.1f} * (1. - o);
  vec3 col = {f"mix(A(P), {ground}, e)" if ground else "A(P)"}; float d = rbox(P, at + vec2(0., (size.y - high) * .5), vec2(size.x, max(high, .1)), r); if (high > .5) col = ink({"col" if ground else "shadow(col, d - 2., .3 * e * (1. - o))"}, d, B(fill(P, at, size))); {f"col = mix(col, ink(col, abs(d) - 1.4, {line}), step(.5, high) * (1. - part(.86, .14)));" if line else ""} return col;''')


def circle(at=('180.', '320.'), colour='MAIN', lead=.14, ring=None, draw=0.):
    """A circle opens from a point: the colour first, the next picture in it. `ring`: a thin line round it; `draw`: the share of the time the line is drawn in."""
    x, y = at
    pen = f'float a = mod(atan(P.x - {x}, {y} - P.y) + 2. * PI, 2. * PI) / (2. * PI); if (a < even(0., {draw:.2f}) && k < {draw + .3:.2f}) col = ink(col, abs(length(q / vec2(1.08, .92)) - 98. - 7. * a) - 2.4, {ring});' if draw else ''
    return _look(f'''vec2 q = P - vec2({x}, {y}); float far = length(vec2(180. + abs({x} - 180.), half_h() + abs({y} - 320.))) + 6., o1 = far * even({draw * .8:.2f}, {.98 - lead - draw * .8:.2f}), o2 = far * even({draw * .8 + lead:.2f}, {.98 - lead - draw * .8:.2f}), d = length(q); vec3 col = A(P);
  {pen} if (o1 > .5) col = ink(col, d - o1, {colour}); if (o2 > .5) col = ink(col, d - o2, B(P)); {f"if (o2 > .5) col = ink(col, abs(d - o2) - 1.2, {ring});" if ring and not draw else ""} return col;''')


def line(colour='MAIN', way='right', wide=3., slant=0.):
    """A thin line crosses the frame and leaves the next picture behind it."""
    at, size, to = WAYS[way]; return _look(f'float S = {size}, u = {at} + (P.{"y - 320." if way in ("left", "right") else "x - 180."}) * {slant:.2f} / 360., o = mix({-abs(slant):.2f} - .02, {1 + abs(slant):.2f} + .02, glide(k)), d = (u - o) * S; return ink(d < 0. ? B(P) : A(P - {to} * 26. * glide(k)), abs(d) - {wide / 2:.2f}, {colour});')


def strip(colour='LIGHT', y=424., high=66., line=None):
    """The strip under the face, where the theme writes, opens up and down into the next picture."""
    return _look(f'''float e = even(0., .34), o = even(.34, .66), a = mix({y - high / 2:.1f}, T, o), b = mix({y + high / 2:.1f}, L, o), d = max(max(a - P.y, P.y - b), P.x - 360. * e - .5); vec3 page = mix({colour}, B(P), glide(part(.34, .34))); vec3 col = ink(A(P), d, page);
  {f"return P.x < 360. * e && o < .999 ? ink(ink(col, abs(P.y - a) - 1.5, {line}), abs(P.y - b) - 1.5, {line}) : col;" if line else "return col;"}''')


def strokes(colour='SECOND', n=6):
    """Strokes of a marker go over the picture line by line, and the next one comes out where they have passed."""
    return _look(f'''float H = 2. * half_h() / {n}., y = P.y + 9. * (rough(P.x * .012 + 3.) - .5) + (P.x - 180.) * .035, i = clamp(floor((y - T) / H), 0., {n - 1}.); bool back = mod(i, 2.) > .5; float x = back ? 360. - P.x : P.x, edge = 26. * (rough(P.y * .11 + i * 7.) - .5) + 10. * (rough(P.y * .5) - .5);
  float a = i * .055, o1 = -30. + 430. * even(a, .5), o2 = -30. + 430. * even(a + .2, .5); if (x + edge > o1) return A(P); vec3 under = A(P); if (x + edge > o2) return mix({colour}, {colour} * under, .12); return B(P);''')


def torn(paper='LIGHT', way='up'):
    """The next picture comes over the old one as a torn sheet, with a rough white edge."""
    at, size, to = WAYS[way]; along = 'P.y' if way in ('left', 'right') else 'P.x'
    return _look(f'float S = {size}, r = 16. * rough({along} * .035) + 7. * rough({along} * .16) + 2.4 * rough({along} * .7), u = ({at}) * S, o = (S + 60.) * glide(k) - 20., d = u - o + r, e = u - o + 16. + 22. * rough({along} * .05 + 9.) + 3. * rough({along} * .5); if (d > 0.) return shadow(A(P), d, .42); return e > 0. ? {paper} * (.985 - .03 * rough({along} * .9)) : B(P + {to} * 40. * (1. - glide(k)));')


def grid(nx=4, ny=7, colours=('MAIN',), order='read', lead=.16):
    """The cells of a table take colour one after another and turn into the next picture."""
    when = {'read': f'(c.y * {nx}. + c.x) / {nx * ny - 1}.', 'slant': f'(c.x + c.y) / {nx + ny - 2}.', 'rise': f'({ny - 1}. - c.y) / {ny - 1}. * .7 + rnd(vec2(c.x, 5.)) * .3', 'loose': 'rnd(c + 3.)'}[order]
    return _look(f'vec2 size = vec2(360. / {nx}., 2. * half_h() / {ny}.), c = floor((P - vec2(0., T)) / size); float a = {when} * .5, o1 = glide(part(a, .24)), o2 = glide(part(a + {lead:.2f}, .24)), i = mod(c.x + c.y * 2., {len(colours)}.); return mix(mix(A(P), {_picked(colours)}, o1), B(P), o2);')


def pie(colour='MAIN', at=('180.', '320.'), lead=.13):
    """A hand goes round once: the colour behind it, then the next picture."""
    return _look(f'float a = mod(atan(P.x - {at[0]}, {at[1]} - P.y) + 2. * PI, 2. * PI) / (2. * PI), o1 = glide(part(0., {1 - lead:.2f})), o2 = glide(part({lead:.2f}, {1 - lead:.2f})), far = length(P - vec2({at[0]}, {at[1]})) * 2. * PI; vec3 col = ink(A(P), (a - o1) * far, {colour}); return o2 > 0. ? ink(col, (a - o2) * far, B(P)) : col;')


def chart(colour='MAIN', under='DARK', wide=7.):
    """The line of a chart is drawn and rises off the frame; the next picture is under it."""
    return _look(f'''float x = P.x / 360., way = .16 * sin(x * 7.2 + .6) + .06 * sin(x * 17.) + .34 * (.5 - x), H = 2. * half_h(), run = even(0., .36), rise = even(.26, .74), y = mix(.80, -.36, rise) + way, d = (P.y - T) - y * H; vec3 col = d > 0. ? (rise > 0. ? mix(A(P), B(P), part(.26, .2)) : A(P)) : A(P);
  if (d > 0. && rise > 0.) col = mix({under}, B(P), glide(part(.3, .4))); return x < run ? ink(col, abs(d) * .82 - {wide / 2:.1f}, {colour}) : (d > 0. && rise > 0. ? col : A(P));''')


def cards(colours=('MAIN', 'SECOND', 'LIGHT'), r=20., tab=True):
    """Cards with tabs rise from below one after another; the last one carries the next picture up to the edges."""
    out = ['vec3 col = A(P); float H = 2. * half_h();']
    for n, c in enumerate(colours):
        last = n == len(colours) - 1; a = n * .11; x = (232., 136., 40.)[n % 3]
        out.append(f'''{{ float o = even({a:.2f}, {.9 - a if last else .62:.2f}), y = L + 40. - (H + 40.{' + 30.' if last else f' - {86 - n * 22}.'}) * o, e = {'part(.72, .28)' if last else '0.'}; vec2 at = vec2({14 - n * 4}. * (1. - e), y); float w = 360. - 2. * at.x, d = rbox(P, at, vec2(w, H + 90.), {r:.0f}.);'''
                   + (f' d = min(d, rbox(P, vec2({x:.0f}., y - 24.), vec2(88., 60.), 10.));' if tab else '')
                   + f' if (o > 0.) {{ col = shadow(col, d - 2., .2); col = ink(col, d, {f"mix({c}, B(P), glide(part(.5, .34)))" if last else c}); }} }}')
    return _look('\n  '.join(out) + '\n  return k > .985 ? B(P) : col;')


def deck(ground='LIGHT', r=22., lean=.22, way='left'):
    """The picture is the top card of a pack: it shrinks a little, is swiped away on a slant, and the next one is under it."""
    s = -1 if way == 'left' else 1
    return _look(f'''float s = even(0., .34), v = part(.24, .7); v = v * v * (3. - 2. * v); float z = mix(1., .8, s), g = even(.4, .6), b = mix(.72, 1., g); vec2 H = vec2(360., 2. * half_h()), moved = vec2({s}. * 560. * v, 60. * v), a = C + turned(P - C - moved, {-s * lean:.2f} * v) / z, q = undo(P, vec2(0., 14. * (1. - g)), b);
  float db = rbox(q, vec2(0., T), H, {r:.0f}. * (1. - g) / b) * b, da = rbox(a, vec2(0., T), H, {r:.0f}. * s / z) * z; vec3 col = ink(shadow({ground}, db - 2., .22 * (1. - g)), db, B(clamp(q, vec2(0., T), vec2(360., L)))); return ink(shadow(col, da - 3., .3 * s), da, A(clamp(a, vec2(0., T), vec2(360., L))));''')


def arrow(colours=('MAIN', 'DARK'), way='right', deep=110., wide=74.):
    """The next picture comes behind the point of an arrow; bands of colour run before it."""
    n = len(colours); x = 'P.x' if way == 'right' else '360. - P.x'; rows = ''.join(f' if (d > {-wide * (j + 1):.1f}) return {c};' for j, c in enumerate(colours))
    return _look(f'float total = 360. + {deep + wide * n:.1f}, e = total * glide(k), d = {x} - e + abs(P.y - 320.) * {deep:.1f} / half_h(); if (d > 0.) return A(P);{rows} return B(P);')


def spin(ground='DARK'):
    """The picture is a board on a post: it turns round, and the next one is on the other side."""
    return _look(f'float s = even(0., .3) - even(.7, .3), p = even(.1, .8), w = cos(p * PI), z = mix(1., .82, s), x = (P.x - 180.) / z, depth = 1. + .0011 * sin(p * PI) * (w > 0. ? 1. : -1.) * x; bool first = p < .5; w = max(abs(w), .004); vec2 q = vec2(180. + x / w, 320. + (P.y - 320.) / z / depth); return on_sheet(q) ? (first ? A(q) : B(q)) * (.62 + .38 * w) : {ground};')


def doors(colour='DARK', line=None, second=None):
    """Two halves of one colour close over the picture and open on the next one."""
    return _look(f'float o = k < .5 ? glide(min(1., k * 2.12)) : glide(min(1., (1. - k) * 2.12)), x = min(P.x, 360. - P.x), d = x - 180. * o; if (d > 0.) return k < .5 ? A(P) : B(P); {f"if (d > -4. && o < .999) return {line};" if line else ""} return {f"P.x < 180. ? {colour} : {second}" if second else colour};')


def breath(colour='LIGHT', much=.92):
    """The picture goes soft into the colour of the page, and the next one comes out of it, both coming a little nearer."""
    return _look(f'float m = 1. - abs(2. * k - 1.), g = smoothstep(0., 1., m) * {much:.2f}; vec2 a = undo(P, vec2(0.), 1. + .07 * glide(k)), b = undo(P, vec2(0.), 1.07 - .07 * glide(k)); vec3 col = mix(A(a), B(b), smoothstep(.36, .64, k)); return mix(col, {colour}, g);')


def sun(colour='MAIN', next_='B(P)'):
    """A great circle rises from below until it is the whole ground; the next picture rises after it."""
    return _look('float far = 2. * half_h() + 300., o1 = even(0., .7), o2 = even(.28, .72); vec2 q = P - vec2(180., L + 40.); float d = length(q); vec3 col = o1 > 0. ? ink(A(P), d - far * o1, %s) : A(P); return o2 > 0. ? ink(col, d - far * o2, B(P + vec2(0., -46. * (1. - o2)))) : col;' % colour)


def eclipse(colour='DARK'):
    """A dark circle passes over the frame from side to side; the picture before it and the one after it are not the same."""
    return _look(f'float R = half_h() * 1.22, x = mix(-R - 10., 360. + R + 10., glide(k)), d = length(P - vec2(x, 320.)) - R; vec3 col = P.x < x ? B(P) : A(P); return ink(col, d, {colour});')


def peel(paper='LIGHT'):
    """The picture is a label: it is peeled off from its lower corner, and the next one is under it."""
    return _look(f'''vec2 n = normalize(vec2(-1., -1.35)); float far = 2. * dot(vec2(0., T) - vec2(360., L), n) + 60., e = far * glide(k), s = dot(P - vec2(360., L), n), f = e * .5; if (s < f) return shadow(B(P), (f - s) * -1. + 26., .0) * (1. - .34 * smoothstep(60., 0., f - s) * (1. - k));
  vec2 q = P - n * 2. * (s - f); if (s < e && on_sheet(q)) {{ float u = (s - f) / 70.; return {paper} * (.80 + .2 * smoothstep(0., .8, u)); }} float near = s < e ? 0. : (s - e); return on_sheet(q) || s < e + 26. ? A(P) * (1. - .2 * smoothstep(26., 0., near) * step(f, s) * (1. - k)) : A(P);''')


def nested(colours=('MAIN', 'LIGHT', 'SECOND'), r=0., at=(180., 320.), round_=False):
    """Frames of colour open one inside another from one point, and the next picture opens last."""
    x, y = at; n = len(colours); out = [f'vec3 col = A(P); vec2 M = vec2({x:.0f}., {y:.0f}.), H = vec2(180. + abs(M.x - 180.), half_h() + abs(M.y - 320.)); float o, d;']
    for j, c in enumerate((*colours, 'B(P)')):
        shape = 'length(P - M) - length(H) * o' if round_ else f'rbox(P, M - H * o, 2. * H * o, {r:.0f}. * (1. - o))'; out.append(f'o = even({j * .1:.2f}, {.98 - n * .1:.2f}); d = {shape}; if (o > 0.) col = ink(col, d, {c});')
    return _look('\n  '.join(out) + '\n  return col;')


# ---------------------------------------------------------------- light, ink, snow and wool (drive, pocket, spell, winter)
def beam(colour='SECOND', ground='DARK', upright=False):
    """It gets dark, a line of light runs across, and the next picture opens out of the line."""
    d, size, along = ('abs(P.x - 180.)', '180.', 'abs(P.y - 320.) / half_h()') if upright else ('abs(P.y - 320.)', 'half_h()', 'abs(P.x - 180.) / 180.')
    return _look(f'float e = even(0., .42), o = {size} * even(.42, .58), run = smoothstep(e, e - .12, {along} * .9) * step(.001, e), d = {d} - o, on = 1. - part(.8, .2); vec3 col = mix(A(P), {ground}, .94 * glide(part(0., .4))); if (d < 0. && o > 0.) col = B(P);'
                 f' float glow = (exp(-abs(d) * .11) * .75 + exp(-abs(d) * .02) * .22) * run * on; col += {colour} * glow; return mix(col, vec3(1.), cover(abs(d) - 1.4) * run * on);')


def drift(colours=('LIGHT',), way='up', high=26., long_=1.):
    """A drift with an uneven, soft crest comes over the picture; every next one is a little behind, and the last brings the next picture."""
    at, size, _ = WAYS[way]; along = 'P.x' if way in ('up', 'down') else 'P.y'; n = len(colours); out = [f'float S = {size}, u = ({at}) * S, x = {along} * {long_:.2f}; vec3 col = A(P); float d;']
    for j, c in enumerate((*colours, 'B(P)')):
        out.append(f'd = u - (S + {high * 3:.1f}) * even({j * .12:.2f}, {.98 - n * .12:.2f}) + {high * 1.4:.1f} + {high:.1f} * (.6 * sin(x * .021 + {j * 2.1 + .7:.1f}) + .4 * sin(x * .047 + {j * 1.3:.1f})); col = ink(shadow(col, d, .22 * step(.001, part({j * .12:.2f}, .1))), d, {c});')
    return _look('\n  '.join(out) + '\n  return col;')


def lights(colour='SECOND', ground='DARK'):
    """Soft round lights come up all over a dark frame, grow, and the next picture is seen in them."""
    return _look(f'''vec3 col = mix(A(P), {ground}, .9 * glide(part(0., .34))); float seen = 0., glow = 0.; for (int i = 0; i < 26; i++) {{ vec2 at = vec2(rnd(vec2(float(i), 1.)) * 400. - 20., T - 20. + (2. * half_h() + 40.) * (float(i) + rnd(vec2(float(i), 2.))) / 26.); float a = rnd(vec2(float(i), 3.)) * .2, r = 14. + 20. * rnd(vec2(float(i), 4.)), o = even(a, .3), g = part(.36 + a * .5, .56), d = length(P - at) - r * o - 260. * g * g;
    glow = max(glow, smoothstep(8., -8., d) * step(.001, o) * (1. - part(.5 + a, .26)) * (.4 + .6 * rnd(vec2(float(i), 5.)))); seen = max(seen, smoothstep(5., -5., d) * part(.36 + a, .2)); }}
  col = mix(col, B(P), max(seen, part(.9, .1))); return mix(col, {colour}, glow * .72);''')


def blot(colour='SECOND', at=('180.', '320.'), lead=.13):
    """A drop of ink spreads with an uneven edge, and the next picture comes out in it."""
    x, y = at
    return _look(f'vec2 q = P - vec2({x}, {y}); float a = atan(q.y, q.x), far = length(vec2(180. + abs({x} - 180.), half_h() + abs({y} - 320.))) * 1.3, w = abs(a) / PI, e = 1. + .16 * (rough(w * 5. + 2.) - .5) + .10 * (rough(w * 17. + step(0., a) * 40. * w) - .5) + .04 * (rough(w * 60. + step(0., a) * 90. * w) - .5), o1 = far * even(0., {1 - lead:.2f}), o2 = far * even({lead:.2f}, {1 - lead:.2f}), d = length(q) / e;'
                 f' vec3 col = A(P); if (o1 > .5) col = mix(col, {colour}, smoothstep(5., -5., d - o1)); if (o2 > .5) col = mix(col, B(P), smoothstep(7., -7., d - o2 + 5. * rough(P.x * .2 + P.y * .13))); return col;')


def scroll(paper='LIGHT', wood='SECOND'):
    """A scroll lies closed across the frame and unrolls up and down; the next picture is on the sheet."""
    return _look(f'float e = even(0., .28), o = even(.24, .76), h = half_h() + 34., a = h * o, y = abs(P.y - 320.), R = 17.; vec3 col = A(P); float inside = max(y - a, abs(P.x - 180.) - 190. * e); if (inside < 0. && o > 0.) col = mix({paper} * (1. - .25 * smoothstep(a - 60., a, y)), B(P), glide(part(.32, .3)));'
                 f' float r = o > 0. ? abs(y - a) : y, d = max(r - R, abs(P.x - 180.) - 190. * e); if (e > 0.) {{ col = shadow(col, d - 3., .35); float t = clamp(r / R, 0., 1.); col = ink(col, d, mix({paper}, {wood}, .18) * (.62 + .42 * sqrt(1. - t * t))); }} return col;')


def knit(colours=('MAIN', 'LIGHT', 'SECOND'), n=22):
    """Row after row is knitted over the picture, stitch by stitch, and then unravels into the next one. `n`: the stitches in a row."""
    return _look(f'''float w = 360. / {n}., h = w * .82; vec2 q = vec2(P.x / w, (P.y - T) / h); float lean = abs(fract(q.x) - .5) * 1.5, row = floor(q.y + lean), i = floor(q.x), rows = ceil(2. * half_h() / h) + 1.; float along = mod(row, 2.) < .5 ? q.x / {n}. : 1. - q.x / {n}., a = (rows - row) / rows * .34 + along * .06, on = step(a, part(0., 1.) * .98 - .02) , off = step(.46 + (row / rows) * .40 + along * .06, k);
  if (off > .5) return B(P); if (on < .5) return A(P); float m = mod(row, 12.), z = mod(i, 6.); vec3 c = {colours[0]}; if (m == 2. || m == 6.) c = mod(i, 2.) < .5 ? {colours[2 % len(colours)]} : c; if (m == 4. && (z == 0. || z == 1. || z == 5.)) c = {colours[1 % len(colours)]}; if ((m == 3. || m == 5.) && z == 0.) c = {colours[1 % len(colours)]};
  float half_ = abs(fract(q.x * 2.) - .5), cell = fract(q.y + lean); return c * (1.06 - .42 * smoothstep(.28, .5, half_) - .28 * smoothstep(.3, .5, abs(cell - .5)));''')
