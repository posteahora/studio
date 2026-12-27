"""What a theme's filters share: putting a clip right before it is graded, and grading that leaves skin alone.

`measure` looks at a whole clip once (the pipeline calls it for an effect that carries it as `fn.measure` and passes the
answer as props["clip"]), so nothing pumps from frame to frame. Pictures are BGR; `f` is float32 0..1, `img` is uint8.
Used by library/themes/modern/effects and library/themes/posteahora-launch/effects.
"""
from functools import lru_cache
import cv2
import numpy as np
import lighting

WORK = 540                                                  # width at which soft things (masks, blurs) are worked out


def u8(a): return np.clip(np.rint(a * 255), 0, 255).astype(np.uint8)
def f32(img): return img.astype(np.float32) * (1 / 255)
def given(props, key, default): v = (props or {}).get(key, default); return default if v is None else v
def ss(x): t = np.clip(x, 0, 1); return t * t * (3 - 2 * t)
def io(x): x = min(max(x, 0.), 1.); return 4 * x ** 3 if x < .5 else 1 - (-2 * x + 2) ** 3 / 2
def lum(f): return cv2.transform(f, np.array([[.114, .587, .299]], np.float32))[..., None]
def up(m, img): h, w = img.shape[:2]; m = cv2.resize(m, (w, h), interpolation=cv2.INTER_LINEAR); return m if m.ndim == 3 else m[..., None]
def shrink(img): h, w = img.shape[:2]; k = min(1., WORK / w); return cv2.resize(img, (max(2, round(w * k)), max(2, round(h * k))), interpolation=cv2.INTER_AREA)
def colour(props, role, default): v = str((given(props, 'palette', {}) or {}).get(role, default)).lstrip('#'); return np.array([int(v[k:k + 2], 16) for k in (4, 2, 0)], np.float32) / 255


@lru_cache(maxsize=16)
def curve_table(contrast, pivot):
    x = np.linspace(0, 1, 1024, dtype=np.float32)           # filmic contrast round a pivot, both ends pinned
    return np.where(x < pivot, pivot * (x / pivot) ** contrast, 1 - (1 - pivot) * ((1 - x) / (1 - pivot)) ** contrast).astype(np.float32)
def curve(f, contrast, pivot=.45): return curve_table(contrast, pivot)[(np.clip(f, 0, 1) * 1023 + .5).astype(np.int32)]


def skin_of(small):
    """0..1: how much a pixel looks like skin, softened, at working size."""
    hsv = cv2.cvtColor(f32(small), cv2.COLOR_BGR2HSV); d = np.minimum(np.abs(hsv[..., 0] - 18), 360 - np.abs(hsv[..., 0] - 18))
    m = ss(1 - (d - 14) / 20) * ss((hsv[..., 1] - .08) / .14) * ss((.85 - hsv[..., 1]) / .2)
    return cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.6)


def measure(frames):
    """The clip's cast and the brightness of its face, from a few frames spread over it: {"wb": [b, g, r], "gain": n}."""
    casts, gains = [], []
    for i, image in enumerate(frames):
        person = cv2.resize(lighting.person_mask(image, -1 - i), (216, 384)); f = f32(cv2.resize(image, (216, 384), interpolation=cv2.INTER_AREA)); l = lum(f)[..., 0]
        wall = f[(person < .2) & (f.max(-1) - f.min(-1) < .14) & (l > .25) & (l < .95)]
        if len(wall) > 300: mean = wall.mean(0); casts.append(np.clip(mean.mean() / mean, .88, 1.12))
        x, y, fw, fh = lighting._face(image, -1 - i); face = l[int(max(0, y - fh * .3) * 384):int((y + fh * .3) * 384), int(max(0, x - fw * .3) * 216):int((x + fw * .3) * 216)]
        if face.size: gains.append(np.clip(.70 / max(.1, float(np.median(face))), 1., 2.2))
    return {'wb': [round(float(v), 4) for v in np.median(casts, axis=0)] if casts else [1., 1., 1.], 'gain': round(float(np.median(gains)), 4) if gains else 1.}


def corrected(img, props, lift):
    """The clip put right: most of its cast taken out, the face brought up without burning the whites, a little depth."""
    clip = given(props, 'clip', {}) or {}; wb = 1 + (np.array(clip.get('wb', [1, 1, 1]), np.float32) - 1) * .6 + np.array([-.012, 0, .012], np.float32)
    gain = float(clip.get('gain', 1.)) * lift; x = np.arange(256, dtype=np.float32)[:, None] / 255 * wb
    table = (1 - (1 - np.clip(x, 0, 1)) ** gain if gain > 1 else np.clip(x * gain, 0, 1)).astype(np.float32)
    f = cv2.merge([table[:, c][img[..., c]] for c in range(3)])
    small = shrink(img); skin = up(skin_of(small), img); l = lum(f)
    low = up(cv2.GaussianBlur(cv2.resize(l, small.shape[1::-1], interpolation=cv2.INTER_AREA), (0, 0), small.shape[1] * .045), img)
    return np.clip(f + (l - low) * .14 * (1 - skin), 0, 1), skin


def saturate(f, k, skin, keep): l = lum(f); s = skin * keep; return l + (f - l) * (k * (1 - s) + s)
def blend(img, f, a): return u8(f if a >= 1 else f32(img) * (1 - a) + f * a)


def grade_clean(img, p, a, frame, seed, props=None):
    f, skin = corrected(img, props, 1.10); return blend(img, saturate(curve(f, 1.16), 1.07, skin, .8), a)


grade_clean.measure = measure


def mono(f, contrast=1.32): return curve(cv2.transform(f, np.array([[.06, .50, .44]], np.float32)), contrast, .5)[..., None]      # black and white from green and red: kind to skin
