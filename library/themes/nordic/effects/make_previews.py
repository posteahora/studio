"""Renders this theme's filter previews over the sample clip: a grade comes in over the raw clip behind an upright line, a
treatment for a moment runs over the clean grade, as in a video.
  .tools/venv-effects/bin/python library/themes/nordic/effects/make_previews.py [name ...]
"""
import json, subprocess, sys
from pathlib import Path
import cv2
import numpy as np
here = Path(__file__).resolve().parent
sys.path.insert(0, str(here.parents[2] / '_shared'))
from effects_engine import effect, load_theme, measured
load_theme(here.parent)

W, H, FPS, FRAMES = 540, 960, 30, 84
START, LAST = 6, 72                                          # a moment's first frame and how long it lasts
GRADES = ('grade_clean', 'quiet_room', 'linen', 'north_morning')
video = cv2.VideoCapture(str(here.parents[2] / '_shared/sample/clip.mp4'))
clip = [cv2.resize(video.read()[1], (W, H), interpolation=cv2.INTER_AREA) for _ in range(FRAMES)]
clean = {'seconds': 2., 'fps': FPS, 'clip': measured('grade_clean', lambda: clip[::14])}
(here / 'clips').mkdir(exist_ok=True)
for item in json.loads((here / 'catalog.json').read_text())['items']:
    name = item['id']
    if sys.argv[1:] and name not in sys.argv[1:]: continue
    facts = measured(name, lambda: clip[::14]); props = {'seconds': LAST / FPS, 'fps': FPS, **({'clip': facts} if facts else {})}
    out = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', 'pipe:0', '-vf', 'scale=270:480:flags=area', '-c:v', 'libx264', '-crf', '23', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', str(here / 'clips' / f'{name}.mp4')], stdin=subprocess.PIPE)
    for i, image in enumerate(clip):
        if name in GRADES:
            x = int(W * np.clip((i - 24) / 18, 0, 1) ** 2 * (3 - 2 * np.clip((i - 24) / 18, 0, 1))); picture = image.copy()
            if x: picture[:, :x] = effect(name, image, 0, 1, i, 1, props=props)[:, :x]
            if 0 < x < W: picture[:, max(0, x - 2):x + 2] = 255
        else:
            picture = effect('grade_clean', image, 0, 1, i, 1, props=clean)
            if START <= i < START + LAST: picture = effect(name, picture, (i - START) / (LAST - 1), 1, i, 1, props=props)
        out.stdin.write(picture.tobytes())
    out.stdin.close(); out.wait(); print(name)
