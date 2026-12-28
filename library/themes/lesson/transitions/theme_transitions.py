"""Chalkboard's transitions: a sponge, sheets under magnets, a drawing unrolled. Each belongs to one look of the theme and stands between two
different pictures. How they move is shared: library/_shared/calm_transitions.py and
craft_transitions.py."""
from calm_transitions import cards, circle, field, grid, grow, lift, line, pie, push, step_back, strokes
from craft_transitions import snapshot, unfold

# Colours for the shared transitions (first row) and this theme's own names.
PALETTE = {
    'BG': '#23443A', 'EDGE': '#F5F4EC', 'ACCENT': '#2A62B0', 'HEAT': '#2A62B0', 'HOT': '#FFFFFF', 'BACK': '#F5F4EC', 'GRID': '#23443A', 'EDGE_MIX': 1, 'VIGNETTE': 0,
    'MAIN': '#2A62B0', 'DARK': '#23443A', 'LIGHT': '#F5F4EC', 'SECOND': '#F4D35E',
}
# The same names in the video's own colour set (theme.json "palettes"); the values above are the first one's.
PALETTE_ROLES = {'BG': 'dark', 'EDGE': 'light', 'ACCENT': 'main', 'HEAT': 'main', 'BACK': 'light', 'GRID': 'dark', 'MAIN': 'main', 'DARK': 'dark', 'LIGHT': 'light', 'SECOND': 'second'}

PIXEL, VERTEX = {}, {}


# ---------------------------------------------------------------- Chalk
# A wide sponge goes over the picture row by row and leaves the board clean, then the next picture.
PIXEL['sponge'] = strokes('DARK', 4)

# Chalk fills the frame row by row, and the next picture comes out behind it.
PIXEL['chalk_rows'] = strokes('LIGHT', 9)

# The board is pushed up, and the next one comes from under it.
PIXEL['board_slides'] = push('DARK', 'up', 34., .5)

# The board comes, a picture opens on it in a line of chalk and grows over the frame.
PIXEL['board_window'] = grow((38., 180.), (284., 250.), ground='DARK', line='LIGHT')

# A board with a bright edge comes down over the picture and goes on.
PIXEL['board_down'] = field('DARK', 'down', line='SECOND', wide=4.)

# A line of chalk crosses the frame and leaves the next picture behind it.
PIXEL['chalk_line'] = line('LIGHT', 'right', 3.4, .05)


# ---------------------------------------------------------------- White board
# A bright marker fills the frame row by row, and the next picture comes out behind it.
PIXEL['marker_fills'] = strokes('SECOND', 6)

# Sheets come up one after another, and the last one becomes the next screen.
PIXEL['sheets_pinned'] = cards(('LIGHT', 'SECOND', 'LIGHT'), 4., tab=False)

# The picture is a sheet that hung on the board; it is taken off, and the next one is under it.
PIXEL['sheet_taken_off'] = lift('up', 'LIGHT', -.04)

# A hand goes round once, the colour behind it and then the next picture.
PIXEL['chart_fills'] = pie('MAIN')

# The next picture is laid on the board with a white edge, straightens and fills the frame.
PIXEL['photo_magnet'] = snapshot(ground='LIGHT', tilt=-.05)

# A line by marker crosses the frame and leaves the next picture behind it.
PIXEL['marker_edge'] = line('MAIN', 'right', 6., .06)


# ---------------------------------------------------------------- Blueprint
# A folded drawing is opened part by part, and the next picture is on it.
PIXEL['drawing_unrolled'] = unfold('LIGHT')

# The squares of a drawing fill row by row and turn into the next picture.
PIXEL['grid_fills'] = grid(6, 11, ('MAIN', 'MAIN', 'DARK'), 'read')

# A blue sheet with a light edge passes from the left.
PIXEL['blue_print_rolls'] = field('MAIN', 'right', line='LIGHT', wide=3.)

# The picture steps back to a part on the blue sheet, the next part slides in and comes up.
PIXEL['to_the_drawing'] = step_back('MAIN', 'left', .70, 30.)

# A circle with a light line opens from the middle, and the next picture in it.
PIXEL['compass_ring'] = circle(('180.', '300.'), 'MAIN', .13, ring='LIGHT')

# A thin light line goes up the frame and leaves the next picture behind it.
PIXEL['ruler_line'] = line('LIGHT', 'up', 2.4)
