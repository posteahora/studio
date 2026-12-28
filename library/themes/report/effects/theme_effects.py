"""Report's filters: an office in calm light, a dark plate, a print in the green of the theme. In every one the face keeps its live, natural light and colour,
and a filter adds no things of its own. How they work is shared: library/_shared/calm_effects.py."""
from calm_effects import named, after_line, below, black_white, dimmed, glass_above, glass_right, grade_clean, printed, room, soft_behind, wall

COLOURS = {'main': '#F2A65A', 'dark': '#103E34', 'light': '#DFE9E3', 'second': '#8FAFA3'}

EFFECTS = named(COLOURS,
    grade_clean=grade_clean,
    calm_office=room(sat=.35, lift=.86, tint=('second', .20)),
    late_office=room(sat=.40, lift=1.35, tint=('dark', .38), cloth=.85),
    green_print=printed('dark', 'light'),
    black_white=black_white,
    light_down=dimmed(.68),
    colour_rises=after_line('up', 'grey', 'light', 'main'),
    dark_below=below('dark', .70, 'main'),
    bright_wall=wall('main', .88),
    soft_behind=soft_behind,
    glass_right=glass_right,
    glass_above=glass_above,
)
