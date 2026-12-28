"""Renders the preview clips of a theme's filters and transitions, which its catalogs name (clips/<id>.mp4, 270x480, 30 fps).
  .tools/venv-effects/bin/python library/_shared/theme_previews.py <theme> [effects|transitions] [name ...]

A filter: a grade (the group "Whole video") comes in over the raw sample clip behind an upright line, a treatment for a
moment runs over the clean grade, as in a video. A transition stands between the two pictures its group names: the sample
clip, a screen of the theme (recorded by theme_preview_screens.mjs, which needs Node and Playwright's Chromium) or a drawn
place; it runs as the pipeline runs it: A moves up to the cut, B from the cut on.
"""
import json, subprocess, sys, tempfile, threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import cv2
import numpy as np
shared = Path(__file__).resolve().parent
repo = shared.parents[1]
sys.path.insert(0, str(shared))
import shader_transitions
from effects_engine import effect, load_theme, measured

W, H, FPS = 540, 960, 30
GROUPS = {'Speaker to picture': ('speaker', 'living-room'), 'Speaker to screen': ('speaker', 'steps'), 'Screen to screen': ('steps', 'towers'), 'Screen to picture': ('steps', 'kitchen'),
          'Picture to screen': ('house', 'steps'), 'Picture to picture': ('kitchen', 'house'), 'Picture to speaker': ('living-room', 'speaker'), 'Screen to speaker': ('towers', 'speaker')}
SCREENS = ('steps', 'towers')                                # text/steps and d3/towers, each in the look the transition is made for


def speaker(count):
    video = cv2.VideoCapture(str(shared / 'sample/clip.mp4')); return [cv2.resize(video.read()[1], (W, H), interpolation=cv2.INTER_AREA) for _ in range(count)]
def writer(file):
    file.parent.mkdir(parents=True, exist_ok=True)
    return subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', 'pipe:0', '-vf', 'scale=270:480:flags=area', '-c:v', 'libx264', '-crf', '23', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', str(file)], stdin=subprocess.PIPE)
def catalog(theme, kind): return json.loads((theme / kind / 'catalog.json').read_text())['items']


def effects(theme, names, start=6, last=72):
    """`start` is a moment's first frame, `last` how many it lasts."""
    load_theme(theme); clip = speaker(84); clean = {'seconds': 2., 'fps': FPS, 'clip': measured('grade_clean', lambda: clip[::14])}
    for item in catalog(theme, 'effects'):
        name = item['id']
        if names and name not in names: continue
        facts = measured(name, lambda: clip[::14]); props = {'seconds': last / FPS, 'fps': FPS, **({'clip': facts} if facts else {})}; out = writer(theme / 'effects' / item['src'])
        for i, image in enumerate(clip):
            if item['group'] == 'Whole video':
                u = np.clip((i - 24) / 18, 0, 1); x = int(W * u * u * (3 - 2 * u)); picture = image.copy()
                if x: picture[:, :x] = effect(name, image, 0, 1, i, 1, props=props)[:, :x]
                if 0 < x < W: picture[:, max(0, x - 2):x + 2] = 255
            else:
                picture = effect('grade_clean', image, 0, 1, i, 1, props=clean)
                if start <= i < start + last: picture = effect(name, picture, (i - start) / (last - 1), 1, i, 1, props=props)
            out.stdin.write(picture.tobytes())
        out.stdin.close(); out.wait(); print(name, flush=True)


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *_): pass
def transitions(theme, names, before=28, after=44):
    """`before` and `after`: frames either side of the cut."""
    shader_transitions.load_theme(theme); items = [item for item in catalog(theme, 'transitions') if not names or item['id'] in names]
    looks = [v['id'] for v in json.loads((theme / 'theme.json').read_text()).get('variants', [])]; pictures = {'speaker': speaker(90)}
    with tempfile.TemporaryDirectory() as folder:
        server = ThreadingHTTPServer(('127.0.0.1', 0), partial(Quiet, directory=str(repo))); threading.Thread(target=server.serve_forever, daemon=True).start()
        subprocess.run(['node', str(shared / 'theme_preview_screens.mjs'), f'http://127.0.0.1:{server.server_port}', folder, theme.name, ','.join(looks)], check=True); server.shutdown()
        for screen in Path(folder).iterdir(): pictures[screen.name] = [cv2.imread(str(f)) for f in sorted(screen.iterdir())]
    for item in items:
        look = item.get('variant') or (looks[0] if looks else ''); a, b = (f'{name}-{look}' if name in SCREENS else name for name in GROUPS[item['group']]); half = item['seconds'] * FPS / 2; out = writer(theme / 'transitions' / item['src'])
        still = lambda picture, i: pictures[picture][min(len(pictures[picture]) - 1, i)]
        for i in range(before + after):
            one, two, p = still(a, min(i, before)), still(b, max(0, i - before)), (i - before + half) / (2 * half)
            out.stdin.write((one if p <= 0 else two if p >= 1 else shader_transitions.render(item['id'], one, two, p)).tobytes())
        out.stdin.close(); out.wait(); print(item['id'], flush=True)


if __name__ == '__main__':
    if len(sys.argv) < 2: sys.exit(__doc__)
    folder, kinds = shared.parent / 'themes' / sys.argv[1], [sys.argv[2]] if len(sys.argv) > 2 else ['effects', 'transitions']
    for kind in kinds: {'effects': effects, 'transitions': transitions}[kind](folder, sys.argv[3:])
