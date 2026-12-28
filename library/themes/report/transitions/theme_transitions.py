"""Report's transitions: bars, rows, cells and lines of a clear table. Each stands between two different pictures.
How they move is shared with the other restrained themes: library/_shared/calm_transitions.py."""
from calm_transitions import bands, chart, doors, field, grid, grow, line, pie, push, step_back

# Colours for the shared transitions (first row) and this theme's own names.
PALETTE = {
    'BG': '#103E34', 'EDGE': '#DFE9E3', 'ACCENT': '#F2A65A', 'HEAT': '#F2A65A', 'HOT': '#FFFFFF', 'BACK': '#DFE9E3', 'GRID': '#103E34', 'EDGE_MIX': 1, 'VIGNETTE': 0,
    'MAIN': '#F2A65A', 'DARK': '#103E34', 'LIGHT': '#DFE9E3', 'SECOND': '#8FAFA3',
}
# The same names in the video's own colour set (theme.json "palettes"); the values above are the first one's.
PALETTE_ROLES = {'BG': 'dark', 'EDGE': 'light', 'ACCENT': 'main', 'HEAT': 'main', 'BACK': 'light', 'GRID': 'dark', 'MAIN': 'main', 'DARK': 'dark', 'LIGHT': 'light', 'SECOND': 'second'}

PIXEL, VERTEX = {}, {}

# The columns of a chart rise one after another and become the next picture.
PIXEL['columns_rise'] = bands(6, True, ('DARK', 'DARK', 'SECOND', 'DARK', 'DARK', 'MAIN'), lead=.24, step=.05, order=[5, 4, 3, 2, 1, 0])

# The line of a chart is drawn over the picture and rises off it; the next one is under the line.
PIXEL['chart_line'] = chart('MAIN', 'DARK')

# The rows of a table run in one after another and become the next picture.
PIXEL['table_rows'] = bands(5, False, ('DARK', 'SECOND'), lead=.2, step=.06)

# A dark plate with a bright edge rises over the picture and goes on up.
PIXEL['dark_plate'] = field('DARK', 'up', line='MAIN')

# A hand goes round once, the colour behind it and then the next picture.
PIXEL['share_of_all'] = pie('MAIN')

# The cells of a table fill from below and turn into the next picture.
PIXEL['cells'] = grid(4, 7, ('DARK', 'SECOND', 'DARK'), 'rise')

# A bright line comes down the frame and leaves the next picture behind it. The quietest one, for every day.
PIXEL['bright_line'] = line('MAIN', 'down', 5.)

# The picture goes up like a slip out of a till, the next one after it.
PIXEL['receipt'] = push('LIGHT', 'up', 44.)

# A field of the colour passes from the left.
PIXEL['bright_field'] = field('MAIN', 'right')

# The picture steps back to a window on a pale page, the next one takes its place.
PIXEL['sheet_of_report'] = step_back('LIGHT', 'left', .64, 26.)

# Two halves, dark and bright, close over the picture and open on the next one.
PIXEL['two_halves'] = doors('DARK', second='MAIN')

# The page comes, the picture opens in its lower part and grows to every edge. From words to a picture.
PIXEL['under_the_title'] = grow((0., 250.), (360., 390.), ground='LIGHT')
