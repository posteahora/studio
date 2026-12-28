"""Chalkboard's filters: a bright classroom, a board behind the person, a drawing in one ink.
In every one the face keeps its live, natural light and colour, and a filter adds no things of its own. How they work is shared:
library/_shared/calm_effects.py."""
from calm_effects import named, after_line, glass_right, grade_clean, printed, room, round_window, soft_behind, wall

COLOURS = {'main': '#2A62B0', 'dark': '#23443A', 'light': '#F5F4EC', 'second': '#F4D35E'}

EFFECTS = named(COLOURS,
    grade_clean=grade_clean,
    classroom=room(sat=.56, lift=.84, tint=('light', .14), cloth=.94),
    workshop=room(sat=.52, lift=1.10, tint=('main', .10), cloth=.88),
    after_school=room(sat=.74, lift=.98, cloth=.96, sun=.9, warm=.016),
    board_behind=wall('dark', .90, .26),
    white_board=wall('light', .93, .20),
    blue_wall=wall('main', .88, .28),
    one_ink=printed('main', 'light'),
    drawn_window=round_window('print', 'light', .02),
    from_drawing=after_line('right', 'print', 'light', 'second'),
    glass_right=glass_right,
    soft_behind=soft_behind,
)
