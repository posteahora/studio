"""Planner's transitions: cards with tabs, days of a week, a pack that is swiped. Each stands between two different pictures.
How they move is shared with the other restrained themes: library/_shared/calm_transitions.py."""
from calm_transitions import bands, cards, circle, deck, field, grid, grow, lift, push, step_back

# Colours for the shared transitions (first row) and this theme's own names.
PALETTE = {
    'BG': '#22262E', 'EDGE': '#DDE4EC', 'ACCENT': '#B7D3EE', 'HEAT': '#B7D3EE', 'HOT': '#FFFFFF', 'BACK': '#DDE4EC', 'GRID': '#22262E', 'EDGE_MIX': 1, 'VIGNETTE': 0,
    'MAIN': '#B7D3EE', 'DARK': '#22262E', 'LIGHT': '#DDE4EC', 'SECOND': '#F7DF8E',
}
# The same names in the video's own colour set (theme.json "palettes"); the values above are the first one's.
PALETTE_ROLES = {'BG': 'dark', 'EDGE': 'light', 'ACCENT': 'main', 'HEAT': 'main', 'BACK': 'light', 'GRID': 'dark', 'MAIN': 'main', 'DARK': 'dark', 'LIGHT': 'light', 'SECOND': 'second'}

PIXEL, VERTEX = {}, {}

# Cards with tabs rise one after another, and the last one becomes the next picture. The signature of the theme, for a new part.
PIXEL['next_card'] = cards(('MAIN', 'SECOND', 'LIGHT'))

# The picture is the top card of a pack and is swiped away; the next one is under it.
PIXEL['swiped'] = deck('LIGHT', 24., .22, 'left')

# Seven days fill one after another and become the next picture.
PIXEL['days'] = bands(7, True, ('MAIN', 'SECOND'), lead=.22, step=.05)

# The boxes of a month fill day by day and turn into the next picture.
PIXEL['calendar'] = grid(5, 7, ('MAIN', 'SECOND', 'LIGHT'), 'read')

# The picture steps back to a rounded card, the next card slides in and comes up.
PIXEL['beside_cards'] = step_back('LIGHT', 'left', .7, 22., r=26.)

# Blocks of the day run in from the side and become the next picture.
PIXEL['blocks_of_time'] = bands(4, False, ('SECOND', 'MAIN'), lead=.22, step=.08, order=[0, 2, 1, 3])

# A picture opens on the table as a rounded card and grows to every edge. From words to a picture.
PIXEL['card_grows'] = grow((36., 256.), (288., 230.), ground='LIGHT', r=20.)

# A yellow card rises over the picture and goes on up.
PIXEL['note_over'] = field('SECOND', 'up')

# A soft field of the colour passes from the right.
PIXEL['soft_field'] = field('MAIN', 'left')

# The card is lifted off the one under it.
PIXEL['card_lifted'] = lift('up', 'LIGHT', .05)

# From the place of the tick the colour opens, and the next picture in it.
PIXEL['ticked_off'] = circle(('78.', '430.'), 'SECOND', .13)

# The next picture pushes this one out like the next day in a calendar. The quietest one.
PIXEL['next_day'] = push('LIGHT', 'left', 26.)
