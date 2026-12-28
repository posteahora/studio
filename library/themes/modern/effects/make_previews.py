"""Renders this theme's effect previews: each effect over 2 seconds of the sample clip. A whole-video grade comes in over
the raw clip behind the theme's leaning edge; a treatment for a moment runs over the clean grade.
  .tools/venv-effects/bin/python library/themes/modern/effects/make_previews.py [name ...]
Footage in this theme normally runs under the `editorial_grade` look, so every effect is shown over it (the
grade itself is shown on the raw clip). Layout effects time themselves over the 2 s (amount 1, props seconds/fps);
steady treatments hold their strength; hits swell and fade.
"""
import json, math, subprocess, sys
from pathlib import Path
import cv2
here = Path(__file__).resolve().parent
sys.path.insert(0, str(here.parents[2] / '_shared'))
from effects_engine import effect, load_theme, measured, _theme_effects
load_theme(here.parent)

video = cv2.VideoCapture(str(here.parents[2] / '_shared/sample/clip.mp4'))
video.set(cv2.CAP_PROP_POS_FRAMES, 30)
frames = [cv2.resize(video.read()[1], (270, 480), interpolation=cv2.INTER_AREA) for _ in range(60)]
steady = {'editorial_grade': .85, 'grain': 1, 'vignette': 1, 'halation': .6}
timed = {'strip_split', 'mosaic', 'punch_zoom', 'slot_reveal', 'strobe_cut', 'beat_zoom'}   # time themselves; amount 1
ungraded = {'editorial_grade'}
grades, moments = {'grade_clean', 'grade_warm', 'grade_deep'}, {'person_colour', 'mono_cut', 'two_inks', 'back_plate', 'soft_room'}
props = {'seconds': 2.0, 'fps': 30, 'clip': measured('grade_clean', lambda: frames[::12])}
def leaning_in(raw, graded, p): return _theme_effects['mono_cut'].__globals__['_slanted'](raw, graded.astype('float32') / 255, p, 1, {'seconds': 4.0}, 1.)
wanted = set(sys.argv[1:])
(here / 'clips').mkdir(exist_ok=True)
for item in json.loads((here / 'catalog.json').read_text())['items']:
    name = item['id']
    if not item.get('src'): continue            # no preview clip (the effect still works in videos)
    if item['src'].startswith('..'): continue   # shared previews live in library/_shared
    if wanted and name not in wanted: continue
    out = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', '270x480', '-r', '30', '-i', 'pipe:0', '-c:v', 'libx264', '-crf', '23', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', str(here / 'clips' / f'{name}.mp4')], stdin=subprocess.PIPE)
    for i, image in enumerate(frames):
        p = i / 59
        if name in grades: out.stdin.write(leaning_in(image, effect(name, image, 0, 1, i, 1, props=props), max(0, p - .3) * .5).tobytes()); continue
        if name in moments: out.stdin.write(effect(name, effect('grade_clean', image, 0, 1, i, 1, props=props), p, 1, i, 1, props=props).tobytes()); continue
        if name in steady: amount = steady[name]
        elif name in timed: amount = 1
        else: amount = math.sin(math.pi * p) ** 2
        if name not in ungraded: image = effect('editorial_grade', image, p, .85, i, 1, props=props)
        out.stdin.write(effect(name, image, p, amount, i, 1, props=props).tobytes())
    out.stdin.close(); out.wait(); print(name)
