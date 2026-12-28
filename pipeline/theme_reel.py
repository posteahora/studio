"""One of a theme's effects over a stretch of the sample clip, for the theme's reel (pipeline/theme-reel.mjs).
  python pipeline/theme_reel.py <theme folder> <effect> <start seconds> <frames> <fps> <out.mp4>
"""
import subprocess, sys
from pathlib import Path
import cv2
here = Path(__file__).resolve().parent
sys.path.insert(0, str(here.parent / 'library/_shared'))
from effects_engine import effect, load_theme, measured

theme, name, start, frames, fps, out = Path(sys.argv[1]), sys.argv[2], float(sys.argv[3]), int(sys.argv[4]), int(sys.argv[5]), sys.argv[6]
load_theme(theme)
video = cv2.VideoCapture(str(here.parent / 'library/_shared/sample/clip.mp4'))
clip = []
for i in range(frames):
    video.set(cv2.CAP_PROP_POS_MSEC, (start + i / fps) * 1000)
    ok, image = video.read()
    if not ok: break
    clip.append(image)
height, width = clip[0].shape[:2]
facts = measured(name, lambda: clip[::14])
props = {'seconds': frames / fps, 'fps': fps, **({'clip': facts} if facts else {})}
to = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{width}x{height}', '-r', str(fps), '-i', 'pipe:0',
                       '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '12', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
for i, image in enumerate(clip):
    to.stdin.write(effect(name, image, i / max(1, frames - 1), 1, i, 1, props=props).tobytes())
to.stdin.close()
sys.exit(to.wait())
