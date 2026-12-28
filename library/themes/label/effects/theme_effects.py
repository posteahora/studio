"""Label's filters: a warm kitchen, fresh green, a label's paper. In every one the face keeps its live, natural light and colour,
and a filter adds no things of its own. How they work is shared: library/_shared/calm_effects.py."""
from calm_effects import named, below, glass_behind, glass_right, grade_clean, printed, ribbed_below, room, round_window, soft_behind, wall

COLOURS = {'main': '#1D5644', 'dark': '#14302A', 'light': '#FBFBF7', 'second': '#F2D98A'}

EFFECTS = named(COLOURS,
    grade_clean=grade_clean,
    warm_kitchen=room(sat=.80, lift=.90, cloth=.92, sun=1., warm=.020),
    green_shade=room(sat=.50, lift=1.10, tint=('main', .22), cloth=.88),
    label_print=printed('dark', 'light'),
    paper_wall=wall('light', .94, .20),
    green_wall=wall('main', .92, .4),
    label_window=round_window('print', 'light'),
    green_below=below('dark', .72, 'second'),
    soft_behind=soft_behind,
    ribbed_below=ribbed_below,
    glass_right=glass_right,
    glass_behind=glass_behind,
)
