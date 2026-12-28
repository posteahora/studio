"""Cover's transitions: one circle, a soft breath, a quiet turn. Each stands between two different pictures.
How they move is shared with the other restrained themes: library/_shared/calm_transitions.py."""
from calm_transitions import breath, circle, eclipse, field, lift, line, nested, pie, push, sun

# Colours for the shared transitions (first row) and this theme's own names.
PALETTE = {
    'BG': '#2A3944', 'EDGE': '#D8E0E1', 'ACCENT': '#DDAE62', 'HEAT': '#DDAE62', 'HOT': '#FFFFFF', 'BACK': '#D8E0E1', 'GRID': '#2A3944', 'EDGE_MIX': 1, 'VIGNETTE': 0,
    'MAIN': '#DDAE62', 'DARK': '#2A3944', 'LIGHT': '#D8E0E1', 'SECOND': '#5D6E78',
}
# The same names in the video's own colour set (theme.json "palettes"); the values above are the first one's.
PALETTE_ROLES = {'BG': 'dark', 'EDGE': 'light', 'ACCENT': 'main', 'HEAT': 'main', 'BACK': 'light', 'GRID': 'dark', 'MAIN': 'main', 'DARK': 'dark', 'LIGHT': 'light', 'SECOND': 'second'}

PIXEL, VERTEX = {}, {}

# A circle of the colour opens from the middle, and the next picture in it. The signature of the theme.
PIXEL['circle_opens'] = circle(('180.', '320.'), 'MAIN', .14)

# A great circle rises from below until it is the whole ground; the next picture rises after it.
PIXEL['sunrise'] = sun('MAIN')

# The picture goes soft into the colour of the page, and the next one comes out of it.
PIXEL['soft_breath'] = breath('LIGHT')

# A dark circle passes over the frame; the picture after it is another one.
PIXEL['eclipse'] = eclipse('DARK')

# Rings open one inside another from one point, and the next picture opens last.
PIXEL['rings'] = nested(('LIGHT', 'MAIN'), round_=True)

# A hand goes round once and the next picture comes behind it.
PIXEL['full_turn'] = pie('LIGHT')

# A pale field rises over the picture and goes on up.
PIXEL['pale_field'] = field('LIGHT', 'up')

# A dark field passes from the right.
PIXEL['dark_field'] = field('DARK', 'left')

# The dot at the edge of the strip grows into the next picture.
PIXEL['dot_grows'] = circle(('330.', '400.'), 'MAIN', .12)

# A hairline goes up the frame and leaves the next picture behind it. The quietest one, for every day.
PIXEL['hairline'] = line('LIGHT', 'up', 2.)

# Two pictures pass with much room between them.
PIXEL['aside'] = push('LIGHT', 'left', 90., .4)

# The picture is lifted off like a veil, and the next one comes up from behind.
PIXEL['lifted'] = lift('up', 'LIGHT', 0.)
