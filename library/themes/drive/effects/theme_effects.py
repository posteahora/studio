"""Drive's filters: a clean cabin, night, light on the person and panes of dark glass.
In every one the face keeps its live, natural light and colour, and a filter adds no things of its own. How they work is shared:
library/_shared/calm_effects.py."""
from calm_effects import named, after_line, below, dimmed, glass_all, glass_below, glass_right, grade_clean, room, soft_behind, wall

COLOURS = {'main': '#2C6BED', 'dark': '#07090D', 'light': '#ECEEF1', 'second': '#8FC2FF'}

EFFECTS = named(COLOURS,
    grade_clean=grade_clean,
    light_cabin=room(sat=.34, lift=.82, tint=('light', .20), cloth=.80, warm=-.012),
    night_cabin=room(sat=.40, lift=1.38, tint=('dark', .40), cloth=.78, warm=-.012),
    showroom_wall=wall('light', .90, .26),
    headlights=dimmed(.68),
    signal_wall=wall('main', .84, .30),
    scan=after_line('up', 'grey', 'light', 'second'),
    dark_dashboard=below('dark', .70, 'second'),
    soft_behind=soft_behind,
    glass_right=glass_right,
    glass_below=glass_below,
    glass_all=glass_all,
)
