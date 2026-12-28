"""The filters of the restrained themes (magazine, notes, report, planner, label, cover, signs) and of the mood themes (drive,
pocket, spell, winter), made from a few plain ways. A theme's theme_effects.py names its own:

    EFFECTS = named(paper_room=room(sat=.3, tint=('light', .2)), glass_below=glass_below)

A filter treats the picture that is there and adds no things of its own. In every one of them the face keeps its live, natural
light and colour, unless the whole picture becomes a print for the length of a phrase. `role` is a colour of the video's set
("main", "dark", "light", "second"); `colours` are the theme's own, for a video that names none.
"""
import cv2
import numpy as np
import lighting
from drawn import empty_room, person
from glass import blur, find_head, frost, grid, held, inside, line_y, measure_both, moved, pane, parts, where, window
from glass import frosted_round, glass_above, glass_all, glass_behind, glass_below, glass_down, glass_left, glass_right, ribbed_below  # noqa: F401 (themes take them from here)
from grading import blend, colour, corrected, curve, f32, grade_clean, io, lum, mono, saturate, ss, u8


def named(colours, **made):
    """The theme's EFFECTS: every filter knows the theme's own colours when the video names none."""
    out = {}
    for name, fn in made.items():
        def one(img, p, a, frame, seed, props=None, fn=fn): props = dict(props or {}); props['palette'] = {**colours, **(props.get('palette') or {})}; return fn(img, p, a, frame, seed, props)
        one.__name__, one.__doc__, one.takes_props = name, fn.__doc__, True
        if hasattr(fn, 'measure'): one.measure = fn.measure
        out[name] = one
    return out
def measured(how):
    def mark(fn): fn.measure = how; return fn
    return mark


# ---------------------------------------------------------------- a whole video
def room(sat=.4, lift=.9, tint=None, cloth=.75, sun=0., warm=0.):
    """A grade. The room steps back: `sat` is what stays of its colour, `lift` under 1 makes it lighter and over 1 darker, `tint` =
    (role, much) washes it with a colour of the theme. The clothes get a little quieter, the head is left alone. `sun`: light from
    one side; `warm`: the whole picture a little warmer or, under 0, cooler."""
    @measured(measure_both)
    def grade(img, p, a, frame, seed, props=None):
        f, skin = corrected(img, props, 1.10); f = saturate(curve(f, 1.06), 1.03, skin, .8); m, head = parts(img, frame, props); l = lum(f); back = np.clip(l + (f - l) * sat, 0, 1) ** lift
        if tint: c = colour(props, tint[0], '#808080'); back = back * (1 - tint[1]) + (c * (.35 + .75 * l)) * tint[1]
        if sun: x, y = grid(*f.shape[:2]); back = back * (1 - .10 * sun + .26 * sun * np.clip(1.1 - np.hypot((x - .05) * .9, (y - .1) * .7), 0, 1)[..., None])
        out = back * (1 - m) + ((l + (f - l) * cloth) * (1 - head) + f * head) * m
        return blend(img, out * np.array([1 - warm, 1, 1 + warm], np.float32) if warm else out, a)
    return grade


# ---------------------------------------------------------------- one phrase
def black_white(img, p, a, frame, seed, props=None):
    """The whole picture goes to a soft black and white and comes back."""
    f = f32(img); k = held(p, props, a); return u8(f * (1 - k) + np.clip(mono(f, 1.12), 0, 1) ** .88 * k)


def printed(low='dark', high='light', much=1.):
    """The whole picture becomes a print in two inks of the theme, and comes back."""
    def phrase(img, p, a, frame, seed, props=None):
        f = f32(img); k = held(p, props, a) * much; t = np.clip(mono(f, 1.16), 0, 1) ** .86; x, y = colour(props, low, '#202020'), colour(props, high, '#F4F4F4'); return u8(f * (1 - k) + (x + (y - x) * t) * k)
    return phrase


def wall(role='light', much=.86, shade=.32):
    """The room becomes a wall of one colour with the light of the room still on it; the person stays as they are."""
    def phrase(img, p, a, frame, seed, props=None):
        f = f32(img); m = person(img, frame); k = held(p, props, a) * much; back = empty_room(img, f, frame); l = blur(lum(back)[..., 0], f.shape[1] * .02)[..., None]; c = colour(props, role, '#EFEFEF')
        return u8(f * m + (f * (1 - k) + c * (1 - shade + shade * np.clip(l * 1.3, 0, 1)) * k) * (1 - m))
    return phrase


def dimmed(much=.62, role='dark'):
    """The light in the room goes down and stays on the person."""
    def phrase(img, p, a, frame, seed, props=None):
        f = f32(img); m = person(img, frame); k = held(p, props, a); l = lum(f); return u8(f * m + (f * (1 - k) + ((l + (f - l) * .5) * (1 - much) + colour(props, role, '#1A1D22') * .12) * k) * (1 - m))
    return phrase


def soft_behind(img, p, a, frame, seed, props=None):
    """The room goes out of focus, as behind a portrait lens; the person stays sharp."""
    f = f32(img); m = person(img, frame); k = held(p, props, a); back = blur(empty_room(img, f, frame), f.shape[1] * .026); return u8(f * m + (f * (1 - k) + np.clip(back * 1.04, 0, 1) * k) * (1 - m))


# ---------------------------------------------------------------- a moment
def round_window(rest='print', role='light', radius=0.):
    """A window round the speaker stays live, and what is round it steps back. `rest`: "print" (a pale print of the picture),
    "frost" (frosted glass) or "dusk"; `radius`: the corners of the window, a share of the width."""
    @measured(find_head)
    def moment(img, p, a, frame, seed, props=None):
        f = f32(img); h, w = f.shape[:2]; k = held(p, props); out = _rest(f, props, rest, role) * a + f * (1 - a); part = inside(h, w, props, k); r = round(radius * w * min(1, k * 3))
        if r < 2: out[part] = f[part]; return u8(out)
        ys, xs = part; m = np.zeros((h, w), np.uint8); x0, y0, x1, y1 = xs.start, ys.start, xs.stop - 1, ys.stop - 1; cv2.rectangle(m, (x0 + r, y0), (x1 - r, y1), 255, -1); cv2.rectangle(m, (x0, y0 + r), (x1, y1 - r), 255, -1)
        for x in (x0 + r, x1 - r):
            for y in (y0 + r, y1 - r): cv2.circle(m, (x, y), r, 255, -1, cv2.LINE_AA)
        m = m.astype(np.float32)[..., None] / 255; return u8(out * (1 - m) + f * m)
    return moment
def round_circle(rest='frost', role='light', wide=.46):
    """The same with one circle, which closes in from the edges round the head and shoulders."""
    @measured(find_head)
    def moment(img, p, a, frame, seed, props=None):
        f = f32(img); h, w = f.shape[:2]; k = held(p, props); x, top, chin = where(props); near = wide * w; x = min(.53, max(.47, x)) * w; y = min(.54 * h, max(0., top - .025) * h + near); r = (wide + (1.35 - wide) * (1 - k)) * w
        out = _rest(f, props, rest, role) * a + f * (1 - a); gx, gy = grid(h, w); m = np.clip(r - np.hypot(gx * w - x, gy * h - y) + .5, 0, 1)[..., None]; return u8(out * (1 - m) + f * m)
    return moment
def _rest(f, props, rest, role):
    if rest == 'frost': return frost(f, props, .22)
    if rest == 'dusk': l = lum(f); return (l + (f - l) * .35) * .34 + colour(props, role, '#1A1D22') * .20
    return np.broadcast_to(mono(f, 1.1) * .42 + colour(props, role, '#EFEFEF') * .58, f.shape).copy()


def below(role='dark', much=.62, line=None):
    """Under a line below the chin the picture goes into a colour of the theme: a place for words on the chest."""
    @measured(find_head)
    def moment(img, p, a, frame, seed, props=None):
        f = f32(img); h = f.shape[0]; k = held(p, props); y = 1 - (1 - min(.8, max(.62, where(props)[2] + .03))) * k; row = round(y * h)
        if row < h:
            part = blur(f, f.shape[1] * .02)[row:]; l = lum(part); c = colour(props, role, '#1A1D22'); light = float(c.mean()) > .5; step = f[row:] * (1 - a) + ((l + (part - l) * .4) * (1 - much) * (.9 if light else .7) + c * much) * a; f[row:] = step
            if line: thick = max(2, round(h * .0026)); f[row:row + thick] = colour(props, line, '#FFFFFF')
        return u8(f)
    return moment


def after_line(way='right', before='print', role='light', line='main'):
    """A thin line crosses the picture, and its colour comes after it. `way`: "right" or "up"; `before`: "print" or "grey"."""
    def moment(img, p, a, frame, seed, props=None):
        f = f32(img); h, w = f.shape[:2]; k = io((p - .18) / .55); still = np.clip(mono(f, 1.12), 0, 1); x, y = colour(props, 'dark', '#1A1D22'), colour(props, role, '#F4F4F4')
        still = (x + (y - x) * still ** .86 if before == 'print' else np.broadcast_to(still, f.shape) * .92) * a + f * (1 - a); thick = max(2, round(w * .006)); c = colour(props, line, '#FFFFFF')
        if way == 'right':
            at = round((w + 2 * thick) * k) - thick
            if at > 0: still[:, :at] = f[:, :at]
            if 0 < at < w: still[:, max(0, at - thick):at] = c
        else:
            at = h - round((h + 2 * thick) * k) + thick
            if at < h: still[max(0, at):] = f[max(0, at):]
            if 0 < at < h: still[at:at + thick] = c
        return u8(still)
    return moment


def morning(role='main', much=.5):
    """Low light of the theme's colour comes up in the room from below, like the first sun, and goes; the face only feels it."""
    def phrase(img, p, a, frame, seed, props=None):
        f = f32(img); h, w = f.shape[:2]; m = lighting.person_mask(img, frame)[..., None]; k = held(p, props, a, 1., .8); x, y = grid(h, w); g = np.clip(1.15 - np.hypot((x - .5) * .8, (y - 1.05 + .15 * k) * 1.05), 0, 1)[..., None] ** 1.5
        glow = g * colour(props, role, '#E0B060') * much * k * (1 - .82 * m); return u8(1 - (1 - f) * (1 - glow))
    return phrase
