"""Comic's filters. Loaded by library/_shared/effects_engine.load_theme().

    EFFECTS = {name: fn(img, progress, amount, frame, seed, props=None) -> img}     BGR uint8 in and out

Three grades for a whole video ("footage": {"look": ...}) and nine treatments for one phrase. The shot itself becomes the
drawing: a filter treats the picture that is there and adds no things of its own. In a grade the person keeps their live,
natural light and colour. Each function sees one frame at a time, is deterministic and never changes its input.
"""
import math
import cv2
import numpy as np
from drawn import Plates, blur, contour, cut, dots, empty_room, held, in_colour, in_inks, in_pencil, person, rushing, seconds
from grading import blend, colour, corrected, curve, f32, grade_clean, io, lum, saturate, ss, u8

MAIN, DARK, PAPER, SECOND = '#1FB5E8', '#14131F', '#FBF3E2', '#FFD02E'


def _behind(f, room, k, m): return u8(f * (1 - k * (1 - m)) + room * k * (1 - m))


# ---------------------------------------------------------------- a whole video
def drawn_world(img, p, a, frame, seed, props=None):
    """The room is a drawing in its own colours from the first second to the last; the person stays filmed."""
    f, skin = corrected(img, props, 1.12); f = curve(f, 1.05); m = person(img, frame); return blend(img, in_colour(Plates(f), hard=22.) * (1 - m) + saturate(f, 1.05, skin, .8) * m, a)


def old_paper(img, p, a, frame, seed, props=None):
    """Warm paper under the picture: soft whites, clear colours in the room, the face almost as filmed."""
    f, skin = corrected(img, props, 1.12); f = curve(f, 1.08); m = person(img, frame); l = lum(f); paper = colour(props, 'light', PAPER); room = np.clip(l + (f - l) * 1.35, 0, 1) * (1 - .55 * (1 - paper)) + .02
    return blend(img, room * (1 - m) + saturate(f, 1.05, skin, .8) * (1 - .18 * (1 - paper)) * m, a)


# ---------------------------------------------------------------- one phrase
def world_drawn(img, p, a, frame, seed, props=None):
    """The room turns into a drawing round the person, from the middle to the edges, and back."""
    k = held(p, props, a, .5, .5); f = f32(img)
    if k <= .01: return img.copy()
    m = person(img, frame); return _behind(f, in_colour(Plates(f), hard=22.), cut(f, k), m)


def person_drawn(img, p, a, frame, seed, props=None):
    """The person turns into a drawing with a thick ink edge; the room stays filmed."""
    k = held(p, props, a, .4, .4); f = f32(img)
    if k <= .01: return img.copy()
    m = person(img, frame); ink, _ = contour(m, 5 * k); c = cut(f, k); out = f * (1 - ink * c) + colour(props, 'dark', DARK) * ink * c; return u8(out * (1 - m) + (in_colour(Plates(f)) * c + f * (1 - c)) * m)


def all_drawn(img, p, a, frame, seed, props=None):
    """The whole picture becomes a drawing, the person too."""
    k = held(p, props, a, .5, .5); f = f32(img)
    if k <= .01: return img.copy()
    c = cut(f, k); return u8(f * (1 - c) + in_colour(Plates(f)) * c)


def world_in_inks(img, p, a, frame, seed, props=None):
    """The room is printed in the inks of the set, dark, main and light; its shapes stay."""
    k = held(p, props, a); f = f32(img)
    if k <= .01: return img.copy()
    dark, main, light = colour(props, 'dark', DARK), colour(props, 'main', MAIN), colour(props, 'light', PAPER); return _behind(f, in_inks(Plates(f), [dark, dark * .45 + main * .55, main, light]), k, person(img, frame))


def world_in_dots(img, p, a, frame, seed, props=None):
    """The room turns into large printed dots of the main colour on paper. The dots grow into place."""
    k = held(p, props, a); f = f32(img)
    if k <= .01: return img.copy()
    q = Plates(f); tone = np.clip(1.06 - q.up(q.soft) * 1.15, .05, 1) * (.35 + .65 * k); light, main, dark = colour(props, 'light', PAPER), colour(props, 'main', MAIN), colour(props, 'dark', DARK); d = dots(tone, 26.)[..., None]; ln = q.up(q.line)[..., None]
    return _behind(f, (light * (1 - d) + main * d) * ln + dark * (1 - ln), min(1., k * 1.6), person(img, frame))


def ink_night(img, p, a, frame, seed, props=None):
    """The room falls into deep ink with a little of the main colour left in the light places: something serious is said."""
    k = held(p, props, a, .7, .6); f = f32(img)
    if k <= .01: return img.copy()
    dark, main, second = colour(props, 'dark', DARK), colour(props, 'main', MAIN), colour(props, 'second', SECOND); m = person(img, frame); room = in_inks(Plates(f * .82), [dark * .8, dark, dark * .62 + main * .38, dark * .3 + main * .7]); near = np.clip(blur(m[..., 0], img.shape[1] * .010) * 1.7, 0, 1)[..., None] * m; edge = m * (1 - np.clip(blur(m[..., 0], img.shape[1] * .012)[..., None], 0, 1))
    return u8(np.clip(f * (1 - k * (1 - m)) + room * k * (1 - m) + second * edge * k * .5, 0, 1))


def pencil_first(img, p, a, frame, seed, props=None):
    """The picture is a pencil sketch on paper, and the living picture rises in it from below. For a beginning."""
    t = p * seconds(props); length = seconds(props); k = io((t - length * .34) / max(.2, length * .5)); f = f32(img)
    if k >= .999: return img.copy()
    q = Plates(f); h, w = f.shape[:2]; y = (np.arange(h, dtype=np.float32) / h)[:, None, None]; sketch = in_pencil(q, colour(props, 'dark', DARK), colour(props, 'light', PAPER)); drawn = in_colour(q)
    up1, up2 = np.clip((y - 1.02 + k * 1.3) * h / 5, 0, 1), np.clip((y - 1.02 + (k * 1.3 - .24)) * h / 5, 0, 1); out = sketch * (1 - up1) + drawn * up1; out = out * (1 - up2) + f * up2; return u8(f * (1 - a) + out * a)


def cut_out(img, p, a, frame, seed, props=None):
    """The person stands out like a cut-out: an ink line and a broad band of paper round them, the room a little darker."""
    k = held(p, props, a, .35, .35); f = f32(img)
    if k <= .01: return img.copy()
    m = person(img, frame); ink, paper = contour(m, 4 * k + .5, 17 * k + 1); room = f * (1 - .34 * k); out = room * (1 - paper) + colour(props, 'light', PAPER) * paper; out = out * (1 - ink) + colour(props, 'dark', DARK) * ink; j = min(1., k * 4); return u8((out * (1 - m) + f * m) * j + f * (1 - j))


def rush_past(img, p, a, frame, seed, props=None):
    """The room, printed in the inks of the set, rushes past behind the person's head: speed, growth, "and then it took off"."""
    k = held(p, props, a, .35, .4); f = f32(img)
    if k <= .01: return img.copy()
    main, light, dark = colour(props, 'main', MAIN), colour(props, 'light', PAPER), colour(props, 'dark', DARK); l = np.clip((lum(rushing(empty_room(img, f, frame), k, frame)) - .5) * 1.6 + .55, 0, 1); room = np.where(l < .5, dark * .4 + main * .6 + (main - dark) * .8 * l, main + (light - main) * (l * 2 - 1)).astype(np.float32); return _behind(f, room, min(1., k * 3), person(img, frame))


for _fn in (drawn_world, old_paper): _fn.measure = grade_clean.measure
EFFECTS = {fn.__name__: fn for fn in (grade_clean, drawn_world, old_paper, world_drawn, person_drawn, all_drawn, world_in_inks, world_in_dots, ink_night, pencil_first, cut_out, rush_past)}
for _fn in EFFECTS.values(): _fn.takes_props = True
