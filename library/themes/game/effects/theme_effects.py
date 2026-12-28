"""Game's filters. Loaded by library/_shared/effects_engine.load_theme().

    EFFECTS = {name: fn(img, progress, amount, frame, seed, props=None) -> img}     BGR uint8 in and out

Three grades for a whole video ("footage": {"look": ...}) and nine treatments for one phrase. What turns into a game is the
world behind the speaker: the person keeps their live, natural light and colour in all of them but `all_pixels` and `old_tube`,
which are over in a moment. A filter treats the picture that is there and adds no things of its own.

Each function sees one frame at a time, is deterministic and never changes its input. What must not shake from frame to frame
is measured once for the whole clip (`fn.measure`, handed back as props["clip"]).
"""
import math
from functools import lru_cache
import cv2
import numpy as np
import lighting
from grading import blend, colour, corrected, curve, f32, given, grade_clean, io, lum, saturate, ss, u8

MAIN, DARK, PAPER, SECOND = '#4DB8FF', '#17182F', '#FFF4DA', '#FFC42E'
BAYER = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]], np.float32) / 16 - .47


# ---------------------------------------------------------------- shared
def _seconds(props):
    try: seconds = float(given(props, 'seconds', 3.))
    except (TypeError, ValueError): return 3.
    return min(max(seconds, .1), 600.) if math.isfinite(seconds) else 3.
def _held(p, props, a=1., come=.5, go=.45):
    """In, held, and out again, however long the moment is."""
    length = _seconds(props); t = p * length; come, go = min(come, length * .3), min(go, length * .26); return io(t / come) * (1 - io((t - length + go) / go)) * a


def _blur(a, sigma):
    """A Gaussian blur; a wide one is worked out at a quarter of the size, which nobody can see."""
    if sigma < 6: return cv2.GaussianBlur(a, (0, 0), max(.1, sigma))
    h, w = a.shape[:2]; return cv2.resize(cv2.GaussianBlur(cv2.resize(a, (max(2, w // 4), max(2, h // 4)), interpolation=cv2.INTER_AREA), (0, 0), sigma / 4), (w, h), interpolation=cv2.INTER_CUBIC)


@lru_cache(maxsize=2)
def _grid(h, w): y, x = np.mgrid[0:h, 0:w].astype(np.float32); return (x + .5) / w, (y + .5) / h


def _person(img, frame):
    """The person as a matte that hugs their edge, so that no strip of the old room stays round them."""
    m = lighting.person_mask(img, frame); w = m.shape[1]; return ss((_blur(cv2.erode(m, np.ones((max(3, round(w * .005)) | 1,) * 2, np.uint8)), w * .0028) - .28) / .44).astype(np.float32)[..., None]


def _room(img, f, frame):
    """The room alone, with the person painted out softly: a large square or a blur beside them does not take their colours."""
    m = lighting.person_mask(img, frame); h, w = m.shape; size = (max(2, w // 4), max(2, h // 4)); keep = 1 - cv2.resize(cv2.dilate(m, np.ones((max(3, round(w * .02)) | 1,) * 2, np.uint8)), size, interpolation=cv2.INTER_AREA)
    small = cv2.resize(f, size, interpolation=cv2.INTER_AREA); num, den = small * keep[..., None], keep; s = w * .02; out, filled = num.copy(), den.copy()
    for k in (1, 3, 8): blur = cv2.GaussianBlur(num, (0, 0), s * k / 2); part = cv2.GaussianBlur(den, (0, 0), s * k / 2); miss = np.clip(1 - filled, 0, 1); out += blur * miss[..., None]; filled += part * miss
    painted = cv2.resize(out / np.maximum(filled, 1e-3)[..., None], (w, h), interpolation=cv2.INTER_CUBIC); near = cv2.resize(1 - keep, (w, h), interpolation=cv2.INTER_LINEAR)[..., None]; return np.clip(f * (1 - near) + painted * near, 0, 1)


def _squares(f, across):
    """The picture in squares, `across` of them side by side."""
    h, w = f.shape[:2]; n = max(2, round(across)); small = cv2.resize(f, (n, max(2, round(n * h / w))), interpolation=cv2.INTER_AREA); return cv2.resize(small, (w, h), interpolation=cv2.INTER_NEAREST)
def _behind(img, f, room, k, frame): m = _person(img, frame); return u8(f * (1 - k * (1 - m)) + room * k * (1 - m))


# ---------------------------------------------------------------- a whole video
def day_level(img, p, a, frame, seed, props=None):
    """The room gets the clear, full colours of a sunny level; the person only a good light."""
    f, skin = corrected(img, props, 1.10); f = curve(f, 1.06); m = _person(img, frame); l = lum(f); room = np.clip(l + (f - l) * 1.55, 0, 1) ** .9; tint = colour(props, 'main', MAIN); k = .30 * ss((l - .25) / .5); room = room * (1 - k) + (tint * .55 + l * .5) * k
    return blend(img, room * (1 - m) + saturate(f, 1.05, skin, .8) * m, a)


def night_level(img, p, a, frame, seed, props=None):
    """Night falls in the room, in the dark colour of the set; the person stays in their own light."""
    f, skin = corrected(img, props, 1.12); f = curve(f, 1.06); m = _person(img, frame); l = lum(f); dark, main = colour(props, 'dark', DARK), colour(props, 'main', MAIN)
    room = (l + (f - l) * .45) * .40 + dark * .30 + main * (l ** 2) * .20; return blend(img, room * (1 - m) + saturate(f, 1.04, skin, .8) * m, a)


# ---------------------------------------------------------------- one phrase
def world_pixels(img, p, a, frame, seed, props=None):
    """The room falls into larger and larger squares behind the person and comes back."""
    k = _held(p, props, a, .7, .6); f = f32(img)
    if k <= .02: return img.copy()
    return _behind(img, f, _squares(_room(img, f, frame), 13 * (110 / 13) ** (1 - round(k * 5) / 5)), min(1., k * 6), frame)


def world_two_tones(img, p, a, frame, seed, props=None):
    """The room is drawn in two colours of the set, in dots, as on the first pocket consoles."""
    k = _held(p, props, a); f = f32(img); h, w = f.shape[:2]; n = 120; m_ = round(n * h / w); l = cv2.resize(lum(_room(img, f, frame)), (n, m_), interpolation=cv2.INTER_AREA).reshape(m_, n); low, high = np.percentile(l, (4, 96)); l = np.clip((l - low) / max(.08, high - low), 0, 1)
    on = (l + np.tile(BAYER, (m_ // 4 + 1, n // 4 + 1))[:m_, :n] * .9 > .5).astype(np.float32)[..., None]; dark, main = colour(props, 'dark', DARK), colour(props, 'main', MAIN); room = cv2.resize((dark * (1 - on) + main * on).astype(np.float32), (w, h), interpolation=cv2.INTER_NEAREST); return _behind(img, f, room, k, frame)


def world_in_colours(img, p, a, frame, seed, props=None):
    """The room goes into the colours of the set, from the dark one to the light one; its shapes stay."""
    k = _held(p, props, a); f = f32(img); l = np.clip((lum(f) - .06) / .8, 0, 1); dark, main, light = colour(props, 'dark', DARK), colour(props, 'main', MAIN), colour(props, 'light', PAPER)
    room = np.where(l < .55, dark + (main - dark) * (l / .55), main + (light - main) * ((l - .55) / .45)).astype(np.float32); return _behind(img, f, room, k, frame)


def paused_world(img, p, a, frame, seed, props=None):
    """The room goes soft and dark, as behind the window of a pause; the person stays clear."""
    k = _held(p, props, a); f = f32(img); room = _blur(_room(img, f, frame), f.shape[1] * .03); room = (lum(room) * .35 + room * .65) * .42 + colour(props, 'dark', DARK) * .22; return _behind(img, f, room, k, frame)


def boost(img, p, a, frame, seed, props=None):
    """The room rushes past from behind the person's head, as when the speed is doubled."""
    k = _held(p, props, a, .35, .4); f = f32(img); h, w = f.shape[:2]; clip = given(props, 'clip', {}) or {}; cx, cy = float(clip.get('x', .5)) * w, float(clip.get('y', .4)) * h; small = cv2.resize(_room(img, f, frame), (w // 2, h // 2), interpolation=cv2.INTER_AREA); total = np.zeros_like(small); n = 14
    for i in range(n): z = 1 + .34 * k * (i + .5 * (frame % 2)) / n; total += cv2.warpAffine(small, np.float32([[z, 0, cx / 2 * (1 - z)], [0, z, cy / 2 * (1 - z)]]), (w // 2, h // 2), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    room = cv2.resize(total / n, (w, h), interpolation=cv2.INTER_LINEAR); return _behind(img, f, room * 1.05, min(1., k * 3), frame)


def power_light(img, p, a, frame, seed, props=None):
    """The person's edge lights up in the signal colour and the room goes a little darker, as when a hero grows stronger."""
    k = _held(p, props, a, .4, .5); f = f32(img); m = _person(img, frame); w = f.shape[1]; beat = .85 + .15 * math.sin(p * _seconds(props) * 7); second = colour(props, 'second', SECOND)
    glow = np.clip(_blur(m[..., 0], w * .045) * 1.5, 0, 1)[..., None] * (1 - m); near = np.clip(_blur(m[..., 0], w * .010) * 1.9, 0, 1)[..., None] * (1 - m); inner = m * (1 - _blur(m[..., 0], w * .016)[..., None]) * .75
    out = f * (1 - .42 * k * (1 - m)); lit = np.clip(glow * .55 * beat + near * .6, 0, 1) * k; out = out * (1 - lit) + (second * .9 + .1) * lit; return u8(out + second * inner * k * .8)


def boss_room(img, p, a, frame, seed, props=None):
    """The light goes from the room towards the person and the picture comes slowly nearer: something serious is said."""
    k = _held(p, props, a, .8, .5); f = f32(img); h, w = f.shape[:2]; clip = given(props, 'clip', {}) or {}; x0, y0 = float(clip.get('x', .5)), float(clip.get('y', .4)); m = _person(img, frame); x, y = _grid(h, w); far = ss((np.hypot((x - x0) * 1.1, (y - y0 - .08) * .95) - .26) / .42)[..., None].astype(np.float32); l = lum(f)
    room = (l + (f - l) * .5) * (.62 - .42 * far) + colour(props, 'dark', DARK) * .14; out = f * (1 - k * (1 - m)) + room * k * (1 - m); out = out * (1 - .34 * k * far * m); z = 1 + .07 * k; return u8(cv2.warpAffine(out, np.float32([[z, 0, x0 * w * (1 - z)], [0, z, y0 * h * (1 - z)]]), (w, h), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT))


def all_pixels(img, p, a, frame, seed, props=None):
    """The whole picture, the person too, goes to large squares for a moment and comes back. Give it a second."""
    k = _held(p, props, a, .4, .4); step = round(k * 7) / 7; return img.copy() if step <= 0 else u8(_squares(f32(img), 20 * (216 / 20) ** (1 - step)))


@lru_cache(maxsize=2)
def _tube(h, w):
    x, y = _grid(h, w); u, v = x * 2 - 1, y * 2 - 1; bend = lambda a, b, q: a * (1 + q * b * b); bx, by = bend(u, v, .035), bend(v, u, .025); e = np.maximum(np.abs(bx), np.abs(by)); return ((bx + 1) / 2 * w - .5).astype(np.float32), ((by + 1) / 2 * h - .5).astype(np.float32), (1 - ss((e - .985) / .02))[..., None].astype(np.float32), (1 - .28 * ss((np.hypot(u, v) - .75) / .6))[..., None].astype(np.float32)
def old_tube(img, p, a, frame, seed, props=None):
    """The picture as an old tube shows it: a little round, in fine rows, glowing where it is bright."""
    k = _held(p, props, a, .35, .35); f = f32(img); h, w = f.shape[:2]; mx, my, seen, light = _tube(h, w); g = cv2.remap(f, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE); g = g + np.clip(_blur(g, w * .012) - .6, 0, 1) * .35; rows = max(3., h / 240); y = np.arange(h, dtype=np.float32)
    g = g * (1 - .26 * (.5 + .5 * np.cos(y / rows * 2 * np.pi)))[:, None, None] * 1.10 * light * seen; return u8(f * (1 - k) + g * k)


def find_head(frames):
    """The middle of the head over the whole clip, in shares of the frame."""
    faces = np.array([lighting._face(image, -1 - i)[:4] for i, image in enumerate(frames)], np.float32)
    if not len(faces): return {'x': .5, 'y': .4}
    x, y, _, _ = np.median(faces, axis=0); return {'x': round(float(x), 4), 'y': round(float(y), 4)}


for _fn in (day_level, night_level): _fn.measure = grade_clean.measure
for _fn in (boost, boss_room): _fn.measure = find_head
EFFECTS = {fn.__name__: fn for fn in (grade_clean, day_level, night_level, world_pixels, world_two_tones, world_in_colours, paused_world, boost, power_light, boss_room, all_pixels, old_tube)}
for _fn in EFFECTS.values(): _fn.takes_props = True
