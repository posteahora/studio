"""Frosted glass over a frame, a window round the speaker, and the quiet tools the restrained themes share: a moment that comes
softly and goes, the person apart from the room, where the head is over a whole clip.

Pictures are BGR float, 0 to 1. Each function sees one frame, is deterministic and never changes its input unless it says so.
What must not shake from frame to frame is measured once for the clip (`find_head`, `measure_both`) and read from props["clip"].
"""
import math
from functools import lru_cache
import cv2
import numpy as np
import lighting
from grading import blend, colour, f32, given, io, measure as clip_light, ss, u8

LIGHT = '#EFF1F1'


def seconds(props):
    try: seconds = float(given(props, 'seconds', 3.))
    except (TypeError, ValueError): return 3.
    return min(max(seconds, .1), 600.) if math.isfinite(seconds) else 3.
def held(p, props, a=1., come=.75, go=.6):
    """In softly, held, and out again, however long the moment is."""
    length = seconds(props); t = p * length; come, go = min(come, length * .3), min(go, length * .26); return io(t / come) * (1 - io((t - length + go) / go)) * a


def blur(a, sigma):
    """A Gaussian blur; a wide one is worked out at a quarter of the size, which nobody can see."""
    if sigma < 6: return cv2.GaussianBlur(a, (0, 0), sigma)
    h, w = a.shape[:2]; return cv2.resize(cv2.GaussianBlur(cv2.resize(a, (max(2, w // 4), max(2, h // 4)), interpolation=cv2.INTER_AREA), (0, 0), sigma / 4), (w, h), interpolation=cv2.INTER_CUBIC)


@lru_cache(maxsize=2)
def grid(h, w): y, x = np.mgrid[0:h, 0:w].astype(np.float32); return (x + .5) / w, (y + .5) / h


def find_head(frames):
    """Where the head is over the whole clip, in shares of the frame: {"x", "y": its middle, "top": the crown, "chin"}."""
    faces = np.array([lighting._face(image, -1 - i)[:4] for i, image in enumerate(frames)], np.float32)
    if not len(faces): return {'x': .5, 'y': .4, 'top': .2, 'chin': .54}
    x, y, _, high = np.median(faces, axis=0); return {'x': round(float(x), 4), 'y': round(float(y), 4), 'top': round(float(max(0, y - high * .95)), 4), 'chin': round(float(min(1, y + high * .62)), 4)}
def measure_both(frames): return {**clip_light(frames), **find_head(frames)}
def where(props): clip = given(props, 'clip', {}) or {}; return tuple(float(clip.get(k, v)) for k, v in (('x', .5), ('top', .2), ('chin', .54)))


def parts(img, frame, props):
    """The person as a soft matte, and the part of it that is never graded: the head and the neck."""
    m = lighting.person_mask(img, frame); h, w = m.shape; m = blur(m, w * .003); _, _, chin = where(props)
    return m[..., None], (m * np.clip((chin + .10 - grid(h, w)[1]) / .09, 0, 1))[..., None]


def line_y(img, y, x0=0.):
    """Draws a hairline across the frame at the height y (a share of it), in place."""
    h, w = img.shape[:2]; row, thick = round(y * h), max(1, round(w * .0045))
    if 0 < row < h: img[max(0, row - thick // 2):row - thick // 2 + thick, round(x0 * w):] = 1


def window(props, k):
    """The window of the look, as shares of the frame, round the head of this clip; `k` 0 is the whole frame."""
    x, top, chin = where(props); left = min(.2333, max(.0667, x - .35)); to = (left, min(.131, max(.03, top - .03)), left + .70, min(.86, max(.631, chin + .04)))
    return [a + (b - a) * k for a, b in zip((0, 0, 1, 1), to)]
def inside(h, w, props, k): x0, y0, x1, y1 = window(props, k); return slice(round(y0 * h), round(y1 * h)), slice(round(x0 * w), round(x1 * w))


# ---------------------------------------------------------------- frosted glass
@lru_cache(maxsize=2)
def grain(h, w): return np.random.default_rng(3).normal(0, .0085, (h, w, 1)).astype(np.float32)
@lru_cache(maxsize=2)
def ribs(h, w):
    """How a ribbed pane bends the picture: where each pixel looks, and how much light it lets through."""
    rib = w * .05; x = np.arange(w, dtype=np.float32); middle = (np.floor(x / rib) + .5) * rib; u = (x - middle) / (rib / 2)
    return np.tile(middle + u * rib * 1.9, (h, 1)).astype(np.float32), np.tile(np.arange(h, dtype=np.float32)[:, None], (1, w)), (1 + .10 * u - .16 * np.abs(u) ** 6)[None, :, None].astype(np.float32)


def frost(f, props, veil=.38, ribbed=False):
    """The picture as it is seen through the pane."""
    h, w = f.shape[:2]
    if ribbed: mx, my, light = ribs(h, w); g = cv2.remap(blur(f, w * .010), mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT) * light; veil = .16
    else: g = blur(f, w * .044) + grain(h, w)
    return g * (1 - veil) + colour(props, 'light', LIGHT) * veil


def moved(f, dx, dy):
    """The picture moved by shares of the frame; what the glass covers is filled with its own mirror image."""
    if abs(dx) < 1e-4 and abs(dy) < 1e-4: return f
    h, w = f.shape[:2]; return cv2.warpAffine(f, np.float32([[1, 0, dx * w], [0, 1, dy * h]]), (w, h), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)


def pane(f, glass, side, edge):
    """Lays the pane on the picture from one side as far as `edge` (a share of the frame), with a lit rim and the soft shadow it throws."""
    h, w = f.shape[:2]; upright = side in ('left', 'right'); size = w if upright else h; at = round(edge * size); first = side in ('left', 'top')
    if (first and at <= 0) or (not first and at >= size): return f
    d = np.arange(size, dtype=np.float32) + .5 - at; d = d if first else -d                                           # outside the pane d > 0
    shade = .22 * np.exp(-(np.clip(d, 0, None) / (w * .022)) ** 2) * (d > 0); shade = shade[None, :, None] if upright else shade[:, None, None]; out = f * (1 - shade)
    cut = (slice(None), slice(0, at) if first else slice(at, size)) if upright else (slice(0, at) if first else slice(at, size),); out[cut] = glass[cut]
    rim = max(1, round(w * .0034)); lit = slice(max(0, at - rim), at) if first else slice(at, at + rim); out[(slice(None), lit) if upright else (lit,)] = out[(slice(None), lit) if upright else (lit,)] * .15 + .85
    return out


def frosted_round(img, p, a, frame, seed, props=None):
    """Frosted glass all round a clear window with the speaker in it."""
    f = f32(img); h, w = f.shape[:2]; part = inside(h, w, props, held(p, props)); out = frost(f, props, .2) * a + f * (1 - a); out[part] = f[part]; return u8(out)
def glass_all(img, p, a, frame, seed, props=None):
    """The whole frame goes behind the glass and comes back."""
    f = f32(img); k = held(p, props, a); return u8(f * (1 - k) + frost(f, props, .34) * k)
def glass_down(img, p, a, frame, seed, props=None):
    """The glass comes down over the whole frame."""
    f = f32(img); return blend(img, pane(f, frost(f, props, .34), 'top', held(p, props)), a)
def glass_right(img, p, a, frame, seed, props=None):
    """The glass slides in from the right to the middle and the person makes room for it."""
    k = held(p, props); x, _, _ = where(props); f = moved(f32(img), min(0., max(-.36, .255 - x)) * k, 0); return blend(img, pane(f, frost(f, props), 'right', 1 - .5 * k), a)
def glass_left(img, p, a, frame, seed, props=None):
    """The same from the left."""
    k = held(p, props); x, _, _ = where(props); f = moved(f32(img), max(0., min(.36, .745 - x)) * k, 0); return blend(img, pane(f, frost(f, props), 'left', .5 * k), a)
def _below(props): return min(.8, max(.61, where(props)[2] + .03))
def glass_below(img, p, a, frame, seed, props=None):
    """The glass rises to the chest; the head stays clear."""
    f = f32(img); return blend(img, pane(f, frost(f, props), 'bottom', 1 - (1 - _below(props)) * held(p, props)), a)
def ribbed_below(img, p, a, frame, seed, props=None):
    """The same with a ribbed pane."""
    f = f32(img); return blend(img, pane(f, frost(f, props, ribbed=True), 'bottom', 1 - (1 - _below(props)) * held(p, props)), a)
def glass_above(img, p, a, frame, seed, props=None):
    """The glass comes down over the upper part, and the person goes down under it, head and all."""
    k = held(p, props); _, top, _ = where(props); f = moved(f32(img), 0, max(0., min(.32, .43 - top)) * k); return blend(img, pane(f, frost(f, props), 'top', .41 * k), a)
def glass_behind(img, p, a, frame, seed, props=None):
    """Everything behind the person goes behind the glass; the person stands clear in front of it."""
    f = f32(img); m = lighting.person_mask(img, frame); w = m.shape[1]; person = ss((blur(cv2.erode(m, np.ones((max(3, round(w * .005)) | 1,) * 2, np.uint8)), w * .0028) - .28) / .44).astype(np.float32)[..., None]
    k = held(p, props, a) * (1 - person); return u8(f * (1 - k) + frost(f, props, .30) * k)


for _fn in (frosted_round, glass_right, glass_left, glass_below, ribbed_below, glass_above): _fn.measure = find_head
