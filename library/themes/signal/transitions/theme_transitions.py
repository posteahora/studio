"""Signal's transitions: screens that switch, a terminal, light over the sea. Each belongs to one look of the theme and stands between two
different pictures. How they move is shared: library/_shared/calm_transitions.py,
craft_transitions.py and screen_transitions.py."""
from calm_transitions import bands, beam, doors, drift, field, grid, grow, lights, line, nested, push, step_back, sun
from craft_transitions import scan
from screen_transitions import pixels, typed

# Colours for the shared transitions (first row) and this theme's own names.
PALETTE = {
    'BG': '#07131A', 'EDGE': '#E4F1F3', 'ACCENT': '#1C8CA8', 'HEAT': '#1C8CA8', 'HOT': '#FFFFFF', 'BACK': '#E4F1F3', 'GRID': '#07131A', 'EDGE_MIX': 1, 'VIGNETTE': 0,
    'MAIN': '#1C8CA8', 'DARK': '#07131A', 'LIGHT': '#E4F1F3', 'SECOND': '#F2B35A',
}
# The same names in the video's own colour set (theme.json "palettes"); the values above are the first one's.
PALETTE_ROLES = {'BG': 'dark', 'EDGE': 'light', 'ACCENT': 'main', 'HEAT': 'main', 'BACK': 'light', 'GRID': 'dark', 'MAIN': 'main', 'DARK': 'dark', 'LIGHT': 'light', 'SECOND': 'second'}

PIXEL, VERTEX = {}, {}


# ---------------------------------------------------------------- Interface
# Two dark halves with a lit edge close over the picture and open on the next one.
PIXEL['screen_switches'] = doors('DARK', line='MAIN')

# Dark blocks with a few lit ones fill the frame from the corner and turn into the next picture.
PIXEL['data_blocks'] = grid(6, 10, ('DARK', 'MAIN', 'DARK', 'DARK'), 'slant')

# A dark screen comes, a picture opens on it in a lit line and grows to every edge.
PIXEL['locked_on'] = grow((44., 190.), (272., 250.), ground='DARK', line='MAIN')

# A lit line passes over the picture, and behind it is the next one.
PIXEL['scan_light'] = scan('MAIN', 'down', 30.)

# The screen steps back to a panel, the next one slides in beside it and comes up.
PIXEL['next_panel'] = step_back('DARK', 'left', .74, 18., r=6.)

# A thin lit line crosses the frame and leaves the next picture behind it.
PIXEL['signal_line'] = line('MAIN', 'right', 2.6)


# ---------------------------------------------------------------- Terminal
# Letter cells of a terminal fill the screen in no order, go dark and open on the next picture.
PIXEL['typed_over'] = typed('DARK', 'SECOND')

# Dark lines run in one after another, some of them lit, and become the next picture.
PIXEL['lines_run'] = bands(9, False, ('DARK', 'DARK', 'SECOND'), lead=.2, step=.04)

# The picture falls apart into large squares, and the next one gathers out of them.
PIXEL['gathers_up'] = pixels(12, 'SECOND', .30)

# A dark screen comes, a small window opens on it and grows over the frame.
PIXEL['window_opens_up'] = grow((24., 120.), (180., 120.), ground='DARK', line='SECOND', draw=.3)

# A dark screen with a lit edge runs up over the picture and goes on.
PIXEL['screen_cleared'] = field('DARK', 'up', line='SECOND', wide=4.)

# The next screen pushes this one up, as a new line does.
PIXEL['next_line'] = push('DARK', 'up', 24., .6)


# ---------------------------------------------------------------- Neon coast
# A warm sun rises over the picture until it is all light, and the next one stands in it.
PIXEL['sun_sets'] = sun('SECOND')

# Two soft waves rise over the picture, and the next one after them.
PIXEL['evening_tide'] = drift(('MAIN', 'DARK'), 'up', 22.)

# Dark rings with a lit one between them open one inside another, and the next picture last.
PIXEL['neon_rings'] = nested(('DARK', 'SECOND', 'DARK'), round_=True)

# It gets dark, soft lights come up all over the frame, and the next picture is seen in them.
PIXEL['coast_lights'] = lights('SECOND')

# It gets dark, a line of light runs across, and the next picture opens out of it.
PIXEL['neon_on'] = beam('SECOND')

# A warm line goes up the frame and leaves the next picture behind it.
PIXEL['horizon_line'] = line('SECOND', 'up', 3.)
