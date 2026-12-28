"""Planner's filters: a light room, soft cards, frosted glass. In every one the face keeps its live, natural light and colour,
and a filter adds no things of its own. How they work is shared: library/_shared/calm_effects.py."""
from calm_effects import named, below, glass_all, glass_below, glass_left, grade_clean, printed, room, round_window, soft_behind, wall

COLOURS = {'main': '#B7D3EE', 'dark': '#22262E', 'light': '#DDE4EC', 'second': '#F7DF8E'}

EFFECTS = named(COLOURS,
    grade_clean=grade_clean,
    light_room=room(sat=.38, lift=.72, tint=('light', .18)),
    soft_day=room(sat=.60, lift=.84, tint=('main', .16), cloth=.85),
    card_window=round_window('frost', 'light', .075),
    soft_wall=wall('main', .92),
    yellow_wall=wall('second', .92),
    pale_print=printed('dark', 'light'),
    light_below=below('light', .80),
    soft_behind=soft_behind,
    glass_left=glass_left,
    glass_below=glass_below,
    glass_all=glass_all,
)
