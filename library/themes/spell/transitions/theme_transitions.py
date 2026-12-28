"""Spell's transitions: ink, scrolls, starlight and turned newspapers. Each belongs to one look of the theme and stands between two
different pictures. How they move is shared with the restrained themes: library/_shared/calm_transitions.py."""
from calm_transitions import bands, beam, blot, breath, circle, doors, eclipse, field, grow, lights, line, nested, peel, push, scroll, spin, torn, turn

# Colours for the shared transitions (first row) and this theme's own names.
PALETTE = {
    'BG': '#0A1026', 'EDGE': '#E6D3A9', 'ACCENT': '#F2CF7E', 'HEAT': '#F2CF7E', 'HOT': '#FFFFFF', 'BACK': '#E6D3A9', 'GRID': '#0A1026', 'EDGE_MIX': 1, 'VIGNETTE': 0,
    'MAIN': '#F2CF7E', 'DARK': '#0A1026', 'LIGHT': '#E6D3A9', 'SECOND': '#6E4A2A',
}
# The same names in the video's own colour set (theme.json "palettes"); the values above are the first one's.
PALETTE_ROLES = {'BG': 'dark', 'EDGE': 'light', 'ACCENT': 'main', 'HEAT': 'main', 'BACK': 'light', 'GRID': 'dark', 'MAIN': 'main', 'DARK': 'dark', 'LIGHT': 'light', 'SECOND': 'second'}

PIXEL, VERTEX = {}, {}


# ---------------------------------------------------------------- Old parchment
# A drop of ink spreads with an uneven edge, and the next picture comes out in it.
PIXEL['ink_spreads'] = blot('SECOND')

# A scroll lies across the frame and unrolls; the next picture is on the sheet.
PIXEL['scroll_unrolls'] = scroll()

# The leaf of an old book is turned, and the next one lies under it.
PIXEL['leaf_turned'] = turn('LIGHT')

# The next picture comes as a torn leaf with a rough edge.
PIXEL['torn_leaf'] = torn('LIGHT', 'right')

# A round window opens from the middle, a line of ink along its edge.
PIXEL['oval_opens'] = circle(('180.', '300.'), 'LIGHT', .12, ring='SECOND')

# A line of ink on a slight slant crosses the frame and leaves the next picture behind it.
PIXEL['quill_line'] = line('SECOND', 'right', 4., .1)


# ---------------------------------------------------------------- Castle at night
# It gets dark, soft lights come up all over the frame, and the next picture is seen in them.
PIXEL['candles_lit'] = lights('MAIN')

# A line of warm light runs through the dark, and the next picture opens out of it.
PIXEL['wand_light'] = beam('MAIN')

# Two dark gates with a gold edge close over the picture and open on the next one.
PIXEL['gate_opens'] = doors('DARK', line='MAIN')

# A dark disc passes over the frame; the picture after it is another one.
PIXEL['moon_passes'] = eclipse('DARK')

# Rings of night and gold open one inside another, and the next picture opens last.
PIXEL['gold_rings'] = nested(('DARK', 'MAIN', 'DARK'), round_=True)

# The picture goes into the blue of night, and the next one comes out of it.
PIXEL['night_falls'] = breath('DARK', .96)


# ---------------------------------------------------------------- Living newspaper
# The picture is a page: it turns round, and the next one is on the other side.
PIXEL['paper_spins'] = spin('LIGHT')

# The columns of a newspaper rise one after another and become the next picture.
PIXEL['columns'] = bands(4, True, ('LIGHT', 'DARK', 'LIGHT', 'LIGHT'), lead=.2, step=.08)

# A page comes, a photograph in a thin frame opens on it and grows to every edge.
PIXEL['photo_moves'] = grow((48., 190.), (264., 250.), ground='LIGHT', line='DARK')

# Two pages pass with the paper between them.
PIXEL['next_page'] = push('LIGHT', 'left', 48.)

# A sheet of paper with a black edge is drawn over the picture and goes on up.
PIXEL['evening_paper'] = field('LIGHT', 'up', line='DARK', wide=4.)

# The picture is peeled off from its corner; the next one is under it.
PIXEL['corner_peeled'] = peel('LIGHT')
