"""Renders this theme's transition previews, each between the two pictures it is made for: the sample clip, wide or
close, and the theme's own screens (recorded by preview_screens.mjs, which needs Node and Playwright's Chromium).
  .tools/venv-effects/bin/python library/themes/posteahora-launch/transitions/make_previews.py [name ...]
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

W, H, FPS, BEFORE, AFTER = 540, 960, 30, 32, 60             # frames either side of the cut
# group of the catalog: the picture before and the frame it starts at, the picture after; "%s" is the look
PAIRS = {'Speaker to screen': ('wide', 0, 'asks-%s'), 'Screen to screen': ('asks-%s', 50, 'works-%s'), 'Screen to speaker': ('steps-%s', 50, 'wide'), 'Speaker to speaker': ('wide', 10, 'close')}
ITEMS = {item['id']: item for item in json.loads((here / 'catalog.json').read_text())['items'] if item.get('variant')}
FRAMES = 90

def speaker():
    video, wide = cv2.VideoCapture(str(here.parents[2] / '_shared/sample/clip.mp4')), []
    while len(wide) < FRAMES: wide.append(cv2.resize(video.read()[1], (W, H), interpolation=cv2.INTER_AREA))
    z = 1.22; w, h = int(W * z), int(H * z); x, y = (w - W) // 2, int((h - H) * .42)
    return {'wide': wide, 'close': [cv2.resize(f, (w, h), interpolation=cv2.INTER_CUBIC)[y:y + H, x:x + W] for f in wide]}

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
        item = ITEMS[name]; seconds, (a, start, b) = item['seconds'], PAIRS[item['group']]; a, b = a.replace('%s', item['variant']), b.replace('%s', item['variant']); half = seconds * FPS / 2
        out = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', 'pipe:0', '-vf', 'scale=270:480:flags=area', '-c:v', 'libx264', '-crf', '23', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', str(here / 'clips' / f'{name}.mp4')], stdin=subprocess.PIPE)
        for i in range(BEFORE + AFTER):
            before, after, p = pictures[a][min(FRAMES - 1, start + min(i, BEFORE))], pictures[b][min(FRAMES - 1, max(0, i - BEFORE))], (i - BEFORE + half) / (2 * half)
            out.stdin.write((before if p <= 0 else after if p >= 1 else shader_transitions.render(name, before, after, p)).tobytes())
        out.stdin.close(); out.wait(); print(name)
