"""Nordic's filters. Loaded by library/_shared/effects_engine.load_theme().

    EFFECTS = {name: fn(img, progress, amount, frame, seed, props=None) -> img}     BGR uint8 in and out

Four grades for a whole video ("footage": {"look": ...}), two treatments for one phrase, four moments (two for each look of the
theme) and eight kinds of frosted glass ("where": "all", "amount": 1). A filter treats the picture that is there and adds no
things of its own: what stands on the glass is an overlay (moments/glass-*).

The face keeps its live, natural light and colour in all of the grades: what gets quieter is the room and, a little, the clothes.
Each function sees one frame at a time, is deterministic and never changes its input. What must not shake from frame to frame
(where the head is, the clip's cast) is measured once for the whole clip (`fn.measure`, handed back as props["clip"]).
"""
import math
from functools import lru_cache
import cv2
import numpy as np
import lighting
from grading import blend, colour, corrected, curve, f32, given, grade_clean, io, lum, measure as clip_light, mono, saturate, ss, u8

LIGHT, DARK = '#EFF1F1', '#1D2022'


# ---------------------------------------------------------------- shared
def _seconds(props):
    try: seconds = float(given(props, 'seconds', 3.))
    except (TypeError, ValueError): return 3.
    return min(max(seconds, .1), 600.) if math.isfinite(seconds) else 3.
def _held(p, props, a=1.):
    """In softly, held, and out again, however long the moment is."""
    length = _seconds(props); t = p * length; come, go = min(.75, length * .3), min(.6, length * .26); return io(t / come) * (1 - io((t - length + go) / go)) * a


def _blur(a, sigma):
    """A Gaussian blur; a wide one is worked out at a quarter of the size, which nobody can see."""
    if sigma < 6: return cv2.GaussianBlur(a, (0, 0), sigma)
    h, w = a.shape[:2]; return cv2.resize(cv2.GaussianBlur(cv2.resize(a, (max(2, w // 4), max(2, h // 4)), interpolation=cv2.INTER_AREA), (0, 0), sigma / 4), (w, h), interpolation=cv2.INTER_CUBIC)


@lru_cache(maxsize=2)
def _grid(h, w): y, x = np.mgrid[0:h, 0:w].astype(np.float32); return (x + .5) / w, (y + .5) / h


def find_head(frames):
    """Where the head is over the whole clip, in shares of the frame: {"x", "y": its middle, "top": the crown, "chin"}."""
    faces = np.array([lighting._face(image, -1 - i)[:4] for i, image in enumerate(frames)], np.float32)
    if not len(faces): return {'x': .5, 'y': .4, 'top': .2, 'chin': .54}
    x, y, _, high = np.median(faces, axis=0); return {'x': round(float(x), 4), 'y': round(float(y), 4), 'top': round(float(max(0, y - high * .95)), 4), 'chin': round(float(min(1, y + high * .62)), 4)}
def measure_both(frames): return {**clip_light(frames), **find_head(frames)}
def _head(props): clip = given(props, 'clip', {}) or {}; return tuple(float(clip.get(k, v)) for k, v in (('x', .5), ('top', .2), ('chin', .54)))


def _parts(img, frame, props):
    """The person as a soft matte, and the part of it that is never graded: the head and the neck."""
    m = lighting.person_mask(img, frame); h, w = m.shape; m = _blur(m, w * .003); _, _, chin = _head(props)
    return m[..., None], (m * np.clip((chin + .10 - _grid(h, w)[1]) / .09, 0, 1))[..., None]


def _line_y(img, y, x0=0.):
    """Draws a hairline across the frame at the height y (a share of it), in place."""
    h, w = img.shape[:2]; row, thick = round(y * h), max(1, round(w * .0045))
    if 0 < row < h: img[max(0, row - thick // 2):row - thick // 2 + thick, round(x0 * w):] = 1


# ---------------------------------------------------------------- a whole video
def quiet_room(img, p, a, frame, seed, props=None):
    """The room steps back almost to grey and the clothes a little; the head is left alone."""
    f, skin = corrected(img, props, 1.10); f = saturate(curve(f, 1.06), 1.02, skin, .8); m, head = _parts(img, frame, props); l = lum(f)
    room, cloth = np.clip(l + (f - l) * .25, 0, 1) ** .88, l + (f - l) * .62; return blend(img, room * (1 - m) + (cloth * (1 - head) + f * head) * m, a)


def linen(img, p, a, frame, seed, props=None):
    """Warm cloth and low sun from one side of the room; only a breath of it on the person."""
    f, skin = corrected(img, props, 1.09); f = curve(f, 1.06); m, _ = _parts(img, frame, props); x, y = _grid(*f.shape[:2]); l = lum(f)
    sun = np.clip(1.1 - np.hypot((x - .05) * .9, (y - .1) * .7), 0, 1)[..., None]; room = (l + (f - l) * .8) * np.array([.92, 1, 1.04], np.float32) * (.94 + .16 * sun)
    return blend(img, room * (1 - m) + saturate(f, 1.03, skin, .8) * np.array([.975, 1, 1.012], np.float32) * m, a)


def north_morning(img, p, a, frame, seed, props=None):
    """Cool light of a morning in the north in the room; the skin stays warm."""
    f, skin = corrected(img, props, 1.10); f = curve(f, 1.05); m, head = _parts(img, frame, props); l = lum(f)
    room = np.clip(l + (f - l) * .38, 0, 1) ** .86 * np.array([1.045, 1, .955], np.float32); cloth = (l + (f - l) * .82) * np.array([1.012, 1, .988], np.float32)
    return blend(img, room * (1 - m) + (cloth * (1 - head) + saturate(f, 1.02, skin, .8) * head) * m, a)


# ---------------------------------------------------------------- one phrase
def black_white(img, p, a, frame, seed, props=None):
    """The whole picture goes to a soft black and white and comes back."""
    f = f32(img); k = _held(p, props, a); return u8(f * (1 - k) + np.clip(mono(f, 1.12), 0, 1) ** .88 * k)


def bright_room(img, p, a, frame, seed, props=None):
    """The room fills with light until it is almost a white wall; the person stays as they are."""
    f = f32(img); m = lighting.person_mask(img, frame); w = m.shape[1]; k = _held(p, props, a)
    room = 1 - _blur(cv2.erode(m, np.ones((max(3, round(w * .012)) | 1,) * 2, np.uint8)), w * .011)[..., None]; wall = colour(props, 'light', LIGHT); wall = wall / max(1e-3, wall.max())
    return u8(f * (1 - room * k) + (1 - (1 - lum(f)) * .30) * wall * room * k)


# ---------------------------------------------------------------- a moment for each look
def colour_after_line(img, p, a, frame, seed, props=None):
    """Look "line". A hairline crosses a black and white picture and the colour comes after it."""
    f = f32(img); h, w = f.shape[:2]; k = io((p - .22) / .55); still = np.clip(mono(f, 1.12), 0, 1) * .88 * a + f * (1 - a); x = round((w + 8) * k) - 4
    still = np.broadcast_to(still, f.shape).copy() if still.shape != f.shape else still.copy()
    if x > 0: still[:, :x] = f[:, :x]
    if 0 < x < w: thick = max(1, round(w * .0045)); still[:, max(0, x - thick // 2):x - thick // 2 + thick] = 1
    return u8(still)


def dusk_below_line(img, p, a, frame, seed, props=None):
    """Look "line". Under a line below the chin it is dusk: a place for words on the chest."""
    f = f32(img); h, w = f.shape[:2]; _, _, chin = _head(props); k = _held(p, props); y = 1 - (1 - min(.8, max(.631, chin + .03))) * k; row = round(y * h)
    if row < h: part, l = f[row:], lum(f[row:]); f[row:] = part * (1 - a) + ((l + (part - l) * .35) * .42 + colour(props, 'dark', DARK) * .16) * a; _line_y(f, y, .067)
    return u8(f)


def _window(props, k):
    """The window of the look, as shares of the frame, round the head of this clip; `k` 0 is the whole frame."""
    x, top, chin = _head(props); left = min(.2333, max(.0667, x - .35)); to = (left, min(.131, max(.03, top - .03)), left + .70, min(.86, max(.631, chin + .04)))
    return [a + (b - a) * k for a, b in zip((0, 0, 1, 1), to)]
def _inside(h, w, props, k): x0, y0, x1, y1 = _window(props, k); return slice(round(y0 * h), round(y1 * h)), slice(round(x0 * w), round(x1 * w))


def colour_in_window(img, p, a, frame, seed, props=None):
    """Look "window". Colour stays only in a window round the speaker; the rest is a pale print."""
    f = f32(img); h, w = f.shape[:2]; part = _inside(h, w, props, _held(p, props)); out = np.broadcast_to(mono(f, 1.1) * .45 + colour(props, 'light', LIGHT) * .55, f.shape) * a + f * (1 - a); out[part] = f[part]; return u8(out)


# ---------------------------------------------------------------- frosted glass
@lru_cache(maxsize=2)
def _grain(h, w): return np.random.default_rng(3).normal(0, .0085, (h, w, 1)).astype(np.float32)
@lru_cache(maxsize=2)
def _ribs(h, w):
    """How a ribbed pane bends the picture: where each pixel looks, and how much light it lets through."""
    rib = w * .05; x = np.arange(w, dtype=np.float32); middle = (np.floor(x / rib) + .5) * rib; u = (x - middle) / (rib / 2)
    return np.tile(middle + u * rib * 1.9, (h, 1)).astype(np.float32), np.tile(np.arange(h, dtype=np.float32)[:, None], (1, w)), (1 + .10 * u - .16 * np.abs(u) ** 6)[None, :, None].astype(np.float32)


def _frost(f, props, veil=.38, ribbed=False):
    """The picture as it is seen through the pane."""
    h, w = f.shape[:2]
    if ribbed: mx, my, light = _ribs(h, w); g = cv2.remap(_blur(f, w * .010), mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT) * light; veil = .16
    else: g = _blur(f, w * .044) + _grain(h, w)
    return g * (1 - veil) + colour(props, 'light', LIGHT) * veil


def _moved(f, dx, dy):
    """The picture moved by shares of the frame; what the glass covers is filled with its own mirror image."""
    if abs(dx) < 1e-4 and abs(dy) < 1e-4: return f
    h, w = f.shape[:2]; return cv2.warpAffine(f, np.float32([[1, 0, dx * w], [0, 1, dy * h]]), (w, h), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)


def _pane(f, glass, side, edge):
    """Lays the pane on the picture from one side as far as `edge` (a share of the frame), with a lit rim and the soft shadow it throws."""
    h, w = f.shape[:2]; upright = side in ('left', 'right'); size = w if upright else h; at = round(edge * size); first = side in ('left', 'top')
    if (first and at <= 0) or (not first and at >= size): return f
    d = np.arange(size, dtype=np.float32) + .5 - at; d = d if first else -d                                           # outside the pane d > 0
    shade = .22 * np.exp(-(np.clip(d, 0, None) / (w * .022)) ** 2) * (d > 0); shade = shade[None, :, None] if upright else shade[:, None, None]; out = f * (1 - shade)
    cut = (slice(None), slice(0, at) if first else slice(at, size)) if upright else (slice(0, at) if first else slice(at, size),); out[cut] = glass[cut]
    rim = max(1, round(w * .0034)); lit = slice(max(0, at - rim), at) if first else slice(at, at + rim); out[(slice(None), lit) if upright else (lit,)] = out[(slice(None), lit) if upright else (lit,)] * .15 + .85
    return out


def frosted_round(img, p, a, frame, seed, props=None):
    """Look "window". Frosted glass all round a clear window with the speaker in it."""
    f = f32(img); h, w = f.shape[:2]; part = _inside(h, w, props, _held(p, props)); out = _frost(f, props, .2) * a + f * (1 - a); out[part] = f[part]; return u8(out)
def glass_all(img, p, a, frame, seed, props=None):
    """The whole frame goes behind the glass and comes back."""
    f = f32(img); k = _held(p, props, a); return u8(f * (1 - k) + _frost(f, props, .34) * k)
def glass_down(img, p, a, frame, seed, props=None):
    """The glass comes down over the whole frame."""
    f = f32(img); return blend(img, _pane(f, _frost(f, props, .34), 'top', _held(p, props)), a)
def glass_right(img, p, a, frame, seed, props=None):
    """The glass slides in from the right to the middle and the person makes room for it."""
    k = _held(p, props); x, _, _ = _head(props); f = _moved(f32(img), min(0., max(-.36, .255 - x)) * k, 0); return blend(img, _pane(f, _frost(f, props), 'right', 1 - .5 * k), a)
def glass_left(img, p, a, frame, seed, props=None):
    """The same from the left."""
    k = _held(p, props); x, _, _ = _head(props); f = _moved(f32(img), max(0., min(.36, .745 - x)) * k, 0); return blend(img, _pane(f, _frost(f, props), 'left', .5 * k), a)
def _below(props): return min(.8, max(.61, _head(props)[2] + .03))
def glass_below(img, p, a, frame, seed, props=None):
    """The glass rises to the chest; the head stays clear."""
    f = f32(img); return blend(img, _pane(f, _frost(f, props), 'bottom', 1 - (1 - _below(props)) * _held(p, props)), a)
def ribbed_below(img, p, a, frame, seed, props=None):
    """The same with a ribbed pane."""
    f = f32(img); return blend(img, _pane(f, _frost(f, props, ribbed=True), 'bottom', 1 - (1 - _below(props)) * _held(p, props)), a)
def glass_above(img, p, a, frame, seed, props=None):
    """The glass comes down over the upper part, and the person goes down under it, head and all."""
    k = _held(p, props); _, top, _ = _head(props); f = _moved(f32(img), 0, max(0., min(.32, .43 - top)) * k); return blend(img, _pane(f, _frost(f, props), 'top', .41 * k), a)
def glass_behind(img, p, a, frame, seed, props=None):
    """Everything behind the person goes behind the glass; the person stands clear in front of it."""
    f = f32(img); m = lighting.person_mask(img, frame); w = m.shape[1]; person = ss((_blur(cv2.erode(m, np.ones((max(3, round(w * .005)) | 1,) * 2, np.uint8)), w * .0028) - .28) / .44).astype(np.float32)[..., None]
    k = _held(p, props, a) * (1 - person); return u8(f * (1 - k) + _frost(f, props, .30) * k)


for _fn in (quiet_room, linen, north_morning): _fn.measure = measure_both
for _fn in (dusk_below_line, colour_in_window, frosted_round, glass_right, glass_left, glass_below, ribbed_below, glass_above): _fn.measure = find_head

EFFECTS = {fn.__name__: fn for fn in (grade_clean, quiet_room, linen, north_morning, black_white, bright_room, colour_after_line, dusk_below_line, colour_in_window,
                                      frosted_round, glass_all, glass_down, glass_right, glass_left, glass_below, glass_above, glass_behind, ribbed_below)}
for _fn in EFFECTS.values(): _fn.takes_props = True
