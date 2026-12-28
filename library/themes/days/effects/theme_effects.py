"""Lifestyle's filters: morning light, warm film, sun on a wall.
In every one the face keeps its live, natural light and colour, and a filter adds no things of its own. How they work is shared:
library/_shared/calm_effects.py."""
from calm_effects import named, after_line, glass_below, grade_clean, morning, printed, room, round_window, soft_behind, wall

COLOURS = {'main': '#5D7A52', 'dark': '#2C2B26', 'light': '#F6F1E7', 'second': '#EBAA7C'}

EFFECTS = named(COLOURS,
    grade_clean=grade_clean,
    morning_home=room(sat=.80, lift=.86, cloth=.96, sun=.9, warm=.012),
    warm_film=room(sat=.70, lift=.96, tint=('second', .08), cloth=.90, warm=.020),
    linen_room=room(sat=.38, lift=.82, tint=('light', .20), cloth=.86),
    late_sun=morning('second', .60),
    old_photo=printed('dark', 'light'),
    framed_live=round_window('dusk', 'dark', .02),
    plaster_behind=wall('light', .90, .30),
    sage_wall=wall('main', .84, .30),
    memory_returns=after_line('right', 'print', 'light', 'second'),
    soft_behind=soft_behind,
    glass_below=glass_below,
)
