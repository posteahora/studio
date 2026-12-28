"""Signs' filters: a road by day and by night, a yellow wall, a print in black and yellow. In every one the face keeps its live, natural light and colour,
and a filter adds no things of its own. How they work is shared: library/_shared/calm_effects.py."""
from calm_effects import named, after_line, below, black_white, dimmed, glass_below, glass_right, grade_clean, printed, room, soft_behind, wall

COLOURS = {'main': '#FFC72E', 'dark': '#15181B', 'light': '#F5F6F6', 'second': '#15181B'}

EFFECTS = named(COLOURS,
    grade_clean=grade_clean,
    clear_day=room(sat=.45, lift=.82, cloth=.88, warm=-.006),
    night_road=room(sat=.35, lift=1.45, tint=('dark', .30), cloth=.85),
    yellow_wall=wall('main', .94),
    yellow_print=printed('dark', 'main'),
    black_white=black_white,
    lights_down=dimmed(.70),
    colour_arrives=after_line('right', 'grey', 'light', 'main'),
    black_below=below('dark', .78, 'main'),
    soft_behind=soft_behind,
    glass_right=glass_right,
    glass_below=glass_below,
)
