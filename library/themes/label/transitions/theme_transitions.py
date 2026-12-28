"""Label's transitions: labels that are laid on, peeled off and moved along a shelf. Each stands between two different pictures.
How they move is shared with the other restrained themes: library/_shared/calm_transitions.py."""
from calm_transitions import bands, doors, field, grow, line, nested, peel, push, step_back, strip

# Colours for the shared transitions (first row) and this theme's own names.
PALETTE = {
    'BG': '#14302A', 'EDGE': '#FBFBF7', 'ACCENT': '#1D5644', 'HEAT': '#1D5644', 'HOT': '#FFFFFF', 'BACK': '#FBFBF7', 'GRID': '#14302A', 'EDGE_MIX': 1, 'VIGNETTE': 0,
    'MAIN': '#1D5644', 'DARK': '#14302A', 'LIGHT': '#FBFBF7', 'SECOND': '#F2D98A',
}
# The same names in the video's own colour set (theme.json "palettes"); the values above are the first one's.
PALETTE_ROLES = {'BG': 'dark', 'EDGE': 'light', 'ACCENT': 'main', 'HEAT': 'main', 'BACK': 'light', 'GRID': 'dark', 'MAIN': 'main', 'DARK': 'dark', 'LIGHT': 'light', 'SECOND': 'second'}

PIXEL, VERTEX = {}, {}

# The picture is a label and is peeled off from its corner; the next one is under it. The signature of the theme.
PIXEL['peeled'] = peel('LIGHT')

# A label with one thin line opens over the picture and grows to every edge.
PIXEL['thin_frame'] = grow((40., 150.), (280., 340.), line='LIGHT', draw=.34)

# A label in the colour is drawn over the picture and goes on up.
PIXEL['green_label'] = field('MAIN', 'up', line='LIGHT', wide=4.)

# Four shelves fill one after another and become the next picture.
PIXEL['shelves'] = bands(4, False, ('MAIN', 'SECOND'), lead=.2, step=.07)

# We move along the shelf from this picture to the next.
PIXEL['along_the_shelf'] = push('SECOND', 'left', 34.)

# Paper closes over the picture from both sides and opens on the next one.
PIXEL['wrapped'] = doors('SECOND', line='MAIN')

# A label is stuck on under the face and opens up and down into the next picture.
PIXEL['stuck_on'] = strip('LIGHT', y=424., high=70., line='MAIN')

# The picture steps back to a card on a warm ground, the next one takes its place.
PIXEL['on_the_wall'] = step_back('SECOND', 'left', .64, 28.)

# A yellow label passes from the left.
PIXEL['yellow_label'] = field('SECOND', 'right')

# One thin line crosses the frame and leaves the next picture behind it. The quietest one, for every day.
PIXEL['one_line'] = line('LIGHT', 'right', 4.)

# The blinds of a shop window go up, sides first, and the next picture is behind them.
PIXEL['window_of_shop'] = bands(3, True, ('MAIN', 'LIGHT', 'MAIN'), lead=.2, step=.08, order=[0, 1, 0])

# Frames of the colours open one inside another, and the next picture opens last.
PIXEL['box_opened'] = nested(('MAIN', 'LIGHT'))
