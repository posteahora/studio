"""Renders this theme's transition previews, each between the two pictures it is made for: the sample clip, wide or
close, and the theme's own screens (recorded by preview_screens.mjs, which needs Node and Playwright's Chromium).
  .tools/venv-effects/bin/python library/themes/game/transitions/make_previews.py [name ...]
Every loop is 270x480 at 30 fps and runs as the pipeline runs a transition: A moves up to the cut, B from the cut on.
"""
import json, subprocess, sys, tempfile, threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import cv2
here = Path(__file__).resolve().parent
repo = here.parents[3]
sys.path.insert(0, str(here.parents[2] / '_shared'))
import shader_transitions
shader_transitions.load_theme(here.parent)                 # this theme's own transitions (theme_transitions.py) and its colours

W, H, FPS, BEFORE, AFTER = 540, 960, 30, 28, 44             # frames either side of the cut
ITEMS = {item['id']: item for item in json.loads((here / 'catalog.json').read_text())['items']}
FRAMES = 90
# The picture before and the picture after, by name: "speaker", one of the theme's screens or a drawn place (preview_screens.mjs).
GROUPS = {'Speaker to picture': ('speaker', 'living-room'), 'Speaker to screen': ('speaker', 'steps'), 'Screen to screen': ('steps', 'towers'), 'Screen to picture': ('steps', 'kitchen'),
          'Picture to screen': ('house', 'steps'), 'Picture to picture': ('kitchen', 'house'), 'Picture to speaker': ('living-room', 'speaker'), 'Screen to speaker': ('towers', 'speaker')}
SCREENS = ('steps', 'towers')                                # each of them in the look the transition is made for

def speaker():
    video, frames = cv2.VideoCapture(str(here.parents[2] / '_shared/sample/clip.mp4')), []
    while len(frames) < FRAMES: frames.append(cv2.resize(video.read()[1], (W, H), interpolation=cv2.INTER_AREA))
    return {'speaker': frames}

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *_): pass

if __name__ == '__main__':
    (here / 'clips').mkdir(exist_ok=True)
    wanted = sys.argv[1:] or list(ITEMS)
    pictures = speaker()
    with tempfile.TemporaryDirectory() as folder:
        server = ThreadingHTTPServer(('127.0.0.1', 0), partial(Quiet, directory=str(repo)))
        threading.Thread(target=server.serve_forever, daemon=True).start()
        subprocess.run(['node', str(here / 'preview_screens.mjs'), f'http://127.0.0.1:{server.server_port}', folder, str(FRAMES)], check=True)
        server.shutdown()
        for screen in Path(folder).iterdir(): pictures[screen.name] = [cv2.imread(str(f)) for f in sorted(screen.iterdir())]
    for name in wanted:
        item = ITEMS[name]; a, b = (f"{name}-{item['variant']}" if name in SCREENS else name for name in GROUPS[item['group']]); half = item['seconds'] * FPS / 2; still = lambda picture, i: pictures[picture][min(len(pictures[picture]) - 1, i)]
        out = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', 'pipe:0', '-vf', 'scale=270:480:flags=area', '-c:v', 'libx264', '-crf', '23', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', str(here / 'clips' / f'{name}.mp4')], stdin=subprocess.PIPE)
        for i in range(BEFORE + AFTER):
            before, after, p = still(a, min(i, BEFORE)), still(b, max(0, i - BEFORE)), (i - BEFORE + half) / (2 * half)
            out.stdin.write((before if p <= 0 else after if p >= 1 else shader_transitions.render(name, before, after, p)).tobytes())
        out.stdin.close(); out.wait(); print(name)
