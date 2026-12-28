"""Notes' filters: daylight on a desk, tracing paper, a print in the ink of a pen. In every one the face keeps its live, natural light and colour,
and a filter adds no things of its own. How they work is shared: library/_shared/calm_effects.py."""
from calm_effects import named, after_line, glass_all, glass_below, glass_left, grade_clean, printed, room, round_window, soft_behind, wall

COLOURS = {'main': '#2F5BD0', 'dark': '#1E2A44', 'light': '#FBFCFE', 'second': '#FFE362'}

EFFECTS = named(COLOURS,
    grade_clean=grade_clean,
    daylight=room(sat=.42, lift=.78, tint=('light', .10), warm=-.008),
    warm_desk=room(sat=.70, lift=.90, cloth=.88, sun=1., warm=.012),
    ink_print=printed('main', 'light'),
    colour_comes=after_line('right', 'print', 'light', 'main'),
    yellow_wall=wall('second', .92),
    clean_sheet=wall('light', .94, .22),
    photo_window=round_window('print', 'light', .012),
    soft_behind=soft_behind,
    tracing_below=glass_below,
    tracing_left=glass_left,
    tracing_all=glass_all,
)
