#!/usr/bin/env python3
"""Draw HEAD covers as graphs, in the style of the TAIL logo.

python3 scripts/head_covers.py [output directory]   (needs pillow, numpy, scipy)

Each area has one gradient. To add a cover, add its outline to COVERS.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy.spatial import Delaunay

# area: (top, bottom)
AREAS = {
    "nlp": ((26, 229, 255), (31, 80, 238)),  # blue, the logo gradient
    "rl": ((163, 245, 120), (14, 159, 110)),  # green
    "cv": ((216, 180, 254), (124, 58, 237)),  # violet
    "bioinfo": ((255, 170, 200), (219, 39, 119)),  # pink
    "data": ((255, 190, 130), (234, 88, 12)),  # orange
    "mlops": ((255, 160, 150), (220, 38, 38)),  # red
    "community": ((255, 255, 255), (176, 180, 184)),  # white
}
BACKGROUND, LIGHT = (25, 26, 27), (238, 238, 234)  # surface, foreground
WIDTH, HEIGHT, SCALE = 1630, 1000, 3


def mirrored(right):
    """Right half, top to bottom; the first and last points sit on the axis."""
    return right + [(-x, y) for x, y in right[-2:0:-1]]


def circle(x, y, r, n):
    a = np.linspace(0, 2 * np.pi, n, endpoint=False) - np.pi / 2
    return [(x + r * np.cos(t), y + r * np.sin(t)) for t in a]


# outline: smooth closed shape. lines: open strokes. rings: closed loops.
# eyes: solid light nodes. symmetric: mirror the inner nodes. gap: distance between nodes, in output pixels.
COVERS = {
    "1-maize-q-learning": dict(
        area="rl", width=1130, height=640, gap=72,
        outline=[(-225, 60), (-215, -40), (-140, -115), (-20, -140), (70, -115),
                 (50, -190), (90, -262), (165, -262), (205, -195), (190, -118),
                 (280, -60), (385, 45), (350, 82), (240, 100), (215, 185), (150, 190),
                 (120, 130), (0, 140), (-90, 140), (-115, 190), (-185, 190), (-215, 130)],
        lines=[[(-215, 100), (-310, 140), (-410, 105), (-465, 15), (-445, -90), (-370, -130)]],
        eyes=[(250, -20)],
    ),
    "2-ecoverse-geracao-procedural": dict(
        area="rl", width=900, height=800, gap=74, symmetric=True,
        outline=mirrored([(0, -70), (50, -110), (50, -230), (85, -345), (145, -365),
                          (190, -290), (185, -170), (150, -65), (205, 30), (205, 125),
                          (130, 210), (0, 240)]),
        eyes=[(88, 55), (-88, 55)],
    ),
    "3-invoice-normalizacao-llm": dict(
        area="nlp", width=1050, height=780, gap=74, smooth=False,
        outline=[(-210, -120), (310, -120), (245, 110), (-145, 110)],
        lines=[[(-355, -220), (-250, -215), (-210, -120)],
               [(-145, 110), (-165, 175), (235, 175)]],
        rings=[circle(-95, 250, 42, 5), circle(170, 250, 42, 5)],
    ),
    "4-head-by-tail": dict(
        area="community", width=1130, height=780, gap=72,
        outline=[(400, 10), (375, -75), (290, -130), (150, -150), (0, -125), (-130, -70),
                 (-235, -50), (-300, -110), (-275, -190), (-215, -275), (-300, -270),
                 (-355, -215), (-420, -260), (-505, -250), (-440, -170), (-395, -100),
                 (-345, 10), (-235, 105), (-80, 165), (10, 180), (-35, 265), (45, 265),
                 (135, 185), (280, 155), (375, 95)],
        eyes=[(290, 0)],
    ),
}


def curve(points, closed=True, steps=24):
    p, n, out = np.array(points, float), len(points), []
    for i in range(n if closed else n - 1):
        at = (lambda k: p[k % n]) if closed else (lambda k: p[min(max(k, 0), n - 1)])
        a, b, c, d = at(i - 1), at(i), at(i + 1), at(i + 2)
        for t in np.linspace(0, 1, steps, endpoint=False):
            out.append(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t**2
                              + (3 * b - a - 3 * c + d) * t**3))
    return np.array(out if closed else out + [p[-1]])


def spaced(path, gap, closed=True):
    if closed:
        path = np.vstack([path, path[:1]])
    dist = np.r_[0, np.cumsum(np.hypot(*np.diff(path, axis=0).T))]
    n = max(1, round(dist[-1] / gap))
    at = np.linspace(0, dist[-1], n + 1)[: n if closed else None]
    return np.c_[np.interp(at, dist, path[:, 0]), np.interp(at, dist, path[:, 1])]


def inside(q, poly):
    (x, y), a, b = q, poly, np.roll(poly, -1, axis=0)
    cross = (a[:, 1] > y) != (b[:, 1] > y)
    a, b = a[cross], b[cross]
    return np.sum(x < (b[:, 0] - a[:, 0]) * (y - a[:, 1]) / (b[:, 1] - a[:, 1]) + a[:, 0]) % 2 == 1


def build(c):
    raw = np.vstack([c["outline"], *c.get("lines", []), *c.get("rings", [])])
    lo, hi, gap = raw.min(0), raw.max(0), c["gap"]
    k = min((c["width"] - gap) / (hi - lo)[0], (c["height"] - gap) / (hi - lo)[1])
    fit = lambda pts: (np.array(pts, float) - (lo + hi) / 2) * k + (WIDTH / 2, HEIGHT / 2)
    outline = fit(c["outline"])
    if c.get("smooth", True):
        poly = curve(outline)
        border = spaced(poly, gap)
    else:  # keep the corners: space each side on its own
        poly = outline
        border = np.vstack([spaced(np.array([a, b]), gap, closed=False)[:-1]
                            for a, b in zip(poly, np.roll(poly, -1, axis=0))])
    eyes = fit(c.get("eyes", np.empty((0, 2))))
    nodes = list(border) + list(eyes)
    rng = np.random.default_rng(7)
    for row, y in enumerate(np.arange(poly[:, 1].min(), poly[:, 1].max(), gap * 0.88)):
        for x in np.arange(poly[:, 0].min() + (row % 2) * gap / 2, poly[:, 0].max(), gap):
            q = np.array([x, y]) + rng.uniform(-0.1, 0.1, 2) * gap
            pair = [q]
            if c.get("symmetric"):
                if q[0] > WIDTH / 2:
                    continue
                if WIDTH / 2 - q[0] < gap * 0.4:
                    q[0] = WIDTH / 2
                else:
                    pair.append(np.array([WIDTH - q[0], q[1]]))
            if inside(q, poly) and min(np.hypot(*(q - o)) for o in nodes) > gap * 0.72:
                nodes += pair
    n, edges = len(border), set()
    for tri in Delaunay(nodes).simplices:
        for i, j in ((0, 1), (1, 2), (0, 2)):
            a, b = sorted((int(tri[i]), int(tri[j])))
            p, q = nodes[a], nodes[b]
            if np.hypot(*(p - q)) < gap * 2 and all(
                inside(p + (q - p) * t, poly) for t in (0.25, 0.5, 0.75)
            ):
                edges.add((a, b))
    edges |= {tuple(sorted((i, (i + 1) % n))) for i in range(n)}

    def nearest(q):
        d = [np.hypot(*(q - o)) for o in nodes]
        return int(np.argmin(d)) if min(d) < gap * 0.6 else None

    for line, closed in [(x, False) for x in c.get("lines", [])] + [(x, True) for x in c.get("rings", [])]:
        path = fit(line)
        if not closed:
            path = spaced(curve(path, False) if c.get("smooth", True) else path, gap, False)
        ids = []
        for q in path:
            hit = None if closed else nearest(q)
            if hit is None:
                nodes.append(q)
                hit = len(nodes) - 1
            ids.append(hit)
        if closed:  # hang the ring from the closest node above it
            top = min(range(ids[0]), key=lambda i: np.hypot(*(nodes[i] - nodes[ids[0]])))
            edges.add((top, ids[0]))
            ids.append(ids[0])
        edges |= {(a, b) for a, b in zip(ids, ids[1:]) if a != b}
    return nodes, edges, set(range(n, n + len(eyes)))


def draw(c):
    nodes, edges, eyes = build(c)
    u = c["gap"] * SCALE
    mask = Image.new("L", (WIDTH * SCALE, HEIGHT * SCALE))
    light = mask.copy()
    pen, eye = ImageDraw.Draw(mask), ImageDraw.Draw(light)
    box = lambda p, r: [*(p * SCALE - r), *(p * SCALE + r)]
    for a, b in edges:
        pen.line([tuple(nodes[a] * SCALE), tuple(nodes[b] * SCALE)], 255, round(0.075 * u))
    for i, p in enumerate(nodes):
        pen.rounded_rectangle(box(p, (0.32 if i in eyes else 0.23) * u), 0.08 * u, 255)
    for i, p in enumerate(nodes):
        (eye if i in eyes else pen).rectangle(box(p, (0.18 if i in eyes else 0.08) * u),
                                              255 if i in eyes else 0)
    y = np.array(nodes)[:, 1]
    t = np.clip((np.arange(HEIGHT) - y.min()) / np.ptp(y), 0, 1)[:, None]
    top, bottom = map(np.array, AREAS[c["area"]])
    ramp = np.repeat((top + (bottom - top) * t).round().astype("uint8")[:, None], WIDTH, 1)
    image = Image.new("RGB", (WIDTH, HEIGHT), BACKGROUND)
    size = (WIDTH, HEIGHT)
    image.paste(Image.fromarray(ramp), (0, 0), mask.resize(size, Image.LANCZOS))
    image.paste(LIGHT, (0, 0, *size), light.resize(size, Image.LANCZOS))
    return image, len(nodes)


if __name__ == "__main__":
    out = Path(sys.argv[1] if len(sys.argv) > 1 else "drafts/head/covers")
    out.mkdir(parents=True, exist_ok=True)
    for name, cover in COVERS.items():
        image, count = draw(cover)
        image.save(out / f"{name}.png", optimize=True)
        print(name, cover["area"], count, "nodes")
