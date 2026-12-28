"""Historical's filters: light of an old film, a photograph out of a file, a lamp in the dark.
In every one the face keeps its live, natural light and colour, and a filter adds no things of its own. How they work is shared:
library/_shared/calm_effects.py."""
from calm_effects import named, after_line, black_white, grade_clean, morning, printed, room, round_circle, round_window, wall

COLOURS = {'main': '#8C5A22', 'dark': '#17212F', 'light': '#EBDFC6', 'second': '#D8A648'}

EFFECTS = named(COLOURS,
    grade_clean=grade_clean,
    documentary=room(sat=.36, lift=1.26, tint=('dark', .30), cloth=.80),
    old_study=room(sat=.50, lift=1.10, tint=('second', .12), cloth=.86, sun=1., warm=.024),
    museum_day=room(sat=.32, lift=.88, tint=('light', .20), cloth=.78),
    photo_from_file=printed('dark', 'light'),
    brown_print=printed('main', 'light'),
    living_portrait=round_window('print', 'light', .0),
    lamp_in_dark=round_circle('dusk', 'dark'),
    years_later=after_line('right', 'print', 'light', 'second'),
    night_wall=wall('dark', .88, .34),
    candle_glow=morning('second', .56),
    black_white=black_white,
)
