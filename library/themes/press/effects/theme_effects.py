"""Newsprint's filters: a reading room, prints in the ink of the issue, a page for notes.
In every one the face keeps its live, natural light and colour, and a filter adds no things of its own. How they work is shared:
library/_shared/calm_effects.py."""
from calm_effects import named, after_line, black_white, glass_right, grade_clean, printed, room, round_window, wall

COLOURS = {'main': '#2348B0', 'dark': '#17161B', 'light': '#F5E3D6', 'second': '#F2A99B'}

EFFECTS = named(COLOURS,
    grade_clean=grade_clean,
    reading_room=room(sat=.40, lift=.88, tint=('light', .18), cloth=.80, warm=.006),
    late_edition=room(sat=.40, lift=1.34, tint=('dark', .32), cloth=.82),
    press_photo=printed('dark', 'light'),
    ink_print=printed('main', 'light'),
    second_ink_print=printed('dark', 'second'),
    photo_alive=round_window('print', 'light', .0),
    ink_wall=wall('main', .88, .28),
    paper_behind=wall('light', .92, .24),
    fresh_print=after_line('right', 'print', 'light', 'main'),
    black_white=black_white,
    glass_right=glass_right,
)
