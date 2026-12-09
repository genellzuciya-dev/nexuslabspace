"""Build img/apps/nature-lab-screens.jpg from iPhone screenshots.

Usage: python3 build_strip.py OUT.jpg SERIF.ttf shot1.png "caption one|line two" shot2.png "..." ...
Each screenshot's status bar is repainted to a neutral 12:00, full signal, full Wi-Fi, full battery,
so no personal time or battery level is published.
"""
import sys
from PIL import Image, ImageDraw, ImageFont

INTER = '/usr/share/fonts/opentype/inter/Inter-SemiBold.otf'
BG = (17, 57, 57); GRID = (27, 72, 70)
SHADOWS = [(95, 201, 192), (184, 255, 61), (252, 138, 101), (191, 229, 240), (184, 255, 61), (252, 138, 101)]
S = 2  # render at 2x

def clean_status(im):
    """Repaint the iOS status bar (1284 px wide screenshot) as 12:00 / full / full / full."""
    im = im.convert('RGB'); w, h = im.size; k = w / 1284
    bg = im.getpixel((int(640 * k), int(20 * k)))
    d = ImageDraw.Draw(im)
    d.rectangle((0, 0, w, int(128 * k)), fill=bg)
    fg = (255, 255, 255)
    f = ImageFont.truetype(INTER, int(50 * k))
    d.text((int(156 * k), int(76 * k)), '12:00', font=f, fill=fg, anchor='lm')
    # signal: four bars, all filled
    x0, base = 925 * k, 96 * k
    for i in range(4):
        bh = (16 + i * 9) * k
        d.rounded_rectangle((x0 + i * 15 * k, base - bh, x0 + i * 15 * k + 10 * k, base), radius=2 * k, fill=fg)
    # wifi: three arcs and a dot
    cx, cy = 1040 * k, 100 * k
    for r in (44, 30, 16):
        d.pieslice((cx - r * k, cy - r * k, cx + r * k, cy + r * k), 225, 315, fill=fg)
        d.pieslice((cx - (r - 8) * k, cy - (r - 8) * k, cx + (r - 8) * k, cy + (r - 8) * k), 225, 315, fill=bg)
    d.pieslice((cx - 9 * k, cy - 9 * k, cx + 9 * k, cy + 9 * k), 225, 315, fill=fg)
    # battery: full
    bx, by, bw, bhh = 1094 * k, 58 * k, 72 * k, 36 * k
    d.rounded_rectangle((bx, by, bx + bw, by + bhh), radius=11 * k, outline=(150, 150, 150), width=max(1, int(3 * k)))
    d.rounded_rectangle((bx + 5 * k, by + 5 * k, bx + bw - 5 * k, by + bhh - 5 * k), radius=7 * k, fill=fg)
    d.rounded_rectangle((bx + bw + 4 * k, by + 11 * k, bx + bw + 9 * k, by + bhh - 11 * k), radius=2 * k, fill=(150, 150, 150))
    return im

def main():
    out, serif, rest = sys.argv[1], sys.argv[2], sys.argv[3:]
    items = list(zip(rest[0::2], rest[1::2])); n = len(items)
    W, H = 1600 * S, 630 * S
    canvas = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(canvas)
    step = 40 * S
    for x in range(0, W, step): d.line((x, 0, x, H), fill=GRID, width=1)
    for y in range(0, H, step): d.line((0, y, W, y), fill=GRID, width=1)
    sw = 200 * S; bez = 8 * S; rad = 34 * S; off = 11 * S
    slot = W / n
    cap = ImageFont.truetype(serif, 25 * S)
    for i, (path, caption) in enumerate(items):
        shot = clean_status(Image.open(path))
        sh = round(sw * shot.height / shot.width)
        screen = shot.resize((sw, sh), Image.LANCZOS)
        pw, ph = sw + 2 * bez, sh + 2 * bez
        x = int(slot * i + (slot - pw - off) / 2); y = 30 * S
        d.rounded_rectangle((x + off, y + off, x + off + pw, y + off + ph), radius=rad + bez, fill=SHADOWS[i % len(SHADOWS)])
        d.rounded_rectangle((x, y, x + pw, y + ph), radius=rad + bez, fill=(18, 22, 26))
        m = Image.new('L', (sw, sh), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, sw - 1, sh - 1), radius=rad, fill=255)
        canvas.paste(screen, (x + bez, y + bez), m)
        cx = x + pw / 2 + off / 2; ty = y + ph + off + 26 * S
        for j, line in enumerate(caption.split('|')):
            d.text((cx, ty + j * 30 * S), line, font=cap, fill=(240, 240, 232), anchor='ma')
    canvas.save(out, quality=86, optimize=True, progressive=True)

if __name__ == '__main__':
    main()
