"""Horror's transitions: fog, the end of a tape, a wall in the dark. Each belongs to one look of the theme and stands between two
different pictures. How they move is shared: library/_shared/calm_transitions.py,
craft_transitions.py and screen_transitions.py."""
from calm_transitions import beam, breath, cards, circle, doors, drift, eclipse, grow, line, push, torn
from craft_transitions import redacted, snapshot
from screen_transitions import pixels, tape_noise, through_fog

# Colours for the shared transitions (first row) and this theme's own names.
PALETTE = {
    'BG': '#0D1217', 'EDGE': '#DDE3E6', 'ACCENT': '#A5532B', 'HEAT': '#A5532B', 'HOT': '#FFFFFF', 'BACK': '#DDE3E6', 'GRID': '#0D1217', 'EDGE_MIX': 1, 'VIGNETTE': 0,
    'MAIN': '#A5532B', 'DARK': '#0D1217', 'LIGHT': '#DDE3E6', 'SECOND': '#D9B36C',
}
# The same names in the video's own colour set (theme.json "palettes"); the values above are the first one's.
PALETTE_ROLES = {'BG': 'dark', 'EDGE': 'light', 'ACCENT': 'main', 'HEAT': 'main', 'BACK': 'light', 'GRID': 'dark', 'MAIN': 'main', 'DARK': 'dark', 'LIGHT': 'light', 'SECOND': 'second'}

PIXEL, VERTEX = {}, {}


# ---------------------------------------------------------------- Fog
# Fog drifts in from both sides until nothing is seen, and the next picture comes out of it.
PIXEL['fog_comes'] = through_fog('mix(DARK, LIGHT, .46)')

# A dark disc passes over the frame; the picture after it is another one.
PIXEL['moon_over'] = eclipse('DARK')

# The picture goes into the black and the next one comes out of it.
PIXEL['black_breath'] = breath('DARK', .985)

# Dark hills rise one behind another, and the next picture after them.
PIXEL['trees_close'] = drift(('DARK', 'mix(DARK, LIGHT, .22)', 'DARK'), 'up', 34.)

# A pale ring opens in the dark, and the next picture grows in it.
PIXEL['moonlit_window'] = circle(('180.', '260.'), 'DARK', .14, ring='LIGHT')

# A thin pale line goes up the frame and leaves the next picture behind it.
PIXEL['pale_line'] = line('LIGHT', 'up', 1.8)


# ---------------------------------------------------------------- Found footage
# Bands of grey noise roll up over the picture, and the next recording stands behind them.
PIXEL['tape_ends'] = tape_noise('DARK', 'LIGHT')

# The picture falls apart into squares, and the next one gathers out of them.
PIXEL['recording_breaks'] = pixels(16, 'DARK', .30)

# The finder goes dark from both sides and opens on the next picture.
PIXEL['finder_dark'] = doors('DARK')

# The dark, then a thin frame in it; the picture in the frame grows over the screen.
PIXEL['finder_finds'] = grow((60., 200.), (240., 240.), ground='DARK', line='LIGHT', draw=.32)

# The recording is wound back: the picture goes down, and another one comes from above.
PIXEL['rewound'] = push('DARK', 'down', 40., .7)

# A thin warm line crosses the frame and leaves the next picture behind it.
PIXEL['next_take'] = line('SECOND', 'right', 2.6)


# ---------------------------------------------------------------- Wall of clues
# It gets dark, a photograph is laid on the wall, straightens and fills the frame.
PIXEL['photo_on_wall'] = snapshot(ground='DARK', tilt=.06)

# A thread is pulled over the frame on a slant and leaves the next picture behind it.
PIXEL['thread_pulled'] = line('MAIN', 'right', 3.6, .10)

# Cards of a case come up one after another, and the last one becomes the next screen.
PIXEL['evidence_cards'] = cards(('LIGHT', 'SECOND', 'LIGHT'), 3.)

# The next picture comes as a torn note with a rough edge.
PIXEL['note_torn'] = torn('LIGHT', 'left')

# The lines of a page are blacked out one after another and open on the next picture.
PIXEL['names_hidden'] = redacted('DARK', 14)

# It gets dark, a line of warm light runs across, and the next picture opens out of it.
PIXEL['lamp_on'] = beam('SECOND')
