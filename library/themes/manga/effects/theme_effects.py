"""Manga's filters. Loaded by library/_shared/effects_engine.load_theme().

    EFFECTS = {name: fn(img, progress, amount, frame, seed, props=None) -> img}     BGR uint8 in and out

Three grades for a whole video ("footage": {"look": ...}) and seven treatments for one phrase. The world goes black and white
and the person stays in colour, filmed or drawn; only `whole_page` prints the person too, for a moment. A filter adds no things
of its own. Each function sees one frame at a time, is deterministic and never changes its input.
"""
import cv2
import numpy as np
from drawn import Plates, blur, contour, cut, dots, empty_room, held, in_colour, in_pencil, in_screen, person, rushing
from grading import blend, colour, corrected, curve, f32, grade_clean, lum, mono, saturate, ss, u8

MAIN, DARK, WHITE = '#FF3E86', '#14131F', np.ones(3, np.float32)


def _behind(f, room, k, m): return u8(f * (1 - k * (1 - m)) + room * k * (1 - m))
def _ink(props): return colour(props, 'dark', DARK)


# ---------------------------------------------------------------- a whole video
def grey_world(img, p, a, frame, seed, props=None):
    """The room is black and white, light and even; the person is in colour, as filmed."""
    f, skin = corrected(img, props, 1.12); f = curve(f, 1.05); m = person(img, frame); room = np.clip(mono(f, 1.15) * 1.02 + .05, 0, 1) * WHITE; return blend(img, room * (1 - m) + saturate(f, 1.05, skin, .8) * m, a)


def page_world(img, p, a, frame, seed, props=None):
    """The room is a manga page, ink and dots, from the first second to the last; the person stays filmed, in colour."""
    f, skin = corrected(img, props, 1.12); f = curve(f, 1.05); m = person(img, frame); return blend(img, in_screen(Plates(f), _ink(props), WHITE, .16, .56) * (1 - m) + saturate(f, 1.05, skin, .8) * m, a)


# ---------------------------------------------------------------- one phrase
def world_to_page(img, p, a, frame, seed, props=None):
    """Ink and dots run over the room from the middle to the edges; the person stays in colour."""
    k = held(p, props, a, .5, .5); f = f32(img)
    if k <= .01: return img.copy()
    return _behind(f, in_screen(Plates(f), _ink(props), WHITE, .2, .58), cut(f, k), person(img, frame))


def hero_in_colour(img, p, a, frame, seed, props=None):
    """The person becomes a drawing in full colour on a black and white page: the panel of the hero."""
    k = held(p, props, a, .5, .5); f = f32(img)
    if k <= .01: return img.copy()
    q = Plates(f); m = person(img, frame); ink, white = contour(m, 5, 15); page = in_screen(q, _ink(props), WHITE, .2, .58); page = page * (1 - white) + white; page = page * (1 - ink) + _ink(props) * ink; c = cut(f, k); return u8(f * (1 - c) + (page * (1 - m) + in_colour(q) * m) * c)


def one_colour(img, p, a, frame, seed, props=None):
    """The room is printed in dots of the one colour of the set on white."""
    k = held(p, props, a); f = f32(img)
    if k <= .01: return img.copy()
    q = Plates(f); d = dots(np.clip(1. - q.up(q.soft) * 1.1, .05, 1) * (.35 + .65 * k), 20.)[..., None]; ln = q.up(q.line)[..., None]; return _behind(f, (1 - d + colour(props, 'main', MAIN) * d) * ln + _ink(props) * (1 - ln), min(1., k * 1.6), person(img, frame))


def black_page(img, p, a, frame, seed, props=None):
    """The page turns black: the room is left in white lines on ink. For a mistake, a doubt, a dark thought."""
    k = held(p, props, a, .4, .5); f = f32(img)
    if k <= .01: return img.copy()
    q = Plates(f); ln = 1 - q.up(q.line); l = q.up(q.soft); faint = dots(np.clip((l - .45) * .8, 0, .34), 12.); room = _ink(props) + (1 - _ink(props)) * np.clip(ln * .85 + faint * .45, 0, 1)[..., None]; m = person(img, frame); edge = m * (1 - np.clip(blur(m[..., 0], img.shape[1] * .012)[..., None], 0, 1)); return u8(np.clip(f * (1 - k * (1 - m)) + room * k * (1 - m) + edge * k * .5, 0, 1))


def rush_past(img, p, a, frame, seed, props=None):
    """The black and white room rushes past behind the person's head."""
    k = held(p, props, a, .35, .4); f = f32(img)
    if k <= .01: return img.copy()
    room = np.clip((mono(rushing(empty_room(img, f, frame), k, frame), 1.3) - .5) * (1 + .8 * k) + .56, 0, 1); return _behind(f, _ink(props) + (1 - _ink(props)) * room, min(1., k * 3), person(img, frame))


def whole_page(img, p, a, frame, seed, props=None):
    """Everything is a printed page for a moment, the person too. Give it a second."""
    k = held(p, props, a, .25, .3); f = f32(img)
    if k <= .01: return img.copy()
    c = cut(f, k); return u8(f * (1 - c) + in_screen(Plates(f), _ink(props), WHITE, .24, .55) * c)


def pencil_room(img, p, a, frame, seed, props=None):
    """The room is left as a pencil sketch on white, as if it were not drawn yet: for a plan, an idea, a beginning."""
    k = held(p, props, a, .6, .5); f = f32(img)
    if k <= .01: return img.copy()
    return _behind(f, in_pencil(Plates(f), _ink(props), WHITE), k, person(img, frame))


for _fn in (grey_world, page_world): _fn.measure = grade_clean.measure
EFFECTS = {fn.__name__: fn for fn in (grade_clean, grey_world, page_world, world_to_page, hero_in_colour, one_colour, black_page, rush_past, whole_page, pencil_room)}
for _fn in EFFECTS.values(): _fn.takes_props = True
