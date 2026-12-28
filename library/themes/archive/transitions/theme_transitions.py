"""Historical's transitions: titles of a film, a file, an old map. Each belongs to one look of the theme and stands between two
different pictures. How they move is shared: library/_shared/calm_transitions.py and
craft_transitions.py."""
from calm_transitions import beam, blot, breath, cards, circle, doors, drift, grow, line, pie, push, turn
from craft_transitions import redacted, scan, snapshot, torn_layers, unfold

# Colours for the shared transitions (first row) and this theme's own names.
PALETTE = {
    'BG': '#17212F', 'EDGE': '#EBDFC6', 'ACCENT': '#8C5A22', 'HEAT': '#8C5A22', 'HOT': '#FFFFFF', 'BACK': '#EBDFC6', 'GRID': '#17212F', 'EDGE_MIX': 1, 'VIGNETTE': 0,
    'MAIN': '#8C5A22', 'DARK': '#17212F', 'LIGHT': '#EBDFC6', 'SECOND': '#D8A648',
}
# The same names in the video's own colour set (theme.json "palettes"); the values above are the first one's.
PALETTE_ROLES = {'BG': 'dark', 'EDGE': 'light', 'ACCENT': 'main', 'HEAT': 'main', 'BACK': 'light', 'GRID': 'dark', 'MAIN': 'main', 'DARK': 'dark', 'LIGHT': 'light', 'SECOND': 'second'}

PIXEL, VERTEX = {}, {}


# ---------------------------------------------------------------- Documentary
# It gets dark, a line of warm light runs across, and the next picture opens out of it.
PIXEL['old_projector'] = beam('SECOND')

# A torn page and a dark sheet pass one behind another, and the next picture after them.
PIXEL['torn_years'] = torn_layers(('LIGHT', 'DARK'), 'right')

# The picture goes into deep blue, and the next one comes out of it.
PIXEL['into_the_past'] = breath('DARK', .96)

# A dark ground comes, a picture in a thin frame of brass opens on it and grows over the frame.
PIXEL['brass_frame'] = grow((40., 180.), (280., 280.), ground='DARK', line='SECOND')

# Two dark halves with an edge of brass close over the picture and open on the next one.
PIXEL['chapter_doors'] = doors('DARK', line='SECOND')

# A thin line of brass crosses the frame and leaves the next picture behind it.
PIXEL['narrow_line'] = line('SECOND', 'right', 2.6)


# ---------------------------------------------------------------- The file
# Files with tabs come up one after another, and the last one becomes the next screen.
PIXEL['files_drawn'] = cards(('SECOND', 'LIGHT', 'LIGHT'), 6.)

# The lines of a text are blacked out one after another and open on the next picture.
PIXEL['words_censored'] = redacted('DARK', 15)

# A photograph is laid on the sheet, straightens and fills the frame.
PIXEL['print_on_file'] = snapshot(ground='LIGHT', tilt=.05)

# A bar of light passes over the page, and the next picture is behind it.
PIXEL['copy_of_file'] = scan('LIGHT', 'down', 30.)

# A sheet of the file is turned up over its clip.
PIXEL['page_over'] = turn('LIGHT', up=True)

# The next page pushes this one out.
PIXEL['next_file'] = push('LIGHT', 'left', 30., .5)


# ---------------------------------------------------------------- Old map
# A folded map is opened part by part, and the next picture is on it.
PIXEL['map_opens'] = unfold('LIGHT')

# Two coasts pass one behind another, and the next picture after them.
PIXEL['coastlines'] = drift(('LIGHT', 'MAIN'), 'left', 40., .62)

# A hand goes round once, the colour behind it and then the next picture.
PIXEL['compass_turn'] = pie('MAIN')

# A round glass with an edge of brass opens from the middle.
PIXEL['spyglass'] = circle(('180.', '300.'), 'DARK', .12, ring='SECOND')

# A drop of ink spreads with an uneven edge, and the next picture comes out in it.
PIXEL['ink_on_map'] = blot('MAIN')

# A line goes up the frame on a slight slant and leaves the next picture behind it.
PIXEL['route_line'] = line('MAIN', 'up', 4., .10)
