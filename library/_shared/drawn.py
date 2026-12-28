"""A frame turned into a drawing: flat tones with ink lines, inks of a colour set, a screen of dots, pencil. The filters of the
drawn themes (inked, manga) are made of it; library/_shared/inked.js draws the same way in the page, for pictures.

Everything takes and answers float pictures, BGR, 0 to 1. The work is done 540 wide, where a line has the weight of a pen, and
only the dots are laid at the full size. Nothing here depends on the frame before, so a still room keeps still lines.
"""
import math
from functools import lru_cache
import cv2
import numpy as np
import lighting
from grading import given, io, lum, ss

WIDE = 540


# ---------------------------------------------------------------- a moment, the person, the room
def seconds(props):
    try: length = float(given(props, 'seconds', 3.))
    except (TypeError, ValueError): return 3.
    return min(max(length, .1), 600.) if math.isfinite(length) else 3.
def held(p, props, a=1., come=.5, go=.45):
    """In, held, and out again, however long the moment is."""
    length = seconds(props); t = p * length; come, go = min(come, length * .3), min(go, length * .26); return io(t / come) * (1 - io((t - length + go) / go)) * a
def blur(a, sigma):
    """A Gaussian blur; a wide one is worked out at a quarter of the size, which nobody can see."""
    if sigma < 6: return cv2.GaussianBlur(a, (0, 0), max(.1, sigma))
    h, w = a.shape[:2]; return cv2.resize(cv2.GaussianBlur(cv2.resize(a, (max(2, w // 4), max(2, h // 4)), interpolation=cv2.INTER_AREA), (0, 0), sigma / 4), (w, h), interpolation=cv2.INTER_CUBIC)
def person(img, frame):
    """The person as a matte that hugs their edge, so that no strip of the old room stays round them."""
    m = lighting.person_mask(img, frame); w = m.shape[1]; return ss((blur(cv2.erode(m, np.ones((max(3, round(w * .005)) | 1,) * 2, np.uint8)), w * .0028) - .28) / .44).astype(np.float32)[..., None]
def empty_room(img, f, frame):
    """The room alone, with the person painted out softly: a blur beside them does not take their colours."""
    m = lighting.person_mask(img, frame); h, w = m.shape; size = (max(2, w // 4), max(2, h // 4)); keep = 1 - cv2.resize(cv2.dilate(m, np.ones((max(3, round(w * .02)) | 1,) * 2, np.uint8)), size, interpolation=cv2.INTER_AREA)
    small = cv2.resize(f, size, interpolation=cv2.INTER_AREA); num, den = small * keep[..., None], keep; s = w * .02; out, filled = num.copy(), den.copy()
    for k in (1, 3, 8): near = cv2.GaussianBlur(num, (0, 0), s * k / 2); part = cv2.GaussianBlur(den, (0, 0), s * k / 2); miss = np.clip(1 - filled, 0, 1); out += near * miss[..., None]; filled += part * miss
    painted = cv2.resize(out / np.maximum(filled, 1e-3)[..., None], (w, h), interpolation=cv2.INTER_CUBIC); near = cv2.resize(1 - keep, (w, h), interpolation=cv2.INTER_LINEAR)[..., None]; return np.clip(f * (1 - near) + painted * near, 0, 1)
def rushing(room, k, frame, x=.5, y=.4, far=.5):
    """The room rushes past from behind a point, as when the speed is doubled."""
    h, w = room.shape[:2]; small = cv2.resize(room, (w // 2, h // 2), interpolation=cv2.INTER_AREA); total = np.zeros_like(small); n = 16
    for i in range(n): z = 1 + far * k * (i + .5 * (frame % 2)) / n; total += cv2.warpAffine(small, np.float32([[z, 0, x * w / 2 * (1 - z)], [0, z, y * h / 2 * (1 - z)]]), (w // 2, h // 2), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    return cv2.resize(total / n, (w, h), interpolation=cv2.INTER_LINEAR)
def cut(m, k):
    """How far a change that opens from the middle of the frame has come, as a matte with a hard, slightly rough edge."""
    h, w = m.shape[:2]; y, x = np.mgrid[0:h, 0:w].astype(np.float32); d = np.hypot((x / w - .5), (y / h - .42) * h / w); return np.clip((k * 1.25 - d) * w / 6 + .5, 0, 1)[..., None]


# ---------------------------------------------------------------- the drawing
def _led(f):
    """Flat areas with their edges kept: every channel is led by the light (He, Sun and Tang, "Guided image filtering")."""
    r, eps = (15, 15), .0042; l = lum(f)[..., 0]; mean = cv2.blur(l, r); var = cv2.blur(l * l, r) - mean * mean + eps; out = np.empty_like(f)
    for c in range(3): m = cv2.blur(f[..., c], r); a = (cv2.blur(l * f[..., c], r) - mean * m) / var; out[..., c] = cv2.blur(a, r) * l + cv2.blur(m - a * mean, r)
    return out
def _lines(l, much=1.):
    """Where the light falls off quickly: thick lines and hairlines (Winnemoller, "XDoG"). 1 is paper, 0 is ink."""
    line = np.ones_like(l)
    for size, tau, phi, k in ((1.5, .975, 88, 1.), (.8, .985, 118, .6)): d = cv2.GaussianBlur(l, (0, 0), size) - tau * cv2.GaussianBlur(l, (0, 0), size * 1.6); line = np.minimum(line, np.clip(1 + np.tanh(phi * np.minimum(d, 0)) * k * much, 0, 1))
    return line
class Plates:
    """What a frame gives to draw with: its flat colours, its light in soft and flat form, and its lines, all `WIDE` across."""
    def __init__(self, f):
        self.size = f.shape[1::-1]; h, w = f.shape[:2]; k = min(1., WIDE / w); small = cv2.resize(f, (round(w * k), round(h * k)), interpolation=cv2.INTER_AREA) if k < 1 else f
        self.flat = _led(small.astype(np.float32)); self.light = lum(self.flat)[..., 0]; self.soft = cv2.GaussianBlur(self.light, (0, 0), 2.); self.line = _lines(self.light)
    def up(self, a): out = cv2.resize(a.astype(np.float32), self.size, interpolation=cv2.INTER_CUBIC) if a.shape[1::-1] != self.size else a.astype(np.float32); return np.clip(out, 0, 1)
def _steps(l, tones, hard=7.): s = l * tones + .15; f = s % 1; return (np.floor(s) + np.clip((f - .5) * hard + .5, 0, 1) - .15) / tones
def in_colour(q, tones=4, keep=.35, sat=1.25, hard=7.):
    """The picture's own colours in a few flat tones, with ink lines. `hard`: how sharp the tones meet; a plain wall needs
    sharper steps than a face."""
    step = _steps(q.soft, tones, hard); lit = (step * (1 - keep) + q.soft * keep + (q.light - q.soft) * .8) * 1.1 + .02
    return q.up((lit[..., None] + (q.flat - q.light[..., None]) * sat) * q.line[..., None])
def in_inks(q, bank, line=.7):
    """The tones in the colours of `bank`, from the darkest to the lightest."""
    n = len(bank); at = np.clip((q.soft * 1.08 - .04) * n - .5, 0, n - 1); one = np.floor(at).astype(int); t = np.clip((at - one - .5) * 22 + .5, 0, 1)[..., None]; bank = np.array(bank, np.float32)
    out = bank[one] + (bank[np.minimum(n - 1, one + 1)] - bank[one]) * t; ln = q.line[..., None]; return q.up(out * ln + bank[0] * (1 - ln) * line)
@lru_cache(maxsize=4)
def _screen(h, w, pitch, turn):
    y, x = np.mgrid[0:h, 0:w].astype(np.float32); c, s = math.cos(turn), math.sin(turn); return ((np.cos((x * c + y * s) * math.pi / pitch) * np.cos((y * c - x * s) * math.pi / pitch) + 1) / 2).astype(np.float32)
def dots(tone, pitch=10., turn=math.pi / 4):
    """A screen of dots at the full size: `tone` 0 is paper, 1 is solid. `pitch` is for a frame 1080 wide."""
    h, w = tone.shape[:2]; pitch = max(3., pitch * w / 1080); return np.clip((_screen(h, w, pitch, turn) - (1 - tone)) * pitch * 1.4 + .5, 0, 1) * (tone > .02)
def in_screen(q, ink, paper, low=.27, high=.6, pitch=10., lines=1.):
    """Ink on paper with a screen of dots between them, as a manga page is printed."""
    l = q.up(q.soft); tone = np.where(l > high, 0, np.where(l < low, 1, dots(.58 - .42 * np.clip((l - low) / (high - low), 0, 1), pitch))); ln = 1 - (1 - q.up(q.line)) * lines; k = (ln * (1 - tone))[..., None]; return ink + (paper - ink) * k
def in_pencil(q, ink, paper):
    """Only the lines, with a light hatch where it is dark."""
    h, w = q.size[1], q.size[0]; l = q.up(q.soft); y, x = np.mgrid[0:h, 0:w].astype(np.float32); p = w / 90; hatch = np.clip(np.abs(((x + y) / p) % 1 - .5) * 6 - 1.0 - 1.5 * np.clip((l - .1) / .3, 0, 1) * -1, 0, 1); shade = np.where(l < .4, hatch, 1); k = np.minimum(q.up(q.line), shade * .45 + .55)[..., None]; return ink + (paper - ink) * k
def contour(m, first, second=0., scale=1.):
    """Two bands round the person: how much of a pixel is ink, and how much is the paper beyond it. Widths for a frame 1080 wide."""
    w = m.shape[1] / 1080; hard = np.clip((blur(m[..., 0], 2.2 * w) - .5) * 3 + .5, 0, 1)
    def grown(r): r = max(1, round(r * w)); return np.clip((cv2.GaussianBlur(cv2.dilate(hard, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1))), (0, 0), 1.6 * w + .3) - .5) * 2.6 + .5, 0, 1)[..., None]
    return grown(first), grown(second) if second else None
