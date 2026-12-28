"""Gloss's transitions: a sheet of gold, a turned page, ribbed glass. Each belongs to one look of the theme and stands between two
different pictures. How they move is shared: library/_shared/calm_transitions.py,
craft_transitions.py and screen_transitions.py."""
from calm_transitions import bands, breath, circle, deck, doors, field, grow, line, push, step_back, turn
from craft_transitions import cut_out
from screen_transitions import ribbed

# Colours for the shared transitions (first row) and this theme's own names.
PALETTE = {
    'BG': '#1C1014', 'EDGE': '#F3EADF', 'ACCENT': '#6E1F36', 'HEAT': '#6E1F36', 'HOT': '#FFFFFF', 'BACK': '#F3EADF', 'GRID': '#1C1014', 'EDGE_MIX': 1, 'VIGNETTE': 0,
    'MAIN': '#6E1F36', 'DARK': '#1C1014', 'LIGHT': '#F3EADF', 'SECOND': '#D9B45A',
}
# The same names in the video's own colour set (theme.json "palettes"); the values above are the first one's.
PALETTE_ROLES = {'BG': 'dark', 'EDGE': 'light', 'ACCENT': 'main', 'HEAT': 'main', 'BACK': 'light', 'GRID': 'dark', 'MAIN': 'main', 'DARK': 'dark', 'LIGHT': 'light', 'SECOND': 'second'}

PIXEL, VERTEX = {}, {}


# ---------------------------------------------------------------- Atelier
# A sheet of gold rises over the picture and goes on up.
PIXEL['sheet_of_gold'] = field('SECOND', 'up', line='LIGHT', wide=2.)

# A deep field comes, a picture in one thin line opens on it and grows over the frame.
PIXEL['gold_frame'] = grow((48., 170.), (264., 300.), ground='MAIN', line='SECOND')

# The picture goes into the deep colour of the theme, and the next one comes out of it.
PIXEL['velvet'] = breath('MAIN', .95)

# Two deep curtains with an edge of gold close and open on the next picture.
PIXEL['fitting_room'] = doors('MAIN', line='SECOND')

# Three tall panels rise one after another and become the next picture.
PIXEL['upright_panels'] = bands(3, True, ('MAIN', 'SECOND', 'MAIN'), lead=.22, step=.09)

# A thin line of gold crosses the frame and leaves the next picture behind it.
PIXEL['gold_line'] = line('SECOND', 'right', 2.2)


# ---------------------------------------------------------------- New issue
# The page of a magazine is turned, and the next picture is on the page under it.
PIXEL['issue_opened'] = turn('LIGHT')

# Strips of black, white and the colour run in one after another and become the next picture.
PIXEL['cover_lines'] = bands(5, False, ('DARK', 'LIGHT', 'DARK', 'SECOND', 'LIGHT'), lead=.2, step=.06)

# A plain bright field passes from the right.
PIXEL['bright_field'] = field('SECOND', 'left')

# The picture is the top magazine of a pile; it is taken off, and the next one is under it.
PIXEL['taken_from_pile'] = deck('LIGHT', 0., .10, 'left')

# The bright field comes, the next picture lies on it cut out with a light edge and grows over the frame.
PIXEL['cut_to_shape'] = cut_out('LIGHT', 'SECOND')

# The next page pushes this one out.
PIXEL['next_spread'] = push('LIGHT', 'left', 14., .7)


# ---------------------------------------------------------------- Glass case
# A pane of ribbed glass slides over the picture; once it has passed there is the next one.
PIXEL['ribbed_glass'] = ribbed(9, 'LIGHT')

# A door of wide ribs with a warm tone slides past, the next picture behind it.
PIXEL['glass_doors'] = ribbed(5, 'SECOND', .10)

# The picture steps back to a card with round corners, the next card slides in and comes up.
PIXEL['case_to_case'] = step_back('DARK', 'left', .72, 22., r=28.)

# A dark ground comes, a card with round corners opens on it and grows to every edge.
PIXEL['card_grows'] = grow((30., 190.), (300., 230.), ground='DARK', line='LIGHT', r=26.)

# A round spot of warm light grows from behind the head, and the next picture in it.
PIXEL['soft_spot'] = circle(('180.', '300.'), 'SECOND', .14)

# The light goes down and comes up on the next picture.
PIXEL['lamp_dimmed'] = breath('DARK', .95)
