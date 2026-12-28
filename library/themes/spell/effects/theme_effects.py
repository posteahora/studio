"""Spell's filters: candle light, a blue night, prints of an old book.
In every one the face keeps its live, natural light and colour, and a filter adds no things of its own. How they work is shared:
library/_shared/calm_effects.py."""
from calm_effects import named, after_line, grade_clean, morning, printed, room, round_circle, round_window, soft_behind, wall

COLOURS = {'main': '#F2CF7E', 'dark': '#0A1026', 'light': '#E6D3A9', 'second': '#6E4A2A'}

EFFECTS = named(COLOURS,
    grade_clean=grade_clean,
    candle_room=room(sat=.62, lift=1.12, tint=('second', .14), cloth=.88, sun=1., warm=.028),
    castle_night=room(sat=.34, lift=1.36, tint=('dark', .42), cloth=.78),
    old_page=room(sat=.24, lift=.86, tint=('light', .24), cloth=.70),
    living_photo=round_window('print', 'light', .0),
    ink_drawing=printed('dark', 'light'),
    gold_print=printed('dark', 'main'),
    hearth=morning('main', .60),
    one_candle=round_circle('dusk', 'dark'),
    parchment_wall=wall('light', .90, .30),
    colour_returns=after_line('right', 'print', 'light', 'second'),
    soft_behind=soft_behind,
)
