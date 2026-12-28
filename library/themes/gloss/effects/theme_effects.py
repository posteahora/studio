"""Gloss's filters: a fitting room, a print on the bright field, frosted glass.
In every one the face keeps its live, natural light and colour, and a filter adds no things of its own. How they work is shared:
library/_shared/calm_effects.py."""
from calm_effects import named, black_white, glass_behind, glass_below, grade_clean, morning, printed, room, round_circle, wall

COLOURS = {'main': '#6E1F36', 'dark': '#1C1014', 'light': '#F3EADF', 'second': '#D9B45A'}

EFFECTS = named(COLOURS,
    grade_clean=grade_clean,
    fitting_light=room(sat=.56, lift=.86, tint=('light', .14), cloth=.92, warm=.008),
    evening_salon=room(sat=.56, lift=1.20, tint=('main', .16), cloth=.90, warm=.012),
    window_of_shop=room(sat=.72, lift=1.04, cloth=.94, sun=1., warm=.014),
    velvet_wall=wall('main', .90, .32),
    gold_wall=wall('second', .88, .28),
    cover_print=printed('dark', 'second'),
    gold_hour=morning('second', .56),
    oval_portrait=round_circle('frost', 'light'),
    glass_behind=glass_behind,
    glass_below=glass_below,
    black_white=black_white,
)
