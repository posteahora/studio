"""Synthesizes each theme's own sounds, into library/themes/<theme>/sfx/ (numpy only, no samples).
  .tools/venv-effects/bin/python library/_shared/sfx/generate_themes.py [theme ...]

A theme's sounds answer to the same names as the shared ones ("whoosh", "pop", "ding" …), so a storyboard names what happens
and the theme decides how it sounds: "whoosh" is a page turning in newsprint and a run of square notes in game. A name a
theme leaves out plays the shared sound.

A theme is a palette of four materials (THEMES below): what its moves are made of, its hits, its taps and its notes, with
the key they are tuned to and the space round them. Lengths stay close to the shared sounds', since the edit is timed to them.
"""
import json, sys, wave
from pathlib import Path
import numpy as np
from generate import SR, T, noise, fade, band, sweep_filter, phase, place, thump, whoosh, here

rng_of = lambda seed: np.random.default_rng(seed)
attack = lambda t, a=.003: 1 - np.exp(-t / a)

# ---------- notes: tone(kind, frequency, seconds) ----------
def tone(kind, f, d, seed=0):
    t = T(d); fall = lambda k: np.exp(-t / (d * k))
    part = lambda ratio, level, k: level * np.sin(2 * np.pi * f * ratio * t) * fall(k) * (f * ratio < 15000)
    if kind == 'square':                                              # an old console: a hard pulse whose level falls in steps
        steps = np.ceil(fall(.34) * 12) / 12
        return np.where((f * t) % 1 < .25, 1., -1.) * steps * .8
    if kind == 'sine': return (part(1, 1, .3) + part(2, .12, .16)) * attack(t, .004)
    if kind == 'felt': return sum(part(n * (1 + .0004 * n * n), n ** -1.7, .34 / n ** .5) for n in range(1, 8)) * attack(t, .005) + .05 * band(noise(len(t), seed), 300, 1800) * np.exp(-t / .012)
    if kind == 'glass': return part(1, 1, .34) + part(2.76, .5, .2) + part(5.4, .3, .1) + part(8.93, .14, .05)
    if kind == 'bell': return np.sin(2 * np.pi * f * t + 2.6 * np.exp(-t / (d * .18)) * np.sin(2 * np.pi * f * 1.4 * t)) * fall(.32) * attack(t, .002)
    if kind == 'wood': return part(1, 1, .16) + part(3.93, .42, .06) + part(9.2, .16, .025) + .12 * band(noise(len(t), seed), 900, 5000) * np.exp(-t / .004)
    if kind == 'pluck':                                               # a string: a burst going round a loop and losing its edge
        n = max(2, int(SR / f)); ring = rng_of(seed + 5).uniform(-1, 1, n); ring = (ring + np.roll(ring, 1)) / 2; out = np.empty(len(t)); at = 0
        while at < len(t):
            m = min(n, len(t) - at); out[at:at + m] = ring[:m]; ring = .497 * (ring + np.roll(ring, 1)); at += m
        return out * fall(.5)
    if kind == 'saw':                                                 # two saws a little apart, closing
        both = sum(sum(np.sin(2 * np.pi * f * k * n * t) * np.exp(-t * n / (d * 1.1)) / n for n in range(1, 13) if f * n < 12000) for k in (.996, 1.004))
        return both * .6 * fall(.4) * attack(t, .004)
    if kind == 'fm': return np.sin(2 * np.pi * f * t + 1.6 * np.exp(-t / (d * .3)) * np.sin(2 * np.pi * f * 2 * t)) * fall(.26) * attack(t, .002)
    if kind == 'bubble':
        g = f * (.62 + .5 * np.clip(t / (d * .5), 0, 1) ** .6); return np.sin(phase(g)) * fall(.22) * attack(t, .004)
    if kind == 'ghost':                                               # a note that swells out of nothing, two voices beating
        return (np.sin(2 * np.pi * f * t) + .8 * np.sin(2 * np.pi * f * 1.013 * t + 1) + .3 * np.sin(2 * np.pi * f * 1.5 * t)) * np.sin(np.pi * np.clip(t / d, 0, 1) ** .5) ** 1.5
    if kind == 'typebell': return part(1, 1, .4) + part(2.4, .35, .3) + part(3.8, .2, .15)
    raise ValueError(kind)

# ---------- moves: move(kind, seconds, low and high Hz, seed) ----------
def shape_of(t, d, peak=.55): return np.clip(np.sin(np.pi * (t / d) ** (np.log(.5) / np.log(peak))), 0, 1)
def grains(n, rate, length, seed):
    """An uneven crackle: `rate` (0 to 1 a sample position) of short bursts, each `length` seconds."""
    r = rng_of(seed); out = np.zeros(n); size = int(length * SR); at = 0
    while at < n:
        m = min(size, n - at); out[at:at + m] += r.uniform(.25, 1) * np.exp(-np.arange(m) / (size * r.uniform(.15, .5))); at += int(r.exponential(1 / rate(at / n)) * SR) + 24
    return out
def move(kind, d, lo, hi, seed, note='sine'):
    t = T(d); u = t / d; s = shape_of(t, d); n = len(t)
    if kind == 'air': return whoosh(d, lo, hi, seed)
    if kind == 'breath': return (sweep_filter(noise(n, seed), lo * .8 + (hi * .5 - lo * .8) * s, 1.1)) * s ** 1.6
    if kind == 'paper':                                               # a sheet: crackle that thickens, over a dry slide
        dry = band(noise(n, seed), lo * 2.5, min(14000, hi * 1.9)); return dry * (.25 * s + 1.1 * grains(n, lambda x: 90 + 420 * np.sin(np.pi * x), .006, seed + 1) * s) + .25 * sweep_filter(noise(n, seed + 2), lo + (hi * .35 - lo) * s, .7) * s
    if kind == 'steps':                                               # a run of square notes up, eight-bit
        k = np.floor(u * max(4, round(d * 26))); f = lo * 2 ** (np.array([0, 4, 7, 12, 16, 19, 24, 28, 31, 36, 40, 43, 48])[np.clip(k, 0, 12).astype(int)] / 12)
        return np.where(np.cumsum(f) / SR % 1 < .5, .8, -.8) * (.35 + .65 * s) * (1 - u) ** .4
    if kind == 'beam':                                                # a tone drawn fast across the sky, with a thin hiss
        f = lo + (hi * .55 - lo) * s; return (np.sin(phase(f)) + .6 * np.sin(phase(f * 1.007)) + .3 * np.sin(phase(f * 2.01))) * s ** 1.4 * .5 + .35 * band(noise(n, seed), 5000, 14000) * s ** 3
    if kind == 'shimmer':
        r = rng_of(seed); out = sum(np.sin(2 * np.pi * r.uniform(2200, 9000) * t + r.uniform(0, 6)) * np.exp(-((u - r.uniform(.2, .85)) / .16) ** 2) for _ in range(14)); return out * .14 * s + .5 * sweep_filter(noise(n, seed + 1), lo * 1.5 + (hi - lo * 1.5) * s, .8) * s ** 2
    if kind == 'chalk':                                               # stick and slip: noise in short catches, with a dry resonance
        slip = np.maximum(0, np.sin(phase(120 + 90 * s + 20 * np.sin(2 * np.pi * 11 * t)))) ** 3; x = band(noise(n, seed), 1800, 7500); return (x * (.25 + slip) + .5 * sweep_filter(x, 2300 + 900 * s, .25) * slip) * s ** .8
    if kind == 'reel':                                                # tape wound on: hiss and a wobbling whine
        f = (lo + (hi * .4 - lo) * s) * (1 + .03 * np.sin(2 * np.pi * 27 * t)); return (.7 * sweep_filter(noise(n, seed), f * 1.6, .7) + .35 * np.sin(phase(f)) * (1 + .4 * np.sin(2 * np.pi * 54 * t)) + .12 * band(noise(n, seed + 1), 4000, 11000)) * s ** 1.3
    if kind == 'blade':                                               # a cut: air drawn tight, then an edge of steel
        air = whoosh(d, lo * 1.4, hi * 1.25, seed, peak_at=.62); at = int(.6 * n); m = n - at; k = np.arange(m) / SR
        ring = sum(np.sin(2 * np.pi * f * k) * np.exp(-k / dec) for f, dec in ((5230, .05), (7410, .035), (9120, .02))); out = air.copy(); out[at:] += .16 * ring * np.abs(air).max(); return out
    if kind == 'gliss':                                               # a hand run along the strings
        count = max(4, round(d * 24)); ratios = np.array([0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26, 28, 31]); out = np.zeros(n)
        for i in range(count):
            at = int(i / count * n * .72); x = tone(note, lo * 2 ** (ratios[i % 14] / 12), min(.25, d), seed + i) * (.45 + .55 * np.sin(np.pi * (i + 1) / (count + 1))); m = min(len(x), n - at); out[at:at + m] += x[:m]
        return out * .5 + .2 * whoosh(d, 900, hi, seed)
    if kind == 'backwards':                                           # a struck note played in reverse: it grows, and is gone
        x = tone(note, lo * 1.5, d, seed)[::-1] + .5 * tone(note, lo * 2.25, d, seed + 1)[::-1]; return x * u ** .6 + .3 * sweep_filter(noise(n, seed), lo + (hi * .6 - lo) * u, .7) * u ** 3
    if kind == 'zip':                                                 # a slide whistle going up, with a puff of air
        f = lo * (hi * .3 / lo) ** (u ** 1.5); return (np.sin(phase(f * (1 + .012 * np.sin(2 * np.pi * 23 * t)))) + .2 * np.sin(phase(2 * f))) * s ** .7 * .7 + .5 * whoosh(d, 900, 6000, seed)
    if kind == 'splash':                                              # wet: a soft sweep full of small bubbles
        out = .6 * sweep_filter(noise(n, seed), lo + (hi * .6 - lo) * s, .8) * s ** 1.5; r = rng_of(seed)
        for _ in range(int(d * 26)):
            at = int(r.uniform(.1, .75) * n); x = tone('bubble', r.uniform(500, 1700), .06) * r.uniform(.2, .6); m = min(len(x), n - at); out[at:at + m] += x[:m]
        return out
    raise ValueError(kind)

# ---------- hits: hit(kind, seconds, size 0 to 1, seed) ----------
def hit(kind, d, size, seed):
    t = T(d); n = len(t); deep = 1 - .35 * size; crack = lambda lo, hi, k: band(noise(n, seed), lo, hi) * np.exp(-t / k)
    boom = lambda f0, f1, k, fall=.03: np.sin(phase(f1 + (f0 - f1) * np.exp(-t / fall))) * np.exp(-t / k)
    if kind == 'deep': return boom(130 * deep, 46 * deep, .05 + .11 * size) + .45 * crack(600, 6000, .02 + .02 * size)
    if kind == 'soft': return boom(150 * deep, 62 * deep, .05 + .06 * size, .02) + .12 * crack(200, 1500, .015)
    if kind == 'paper': return .8 * boom(190 * deep, 80, .03 + .02 * size) + crack(800, 6500, .01 + .012 * size) + .4 * band(noise(n, seed + 1), 2000, 9000) * grains(n, lambda x: 160 * (1 - x) + 5, .004, seed) * np.exp(-t / .06)
    if kind == 'wood': return boom(420 * deep, 210 * deep, .035 + .03 * size, .01) + .5 * np.sin(2 * np.pi * 640 * deep * t) * np.exp(-t / .02) + .5 * crack(700, 5000, .006)
    if kind == 'drum': return boom(240 * deep, 88 * deep, .09 + .1 * size, .045) + .3 * crack(400, 3500, .025)
    if kind == 'gate': return .9 * boom(200 * deep, 56, .07 + .05 * size) + .9 * crack(700, 8000, .3) * (t < .09 + .07 * size) * np.exp(-t / .12)   # a big snare shut off short
    if kind == 'bit':                                                 # noise held for whole steps, falling
        hold = np.clip((3 + 34 * t / d).astype(int), 3, 40); raw = np.sign(noise(n, seed)); held = raw[(np.arange(n) // hold) * hold]; return held * (np.ceil(np.exp(-t / (.05 + .09 * size)) * 10) / 10) * .7 + .6 * np.where((phase(150 * np.exp(-t / .08) + 40) / (2 * np.pi)) % 1 < .5, 1, -1) * np.exp(-t / .08)
    if kind == 'metal': return .8 * boom(110 * deep, 42 * deep, .1 + .1 * size) + sum(np.sin(2 * np.pi * f * deep * t + f) * np.exp(-t / k) * l for f, k, l in ((311, .22, .3), (523, .16, .24), (787, .11, .2), (1249, .07, .16), (2113, .04, .12))) + .3 * crack(1500, 8000, .01)
    if kind == 'pulse': return boom(90 * deep, 38, .12 + .12 * size, .06) + .35 * np.sin(phase(900 * np.exp(-t / .05) + 90)) * np.exp(-t / .07) + .2 * crack(3000, 12000, .012)
    raise ValueError(kind)

# ---------- taps: tap(kind, pitch, seed), 30 to 60 ms ----------
def tap(kind, p, seed):
    t = T(.06); n = len(t); hiss = lambda lo, hi, k: band(noise(n, seed), lo * p, min(hi * p, 15000)) * np.exp(-t / k); note = lambda f, k: np.sin(2 * np.pi * f * p * t) * np.exp(-t / k)
    if kind == 'key': return hiss(1500, 6500, .0035) + .5 * note(420, .009)
    if kind == 'soft': return .35 * hiss(900, 3500, .004) + .8 * note(520, .008)
    if kind == 'typewriter': return hiss(1800, 9000, .003) + .6 * note(310, .01) + .5 * np.roll(hiss(2500, 9000, .002), int(.013 * SR)) * (t > .013)
    if kind == 'wood': return .4 * hiss(1200, 6000, .002) + note(1150, .007) + .4 * note(2900, .003)
    if kind == 'bit': return np.where((1400 * p * t) % 1 < .5, 1., -1.) * (t < .012) + np.where((2100 * p * t) % 1 < .5, .6, -.6) * ((t >= .012) & (t < .022))
    if kind == 'glass': return note(3100, .012) + .5 * note(5200, .007) + .15 * hiss(5000, 14000, .002)
    if kind == 'chalk': return hiss(2200, 8000, .006) + .35 * note(1700, .004)
    if kind == 'paper': return hiss(1600, 9000, .005) * (1 + .8 * np.sin(2 * np.pi * 260 * t)) + .2 * note(300, .006)
    if kind == 'relay': return hiss(2500, 12000, .0015) + .5 * note(1900, .003) + .7 * np.roll(hiss(3000, 12000, .0015), int(.008 * SR)) * (t > .008)
    if kind == 'bubble': return np.sin(phase(700 * p + 900 * p * np.clip(t / .03, 0, 1))) * np.exp(-t / .012) * attack(t, .002)
    if kind == 'blip': return note(1800, .008) + .25 * note(3600, .004)
    if kind == 'snap': return hiss(1200, 10000, .0045) + .4 * note(900, .004)
    raise ValueError(kind)

# ---------- the space round a sound ----------
def pitched(x, ratio):
    """The same sound from a smaller (ratio over 1) or a bigger body."""
    return x if ratio == 1 else np.interp(np.arange(0, len(x) - 1, ratio), np.arange(len(x)), x)
def trimmed(x):
    """Without the part at the end that nobody hears."""
    loud = np.flatnonzero(np.abs(x) > np.abs(x).max() * 10 ** (-54 / 20)); return x[:min(len(x), loud[-1] + int(.012 * SR))]
def spaced(x, space, seconds):
    if not space: return x
    kind, amount = space; n = int(round(seconds * SR)); dry = np.zeros(max(n, len(x))); dry[:len(x)] = x
    if kind == 'echo':
        out = dry.copy(); gap = int(.095 * SR)
        for k in range(1, min(3, (len(dry) - 1) // gap) + 1): out[gap * k:] += dry[:len(dry) - gap * k] * amount ** k
        return out
    long = {'room': .1, 'hall': .32}[kind]; m = int(long * 3 * SR); tail = band(noise(m, 777), 250, 6500) * np.exp(-np.arange(m) / (long * SR)); size = len(dry) + m
    wet = np.fft.irfft(np.fft.rfft(dry, size) * np.fft.rfft(tail / np.sqrt((tail ** 2).sum()), size), size)[:len(dry)]
    return dry + amount * wet

# The words are how the sounds are named on the page: a move, a hit, a tap and a note of this theme.
def theme(move, hit, tap, tone, key, words, steps=(0, 4, 7, 12), space=None, reach=(500, 4200), heft=(1, 1)): return dict(heft=heft, move=move, hit=hit, tap=tap, tone=tone, key=key, words=words, steps=steps, space=space, reach=reach)
MINOR, OPEN, MAJOR, WHOLE = (0, 3, 7, 12), (0, 7, 12, 19), (0, 4, 7, 12), (0, 4, 8, 12)
THEMES = {
    'modern': theme('blade', 'deep', 'snap', 'fm', 440, ('Blade', 'Deep hit', 'Snap', 'Tight note'), OPEN, None, (600, 5200)),
    'nordic': theme('breath', 'soft', 'soft', 'felt', 392, ('Breath', 'Soft knock', 'Fingertip', 'Felt piano'), OPEN, ('room', .25), (350, 3200)),
    'game': theme('steps', 'bit', 'bit', 'square', 523.25, ('Eight-bit run', 'Eight-bit crash', 'Button', 'Console note'), MAJOR, None, (196, 1600)),
    'posteahora-launch': theme('splash', 'soft', 'bubble', 'bubble', 587.33, ('Bubbly sweep', 'Round thud', 'Bubble tap', 'Bubble'), MAJOR, None, (450, 4600), heft=(1.35, 1)),
    'neon-coast': theme('beam', 'gate', 'snap', 'saw', 440, ('Night-drive sweep', 'Big snare', 'Drum-machine tap', 'Synth'), MINOR, ('echo', .38), (260, 2600), heft=(1, 0.75)),
    'editorial': theme('paper', 'soft', 'paper', 'felt', 349.23, ('Turned page', 'Closed book', 'Paper tap', 'Piano'), MAJOR, ('room', .3), (380, 3600), heft=(0.78, 0.8)),
    'glass': theme('shimmer', 'soft', 'glass', 'glass', 659.25, ('Glass shimmer', 'Muffled thud', 'Glass tap', 'Glass'), OPEN, ('room', .22), (700, 5200), heft=(1.65, 1)),
    'fashion': theme('air', 'drum', 'relay', 'felt', 311.13, ('Silk sweep', 'Runway drum', 'Camera tap', 'Studio piano'), MINOR, ('hall', .28), (240, 3600), heft=(0.8, 1.3)),
    'futuristic': theme('beam', 'pulse', 'blip', 'fm', 698.46, ('Scanner beam', 'Energy pulse', 'Console tap', 'Signal'), OPEN, ('echo', .24), (520, 5200), heft=(1.25, 1)),
    'comic': theme('zip', 'drum', 'snap', 'wood', 523.25, ('Cartoon zip', 'Cartoon bonk', 'Finger snap', 'Xylophone'), MAJOR, None, (420, 7000), heft=(1.5, 1.45)),
    'inked': theme('paper', 'drum', 'snap', 'pluck', 493.88, ('Page flick', 'Ink slam', 'Finger snap', 'Bright string'), MAJOR, None, (420, 6200), heft=(1.15, 1.2)),
    'manga': theme('blade', 'drum', 'relay', 'wood', 392, ('Quick slash', 'Taiko hit', 'Pen click', 'Wooden block'), MINOR, None, (700, 7600), heft=(0.8, 1.15)),
    'magazine': theme('paper', 'soft', 'paper', 'felt', 415.3, ('Leafed page', 'Closed cover', 'Fingertip on paper', 'Upright piano'), MAJOR, ('room', .2), (300, 3000), heft=(0.95, 0.85)),
    'notes': theme('chalk', 'paper', 'wood', 'wood', 493.88, ('Pencil stroke', 'Notebook shut', 'Pencil tap', 'Wooden keys'), MAJOR, None, (1100, 5600), heft=(1.1, 1.25)),
    'report': theme('air', 'wood', 'typewriter', 'typebell', 392, ('Sheet of figures', 'Rubber stamp', 'Adding machine', 'Counter bell'), OPEN, None, (320, 3400), heft=(1.05, 0.95)),
    'planner': theme('paper', 'wood', 'soft', 'wood', 587.33, ('Card drawn', 'Card box', 'Pencil tick', 'Small marimba'), MAJOR, None, (520, 4800), heft=(1.25, 1.1)),
    'label': theme('breath', 'wood', 'glass', 'glass', 523.25, ('Wrapping paper', 'Jar on the counter', 'Tap on a jar', 'Shop bell'), MAJOR, ('room', .15), (500, 4200), heft=(0.95, 0.8)),
    'cover': theme('breath', 'soft', 'soft', 'sine', 329.63, ('Slow breath', 'Soft step', 'Quiet touch', 'Singing bowl'), OPEN, ('hall', .3), (260, 2400), heft=(0.85, 0.8)),
    'signs': theme('air', 'drum', 'relay', 'bell', 440, ('Passing train', 'Platform thud', 'Ticket gate', 'Station chime'), OPEN, ('room', .2), (240, 3000), heft=(1, 0.9)),
    'lifestyle': theme('gliss', 'wood', 'wood', 'pluck', 392, ('Ukulele strum', 'Wooden knock', 'Wood tap', 'Plucked string'), MAJOR, ('room', .18), (392, 4200), heft=(1.25, 1)),
    'historical': theme('reel', 'paper', 'typewriter', 'typebell', 466.16, ('Film reel', 'Dossier slap', 'Typewriter', 'Desk bell'), MINOR, ('room', .22), (320, 2800), heft=(0.8, 0.82)),
    'grunge': theme('reel', 'gate', 'snap', 'saw', 164.81, ('Torn tape', 'Garage snare', 'Plug click', 'Fuzz note'), (0, 3, 6, 12), None, (520, 6800), heft=(0.72, 0.58)),
    'horror': theme('backwards', 'metal', 'relay', 'ghost', 220, ('Reversed breath', 'Cellar door', 'Old switch', 'Ghost note'), (0, 1, 6, 12), ('hall', .5), (155, 1900), heft=(0.85, 0.6)),
    'lines-of-light': theme('shimmer', 'pulse', 'glass', 'sine', 880, ('Light trail', 'Power-up thud', 'Spark', 'Pure tone'), OPEN, ('echo', .3), (420, 6600), heft=(1.75, 1.5)),
    'psychedelic': theme('backwards', 'drum', 'bubble', 'bell', 369.99, ('Reversed bell', 'Tabla hit', 'Drip', 'Cosmic bell'), WHOLE, ('echo', .5), (330, 4200), heft=(1.12, 0.68)),
    'chalkboard': theme('chalk', 'wood', 'chalk', 'wood', 440, ('Chalk stroke', 'Ruler on the desk', 'Chalk tap', 'School chime'), MAJOR, ('room', .2), (900, 5000), heft=(0.88, 1)),
    'tech': theme('air', 'pulse', 'key', 'glass', 523.25, ('Clean sweep', 'Padded thump', 'Keyboard', 'Interface chime'), OPEN, None, (280, 3000), heft=(0.95, 1)),
    'collage': theme('paper', 'paper', 'paper', 'pluck', 329.63, ('Torn paper', 'Paper slap', 'Scissor snip', 'Toy guitar'), MAJOR, None, (700, 7200), heft=(1.3, 1.35)),
    'newsprint': theme('paper', 'wood', 'typewriter', 'typebell', 587.33, ('Newspaper flick', 'Press stamp', 'Typewriter key', 'Typewriter bell'), MAJOR, None, (260, 2400), heft=(0.62, 1.2)),
    'phosphor': theme('steps', 'pulse', 'relay', 'square', 329.63, ('Data burst', 'Tube thump', 'Relay', 'Terminal beep'), OPEN, None, (330, 2600), heft=(0.68, 0.95)),
    'drive': theme('air', 'pulse', 'soft', 'sine', 466.16, ('Electric pass', 'Door shut softly', 'Touch on the screen', 'Cabin chime'), OPEN, ('room', .15), (240, 2600), heft=(0.9, 0.9)),
    'pocket': theme('air', 'soft', 'glass', 'fm', 622.25, ('Swipe', 'Quiet vibration', 'Tap on the glass', 'Message tone'), MAJOR, None, (520, 4400), heft=(1.2, 1.15)),
    'spell': theme('shimmer', 'wood', 'chalk', 'bell', 349.23, ('Sparks of a spell', 'Old book shut', 'Quill tap', 'Tower bell'), MINOR, ('hall', .35), (420, 5000), heft=(0.75, 0.9)),
    'winter': theme('shimmer', 'soft', 'wood', 'glass', 783.99, ('Snow and sleigh bells', 'Step in the snow', 'Nutcracker tap', 'Little glass bell'), MAJOR, ('room', .28), (900, 7000), heft=(1.1, 1.2)),
    'grit': theme('chalk', 'gate', 'snap', 'saw', 146.83, ('Marker stroke', 'Backstage drum', 'Tape cut off', 'Bass guitar'), (0, 3, 5, 12), ('room', .16), (700, 5400), heft=(0.9, 0.7)),
    'cutout': theme('paper', 'wood', 'snap', 'pluck', 392, ('Paper torn slowly', 'Glue pot set down', 'Snip of scissors', 'Little guitar'), MAJOR, None, (520, 6000), heft=(1.1, 1.2)),
    'press': theme('paper', 'gate', 'typewriter', 'wood', 440, ('Sheet off the press', 'Printing press', 'Typesetter', 'Newsroom chime'), OPEN, ('room', .14), (380, 3400), heft=(0.85, 1)),
    'days': theme('gliss', 'soft', 'relay', 'felt', 349.23, ('Strum by the window', 'Album shut', 'Camera button', 'Home piano'), MAJOR, ('room', .22), (330, 3600), heft=(0.95, 0.85)),
    'archive': theme('reel', 'drum', 'paper', 'felt', 293.66, ('Projector starts', 'Drum of a march', 'Page of a file', 'Piano in a hall'), MINOR, ('hall', .3), (280, 2600), heft=(0.85, 0.85)),
    'signal': theme('beam', 'pulse', 'key', 'fm', 554.37, ('Beam of a scanner', 'Machine wakes', 'Key of a terminal', 'Radar note'), OPEN, ('echo', .2), (420, 4200), heft=(1.05, 0.9)),
    'gloss': theme('air', 'soft', 'glass', 'felt', 415.3, ('Silk drawn aside', 'Jewel case shut', 'Ring on glass', 'Grand piano'), MINOR, ('hall', .24), (300, 4000), heft=(0.9, 0.9)),
    'lesson': theme('chalk', 'wood', 'wood', 'bell', 523.25, ('Chalk on the board', 'Desk lid', 'Pointer tap', 'School bell'), MAJOR, ('room', .22), (850, 5200), heft=(0.95, 1.05)),
    'midnight': theme('backwards', 'deep', 'relay', 'ghost', 233.08, ('Wind drawn in', 'Door in the cellar', 'Light switch', 'Voice in the fog'), (0, 1, 6, 12), ('hall', .45), (170, 2100), heft=(0.85, 0.65)),
}

def build(p, seed):
    """Every sound of one theme, by the shared sounds' names."""
    lo, hi = p['reach']; key = p['key']; step = [2 ** (s / 12) for s in p['steps']]; s = {}
    note = lambda f, d, i=0: tone(p['tone'], f, d, seed + i); go = lambda d, a, b, i: move(p['move'], d, a, b, seed + i, p['tone']); knock = lambda d, size, i: pitched(hit(p['hit'], d * p['heft'][0], size, seed + i), p['heft'][0]); touch = lambda pitch, i: pitched(tap(p['tap'], pitch, seed + i), p['heft'][1])
    s['whoosh'] = go(.36, lo, hi, 1); s['whoosh_fast'] = go(.2, lo * 1.5, hi * 1.3, 2); s['whoosh_low'] = go(.5, lo * .5, hi * .45, 3); s['swish'] = go(.16, lo * 2, hi * 1.5, 4)
    t = T(.8); u = t / .8
    s['riser'] = (.8 * sweep_filter(noise(len(t), seed + 5), lo * (hi / lo) ** u, .7) + .45 * place([(i * .1, note(key * .5 * step[i % 4] * 2 ** (i // 4), .22, i)) for i in range(7)], .8)) * u ** 1.8
    s['pop'] = place([(0, note(key, .13)), (0, .35 * touch(.8, 6))], .14); s['pop_hi'] = place([(0, note(key * step[2], .11)), (0, .3 * touch(1.2, 7))], .12)
    s['click'] = touch(1.15, 8)[:int(.045 * SR)]; s['tick'] = touch(.82, 9)[:int(.05 * SR)]
    r = rng_of(seed + 10); s['key_run'] = place([(at, touch(r.uniform(.8, 1.15), 20 + i) * r.uniform(.6, 1)) for i, at in enumerate((0, .085, .16, .255, .33, .43, .5, .59, .665, .735))], .8)
    s['thump'] = knock(.3, .4, 11); s['impact'] = place([(0, knock(.42, .9, 12)), (0, .4 * band(noise(int(.42 * SR), seed + 22), 900, 9000) * np.exp(-T(.42) / .07))], .42); s['stamp'] = place([(0, knock(.24, .25, 13)), (0, .7 * touch(.7, 14))], .24); s['sub_drop'] = place([(0, .5 * knock(.5, 1, 15)), (0, 1.3 * np.sin(phase(40 + 90 * np.exp(-T(.5) / .1))) * np.exp(-T(.5) / .17))], .5)
    s['ding'] = note(key * 2, .75); s['notif'] = place([(0, note(key * step[1] * 1.5, .2)), (.12, note(key * 2 * step[1], .36, 1))], .5)
    s['blip_up'] = place([(0, note(key, .14)), (.09, note(key * step[2], .22, 1))], .32); s['coin'] = place([(0, note(key * 2, .1)), (.07, note(key * 2 * step[2 if step[2] < 1.6 else 1], .42, 1))], .5)
    s['win'] = place([(i * .09, note(key * x, .24 if i < 3 else .52, i)) for i, x in enumerate(step)], .82)
    s['reject'] = place([(0, note(key * .5, .18)), (.15, note(key * .5 * .749, .3, 1)), (0, .25 * knock(.3, .3, 16))], .46)
    s['shutter'] = place([(0, touch(.9, 17)), (.058, .85 * touch(.72, 18)), (.02, .25 * go(.07, lo * 2, hi, 19))], .13)
    t = T(.36); gate = (np.sin(2 * np.pi * 29 * t + 1.1) > .1) * (np.sin(2 * np.pi * 8 * t) > -.45)
    mixed = place([(0, go(.36, lo, hi, 21)), (.05, .6 * note(key, .1)), (.17, .6 * note(key * 1.414, .08)), (.26, .5 * note(key * .707, .1))], .36); s['glitch'] = np.round(mixed / (np.abs(mixed).max() + 1e-9) * 6) / 6 * gate
    room = {'whoosh': .5, 'whoosh_fast': .32, 'whoosh_low': .64, 'swish': .26, 'thump': .42, 'impact': .7, 'sub_drop': .75, 'stamp': .36, 'pop': .3, 'pop_hi': .26, 'ding': 1., 'notif': .75, 'coin': .75, 'win': 1.1, 'blip_up': .5, 'reject': .6}
    return {name: spaced(x, p['space'], room[name]) if name in room else x for name, x in s.items()}

# name: (which word of the theme, how the name reads, group, when it is for)
INFO = {
    'whoosh': (0, '{}', 'Moves', 'A cut or a transition.'), 'whoosh_fast': (0, '{}, quick', 'Moves', 'A whip or a punch-in.'),
    'whoosh_low': (0, '{}, long and low', 'Moves', 'A card or a panel sliding in, the picture changing place.'), 'swish': (0, '{}, small', 'Moves', 'A small thing arriving: a word, a tab, a line.'),
    'riser': (0, '{}, rising', 'Moves', 'Climbs for most of a second: end it on a cut or a hit.'),
    'thump': (1, '{}, small', 'Hits', 'A heavy thing set down.'), 'impact': (1, '{}', 'Hits', 'A flash, a shake, the word that matters.'),
    'stamp': (1, '{}, short and dry', 'Hits', 'A verdict, a slammed word.'), 'sub_drop': (1, '{}, with a drop under it', 'Hits', 'The floor falling away before a reveal.'),
    'click': (2, '{}, one click', 'Interface', 'A press or a choice.'), 'tick': (2, '{}, soft', 'Interface', 'A counter or a list moving on.'),
    'key_run': (2, '{}, a run', 'Interface', 'Typing, a prompt, a chat.'), 'shutter': (2, '{}, twice', 'Interface', 'A photo or a screenshot taken.'),
    'pop': (3, '{}, a pop', 'Interface', 'A graphic popping in.'), 'pop_hi': (3, '{}, a higher pop', 'Interface', 'A second, smaller graphic.'),
    'notif': (3, '{}, two notes', 'Interface', 'A message or a comment.'), 'blip_up': (3, '{}, a step up', 'Interface', 'Something switched on or added.'),
    'ding': (3, '{}, one clear note', 'Rewards', 'Done, approved, right.'), 'coin': (3, '{}, a quick reward', 'Rewards', 'Money, a price, a point won.'),
    'win': (3, '{}, a small fanfare', 'Rewards', 'The result, the goal reached.'), 'reject': (3, '{}, falling', 'Colour', 'Wrong, a mistake, a no.'), 'glitch': (0, '{}, broken up', 'Colour', 'A fault, a tear in the picture.'),
}

def main():
    unknown = [name for name in sys.argv[1:] if name not in THEMES]
    if unknown: sys.exit(f'No sounds are described for "{unknown[0]}". Add it to THEMES in {Path(__file__).name}. There are: {", ".join(THEMES)}.')
    for index, (name, p) in enumerate(THEMES.items()):
        if sys.argv[1:] and name not in sys.argv[1:]: continue
        out = here.parents[1] / 'themes' / name / 'sfx'; out.mkdir(exist_ok=True); items = []
        for sound, x in build(p, 1000 * (index + 1)).items():
            x = trimmed(np.asarray(x - x.mean(), np.float64)); x = fade(x, .0015 if sound in ('click', 'tick', 'key_run', 'shutter', 'stamp', 'impact', 'thump') else .003, min(.03, len(x) / SR / 4)); x = x / np.abs(x).max() * 10 ** (-3 / 20)
            with wave.open(str(out / f'{sound}.wav'), 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(np.rint(x * 32767).astype('<i2').tobytes())
            word, reads, group, use = INFO[sound]
            items.append({'id': sound, 'name': reads.format(p['words'][word]), 'group': group, 'file': f'{sound}.wav', 'seconds': round(len(x) / SR, 3), 'description': use})
        (out / 'catalog.json').write_text(json.dumps({
            'id': 'sfx', 'title': 'Sounds',
            'summary': f"This theme's own sounds: {', '.join(word.lower() for word in p['words'])}. Made in code, with no recordings, so any video may use them.",
            'usage': 'They answer to the same names as the shared sounds and play in their place in a video in this theme: "sound": "whoosh" on an overlay, effect, transition or layout, or "sounds": [{"name": "whoosh", "at": 3.8, "gain": -14}]. A name not listed here plays the shared sound.',
            'groups': ['Moves', 'Hits', 'Interface', 'Rewards', 'Colour'], 'items': items}, indent=1) + '\n')
        print(f'{name:20} {len(items)} sounds')

if __name__ == '__main__': main()
