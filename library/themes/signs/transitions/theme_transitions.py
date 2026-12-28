"""Signs' transitions: arrows, boards and lines of a route. Each stands between two different pictures.
How they move is shared with the other restrained themes: library/_shared/calm_transitions.py."""
from calm_transitions import arrow, bands, circle, doors, field, line, push, spin, step_back

# Colours for the shared transitions (first row) and this theme's own names.
PALETTE = {
    'BG': '#15181B', 'EDGE': '#F5F6F6', 'ACCENT': '#FFC72E', 'HEAT': '#FFC72E', 'HOT': '#FFFFFF', 'BACK': '#F5F6F6', 'GRID': '#15181B', 'EDGE_MIX': 1, 'VIGNETTE': 0,
    'MAIN': '#FFC72E', 'DARK': '#15181B', 'LIGHT': '#F5F6F6', 'SECOND': '#15181B',
}
# The same names in the video's own colour set (theme.json "palettes"); the values above are the first one's.
PALETTE_ROLES = {'BG': 'dark', 'EDGE': 'light', 'ACCENT': 'main', 'HEAT': 'main', 'BACK': 'light', 'GRID': 'dark', 'MAIN': 'main', 'DARK': 'dark', 'LIGHT': 'light', 'SECOND': 'second'}

PIXEL, VERTEX = {}, {}

# The next picture comes behind the point of an arrow, yellow and black before it. The signature of the theme.
PIXEL['arrow_right'] = arrow(('MAIN', 'DARK'), 'right')

# The chevrons of a sharp bend run over the frame, the next picture after them.
PIXEL['chevrons'] = arrow(('DARK', 'MAIN', 'DARK', 'MAIN'), 'right', 90., 34.)

# The picture is a board on a post: it turns round, and the next one is on the other side.
PIXEL['board_turns'] = spin('DARK')

# A yellow sign rises over the picture and goes on up.
PIXEL['yellow_sign'] = field('MAIN', 'up', line='DARK')

# The route goes on: this picture leaves upwards, a stop passes, the next one comes.
PIXEL['route'] = push('MAIN', 'up', 120., .5, rail='DARK')

# Two doors close over the picture and open at the next one.
PIXEL['lift_doors'] = doors('DARK', line='MAIN')

# A yellow line on a slant crosses the frame and leaves the next picture behind it. The quietest one, for every day.
PIXEL['lane'] = line('MAIN', 'right', 14., .3)

# Three boards slide in one under another and become the next picture.
PIXEL['boards'] = bands(3, False, ('MAIN', 'DARK'), lead=.22, step=.1)

# The arrow points back: the next picture comes from the right.
PIXEL['go_back'] = arrow(('DARK', 'MAIN'), 'left')

# The next picture pushes this one out along the road.
PIXEL['along_the_road'] = push('MAIN', 'left', 22.)

# A stop of the route opens into the next picture.
PIXEL['stop_opens'] = circle(('180.', '320.'), 'MAIN', .13, ring='DARK')

# The picture steps back to a window on a yellow sign, the next one takes its place.
PIXEL['sign_window'] = step_back('MAIN', 'left', .66, 26.)
