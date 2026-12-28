"""Notes' transitions: a marker, a pen, tape and the pages of an exercise book. Each stands between two different pictures.
How they move is shared with the other restrained themes: library/_shared/calm_transitions.py."""
from calm_transitions import circle, deck, field, grid, grow, lift, line, push, strip, strokes, torn, turn

# Colours for the shared transitions (first row) and this theme's own names.
PALETTE = {
    'BG': '#1E2A44', 'EDGE': '#FBFCFE', 'ACCENT': '#2F5BD0', 'HEAT': '#2F5BD0', 'HOT': '#FFFFFF', 'BACK': '#FBFCFE', 'GRID': '#1E2A44', 'EDGE_MIX': 1, 'VIGNETTE': 0,
    'MAIN': '#2F5BD0', 'DARK': '#1E2A44', 'LIGHT': '#FBFCFE', 'SECOND': '#FFE362',
}
# The same names in the video's own colour set (theme.json "palettes"); the values above are the first one's.
PALETTE_ROLES = {'BG': 'dark', 'EDGE': 'light', 'ACCENT': 'main', 'HEAT': 'main', 'BACK': 'light', 'GRID': 'dark', 'MAIN': 'main', 'DARK': 'dark', 'LIGHT': 'light', 'SECOND': 'second'}

PIXEL, VERTEX = {}, {}

# A marker goes over the picture line by line, and the next one comes out where it has passed.
PIXEL['marker_strokes'] = strokes('SECOND', 6)

# The page goes up over the rings of a pad; the next picture is on the page under it.
PIXEL['pad_page'] = turn('LIGHT', up=True)

# A clean page comes, a photograph opens on it and grows to every edge. From an explanation to an example.
PIXEL['taped_photo'] = grow((90., 236.), (224., 290.), ground='LIGHT', draw=.34)

# The next picture comes up as a torn sheet with a rough white edge.
PIXEL['torn_sheet'] = torn('LIGHT', 'up')

# The pen circles a place, and the next picture opens out of the circle.
PIXEL['pen_circle'] = circle(('180.', '300.'), 'LIGHT', .12, ring='MAIN', draw=.36)

# A pen line on a slight slant crosses the frame and leaves the next picture behind it. The quietest one, for every day.
PIXEL['pen_line'] = line('MAIN', 'right', 5., .16)

# A yellow note is laid over the picture and taken off again.
PIXEL['sticky_note'] = field('SECOND', 'left', slant=.12)

# The next page of the exercise book pushes this one out, with its margin between them.
PIXEL['page_margin'] = push('LIGHT', 'left', 60., rail=None)

# The squares of the paper fill from the corner and turn into the next picture.
PIXEL['squared'] = grid(5, 9, ('LIGHT', 'SECOND', 'LIGHT', 'LIGHT'), 'slant')

# The photograph on top of the pile is taken away to the side; the next one is under it.
PIXEL['pile_of_photos'] = deck('LIGHT', 4., .3, 'left')

# A stroke of the marker is drawn under the face and opens into the next picture.
PIXEL['underlined'] = strip('SECOND', y=430., high=44.)

# A loose sheet is pulled off to the right, and what it covered comes up.
PIXEL['sheet_up'] = lift('right', 'LIGHT', .12)
