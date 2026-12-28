"""Cover's filters: mist, dusk, the first sun and one circle. In every one the face keeps its live, natural light and colour,
and a filter adds no things of its own. How they work is shared: library/_shared/calm_effects.py."""
from calm_effects import named, glass_all, glass_below, grade_clean, morning, printed, room, round_circle, soft_behind, wall

COLOURS = {'main': '#DDAE62', 'dark': '#2A3944', 'light': '#D8E0E1', 'second': '#5D6E78'}

EFFECTS = named(COLOURS,
    grade_clean=grade_clean,
    mist=room(sat=.22, lift=.80, tint=('light', .26), cloth=.72),
    dusk=room(sat=.35, lift=1.30, tint=('dark', .36), cloth=.80),
    clear_circle=round_circle('frost'),
    quiet_circle=round_circle('dusk', 'dark'),
    live_circle=round_circle('print', 'light'),
    first_sun=morning('main', .62),
    pale_print=printed('dark', 'light'),
    quiet_wall=wall('light', .92, .20),
    soft_behind=soft_behind,
    glass_below=glass_below,
    glass_all=glass_all,
)
