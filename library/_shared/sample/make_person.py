"""Cuts the person out of the sample clip, for previews of pieces that wrap round the speaker ("behind": "around").
  .tools/venv-effects/bin/python library/_shared/sample/make_person.py
Writes person.webm next to clip.mp4: the same frames with the room transparent (VP9 with alpha). A preview stacks it
between a piece's far half and its near half, the way pipeline/composite.py lays "behind": "person" graphics, with the
same matte (lighting.person_mask), the same choke and the same edge colour clean-up.
"""
import subprocess, sys
from pathlib import Path
import cv2
import numpy as np
here = Path(__file__).resolve().parent
sys.path.insert(0, str(here.parent))
from lighting import person_mask

video = cv2.VideoCapture(str(here / 'clip.mp4'))
fps = video.get(cv2.CAP_PROP_FPS) or 30
W, H = int(video.get(cv2.CAP_PROP_FRAME_WIDTH)), int(video.get(cv2.CAP_PROP_FRAME_HEIGHT))
out = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgra', '-s', f'{W}x{H}', '-r', str(fps), '-i', 'pipe:0',
                        '-c:v', 'libvpx-vp9', '-pix_fmt', 'yuva420p', '-b:v', '0', '-crf', '34', '-row-mt', '1', '-an', str(here / 'person.webm')], stdin=subprocess.PIPE)
index = 0
while True:
    ok, image = video.read()
    if not ok: break
    m = person_mask(image, index)
    r = max(2, round(W / 120)); m = cv2.erode(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1)))      # choke, as composite.py
    m = cv2.GaussianBlur(m, (0, 0), r * .5)
    core = (m > .97).astype(np.float32); s = max(3., W / 180)                                   # edge pixels take the person's own colour
    fg = cv2.GaussianBlur(image.astype(np.float32) * core[..., None], (0, 0), s) / np.maximum(cv2.GaussianBlur(core, (0, 0), s), 1e-3)[..., None]
    keep = np.clip((m - .7) / .28, 0, 1)[..., None]
    picture = np.clip(image * keep + fg * (1 - keep), 0, 255).astype(np.uint8)
    out.stdin.write(np.dstack([picture, np.round(m * 255).astype(np.uint8)]).tobytes()); index += 1
out.stdin.close(); out.wait(); print(f'person.webm: {index} frames')
