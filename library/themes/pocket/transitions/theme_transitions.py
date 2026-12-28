"""Pocket's transitions: swipes, panes, bubbles and sheets of a phone. Each belongs to one look of the theme and stands between two
different pictures. How they move is shared with the restrained themes: library/_shared/calm_transitions.py."""
from calm_transitions import bands, beam, breath, cards, circle, deck, field, grow, lift, pie, push, step_back

# Colours for the shared transitions (first row) and this theme's own names.
PALETTE = {
    'BG': '#0B0B0F', 'EDGE': '#F2F2F7', 'ACCENT': '#0A7BF2', 'HEAT': '#0A7BF2', 'HOT': '#FFFFFF', 'BACK': '#F2F2F7', 'GRID': '#0B0B0F', 'EDGE_MIX': 1, 'VIGNETTE': 0,
    'MAIN': '#0A7BF2', 'DARK': '#0B0B0F', 'LIGHT': '#F2F2F7', 'SECOND': '#34C15B',
}
# The same names in the video's own colour set (theme.json "palettes"); the values above are the first one's.
PALETTE_ROLES = {'BG': 'dark', 'EDGE': 'light', 'ACCENT': 'main', 'HEAT': 'main', 'BACK': 'light', 'GRID': 'dark', 'MAIN': 'main', 'DARK': 'dark', 'LIGHT': 'light', 'SECOND': 'second'}

PIXEL, VERTEX = {}, {}


# ---------------------------------------------------------------- Liquid glass
# The picture is a card of a pack and is swiped away; the next one is under it.
PIXEL['swiped_away'] = deck('LIGHT', 30., .12, 'left')

# A small rounded picture grows out of its place to every edge.
PIXEL['app_opens'] = grow((46., 230.), (70., 70.), r=18., draw=.26)

# A drop of the bright colour opens from below, and the next picture in it.
PIXEL['drop_of_glass'] = circle(('180.', '470.'), 'SECOND', .1)

# The next picture pushes this one out, as a finger moves a screen.
PIXEL['two_screens'] = push('LIGHT', 'left', 24., .8)

# Four bright panes rise one after another and become the next picture.
PIXEL['bright_panes'] = bands(4, True, ('MAIN', 'SECOND'), lead=.2, step=.07)

# The picture steps back to a rounded window, the next window slides in and comes up.
PIXEL['to_widgets'] = step_back('LIGHT', 'left', .74, 20., r=34.)


# ---------------------------------------------------------------- Lock screen
# The picture is pushed up like a locked screen, and the next one comes forward from under it.
PIXEL['unlocked'] = lift('up', 'DARK', 0., .92)

# The screen goes dark and lights up with the next picture.
PIXEL['sleep'] = breath('DARK', .97)

# Dark panes rise one after another, and the last one becomes the next screen.
PIXEL['notices'] = cards(('DARK', 'DARK', 'DARK'), 26., tab=False)

# A hand goes round once, the colour behind it and then the next picture.
PIXEL['ring_of_day'] = pie('MAIN')

# It gets dark, a line of light runs across, and the next picture opens out of it.
PIXEL['flash_on'] = beam('LIGHT', 'DARK')

# A dark shade comes down over the picture and goes on.
PIXEL['down_the_shade'] = field('DARK', 'down')


# ---------------------------------------------------------------- Settings and chat
# A white sheet with round corners rises from below and becomes the next screen.
PIXEL['sheet_from_below'] = cards(('LIGHT', 'LIGHT'), 24., tab=False)

# The rows of a list run in one after another and become the next picture.
PIXEL['list_rows'] = bands(7, False, ('LIGHT', 'LIGHT', 'MAIN'), lead=.2, step=.05)

# A bubble under the face opens and grows into the next picture.
PIXEL['bubble_grows'] = grow((90., 420.), (220., 64.), ground=None, r=30., draw=.24)

# A field of the colour passes from the right.
PIXEL['blue_field'] = field('MAIN', 'left')

# The next picture comes from the left over this one, as when we go back.
PIXEL['back_a_page'] = push('LIGHT', 'right', 20., .25)

# From the place of a switch the colour opens, and the next picture in it.
PIXEL['switched'] = circle(('300.', '320.'), 'SECOND', .12)
