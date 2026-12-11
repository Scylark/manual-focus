#!/usr/bin/env python3
"""Renders the Long and the Short of It animation for the post
src/content/blog/brand-vs-performance-marketing-long-and-short.md.

Usage: python3 scripts/long-and-short-video.py <out_dir>

Writes to <out_dir>:
  long-and-short-linkedin.mp4   4:5, 1080x1350, with the podcast music, for LinkedIn
  long-and-short.mp4            the same frames, silent and lighter, for the post
  long-and-short.jpg            the poster frame for the post
Copy the last two into public/images/brand-vs-performance/.

The house style, helpers and end card come from the Manual Focus card renderer,
light-meter/campaign/linkedin-two-weeks/source/make_cards.py, so this film
matches the LinkedIn campaign. Needs Pillow and ffmpeg.

The chart follows Binet and Field's "Effect of multiple exposures" slide (IPA,
2013): rational activation gives spikes that decay quickly, emotional brand
building lifts the base in steps that decay slowly. The curves are drawn to
show that shape, not to plot any data.
"""
import math, pathlib, subprocess, sys, importlib.util
from PIL import Image, ImageDraw

import os
# The light-meter folder sits a few levels above this repo. Set MAKE_CARDS to
# point somewhere else.
REL = pathlib.Path('light-meter/campaign/linkedin-two-weeks/source/make_cards.py')
CARDS = pathlib.Path(os.environ['MAKE_CARDS']) if os.environ.get('MAKE_CARDS') else next(
    (d / REL for d in pathlib.Path(__file__).resolve().parents if (d / REL).exists()), None)
if CARDS is None:
    sys.exit(f'Cannot find {REL} above this repo. Set MAKE_CARDS to its path.')
spec = importlib.util.spec_from_file_location('make_cards', CARDS)
mc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mc)

W, H, L, R = mc.W, mc.H, mc.L, mc.R
BG, INK, SUB, LINE = mc.BG, mc.INK, mc.SUB, mc.LINE
PINK, PURPLE, CYAN = mc.GRAD
font, text, ramp, NARROW, NARROW_B, MONO = mc.font, mc.text, mc.ramp, mc.NARROW, mc.NARROW_B, mc.MONO

BODY_T = 30.0
mc.BODY_T = BODY_T  # mc.render reads these for the length and the end card
mc.END_T = 3.0

# Plot box
PX0, PX1 = L + 6, R
PY0, PY1 = 440, 900          # top and baseline of the plot
YMAX = 1.25                  # curve value at the top of the box
SS = 2                       # supersampling for smooth lines

# The shape. Exposures at the same moments for both kinds of advertising.
BURSTS = [0.05 + k * 0.118 for k in range(8)]
def act(u):   # rational activation, big and quick to decay
    v = 0.0
    for b in BURSTS:
        d = u - b
        if d >= 0: v += 0.62 * (min(1.0, d / 0.006)) * math.exp(-max(0.0, d - 0.006) / 0.024)
    return v
def brand(u):  # emotional brand building, small and slow to decay
    v = 0.0
    for b in BURSTS:
        d = u - b
        if d >= 0: v += 0.095 * min(1.0, d / 0.01) * math.exp(-d / 0.9)
    return v
def both(u): return brand(u) + act(u)

N = 900
US = [i / (N - 1) for i in range(N)]
CURVES = {name: [fn(u) for u in US] for name, fn in [('act', act), ('brand', brand), ('both', both)]}

def xy(i, v):
    x = PX0 + (PX1 - PX0) * US[i]
    y = PY1 - (PY1 - PY0) * min(v, YMAX) / YMAX
    return ((x - PX0) * SS, (y - (PY0 - 20)) * SS)

def ease_io(x):
    x = max(0.0, min(1.0, x))
    return x * x * (3 - 2 * x)

def chart_layer(t):
    """The curves, drawn at 2x and scaled down."""
    lw, lh = (PX1 - PX0) * SS, (PY1 - PY0 + 40) * SS
    layer = Image.new('RGBA', (lw, lh), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    pa = ease_io((t - 2.6) / 6.0)       # activation draws 2.6 to 8.6 s
    pb = ease_io((t - 10.0) / 6.0)      # brand draws 10 to 16 s
    pc = ease_io((t - 17.5) / 5.5)      # together draws 17.5 to 23 s
    dim_a = 1.0 - 0.72 * ramp(t, 10.0, 0.8)
    dim_b = 1.0 - 0.0 * ramp(t, 17.5, 0.8)
    base_y = (PY1 - (PY0 - 20)) * SS

    def upto(p): return max(2, round(N * p))

    if pb > 0:  # the ramp, an area under the brand line
        k = upto(pb)
        pts = [xy(i, CURVES['brand'][i]) for i in range(k)]
        a = round(70 * (1 - 0.35 * ramp(t, 17.5, 0.8)))
        d.polygon(pts + [(pts[-1][0], base_y), (pts[0][0], base_y)], fill=CYAN + (a,))
    if pa > 0:
        k = upto(pa)
        d.line([xy(i, CURVES['act'][i]) for i in range(k)], fill=PINK + (round(255 * dim_a),), width=6 * SS, joint='curve')
    if pb > 0:
        k = upto(pb)
        d.line([xy(i, CURVES['brand'][i]) for i in range(k)], fill=CYAN + (round(255 * dim_b),), width=6 * SS, joint='curve')
    if pc > 0:
        k = upto(pc)
        d.line([xy(i, CURVES['both'][i]) for i in range(k)], fill=INK + (255,), width=6 * SS, joint='curve')
    return layer.resize((PX1 - PX0, PY1 - PY0 + 40), Image.LANCZOS)

def caption(img, t, start, end, head, body, colour=None, grad=False):
    a = ramp(t, start, 0.5) * (1 - ramp(t, end - 0.4, 0.4))
    if a <= 0: return
    fh, fb = font(NARROW_B, 64), font(NARROW, 48)
    text(img, (L, 960), head, fh, colour or INK, a, 16, grad=grad)
    for j, ln in enumerate(mc.wrap(body, fb, R - L)):
        text(img, (L, 1040 + j * 56), ln, fb, INK, a, 16)

def frame(t):
    img = mc.frame_base(t, BODY_T + mc.END_T)
    mc.eyebrow(img, t, 'BINET & FIELD · IPA · 2013')
    mc.title(img, t, ['THE LONG AND', 'THE SHORT OF IT'], y=160, size=96, start=0.3)
    d = ImageDraw.Draw(img)
    # axes
    ax = ramp(t, 1.4, 0.9)
    if ax > 0:
        d.line([(PX0, PY1), (PX0 + round((PX1 - PX0) * ax), PY1)], fill=mc.blend(SUB, 0.8), width=2)
        d.line([(PX0, PY1), (PX0, PY1 - round((PY1 - PY0) * ax))], fill=mc.blend(SUB, 0.8), width=2)
        text(img, (PX0, PY0 - 46), 'SALES UPLIFT OVER BASE', font(MONO, 20), SUB, ax, 0, track=3)
        tw = sum(font(MONO, 20).getlength(c) + 3 for c in 'TIME') - 3
        text(img, (PX1 - tw, PY1 + 14), 'TIME', font(MONO, 20), SUB, ax, 0, track=3)
    layer = chart_layer(t)
    base = img.convert('RGBA')
    base.alpha_composite(layer, (PX0, PY0 - 20))
    img = base.convert('RGB')
    caption(img, t, 2.8, 10.0, 'SALES ACTIVATION', 'Big spikes in sales that fade fast.', PINK)
    caption(img, t, 10.2, 17.5, 'BRAND BUILDING', 'Smaller lifts that last and add up.', CYAN)
    caption(img, t, 17.7, 25.0, 'TOGETHER', 'Each spike starts from a higher base.', grad=True)
    # the split
    a = ramp(t, 25.2, 0.6)
    if a > 0:
        text(img, (L, 945), '60:40', font(NARROW_B, 110), INK, a, 16, grad=True)
        fb = font(NARROW, 44)
        for j, ln in enumerate(mc.wrap('Brand to activation. The split that worked best across 996 campaigns.', fb, R - L - 290)):
            text(img, (L + 290, 968 + j * 52), ln, fb, INK, ramp(t, 25.6, 0.6), 16)
    mc.footer(img, t, 'SOURCE · BINET & FIELD, THE LONG AND THE SHORT OF IT', 3.0)
    return img

def web_cut(src, out):
    """A silent, lighter copy for the post, plus the poster frame."""
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(src), '-an', '-vf', 'scale=864:1080:flags=lanczos',
                    '-c:v', 'libx264', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-crf', '27', '-preset', 'slow',
                    '-movflags', '+faststart', str(out / 'long-and-short.mp4')], check=True)
    frame(BODY_T - 6.0).resize((864, 1080), Image.LANCZOS).save(out / 'long-and-short.jpg', quality=86)

if __name__ == '__main__':
    out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
    if '--frames' in sys.argv:  # review stills only
        for s in [1.0, 6.0, 9.5, 14.0, 17.0, 22.0, 24.5, 29.0]:
            frame(s).save(out / f'still-{s:04.1f}.png')
        sys.exit()
    mc.render('long-and-short-linkedin', frame, out)
    web_cut(out / 'long-and-short-linkedin.mp4', out)
    print('done')
