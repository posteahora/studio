"""Collage's filters: a light studio, walls of coloured paper, a print in two inks.
In every one the face keeps its live, natural light and colour, and a filter adds no things of its own. How they work is shared:
library/_shared/calm_effects.py."""
from calm_effects import named, glass_below, grade_clean, printed, room, round_circle, round_window, soft_behind, wall

COLOURS = {'main': '#2A5BC4', 'dark': '#1C1B24', 'light': '#F5EFE2', 'second': '#F3B92F'}

EFFECTS = named(COLOURS,
    grade_clean=grade_clean,
    light_studio=room(sat=.48, lift=.82, tint=('light', .16), cloth=.92, warm=.006),
    warm_table=room(sat=.80, lift=.92, cloth=.96, sun=1., warm=.018),
    paper_wall=wall('main', .90, .22),
    bright_paper=wall('second', .90, .20),
    white_paper=wall('light', .93, .20),
    two_inks=printed('main', 'light'),
    bright_print=printed('dark', 'second'),
    cut_window=round_window('print', 'light', .05),
    round_hole=round_circle('frost', 'light'),
    soft_behind=soft_behind,
    glass_below=glass_below,
)
