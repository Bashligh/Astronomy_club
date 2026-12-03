#!/usr/bin/env python3
"""Build local, offline-safe assets for the Beyond the Visible site.

Creates:
  assets/img/team/*.webp          abstract portrait placeholders (900x1200)
  assets/img/qr-github-pages.png  QR code for the public GitHub Pages URL

Requirements: Pillow, qrcode (pip install pillow qrcode).
Run from the project root: python3 scripts/build-assets.py
"""

import os
import random

from PIL import Image, ImageDraw, ImageFilter
import qrcode

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEAM_DIR = os.path.join(ROOT, "assets", "img", "team")
QR_URL = "https://bashligh.github.io/Astronomy_club/"

PORTRAIT_W, PORTRAIT_H = 900, 1200

# (filename, base hue in degrees) — deliberately abstract: no invented faces.
MEMBERS = [
    ("hanieh-habibi.webp", 218),
    ("narges-jahanbakhsh.webp", 258),
    ("amirsalar-seham-pour.webp", 196),
    ("member-04.webp", 232),
    ("member-05.webp", 276),
    ("member-06.webp", 204),
    ("member-07.webp", 248),
    ("member-08.webp", 222),
]


def hsl(h, s, l):
    """Small HSL -> RGB helper (h in degrees, s/l in 0..1)."""
    import colorsys

    r, g, b = colorsys.hls_to_rgb((h % 360) / 360.0, l, s)
    return int(r * 255), int(g * 255), int(b * 255)


def make_portrait(path, hue, seed):
    rng = random.Random(seed)

    # Low-resolution gradient, upscaled for smooth banding-free colour.
    small = Image.new("RGB", (90, 120))
    pixels = small.load()
    top = hsl(hue, 0.34, 0.10)
    bottom = hsl(hue + 18, 0.30, 0.03)
    for y in range(120):
        for x in range(90):
            t = y / 119.0
            # gentle diagonal falloff
            t = min(1.0, max(0.0, t * 0.9 + (x / 89.0) * 0.12))
            pixels[x, y] = (
                int(top[0] * (1 - t) + bottom[0] * t),
                int(top[1] * (1 - t) + bottom[1] * t),
                int(top[2] * (1 - t) + bottom[2] * t),
            )

    img = small.resize((PORTRAIT_W, PORTRAIT_H), Image.BICUBIC)

    # Soft nebula glow, off-centre so the frame feels composed rather than flat.
    glow = Image.new("RGB", (PORTRAIT_W, PORTRAIT_H), (0, 0, 0))
    glow_draw = ImageDraw.Draw(glow)
    cx = int(PORTRAIT_W * rng.uniform(0.36, 0.64))
    cy = int(PORTRAIT_H * rng.uniform(0.30, 0.42))
    glow_draw.ellipse(
        (cx - 330, cy - 330, cx + 330, cy + 330),
        fill=hsl(hue + 12, 0.55, 0.30),
    )
    glow = glow.filter(ImageFilter.GaussianBlur(120))
    img = Image.blend(img, Image.blend(img, glow, 0.55), 0.55)

    # Faint orbital arcs, echoing the site's brand mark.
    arcs = Image.new("RGBA", (PORTRAIT_W, PORTRAIT_H), (0, 0, 0, 0))
    arc_draw = ImageDraw.Draw(arcs)
    for scale, alpha in ((1.0, 56), (0.72, 40)):
        w = int(PORTRAIT_W * 0.92 * scale)
        h = int(w * 0.36)
        box = (PORTRAIT_W // 2 - w // 2, int(PORTRAIT_H * 0.46) - h // 2,
               PORTRAIT_W // 2 + w // 2, int(PORTRAIT_H * 0.46) + h // 2)
        arc_draw.ellipse(box, outline=(216, 201, 166, alpha), width=2)
    arcs = arcs.rotate(-18, resample=Image.BICUBIC, center=(PORTRAIT_W // 2, int(PORTRAIT_H * 0.46)))
    img = Image.alpha_composite(img.convert("RGBA"), arcs).convert("RGB")

    # Sparse stars.
    star = Image.new("RGBA", (PORTRAIT_W, PORTRAIT_H), (0, 0, 0, 0))
    star_draw = ImageDraw.Draw(star)
    for _ in range(210):
        x = rng.uniform(0, PORTRAIT_W)
        y = rng.uniform(0, PORTRAIT_H)
        r = rng.choice([0.8, 1.0, 1.2, 1.6, 2.2])
        a = int(rng.uniform(40, 165))
        colour = (241, 241, 245, a) if rng.random() > 0.3 else (216, 201, 166, a)
        star_draw.ellipse((x - r, y - r, x + r, y + r), fill=colour)
    img = Image.alpha_composite(img.convert("RGBA"), star).convert("RGB")

    # Vignette keeps focus in the centre of the portrait.
    vignette = Image.new("L", (PORTRAIT_W, PORTRAIT_H), 0)
    v_draw = ImageDraw.Draw(vignette)
    v_draw.ellipse(
        (-PORTRAIT_W * 0.25, -PORTRAIT_H * 0.15, PORTRAIT_W * 1.25, PORTRAIT_H * 1.15),
        fill=255,
    )
    vignette = vignette.filter(ImageFilter.GaussianBlur(120))
    dark = Image.new("RGB", (PORTRAIT_W, PORTRAIT_H), (5, 7, 15))
    img = Image.composite(img, dark, vignette)

    img.save(path, "WEBP", quality=88, method=6)
    return path


def make_qr():
    qr = qrcode.QRCode(
        version=None,
        error_correction=qrcode.constants.ERROR_CORRECT_H,
        box_size=12,
        border=4,
    )
    qr.add_data(QR_URL)
    qr.make(fit=True)

    png_path = os.path.join(ROOT, "assets", "img", "qr-github-pages.png")
    qr.make_image(fill_color="#070B19", back_color="white").save(png_path)
    return png_path


if __name__ == "__main__":
    os.makedirs(TEAM_DIR, exist_ok=True)
    for index, (filename, hue) in enumerate(MEMBERS):
        path = os.path.join(TEAM_DIR, filename)
        make_portrait(path, hue, seed=1000 + index)
        print("portrait", os.path.relpath(path, ROOT))
    png = make_qr()
    print("qr", os.path.relpath(png, ROOT))
