"""Grunge's filters: a bare room, a copy in black ink, light on the person.
In every one the face keeps its live, natural light and colour, and a filter adds no things of its own. How they work is shared:
library/_shared/calm_effects.py."""
from calm_effects import named, after_line, black_white, dimmed, grade_clean, printed, room, round_window, wall

COLOURS = {'main': '#E8641B', 'dark': '#161513', 'light': '#EDE8DC', 'second': '#C6DB3E'}

EFFECTS = named(COLOURS,
    grade_clean=grade_clean,
    bare_wall=room(sat=.30, lift=.92, tint=('light', .10), cloth=.78),
    basement=room(sat=.34, lift=1.40, tint=('dark', .30), cloth=.80),
    garage_lamp=room(sat=.55, lift=1.12, cloth=.90, sun=1., warm=.020),
    photocopied=printed('dark', 'light'),
    bright_copy=printed('dark', 'second'),
    live_window=round_window('print', 'light', .0),
    painted_wall=wall('main', .86, .34),
    black_wall=wall('dark', .90, .30),
    one_lamp=dimmed(.68),
    copy_passes=after_line('up', 'print', 'light', 'second'),
    black_white=black_white,
)
