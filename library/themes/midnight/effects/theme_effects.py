"""Horror's filters: a cold room, a lamp in the dark, an old recording.
In every one the face keeps its live, natural light and colour, and a filter adds no things of its own. How they work is shared:
library/_shared/calm_effects.py."""
from calm_effects import named, after_line, black_white, dimmed, grade_clean, printed, room, round_circle, round_window, wall

COLOURS = {'main': '#A5532B', 'dark': '#0D1217', 'light': '#DDE3E6', 'second': '#D9B36C'}

EFFECTS = named(COLOURS,
    grade_clean=grade_clean,
    cold_house=room(sat=.26, lift=1.24, tint=('dark', .26), cloth=.72),
    deep_night=room(sat=.22, lift=1.62, tint=('dark', .42), cloth=.74),
    table_lamp=room(sat=.46, lift=1.36, tint=('dark', .18), cloth=.84, sun=1., warm=.028),
    lights_gone=dimmed(.80),
    found_photo=printed('dark', 'light'),
    rust_print=printed('dark', 'main'),
    nothing_behind=wall('dark', .95, .20),
    torch=round_circle('dusk', 'dark', .44),
    through_finder=round_window('dusk', 'dark', .0),
    years_before=after_line('left', 'print', 'light', 'main'),
    black_white=black_white,
)
