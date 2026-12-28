"""Collage's transitions: scissors, cut letters, torn sheets. Each belongs to one look of the theme and stands between two
different pictures. How they move is shared: library/_shared/calm_transitions.py and
craft_transitions.py."""
from calm_transitions import drift, field, grid, grow, lift, line, nested, push, spin, strip, torn, turn
from craft_transitions import cut_out, snapshot, taped, torn_layers

# Colours for the shared transitions (first row) and this theme's own names.
PALETTE = {
    'BG': '#1C1B24', 'EDGE': '#F5EFE2', 'ACCENT': '#2A5BC4', 'HEAT': '#2A5BC4', 'HOT': '#FFFFFF', 'BACK': '#F5EFE2', 'GRID': '#1C1B24', 'EDGE_MIX': 1, 'VIGNETTE': 0,
    'MAIN': '#2A5BC4', 'DARK': '#1C1B24', 'LIGHT': '#F5EFE2', 'SECOND': '#F3B92F',
}
# The same names in the video's own colour set (theme.json "palettes"); the values above are the first one's.
PALETTE_ROLES = {'BG': 'dark', 'EDGE': 'light', 'ACCENT': 'main', 'HEAT': 'main', 'BACK': 'light', 'GRID': 'dark', 'MAIN': 'main', 'DARK': 'dark', 'LIGHT': 'light', 'SECOND': 'second'}

PIXEL, VERTEX = {}, {}


# ---------------------------------------------------------------- Coloured paper
# Bright paper comes, the next picture lies on it as a shape cut with scissors and grows over the frame.
PIXEL['cut_with_scissors'] = cut_out('LIGHT', 'SECOND')

# Three sheets with soft cut edges rise one behind another, and the next picture after them.
PIXEL['paper_shapes'] = drift(('SECOND', 'MAIN', 'LIGHT'), 'up', 30.)

# Rounds of coloured paper open one inside another, and the next picture opens last.
PIXEL['paper_round'] = nested(('MAIN', 'LIGHT', 'SECOND'), round_=True)

# Pieces of three colours cover the picture one after another and turn into the next one.
PIXEL['paper_squares'] = grid(3, 5, ('MAIN', 'SECOND', 'LIGHT'), 'loose')

# Coloured paper comes, a picture opens on it with a light edge and grows to every edge.
PIXEL['paper_window'] = grow((40., 190.), (280., 250.), ground='MAIN', line='LIGHT')

# The next sheet pushes this one out.
PIXEL['paper_slides'] = push('LIGHT', 'left', 30., .6)


# ---------------------------------------------------------------- Letters from magazines
# The page of a magazine is turned, and the next picture is on the page under it.
PIXEL['page_of_magazine'] = turn('LIGHT')

# Strips cut from magazines cover the picture from both sides and come off the next one.
PIXEL['glued_strips'] = taped(('LIGHT', 'MAIN', 'SECOND', 'LIGHT'), 7, .06)

# The picture is a cutting: it is turned round, and the next one is on the other side.
PIXEL['cutting_turned'] = spin('LIGHT')

# The next picture is laid over this one with a white edge, straightens and fills the frame.
PIXEL['glued_picture'] = snapshot(tilt=.05)

# A plain sheet passes from the left.
PIXEL['kraft_field'] = field('LIGHT', 'right', line='DARK', wide=3.)

# A line in the colour crosses the frame on a slight slant and leaves the next picture behind it.
PIXEL['cutting_line'] = line('MAIN', 'right', 7., .08)


# ---------------------------------------------------------------- Torn layers
# Torn sheets of two colours come one behind another, and the next picture on the last one.
PIXEL['torn_paper_layers'] = torn_layers(('SECOND', 'MAIN'), 'left')

# The next picture comes as a torn sheet with a rough white edge.
PIXEL['one_torn_sheet'] = torn('LIGHT', 'right')

# Three torn sheets rise one behind another and bring the next picture.
PIXEL['layers_rise'] = torn_layers(('LIGHT', 'SECOND', 'MAIN'), 'up')

# The picture is a sheet that lies on the next one; it is lifted off.
PIXEL['sheet_lifted'] = lift('up', 'LIGHT', -.05)

# The strip of paper under the face opens up and down into the next picture.
PIXEL['band_of_paper'] = strip('SECOND', 424., 74.)

# A sheet in the colour rises over the picture and goes on up.
PIXEL['coloured_sheet'] = field('MAIN', 'up')
