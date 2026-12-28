"""Magazine's filters: good paper, a print in two inks, a window on the page. In every one the face keeps its live, natural light and colour,
and a filter adds no things of its own. How they work is shared: library/_shared/calm_effects.py."""
from calm_effects import named, below, black_white, glass_all, glass_below, glass_right, grade_clean, printed, room, round_window, soft_behind, wall

COLOURS = {'main': '#EDB92E', 'dark': '#1B2140', 'light': '#F4F5F8', 'second': '#6A708A'}

EFFECTS = named(COLOURS,
    grade_clean=grade_clean,
    paper_room=room(sat=.30, lift=.80, tint=('light', .16)),
    evening_room=room(sat=.45, lift=1.25, tint=('dark', .30), cloth=.85),
    two_inks=printed('dark', 'light'),
    black_white=black_white,
    photo_window=round_window('print', 'light'),
    dark_below=below('dark', .66, 'main'),
    bright_wall=wall('main', .9),
    soft_behind=soft_behind,
    glass_right=glass_right,
    glass_below=glass_below,
    glass_all=glass_all,
)
