"""Extract the leading red 'a' glyph from the Achala logo and build favicon icons.

The logo is the red 'achala' wordmark on white. We locate the first glyph's
pixel cluster, crop it, and compose it centered on a clean white (slightly
rounded) square so it reads well in both light and dark browser tabs.
"""

from PIL import Image, ImageDraw

SRC = "public/achala-logo.png"

img = Image.open(SRC).convert("RGBA")
w, h = img.size
px = img.load()

# Column occupancy: a column is "inked" if it has any strongly non-white pixel.
def col_has_ink(x):
    for y in range(h):
        r, g, b, a = px[x, y]
        if a > 40 and (r < 210 or g < 210 or b < 210):
            return True
    return False

occupied = [col_has_ink(x) for x in range(w)]

# Find the first contiguous run of inked columns (the leading 'a').
runs = []
start = None
for x in range(w):
    if occupied[x] and start is None:
        start = x
    elif not occupied[x] and start is not None:
        runs.append((start, x - 1))
        start = None
if start is not None:
    runs.append((start, w - 1))

if not runs:
    raise SystemExit("no glyphs found")

x0, x1 = runs[0]

# Row occupancy within the first glyph's columns. The logo has the wordmark on
# top and the tagline below; keep only the topmost contiguous row band.
def row_has_ink(y):
    for x in range(x0, x1 + 1):
        r, g, b, a = px[x, y]
        if a > 40 and (r < 210 or g < 210 or b < 210):
            return True
    return False

row_runs = []
rstart = None
for y in range(h):
    ink = row_has_ink(y)
    if ink and rstart is None:
        rstart = y
    elif not ink and rstart is not None:
        row_runs.append((rstart, y - 1))
        rstart = None
if rstart is not None:
    row_runs.append((rstart, h - 1))

if not row_runs:
    raise SystemExit("no glyph rows found")

y0, y1 = row_runs[0]

glyph = img.crop((x0, max(0, y0 - 1), x1 + 1, min(h, y1 + 2)))
print(f"glyph box: x {x0}-{x1}, y {y0}-{y1}, size {glyph.size}")


def build_icon(size: int, radius_frac: float, glyph_frac: float) -> Image.Image:
    scale = 4  # supersample for smooth edges
    big = size * scale
    canvas = Image.new("RGBA", (big, big), (255, 255, 255, 255))

    # rounded-square mask (subtle, transparent corners)
    mask = Image.new("L", (big, big), 0)
    d = ImageDraw.Draw(mask)
    rad = int(big * radius_frac)
    d.rounded_rectangle([0, 0, big - 1, big - 1], radius=rad, fill=255)

    white = Image.new("RGBA", (big, big), (0, 0, 0, 0))
    canvas_comp = Image.composite(canvas, white, mask)

    # fit glyph
    target_h = int(big * glyph_frac)
    ratio = target_h / glyph.height
    target_w = int(glyph.width * ratio)
    g = glyph.resize((target_w, target_h), Image.LANCZOS)

    gx = (big - target_w) // 2
    gy = (big - target_h) // 2
    canvas_comp.alpha_composite(g, (gx, gy))

    return canvas_comp.resize((size, size), Image.LANCZOS)


icon = build_icon(256, 0.22, 0.58)
icon.save("src/app/icon.png", optimize=True)

apple = build_icon(180, 0.0, 0.56)  # apple icons are full-bleed squares
apple.save("src/app/apple-icon.png", optimize=True)

# also refresh the public copy used by some browsers / web manifests
icon.save("public/icon-256.png", optimize=True)
print("written: src/app/icon.png, src/app/apple-icon.png, public/icon-256.png")
