"""Grunge's transitions: a copier, strips of tape, torn posters. Each belongs to one look of the theme and stands between two
different pictures. How they move is shared: library/_shared/calm_transitions.py and
craft_transitions.py."""
from calm_transitions import arrow, bands, breath, field, grow, lift, line, peel, push, strokes, torn
from craft_transitions import halftone, redacted, scan, taped, torn_layers

# Colours for the shared transitions (first row) and this theme's own names.
PALETTE = {
    'BG': '#161513', 'EDGE': '#EDE8DC', 'ACCENT': '#E8641B', 'HEAT': '#E8641B', 'HOT': '#FFFFFF', 'BACK': '#EDE8DC', 'GRID': '#161513', 'EDGE_MIX': 1, 'VIGNETTE': 0,
    'MAIN': '#E8641B', 'DARK': '#161513', 'LIGHT': '#EDE8DC', 'SECOND': '#C6DB3E',
}
# The same names in the video's own colour set (theme.json "palettes"); the values above are the first one's.
PALETTE_ROLES = {'BG': 'dark', 'EDGE': 'light', 'ACCENT': 'main', 'HEAT': 'main', 'BACK': 'light', 'GRID': 'dark', 'MAIN': 'main', 'DARK': 'dark', 'LIGHT': 'light', 'SECOND': 'second'}

PIXEL, VERTEX = {}, {}


# ---------------------------------------------------------------- Photocopy
# A bar of light passes over the glass of a copier, and behind it is the next picture.
PIXEL['copier_light'] = scan('LIGHT', 'down', 36.)

# Black lines cover the picture row by row and open on the next one.
PIXEL['blacked_out'] = redacted('DARK', 13)

# The next picture comes up as a torn sheet with a rough white edge.
PIXEL['torn_copy'] = torn('LIGHT', 'up')

# Black dots of a bad copy swell until they are one ground, and the next picture swells out of them.
PIXEL['coarse_dots'] = halftone('DARK', 30.)

# Bars run in one after another and become the next picture.
PIXEL['black_bars'] = bands(5, False, ('DARK', 'DARK', 'MAIN'), lead=.2, step=.06)

# The next sheet pushes this one out.
PIXEL['next_copy'] = push('DARK', 'up', 26., .7)


# ---------------------------------------------------------------- Tape and marker
# Strips of tape are pulled over the picture from both sides and then pulled off the next one.
PIXEL['taped_over'] = taped(('SECOND', 'MAIN', 'SECOND'))

# A marker goes over the picture line by line, and the next one comes out behind it.
PIXEL['marker_strokes'] = strokes('SECOND', 6)

# A black wall comes, a picture opens on it in a bright edge and grows over the frame.
PIXEL['tape_window'] = grow((44., 210.), (272., 210.), ground='DARK', line='SECOND', r=0.)

# One strip of tape crosses the frame on a slant and leaves the next picture behind it.
PIXEL['one_tape'] = line('SECOND', 'right', 26., .12)

# The picture goes into black, and the next one comes out of it.
PIXEL['lights_off'] = breath('DARK', .97)

# The point of an arrow in tape and black runs over the frame, the next picture behind it.
PIXEL['forward_tape'] = arrow(('SECOND', 'DARK'), 'right', 90., 60.)


# ---------------------------------------------------------------- Torn posters
# Torn posters come one over another, each with its rough edge; the last one is the next picture.
PIXEL['poster_layers'] = torn_layers(('SECOND', 'MAIN'), 'up')

# The picture is taken off the wall on a slant, and the next one is under it.
PIXEL['torn_off'] = lift('down', 'DARK', .10, .9)

# A sheet in the colour is pasted over, and the next picture over it.
PIXEL['pasted_up'] = torn_layers(('MAIN',), 'left')

# A poster is peeled off from its corner; the next picture is under it.
PIXEL['corner_torn'] = peel('LIGHT')

# A black shutter with a bright edge comes down over the picture and goes on.
PIXEL['shutter'] = field('DARK', 'down', line='MAIN', wide=8.)

# Dots in the colour swell from below and turn into the next picture.
PIXEL['spray_dots'] = halftone('MAIN', 22.)
