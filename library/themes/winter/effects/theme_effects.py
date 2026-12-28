"""Winter's filters: window light on a frosty day, an evening by the tree, frost on the glass.
In every one the face keeps its live, natural light and colour, and a filter adds no things of its own. How they work is shared:
library/_shared/calm_effects.py."""
from calm_effects import named, glass_below, grade_clean, morning, printed, room, round_circle, soft_behind, wall

COLOURS = {'main': '#1E4B3E', 'dark': '#0C231C', 'light': '#F3EAD6', 'second': '#E2AE46'}

EFFECTS = named(COLOURS,
    grade_clean=grade_clean,
    frosty_day=room(sat=.42, lift=.80, tint=('light', .20), cloth=.82, warm=-.016),
    by_the_tree=room(sat=.60, lift=1.18, tint=('main', .20), cloth=.86, sun=.8, warm=.022),
    warm_home=room(sat=.84, lift=.92, cloth=.94, sun=1., warm=.022),
    window_frost=round_circle('frost'),
    lights_low=round_circle('dusk', 'dark'),
    fir_wall=wall('main', .86, .30),
    snow_wall=wall('light', .92, .22),
    gold_glow=morning('second', .58),
    old_card=printed('dark', 'light'),
    soft_behind=soft_behind,
    glass_below=glass_below,
)
