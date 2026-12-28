"""Drive's transitions: cards over a map, a line of light, a quiet showroom. Each belongs to one look of the theme and stands between two
different pictures. How they move is shared with the restrained themes: library/_shared/calm_transitions.py."""
from calm_transitions import arrow, bands, beam, breath, cards, doors, field, grid, grow, lift, line, push, step_back

# Colours for the shared transitions (first row) and this theme's own names.
PALETTE = {
    'BG': '#07090D', 'EDGE': '#ECEEF1', 'ACCENT': '#2C6BED', 'HEAT': '#8FC2FF', 'HOT': '#FFFFFF', 'BACK': '#ECEEF1', 'GRID': '#07090D', 'EDGE_MIX': 1, 'VIGNETTE': 0,
    'MAIN': '#2C6BED', 'DARK': '#07090D', 'LIGHT': '#ECEEF1', 'SECOND': '#8FC2FF',
}
# The same names in the video's own colour set (theme.json "palettes"); the values above are the first one's.
PALETTE_ROLES = {'BG': 'dark', 'EDGE': 'light', 'ACCENT': 'main', 'HEAT': 'second', 'BACK': 'light', 'GRID': 'dark', 'MAIN': 'main', 'DARK': 'dark', 'LIGHT': 'light', 'SECOND': 'second'}

PIXEL, VERTEX = {}, {}


# ---------------------------------------------------------------- Panel
# The route goes on: this picture leaves upwards, a stop passes on the map, the next one comes.
PIXEL['new_route'] = push('LIGHT', 'up', 120., .5, rail='MAIN')

# Cards rise one after another over the picture, and the last one becomes the next screen.
PIXEL['white_cards'] = cards(('LIGHT', 'MAIN', 'LIGHT'), 22., tab=False)

# The blocks of a map fill from the corner and turn into the next picture.
PIXEL['map_grid'] = grid(6, 10, ('LIGHT', 'LIGHT', 'MAIN', 'LIGHT', 'LIGHT'), 'slant')

# A white screen comes, a picture opens on it as a rounded card and grows to every edge.
PIXEL['window_grows'] = grow((20., 96.), (320., 300.), ground='LIGHT', r=18.)

# The picture steps back to a rounded card, the next card slides in and comes up.
PIXEL['to_the_side'] = step_back('LIGHT', 'left', .7, 22., r=24.)

# A line in the colour crosses the frame and leaves the next picture behind it.
PIXEL['lane_line'] = line('MAIN', 'right', 5.)


# ---------------------------------------------------------------- Night light
# It gets dark, a line of light runs across, and the next picture opens out of it.
PIXEL['light_opens'] = beam('SECOND')

# The same line stands upright and parts like a door.
PIXEL['light_parts'] = beam('SECOND', upright=True)

# Two dark halves with a lit edge close over the picture and open on the next one.
PIXEL['dark_doors'] = doors('DARK', line='SECOND')

# The picture goes into the dark, and the next one comes out of it.
PIXEL['into_the_dark'] = breath('DARK', .96)

# A point of light runs over the frame, dark behind it, then the next picture.
PIXEL['tail_lights'] = arrow(('SECOND', 'DARK'), 'right', 60., 26.)

# A thin line of light goes up the frame and leaves the next picture behind it.
PIXEL['night_line'] = line('SECOND', 'up', 2.4)


# ---------------------------------------------------------------- Showroom
# The picture goes into the white of the showroom, and the next one comes out of it.
PIXEL['white_room'] = breath('LIGHT', .95)

# A light wall rises over the picture and goes on up.
PIXEL['light_wall'] = field('LIGHT', 'up')

# Three gates go up, the sides first, and the next picture is behind them.
PIXEL['three_gates'] = bands(3, True, ('LIGHT', 'SECOND', 'LIGHT'), lead=.2, step=.08, order=[0, 1, 0])

# Two pictures pass with a light wall between them.
PIXEL['next_model'] = push('LIGHT', 'left', 70.)

# A picture opens in the middle of the frame and grows out of it.
PIXEL['from_the_middle'] = grow((60., 200.), (240., 240.), line='LIGHT', draw=.32)

# The picture is taken off like a cover, and the next one comes up from behind.
PIXEL['sheet_off'] = lift('up', 'LIGHT', 0.)
