"""The PosteAhora theme's filters. Loaded by library/_shared/effects_engine.load_theme().

    EFFECTS = {name: fn(img, progress, amount, frame, seed, props=None) -> img}     BGR uint8 in and out

Three grades for a whole video (`grade_clean`, `grade_warm`, `grade_evening`: "footage": {"look": …}), one treatment for
"how it was before" (`old_days`), and one moment for each of the theme's looks (`bolt_storm`, `inside_bubble`, `room_off`,
`magazine_cut`: "where": "all", "amount": 1). A filter treats the picture that is there and adds no things of its own.

Each function sees one frame at a time, is deterministic and never changes its input. The face keeps its own light and
colour in all of them: what changes is the room. What must not shake from frame to frame (where the head is, the clip's
cast) is measured once for the whole clip (`fn.measure`, handed back as props["clip"]). Colours come from the video's own
set (props["palette"]).
"""
import math
from functools import lru_cache
import cv2
import numpy as np
import lighting
from grading import blend, colour, corrected, curve, f32, given, grade_clean, io, measure as clip_light, mono, saturate, ss, u8

MAIN, DARK, LIGHT, SECOND = '#824CFF', '#14161C', '#F6F7F9', '#E6F75A'


# ---------------------------------------------------------------- shared
def _inks(props): return [colour(props, role, fallback) for role, fallback in (('main', MAIN), ('dark', DARK), ('light', LIGHT), ('second', SECOND))]
def _seconds(props):
    try: seconds = float(given(props, 'seconds', 2.))
    except (TypeError, ValueError): return 2.
    return min(max(seconds, .1), 600.) if math.isfinite(seconds) else 2.
def _between(t, start, length): return io((t - start) / length)
def _out(x): return 1 - (1 - min(max(x, 0.), 1.)) ** 3
def _spring(x): x = min(max(x, 0.), 1.); return 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2                    # arrives with a small overshoot


def _blur(a, sigma):
    """A Gaussian blur; a wide one is worked out at a quarter of the size, which nobody can see."""
    if sigma < 6: return cv2.GaussianBlur(a, (0, 0), sigma)
    h, w = a.shape[:2]; return cv2.resize(cv2.GaussianBlur(cv2.resize(a, (max(2, w // 4), max(2, h // 4)), interpolation=cv2.INTER_AREA), (0, 0), sigma / 4), (w, h), interpolation=cv2.INTER_LINEAR)


@lru_cache(maxsize=2)
def _grid(h, w): y, x = np.mgrid[0:h, 0:w].astype(np.float32); return (x + .5) / w, (y + .5) / h


def _person(img, frame):
    """The person as a matte with a calm edge, drawn in by a hair so that no rim of the room is left."""
    m = lighting.person_mask(img, frame); w = m.shape[1]
    return ss((_blur(cv2.erode(m, np.ones((max(3, round(w * .006)) | 1,) * 2, np.uint8)), w * .0028) - .3) / .4).astype(np.float32)


def _shape(h, w, points):
    """A filled outline (points in pixels) as an even 0..1 mask with smooth edges."""
    m = np.zeros((h, w), np.uint8); cv2.fillPoly(m, [np.round(np.array(points) * 16).astype(np.int32)], 255, cv2.LINE_AA, 4); return m[..., None].astype(np.float32) / 255


def _edge_light(m, dx, reach):
    """Light that catches the person's edge on one side."""
    h, w = m.shape; moved = _blur(cv2.warpAffine(m, np.float32([[1, 0, -dx * reach], [0, 1, reach * .35]]), (w, h), borderMode=cv2.BORDER_REPLICATE), reach * .5); return np.clip(m - moved, 0, 1) * m


def find_head(frames):
    """Where the head is over the whole clip, in shares of the frame: {"x", "y": its middle, "top": the crown}."""
    faces = np.array([lighting._face(image, -1 - i)[:4] for i, image in enumerate(frames)], np.float32)
    if not len(faces): return {'x': .5, 'y': .4, 'top': .2}
    x, y, _, high = np.median(faces, axis=0); return {'x': round(float(x), 4), 'y': round(float(y), 4), 'top': round(float(max(0, y - high * .95)), 4)}
def _head(props): clip = given(props, 'clip', {}) or {}; return float(clip.get('x', .5)), float(clip.get('y', .4)), float(clip.get('top', .2))


# ---------------------------------------------------------------- a whole video
def grade_warm(img, p, a, frame, seed, props=None):
    """Lamp light in the room, and only a breath of it on the person."""
    f, skin = corrected(img, props, 1.10); f = curve(f, 1.08); room = 1 - _blur(lighting.person_mask(img, frame), img.shape[1] * .010)[..., None]
    f = f * (1 + room * np.array([-.09, -.005, .055], np.float32) + (1 - room) * np.array([-.035, 0, .015], np.float32)); return blend(img, .02 + saturate(f, 1.03, skin, .7) * .97, a)


def grade_evening(img, p, a, frame, seed, props=None):
    """The room is lit by the video's main colour, brightest behind one shoulder; the person stays in daylight."""
    main = _inks(props)[0]; f, skin = corrected(img, props, 1.10); f = saturate(curve(f, 1.16), 1.06, skin, .8); h, w = f.shape[:2]; x, y = _grid(h, w); m = _blur(lighting.person_mask(img, frame), w * .003)      # not drawn in: loose dark hair would stay as a line in the lit room
    room = (1 - _blur(m, w * .004))[..., None]; glow = np.clip(1.15 - np.hypot((x - .12) * 1.1, (y - .16) * .8), .12, 1)[..., None]
    return blend(img, f * (1 - room) + mono(f, 1.15) * (.16 + .95 * glow) * (main * .80 + .09) * room + _edge_light(m, -1, w * .018)[..., None] * .7 * main, a)


# ---------------------------------------------------------------- how it was before
def old_days(img, p, a, frame, seed, props=None):
    """A flat old picture with grain; at the end the colour comes back, from the person outwards."""
    f = f32(img); h, w = f.shape[:2]; x, y = _grid(h, w); length = _seconds(props); t = p * length; cx, cy, _ = _head(props)
    grain = cv2.resize(np.random.default_rng(seed * 1000 + int(t * 12)).normal(0, .022, (h // 2, w // 2)).astype(np.float32), (w, h))[..., None]
    shade = 1 - .34 * ss((np.hypot((x - .5) * 1.1, (y - .46) * .85) - .28) / .5)[..., None]
    old = (.10 + mono(f, 1.) * .76 + grain) * shade * np.array([.97, 1, 1.01], np.float32)
    turn = min(.7, length * .35); reach = 1.35 * _between(t, length - turn, turn); k = _between(t, 0, min(.35, length * .2)) * a
    if reach > 0: k = k * (1 - ss((reach - np.hypot((x - cx) * .62, y - cy)) / .10)[..., None])
    return u8(f * (1 - k) + old * k)


# ---------------------------------------------------------------- one moment for each look
def _lightning(h, w, x0, y0, x1, y1, grown, t):
    """A drawn bolt: long strokes, short kicks back, thinner towards its end."""
    left, right, side = [], [], 1 if x1 > x0 else -1
    for i, (k, off) in enumerate(((0, 0), (.36, .05), (.28, -.10), (.68, .05), (.60, -.09), (1, 0))):
        x, y, half = x0 + (x1 - x0) * k + off * w * side * 1.15, y0 + (y1 - y0) * k * grown - w * .02, w * .034 * (1 - k * .85) * (1 + .10 * math.sin(t * 9 + i)); left.append((x - half, y)); right.append((x + half, y + half * .6))
    return _shape(h, w, left + right[::-1])


def bolt_storm(img, p, a, frame, seed, props=None):
    """Look "bolt". One flash, the room goes dark, and lightning burns behind the person, whose edge it catches."""
    main, dark, light, second = _inks(props); f = f32(img); h, w = f.shape[:2]; length = _seconds(props); t = p * length; m = _person(img, frame); person = m[..., None]
    held = _between(t, 0, .22) * (1 - _between(t, length - .35, .35)) * a; flash = math.exp(-(t - .1) * 7) * a if t > .1 else 0; grown = _out((t - .14) / .26)
    room = mono(f, 1.3) * .34 * (main * .8 + .05) + dark * .35
    if grown > 0:
        bolts = np.maximum(_lightning(h, w, w * .27, 0, w * .02, h * .56, grown, t), _lightning(h, w, w * .80, 0, w * .97, h * .47, grown, t + .4))
        room = (room + _blur(bolts[..., 0], w * .088)[..., None] * main * .75) * (1 - bolts) + second * bolts
    lit = np.clip(curve(f, 1.12) * .93 + (_edge_light(m, 1, w * .016) + _edge_light(m, -1, w * .016))[..., None] * second * .95 * grown, 0, 1)
    return u8(f * (1 - held) + (room * (1 - person) + lit * person) * held + flash * .5 * light * (1 - person * .7))


def _bubble(x, y, w, h, r):
    """The brand's bubble: round corners and a tail at the lower left."""
    corner = lambda cx, cy, start: [(cx + r * math.cos(math.radians(start + i * 6)), cy + r * math.sin(math.radians(start + i * 6))) for i in range(16)]
    return corner(x + w - r, y + r, -90) + corner(x + w - r, y + h - r, 0) + [(x + w * .30, y + h), (x - w * .01, y + h * 1.115), (x, y + h - r * .9)] + corner(x + r, y + r, 180)


def inside_bubble(img, p, a, frame, seed, props=None):
    """Look "talk". The live picture stays inside a speech bubble round the head and shoulders; outside it the frame is printed in two inks."""
    main, dark, light, _ = _inks(props); f = f32(img); h, w = f.shape[:2]; length = _seconds(props); t = p * length; top = min(.165, max(.03, _head(props)[2] - .07))
    size = _spring((t - .12) / .5) * (1 - _between(t, length - .4, .4)); held = _between(t, 0, .25) * (1 - _between(t, length - .3, .3)) * a
    l = np.clip(mono(f, 1.35), 0, 1); low, high = ss(l / .58), ss((l - .58) / .42); ink = dark * .9
    out = f * (1 - held) + ((ink + (main - ink) * low) * (1 - high) + (main * .25 + light * .75) * high) * held
    if size > .02:
        x, y, bw, bh, rim, ox, oy = w * .075, h * top, w * .85, h * (.765 - top), w * .014, w * .12, h * .80; r = min(w * .25, bh * .42)
        grow = lambda points: [(ox + (u - ox) * size, oy + (v - oy) * size) for u, v in points]
        edge, inside = _shape(h, w, grow(_bubble(x - rim, y - rim, bw + 2 * rim, bh + 2 * rim, r + rim))) * a, _shape(h, w, grow(_bubble(x, y, bw, bh, r)))
        out = out * (1 - edge) + light * edge; out = out * (1 - inside) + f * inside
    return u8(out)


def _outline(m, t):
    """The person's outline as running dashes, 0..1."""
    h, w = m.shape; lay = np.zeros((h, w), np.uint8); found, _ = cv2.findContours((_blur(m, w * .004) > .5).astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    if not found: return lay[..., None].astype(np.float32)
    line = max(found, key=cv2.contourArea)[:, 0, :].astype(np.float32); k = max(5, round(w * .021)) | 1
    if len(line) < k * 2: return lay[..., None].astype(np.float32)
    line = np.stack([np.convolve(np.r_[line[-k:, j], line[:, j], line[:k, j]], np.ones(k) / k, 'same')[k:-k] for j in (0, 1)], 1)
    along = np.r_[0, np.cumsum(np.hypot(*np.diff(line, axis=0).T))]; period = w * .05; margin = w * .014
    drawn = ((along - t * w * .09) % period < period * .62) & (line[:, 0] > margin) & (line[:, 0] < w - 1 - margin) & (line[:, 1] < h - margin * 2.4)      # none along the edge of the frame
    turns = np.flatnonzero(np.diff(np.r_[0, drawn.astype(np.int8), 0]))
    cv2.polylines(lay, [np.round(line[s:e] * 8).astype(np.int32) for s, e in zip(turns[::2], turns[1::2]) if e - s > 1], False, 255, max(2, round(w * .008)), cv2.LINE_AA, 3)
    return lay[..., None].astype(np.float32) / 255


def room_off(img, p, a, frame, seed, props=None):
    """Look "ui". The room is lifted off, as an editor removes a background: squares behind, a running outline round the person."""
    main, dark, _, second = _inks(props); f = f32(img); h, w = f.shape[:2]; length = _seconds(props); t = p * length; m = _person(img, frame); person = m[..., None]; up = 1 - _grid(h, w)[1]
    cell = max(2, w // 12); yy, xx = np.ogrid[0:h, 0:w]; squares = dark + ((xx // cell + yy // cell) % 2)[..., None] * (main * .20 + .02)
    k = (ss((_between(t, .1, .6) * 1.3 - up - .02) / .02) * (1 - ss((_between(t, length - .55, .5) * 1.3 - up - .02) / .02)))[..., None] * a
    out = f * (1 - k * (1 - person)) + squares * k * (1 - person); edge = _outline(m, t) * k; return u8(out * (1 - edge) + second * edge)


@lru_cache(maxsize=2)
def _screen(h, w):
    """The dots of a printed page: how far each pixel is from the middle of its dot, in dots."""
    x, y = _grid(h, w); x, y = x * 62, y * 62 * h / w; c, s = math.cos(.42), math.sin(.42); u, v = x * c - y * s, x * s + y * c; return np.hypot(u - np.round(u), v - np.round(v))


def magazine_cut(img, p, a, frame, seed, props=None):
    """Look "cutout". The person is cut from a magazine with scissors, a white edge of paper round them; the room is its print, in dots."""
    main, _, light, _ = _inks(props); length = _seconds(props); t = p * length
    if not .12 <= t < length - .12: return img.copy()
    f = f32(img); h, w = f.shape[:2]; m = _person(img, frame); dot = w / 62
    tone = cv2.resize(cv2.resize(mono(f, 1.25), (max(2, w // 10), max(2, h // 10)), interpolation=cv2.INTER_AREA), (w, h))
    dots = np.clip((np.sqrt(np.clip(1 - tone * .97, .02, 1)) * .74 - _screen(h, w)) * dot * .9 + .5, 0, 1)[..., None]; out = light * (1 - dots) + main * dots
    q = 540 / w if w > 540 else 1.; near = cv2.resize(_blur(m, w * .006), (round(w * q), round(h * q)), interpolation=cv2.INTER_AREA); wide = round(w * q * .056) | 1
    paper, _ = cv2.findContours(cv2.dilate((near > .5).astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (wide, wide))), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    if not paper: return img.copy()
    paper = _shape(h, w, cv2.approxPolyDP(max(paper, key=cv2.contourArea), w * q * .006, True)[:, 0, :] / q)             # straight snips
    hand = np.random.default_rng(seed * 1000 + int(t * 4)); size = 1 + (min(1.035, max(1., .985 / (1 - _head(props)[2]))) - 1) * _out((t - .12) / .22)      # held by hand; never so large that the crown leaves the frame
    M = cv2.getRotationMatrix2D((w / 2, h), (hand.random() - .5), size); M[:, 2] += hand.normal(0, w * .0011, 2); move = lambda layer: cv2.warpAffine(layer, M, (w, h), borderMode=cv2.BORDER_REPLICATE)
    picture, person, paper = move(curve(f, 1.08)), move(m)[..., None], move(paper)[..., None]
    shadow = _blur(cv2.warpAffine(paper, np.float32([[1, 0, w * .012], [0, 1, w * .016]]), (w, h)), w * .008)[..., None]
    out = out * (1 - .38 * shadow); out = out * (1 - paper) + light * paper; out = out * (1 - person) + picture * person; return u8(out if a >= 1 else f * (1 - a) + out * a)


for _fn in (grade_warm, grade_evening): _fn.measure = clip_light
for _fn in (old_days, inside_bubble, magazine_cut): _fn.measure = find_head

EFFECTS = {
    'grade_clean': grade_clean,
    'grade_warm': grade_warm,
    'grade_evening': grade_evening,
    'old_days': old_days,
    'inside_bubble': inside_bubble,
    'bolt_storm': bolt_storm,
    'room_off': room_off,
    'magazine_cut': magazine_cut,
}
for _fn in EFFECTS.values(): _fn.takes_props = True
