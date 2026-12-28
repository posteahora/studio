"""Magazine's transitions: pages, strips and margins of a printed issue. Each stands between two different pictures.
How they move is shared with the other restrained themes: library/_shared/calm_transitions.py."""
from calm_transitions import bands, field, grow, lift, line, push, step_back, strip, turn

# Colours for the shared transitions (first row) and this theme's own names.
PALETTE = {
    'BG': '#1B2140', 'EDGE': '#F4F5F8', 'ACCENT': '#EDB92E', 'HEAT': '#EDB92E', 'HOT': '#FFFFFF', 'BACK': '#F4F5F8', 'GRID': '#1B2140', 'EDGE_MIX': 1, 'VIGNETTE': 0,
    'MAIN': '#EDB92E', 'DARK': '#1B2140', 'LIGHT': '#F4F5F8', 'SECOND': '#6A708A',
}
# The same names in the video's own colour set (theme.json "palettes"); the values above are the first one's.
PALETTE_ROLES = {'BG': 'dark', 'EDGE': 'light', 'ACCENT': 'main', 'HEAT': 'main', 'BACK': 'light', 'GRID': 'dark', 'MAIN': 'main', 'DARK': 'dark', 'LIGHT': 'light', 'SECOND': 'second'}

PIXEL, VERTEX = {}, {}

# The picture is a page and is turned over the left edge, as in a magazine; the next one lies under it.
PIXEL['page_turned'] = turn('LIGHT')

# The light strip under the face runs across and opens up and down into the next picture.
PIXEL['strip_opens'] = strip('LIGHT', line='MAIN')

# A field of the colour rises over the picture, holds for a breath and goes on up.
PIXEL['yellow_field'] = field('MAIN', 'up', line='LIGHT')

# Two pictures pass with a white margin between them, as on a spread.
PIXEL['page_margin'] = push('LIGHT', 'left', 56.)

# Three columns of a page rise one after another and turn into the next picture.
PIXEL['three_columns'] = bands(3, True, ('LIGHT', 'MAIN', 'LIGHT'), lead=.2, step=.09)

# The page comes, the photograph opens on it at its usual place and grows to every edge. From words to a picture.
PIXEL['photo_grows'] = grow((0., 270.), (360., 370.), ground='LIGHT')

# A thin line in the colour crosses the frame and leaves the next picture behind it. The quietest one, for every day.
PIXEL['thin_line'] = line('MAIN', 'right', 5.)

# The rows of a contents page run in from the left and become the next picture.
PIXEL['contents'] = bands(5, False, ('LIGHT', 'LIGHT', 'MAIN', 'LIGHT', 'LIGHT'), lead=.2, step=.06)

# The picture turns out to be a sheet lying on the next one, and it is lifted off.
PIXEL['sheet_lifted'] = lift('up', 'LIGHT', -.07)

# The picture steps back to a photograph on a light page, the next one takes its place and comes up.
PIXEL['on_the_page'] = step_back('LIGHT', 'left', .62, 26.)

# A dark cover with a bright edge passes from the left.
PIXEL['navy_shutter'] = field('DARK', 'right', line='MAIN')

# A photograph with a thin light edge opens over the picture and grows out of it.
PIXEL['photo_frame'] = grow((66., 160.), (228., 304.), line='LIGHT', draw=.32)
