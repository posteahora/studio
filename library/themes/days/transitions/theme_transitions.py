"""Lifestyle's transitions: a photograph is laid down, film runs on, light moves over a wall. Each belongs to one look of the theme and stands between two
different pictures. How they move is shared: library/_shared/calm_transitions.py and
craft_transitions.py."""
from calm_transitions import breath, circle, deck, doors, drift, field, grow, line, push, step_back, turn
from craft_transitions import film_run, scan, snapshot, window_light

# Colours for the shared transitions (first row) and this theme's own names.
PALETTE = {
    'BG': '#2C2B26', 'EDGE': '#F6F1E7', 'ACCENT': '#5D7A52', 'HEAT': '#5D7A52', 'HOT': '#FFFFFF', 'BACK': '#F6F1E7', 'GRID': '#2C2B26', 'EDGE_MIX': 1, 'VIGNETTE': 0,
    'MAIN': '#5D7A52', 'DARK': '#2C2B26', 'LIGHT': '#F6F1E7', 'SECOND': '#EBAA7C',
}
# The same names in the video's own colour set (theme.json "palettes"); the values above are the first one's.
PALETTE_ROLES = {'BG': 'dark', 'EDGE': 'light', 'ACCENT': 'main', 'HEAT': 'main', 'BACK': 'light', 'GRID': 'dark', 'MAIN': 'main', 'DARK': 'dark', 'LIGHT': 'light', 'SECOND': 'second'}

PIXEL, VERTEX = {}, {}


# ---------------------------------------------------------------- Instant photographs
# The next picture is an instant photograph: it is laid over this one, straightens and fills the frame.
PIXEL['photo_laid'] = snapshot()

# The picture is the top one of a pile; it is taken off, and the next one is under it.
PIXEL['pile_of_photos'] = deck('LIGHT', 6., .16, 'left')

# The page of an album is turned.
PIXEL['album_page'] = turn('LIGHT')

# Linen comes, a photograph opens on it and grows to every edge.
PIXEL['from_the_album'] = grow((52., 176.), (256., 270.), ground='LIGHT', r=2.)

# The picture goes into the pale tone of linen, and the next one comes out of it.
PIXEL['soft_linen'] = breath('LIGHT', .92)

# The next photograph pushes this one out.
PIXEL['next_photo'] = push('LIGHT', 'left', 26., .5)


# ---------------------------------------------------------------- Film strip
# The picture is a frame on a strip of film: the strip runs on by one, and the next frame fills the screen.
PIXEL['film_runs'] = film_run()

# The picture steps back to a small frame, the next one slides in beside it and comes up.
PIXEL['frames_beside'] = step_back('LIGHT', 'left', .72, 12.)

# Warm light runs over the film, and the next picture is behind it.
PIXEL['light_leak'] = scan('SECOND', 'down', 60.)

# A dark shutter closes over the picture and opens on the next one.
PIXEL['shutter_closes'] = doors('DARK')

# Two frames pass with the dark edge of the film between them.
PIXEL['frame_by_frame'] = push('DARK', 'up', 40., .7)

# A thin line goes up the frame and leaves the next picture behind it.
PIXEL['film_line'] = line('MAIN', 'up', 3.)


# ---------------------------------------------------------------- Sunlit wall
# Light from a window moves over the frame, and where it has passed there is the next picture.
PIXEL['sun_moves'] = window_light()

# A pale wall rises over the picture and goes on up.
PIXEL['plaster_wall'] = field('LIGHT', 'up')

# Two soft shapes in warm tones rise over the picture, and the next one after them.
PIXEL['soft_hills'] = drift(('SECOND', 'LIGHT'), 'up', 34.)

# A warm disc grows from behind the head, and the next picture in it.
PIXEL['sun_disc'] = circle(('180.', '300.'), 'SECOND', .16)

# Two pale curtains close over the picture and open on the next one.
PIXEL['curtain'] = doors('LIGHT', line='SECOND')

# The picture goes into warm light, and the next one comes out of it.
PIXEL['bright_day'] = breath('vec3(1., .985, .94)', .95)
