"""Builds poster-talk.cube, the Poster Talk look as a 33-point 3D LUT for Rec.709 footage (phone or camera, display
referred). Soft filmic contrast with a highlight shoulder so a white shirt keeps its folds, slightly lifted blacks,
warm highlights over cool shadows, greens pulled towards olive and calmed, skin left alone.
Run: python3 make_lut.py [out.cube] [strength 0..1]"""
import colorsys, sys

N = 33
OUT = sys.argv[1] if len(sys.argv) > 1 else 'poster-talk.cube'
K = float(sys.argv[2]) if len(sys.argv) > 2 else 1.0


def clamp(x, a=0.0, b=1.0): return a if x < a else b if x > b else x
def mix(a, b, t): return a + (b - a) * t
def smooth(e0, e1, x): t = clamp((x - e0) / (e1 - e0)); return t * t * (3 - 2 * t)


def tone(x):
    s = x * x * (3 - 2 * x)                 # S-curve
    y = mix(x, s, 0.22)
    if y > 0.78:                            # shoulder: 0.78..1 -> 0.78..0.955
        u = (y - 0.78) / 0.22
        y = 0.78 + 0.175 * (1 - (1 - u) ** 2)
    return 0.028 + y * 0.944


def grade(r, g, b):
    # 1. hue work in HSV: greens to olive and calmer, skin a touch richer
    h, s, v = colorsys.rgb_to_hsv(r, g, b)
    deg = h * 360
    green = smooth(55, 85, deg) * (1 - smooth(165, 195, deg))
    skin = smooth(0, 12, deg) * (1 - smooth(38, 52, deg)) if deg < 60 else 0
    deg -= 9 * green
    s *= 1 - 0.28 * green
    s *= 1 + 0.06 * skin
    r, g, b = colorsys.hsv_to_rgb((deg % 360) / 360, clamp(s), v)
    # 2. contrast and shoulder per channel
    r, g, b = tone(r), tone(g), tone(b)
    # 3. split tone by luma: cool shadows, warm highlights
    l = 0.2126 * r + 0.7152 * g + 0.0722 * b
    sh, hi = (1 - smooth(0.0, 0.45, l)), smooth(0.55, 1.0, l)
    r += -0.012 * sh + 0.018 * hi
    g += 0.004 * sh + 0.006 * hi
    b += 0.018 * sh - 0.016 * hi
    # 4. overall saturation a touch down
    l = 0.2126 * r + 0.7152 * g + 0.0722 * b
    r, g, b = mix(l, r, 0.94), mix(l, g, 0.94), mix(l, b, 0.94)
    return clamp(r), clamp(g), clamp(b)


with open(OUT, 'w') as f:
    f.write('TITLE "PosteAhora Poster Talk"\n# Rec.709 in, Rec.709 out. Made by make_lut.py\nLUT_3D_SIZE %d\n' % N)
    for bi in range(N):
        for gi in range(N):
            for ri in range(N):
                x = (ri / (N - 1), gi / (N - 1), bi / (N - 1))
                y = grade(*x)
                y = tuple(mix(a, b, K) for a, b in zip(x, y))
                f.write('%.6f %.6f %.6f\n' % y)
print('wrote', OUT)
