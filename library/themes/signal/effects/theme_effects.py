"""Signal's filters: the light of screens in the room, a picture on a display, evening by the sea.
In every one the face keeps its live, natural light and colour, and a filter adds no things of its own. How they work is shared:
library/_shared/calm_effects.py."""
from calm_effects import named, after_line, glass_below, glass_right, grade_clean, printed, room, round_window, wall

COLOURS = {'main': '#1C8CA8', 'dark': '#07131A', 'light': '#E4F1F3', 'second': '#F2B35A'}

EFFECTS = named(COLOURS,
    grade_clean=grade_clean,
    screen_glow=room(sat=.46, lift=1.22, tint=('main', .16), cloth=.84),
    dark_desk=room(sat=.36, lift=1.40, tint=('dark', .32), cloth=.80, warm=.010),
    sea_evening=room(sat=.70, lift=1.12, tint=('second', .10), cloth=.90, sun=1., warm=.020),
    on_a_display=printed('dark', 'main'),
    amber_display=printed('dark', 'second'),
    screen_wall=wall('dark', .90, .30),
    signal_wall=wall('main', .86, .30),
    scanned=after_line('down', 'print', 'main', 'light'),
    camera_window=round_window('dusk', 'dark', .03),
    glass_right=glass_right,
    glass_below=glass_below,
)
