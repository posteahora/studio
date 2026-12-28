"""Nordic's filters. Loaded by library/_shared/effects_engine.load_theme().

    EFFECTS = {name: fn(img, progress, amount, frame, seed, props=None) -> img}     BGR uint8 in and out

Four grades for a whole video ("footage": {"look": ...}), two treatments for one phrase, four moments (two for each look of the
theme) and eight kinds of frosted glass ("where": "all", "amount": 1). A filter treats the picture that is there and adds no
things of its own: what stands on the glass is an overlay (moments/glass-*).

The face keeps its live, natural light and colour in all of the grades: what gets quieter is the room and, a little, the clothes.
The glass itself is shared
with the restrained themes: library/_shared/glass.py.
Each function sees one frame at a time, is deterministic and never changes its input. What must not shake from frame to frame
(where the head is, the clip's cast) is measured once for the whole clip (`fn.measure`, handed back as props["clip"]).
"""
import cv2
import numpy as np
import lighting
from glass import blur, find_head, frosted_round, glass_above, glass_all, glass_behind, glass_below, glass_down, glass_left, glass_right, grid, held, inside, line_y, measure_both, parts, ribbed_below, where
from grading import blend, colour, corrected, curve, f32, grade_clean, io, lum, mono, saturate, u8

LIGHT, DARK = '#EFF1F1', '#1D2022'


# ---------------------------------------------------------------- a whole video
def quiet_room(img, p, a, frame, seed, props=None):
    """The room steps back almost to grey and the clothes a little; the head is left alone."""
    f, skin = corrected(img, props, 1.10); f = saturate(curve(f, 1.06), 1.02, skin, .8); m, head = parts(img, frame, props); l = lum(f)
    room, cloth = np.clip(l + (f - l) * .25, 0, 1) ** .88, l + (f - l) * .62; return blend(img, room * (1 - m) + (cloth * (1 - head) + f * head) * m, a)


def linen(img, p, a, frame, seed, props=None):
    """Warm cloth and low sun from one side of the room; only a breath of it on the person."""
    f, skin = corrected(img, props, 1.09); f = curve(f, 1.06); m, _ = parts(img, frame, props); x, y = grid(*f.shape[:2]); l = lum(f)
    sun = np.clip(1.1 - np.hypot((x - .05) * .9, (y - .1) * .7), 0, 1)[..., None]; room = (l + (f - l) * .8) * np.array([.92, 1, 1.04], np.float32) * (.94 + .16 * sun)
    return blend(img, room * (1 - m) + saturate(f, 1.03, skin, .8) * np.array([.975, 1, 1.012], np.float32) * m, a)


def north_morning(img, p, a, frame, seed, props=None):
    """Cool light of a morning in the north in the room; the skin stays warm."""
    f, skin = corrected(img, props, 1.10); f = curve(f, 1.05); m, head = parts(img, frame, props); l = lum(f)
    room = np.clip(l + (f - l) * .38, 0, 1) ** .86 * np.array([1.045, 1, .955], np.float32); cloth = (l + (f - l) * .82) * np.array([1.012, 1, .988], np.float32)
    return blend(img, room * (1 - m) + (cloth * (1 - head) + saturate(f, 1.02, skin, .8) * head) * m, a)


# ---------------------------------------------------------------- one phrase
def black_white(img, p, a, frame, seed, props=None):
    """The whole picture goes to a soft black and white and comes back."""
    f = f32(img); k = held(p, props, a); return u8(f * (1 - k) + np.clip(mono(f, 1.12), 0, 1) ** .88 * k)


def bright_room(img, p, a, frame, seed, props=None):
    """The room fills with light until it is almost a white wall; the person stays as they are."""
    f = f32(img); m = lighting.person_mask(img, frame); w = m.shape[1]; k = held(p, props, a)
    room = 1 - blur(cv2.erode(m, np.ones((max(3, round(w * .012)) | 1,) * 2, np.uint8)), w * .011)[..., None]; wall = colour(props, 'light', LIGHT); wall = wall / max(1e-3, wall.max())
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
    f = f32(img); h, w = f.shape[:2]; _, _, chin = where(props); k = held(p, props); y = 1 - (1 - min(.8, max(.631, chin + .03))) * k; row = round(y * h)
    if row < h: part, l = f[row:], lum(f[row:]); f[row:] = part * (1 - a) + ((l + (part - l) * .35) * .42 + colour(props, 'dark', DARK) * .16) * a; line_y(f, y, .067)
    return u8(f)


def colour_in_window(img, p, a, frame, seed, props=None):
    """Look "window". Colour stays only in a window round the speaker; the rest is a pale print."""
    f = f32(img); h, w = f.shape[:2]; part = inside(h, w, props, held(p, props)); out = np.broadcast_to(mono(f, 1.1) * .45 + colour(props, 'light', LIGHT) * .55, f.shape) * a + f * (1 - a); out[part] = f[part]; return u8(out)


for _fn in (quiet_room, linen, north_morning): _fn.measure = measure_both
for _fn in (dusk_below_line, colour_in_window): _fn.measure = find_head

EFFECTS = {fn.__name__: fn for fn in (grade_clean, quiet_room, linen, north_morning, black_white, bright_room, colour_after_line, dusk_below_line, colour_in_window,
                                      frosted_round, glass_all, glass_down, glass_right, glass_left, glass_below, glass_above, glass_behind, ribbed_below)}
for _fn in EFFECTS.values(): _fn.takes_props = True
