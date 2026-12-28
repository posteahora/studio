"""Winter's transitions: wool, a garland, snow and paper. Each belongs to one look of the theme and stands between two
different pictures. How they move is shared with the restrained themes: library/_shared/calm_transitions.py."""
from calm_transitions import bands, beam, breath, circle, doors, drift, field, grow, knit, lights, line, nested, push, torn, turn

# Colours for the shared transitions (first row) and this theme's own names.
PALETTE = {
    'BG': '#0C231C', 'EDGE': '#F3EAD6', 'ACCENT': '#1E4B3E', 'HEAT': '#E2AE46', 'HOT': '#FFFFFF', 'BACK': '#F3EAD6', 'GRID': '#0C231C', 'EDGE_MIX': 1, 'VIGNETTE': 0,
    'MAIN': '#1E4B3E', 'DARK': '#0C231C', 'LIGHT': '#F3EAD6', 'SECOND': '#E2AE46',
}
# The same names in the video's own colour set (theme.json "palettes"); the values above are the first one's.
PALETTE_ROLES = {'BG': 'dark', 'EDGE': 'light', 'ACCENT': 'main', 'HEAT': 'second', 'BACK': 'light', 'GRID': 'dark', 'MAIN': 'main', 'DARK': 'dark', 'LIGHT': 'light', 'SECOND': 'second'}

PIXEL, VERTEX = {}, {}


# ---------------------------------------------------------------- Knitted
# Row after row is knitted over the picture and unravels into the next one.
PIXEL['knitted_over'] = knit()

# A patch with a light edge opens over the picture and grows to every edge.
PIXEL['patch_grows'] = grow((60., 220.), (240., 200.), line='LIGHT', r=10., draw=.3)

# Rows of three colours run in one after another and become the next picture.
PIXEL['two_yarns'] = bands(6, False, ('MAIN', 'LIGHT', 'SECOND'), lead=.22, step=.05)

# A wide band with a yellow edge passes from the left.
PIXEL['scarf_passes'] = field('MAIN', 'right', line='SECOND', wide=8.)

# Paper closes over the picture from both sides and opens on the next one.
PIXEL['wrapping'] = doors('LIGHT', line='MAIN')

# A thread crosses the frame and leaves the next picture behind it.
PIXEL['thread_line'] = line('SECOND', 'right', 5.)


# ---------------------------------------------------------------- Evening by the tree
# It gets dark, warm lights come up all over the frame, and the next picture is seen in them.
PIXEL['garland_lit'] = lights('SECOND')

# A line of warm light runs through the dark, and the next picture opens out of it.
PIXEL['candle_line'] = beam('SECOND')

# A picture in a thin gold frame opens over the frame and grows to every edge.
PIXEL['gold_frame'] = grow((50., 170.), (260., 300.), line='SECOND', draw=.32)

# A field of dark green with a gold edge rises and goes on up.
PIXEL['fir_field'] = field('DARK', 'up', line='SECOND', wide=3.)

# A round gold thing opens from the middle, dark inside it, and then the next picture.
PIXEL['gold_dots'] = nested(('SECOND', 'DARK'), round_=True)

# The picture goes into the dark green, and the next one comes out of it.
PIXEL['lights_out'] = breath('DARK', .95)


# ---------------------------------------------------------------- Paper winter
# Two drifts of snow rise over the picture, and the next one comes behind them.
PIXEL['snowdrift'] = drift(('vec3(.98, .985, .99)', 'vec3(.98, .985, .99)'), 'up', 26.)

# Hills cut from coloured paper pass one behind another, and the next picture after them.
PIXEL['paper_hills'] = drift(('SECOND', 'MAIN', 'vec3(.98, .985, .99)'), 'left', 22.)

# The next picture comes up as a torn sheet with a rough white edge.
PIXEL['paper_torn'] = torn('LIGHT', 'up')

# A white circle grows from the middle, and the next picture in it.
PIXEL['snowball'] = circle(('180.', '330.'), 'vec3(.98, .985, .99)', .14)

# The picture is the cover of a card and is opened over its left edge.
PIXEL['greeting_card'] = turn('LIGHT')

# The next picture slides in and pushes this one out over the snow.
PIXEL['sledge'] = push('vec3(.98, .985, .99)', 'left', 40.)
