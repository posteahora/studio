"""Newsprint's transitions: a page is turned, dots are printed, cuttings are laid down. Each belongs to one look of the theme and stands between two
different pictures. How they move is shared: library/_shared/calm_transitions.py and
craft_transitions.py."""
from calm_transitions import bands, cards, circle, field, grow, line, nested, push, strokes, torn, turn
from craft_transitions import halftone, redacted, snapshot, unfold

# Colours for the shared transitions (first row) and this theme's own names.
PALETTE = {
    'BG': '#17161B', 'EDGE': '#F5E3D6', 'ACCENT': '#2348B0', 'HEAT': '#2348B0', 'HOT': '#FFFFFF', 'BACK': '#F5E3D6', 'GRID': '#17161B', 'EDGE_MIX': 1, 'VIGNETTE': 0,
    'MAIN': '#2348B0', 'DARK': '#17161B', 'LIGHT': '#F5E3D6', 'SECOND': '#F2A99B',
}
# The same names in the video's own colour set (theme.json "palettes"); the values above are the first one's.
PALETTE_ROLES = {'BG': 'dark', 'EDGE': 'light', 'ACCENT': 'main', 'HEAT': 'main', 'BACK': 'light', 'GRID': 'dark', 'MAIN': 'main', 'DARK': 'dark', 'LIGHT': 'light', 'SECOND': 'second'}

PIXEL, VERTEX = {}, {}


# ---------------------------------------------------------------- Front page
# The page of the newspaper is turned, and the next picture is on the page under it.
PIXEL['page_turned'] = turn('LIGHT')

# The columns of a page rise one after another and become the next picture.
PIXEL['press_columns'] = bands(4, True, ('LIGHT', 'MAIN', 'LIGHT', 'LIGHT'), lead=.2, step=.08)

# Salmon paper comes, a photograph in a thin line opens on it and grows over the frame.
PIXEL['photo_of_the_day'] = grow((34., 214.), (292., 236.), ground='LIGHT', line='DARK')

# A folded newspaper is opened part by part, and the next picture is on it.
PIXEL['paper_unfolds'] = unfold('LIGHT')

# A field in the ink of the issue rises and goes on up.
PIXEL['ink_field'] = field('MAIN', 'up', line='LIGHT', wide=3.)

# A thin rule crosses the frame and leaves the next picture behind it.
PIXEL['column_rule'] = line('DARK', 'right', 3.)


# ---------------------------------------------------------------- Printed dots
# Dots of a print swell from below in two inks until they are one ground, and the next picture swells out of them.
PIXEL['dots_swell'] = halftone('MAIN', 24., 'SECOND')

# Two inks are rolled over the picture side by side, and the next one is behind them.
PIXEL['two_inks'] = bands(2, True, ('MAIN', 'SECOND'), lead=.26, step=.12)

# The next sheet follows this one through the press.
PIXEL['print_run'] = push('SECOND', 'up', 34., .6)

# One dot grows from the middle in the first ink, and the next picture in it.
PIXEL['big_dot'] = circle(('180.', '300.'), 'MAIN', .16)

# Rings of three inks open one inside another, and the next picture last.
PIXEL['dots_rings'] = nested(('SECOND', 'MAIN', 'LIGHT'), round_=True)

# The second ink is rolled over the frame from the left.
PIXEL['ink_roller'] = field('SECOND', 'right')


# ---------------------------------------------------------------- Cuttings
# A marker goes over the picture line by line, and the next one comes out behind it.
PIXEL['marker_over'] = strokes('SECOND', 5)

# The next picture is laid on the desk as a cutting, straightens and fills the frame.
PIXEL['cutting_laid'] = snapshot(ground='LIGHT', tilt=-.06)

# The next picture comes as a page torn out of an issue.
PIXEL['torn_out'] = torn('LIGHT', 'left')

# The lines of a text are struck out one after another and open on the next picture.
PIXEL['lines_struck'] = redacted('DARK', 17)

# Cards of a file rise one after another, and the last one becomes the next screen.
PIXEL['file_of_cuttings'] = cards(('LIGHT', 'SECOND', 'LIGHT'), 4.)

# A line by pen crosses the frame and leaves the next picture behind it.
PIXEL['pen_line'] = line('MAIN', 'right', 3.4, .06)
