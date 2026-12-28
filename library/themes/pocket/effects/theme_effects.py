"""Pocket's filters: frosted glass on every side, a dark screen, a window with round corners.
In every one the face keeps its live, natural light and colour, and a filter adds no things of its own. How they work is shared:
library/_shared/calm_effects.py."""
from calm_effects import named, black_white, glass_above, glass_all, glass_behind, glass_below, glass_left, glass_right, grade_clean, room, round_window, soft_behind, wall

COLOURS = {'main': '#0A7BF2', 'dark': '#0B0B0F', 'light': '#F2F2F7', 'second': '#34C15B'}

EFFECTS = named(COLOURS,
    grade_clean=grade_clean,
    sunny_screen=room(sat=.86, lift=.88, cloth=.96, sun=.8, warm=.012),
    evening_screen=room(sat=.55, lift=1.26, tint=('dark', .24), cloth=.88),
    frosted_window=round_window('frost', 'light', .09),
    glass_behind=glass_behind,
    glass_below=glass_below,
    glass_above=glass_above,
    glass_left=glass_left,
    glass_right=glass_right,
    glass_all=glass_all,
    bright_wall=wall('main', .84, .30),
    soft_behind=soft_behind,
    black_white=black_white,
)
