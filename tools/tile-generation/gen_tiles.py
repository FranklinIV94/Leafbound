#!/usr/bin/env python3
"""
Generate Sovereign Chain environment tile PNGs — 40×40 procedural tiles.

Outputs one PNG per tile type into tiles/ directory.
Animated tiles get multiple frames: tiles/<name>_f0.png, tiles/<name>_f1.png, etc.
Static tiles get a single: tiles/<name>.png

Usage:
    python gen_tiles.py              # generate all tiles
    python gen_tiles.py --preview    # also generate a preview sheet
"""

import os
import sys
import math
import random
from PIL import Image, ImageDraw

OUT_DIR = "tiles"
TS = 40  # tile size — matches prototype

# ── PALETTE (matches P in prototype) ─────────────────────────────────
P = {
    'floor':     '#252328', 'wall':      '#111015', 'wall_hi':   '#2a2530',
    'road':      '#1E1D22', 'road_line': '#17161B',
    'grass':     '#263218', 'grass_hi':  '#324020',
    'garden':    '#2A3A1E', 'garden_hi': '#3A5028',
    'door':      '#2E1E0E', 'door_hi':   '#4A3218',
    'lamp':      '#1E1C22', 'lamp_glow': '#C8A840',
    'water':     '#12202E', 'water_hi':  '#182A3E',
    'carpet':    '#2A1218',
    'red':       '#B03020', 'teal':      '#307A6A',
}

# ── TILE REGISTRY ────────────────────────────────────────────────────
# Each tile: (id, category, description, animated, frame_count)
TILE_DEFS = {
    # Core
    'FLOOR':      (0,  'core',    'Interior/paved surface with grit',           False, 1),
    'WALL':       (1,  'core',    'Brick wall with mortar and cap',             False, 1),
    'DOOR':       (2,  'core',    'Enterable doorway with frame',               False, 1),
    'GRASS':      (3,  'core',    'Tall grass — animated sway',                 True,  4),
    'ROAD':       (4,  'core',    'Paved road with lane dividers',              False, 1),
    'GARDEN':     (5,  'core',    'Low garden bed with plants',                 False, 1),
    'LAMP':       (6,  'core',    'Street lamp with radial glow',               True,  4),
    'WATER':      (7,  'core',    'Deep water with wave highlights',            True,  4),
    'CARPET':     (8,  'core',    'Interior carpet with border',                False, 1),
    'COUNTER':    (9,  'core',    'Service counter with reflective top',        False, 1),
    'VINE':       (11, 'core',    'Overgrown vine — animated tendrils',         True,  4),
    'GATE':       (12, 'core',    'Locked iron gate with bars',                 False, 1),
    # Structures
    'RUBBLE':     (13, 'struct',  'Collapsed debris and dust',                  False, 1),
    'FENCE':      (14, 'struct',  'Chain-link fence barrier',                   False, 1),
    'CRATE':      (15, 'struct',  'Wooden cargo crate',                         False, 1),
    'SIGN':       (16, 'struct',  'Readable signpost on road',                  False, 1),
    'ROOF':       (17, 'struct',  'Flat rooftop with drainage',                 False, 1),
    'SCAFFOLD':   (18, 'struct',  'Metal construction scaffolding',             False, 1),
    'BRICK_ALT':  (19, 'struct',  'Weathered brick with moss',                  False, 1),
    'WINDOW':     (20, 'struct',  'Building window — faint glow',              True,  4),
    # Industrial
    'PIPE_H':     (21, 'indust',  'Horizontal pipe with joints',               False, 1),
    'PIPE_V':     (22, 'indust',  'Vertical pipe with joints',                 False, 1),
    'GRATE':      (23, 'indust',  'Metal drainage grate',                      False, 1),
    'VENT':       (24, 'indust',  'Steam vent — animated puffs',               True,  4),
    'BARREL':     (25, 'indust',  'Metal storage barrel',                       False, 1),
    'RAIL':       (26, 'indust',  'Tram/rail tracks',                           False, 1),
    # Terrain
    'MUD':        (27, 'terrain', 'Muddy trail with footprints',               False, 1),
    'PUDDLE':     (28, 'terrain', 'Reflective puddle — shimmer',               True,  4),
    'BRIDGE':     (29, 'terrain', 'Wooden plank bridge surface',               False, 1),
    'GRAVEL':     (30, 'terrain', 'Loose gravel path',                         False, 1),
    'CLIFF':      (31, 'terrain', 'Rock cliff edge — layered stone',           False, 1),
    'SAND':       (32, 'terrain', 'Sandy ground with wind ripples',            True,  4),
}

# ── HELPERS ──────────────────────────────────────────────────────────

def hex_to_rgb(h):
    """Convert '#RRGGBB' to (R, G, B)."""
    h = h.lstrip('#')
    return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))

def rgba(h, a=255):
    """Convert '#RRGGBB' + alpha to (R, G, B, A)."""
    return hex_to_rgb(h) + (a,)

def mix(c1, c2, t):
    """Linearly interpolate between two RGB tuples."""
    return tuple(int(a + (b - a) * t) for a, b in zip(c1, c2))

def thash(tx, ty, seed=0):
    """Deterministic tile-position hash for variation."""
    h = (tx * 374761 + ty * 668265 + seed * 982451) & 0xFFFFFF
    h = ((h >> 16) ^ h) * 0x45d9f3b & 0xFFFFFF
    return ((h >> 16) ^ h) & 0xFF

def new_tile():
    """Create a fresh 40×40 RGBA image and draw context."""
    img = Image.new('RGBA', (TS, TS), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    return img, draw

def fill(draw, color):
    """Fill entire tile with a color."""
    draw.rectangle([0, 0, TS-1, TS-1], fill=color)


# ── TILE DRAW FUNCTIONS ──────────────────────────────────────────────
# Each function takes (tx, ty, frame) and returns a PIL Image.
# tx, ty are sample coordinates for hash-based variation.
# frame is 0..N for animated tiles.

def draw_floor(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#252328'))
    # grit particles
    for i in range(6):
        px = thash(tx, ty, i) % 36 + 2
        py = thash(ty, tx, i+50) % 36 + 2
        w = 2 if i % 3 == 0 else 1
        d.rectangle([px, py, px+w-1, py], fill=rgba('#000000', 56))
    # tile edge grooves
    d.rectangle([0, TS-1, TS-1, TS-1], fill=rgba('#000000', 30))
    d.rectangle([TS-1, 0, TS-1, TS-1], fill=rgba('#000000', 30))
    d.rectangle([0, 0, TS-1, 0], fill=rgba('#FFFFFF', 8))
    d.rectangle([0, 0, 0, TS-1], fill=rgba('#FFFFFF', 8))
    return img

def draw_wall(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#111015'))
    # top highlight cap
    d.rectangle([0, 0, TS-1, 2], fill=hex_to_rgb('#2a2530'))
    # mortar grid — offset brick pattern
    row_h = 10
    for r in range(4):
        ry = 3 + r * row_h
        d.rectangle([0, ry, TS-1, ry], fill=rgba('#FFFFFF', 9))
        off = 0 if r % 2 == 0 else TS // 2
        d.rectangle([(off + TS//2) % TS, ry - row_h + 1, (off + TS//2) % TS, ry], fill=rgba('#FFFFFF', 9))
        alt_x = (off % TS or TS) - 1
        if 0 <= alt_x < TS:
            d.rectangle([alt_x, ry - row_h + 1, alt_x, ry], fill=rgba('#FFFFFF', 9))
    # surface variation
    for i in range(3):
        bx = thash(tx, ty, i+10) % 34 + 3
        by = thash(ty, tx, i+20) % 30 + 4
        d.rectangle([bx, by, bx+2, by+1], fill=rgba('#FFFFFF', 5))
    return img

def draw_door(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#2E1E0E'))
    # door frame
    d.rectangle([8, 0, 31, 30], fill=hex_to_rgb('#4A3218'))
    # dark interior
    d.rectangle([11, 2, 28, 28], fill=rgba('#040306', 216))
    # frame posts and lintel
    d.rectangle([8, 0, 10, 30], fill=hex_to_rgb('#4A3218'))
    d.rectangle([29, 0, 31, 30], fill=hex_to_rgb('#4A3218'))
    d.rectangle([8, 0, 31, 2], fill=hex_to_rgb('#4A3218'))
    # doorknob
    d.rectangle([25, 16, 26, 17], fill=hex_to_rgb('#8A7040'))
    # threshold
    d.rectangle([8, 29, 31, 31], fill=hex_to_rgb('#3A2610'))
    return img

def draw_grass(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#263218'))
    # ground variation patches
    for i in range(4):
        gx = thash(tx, ty, i+30) % 32 + 4
        gy = thash(ty, tx, i+40) % 14 + 22
        d.rectangle([gx, gy, gx+2, gy+1], fill=hex_to_rgb('#2a3620'))
    # animated grass blades
    ph = frame * 1.57 + tx * 0.7 + ty * 0.5
    for i in range(6):
        bx = 2 + thash(tx, ty, i+60) % 34
        bh = 5 + thash(tx, ty, i+70) % 4 + int(math.sin(ph + i*1.1) * 2)
        lean = int(math.sin(ph + i*0.8) * 1.5)
        x0 = max(0, min(TS-2, bx + lean))
        y0 = max(0, TS - bh - 2)
        d.rectangle([x0, y0, x0+1, y0+bh-1], fill=hex_to_rgb('#324020'))
    # darker blade tips
    for i in range(3):
        bx = 5 + thash(tx, ty, i+80) % 30
        bh = 3 + int(math.sin(ph + i*1.5))
        x0 = max(0, min(TS-1, bx + int(math.sin(ph+i))))
        y0 = max(0, TS - bh - 8)
        d.rectangle([x0, y0, x0, y0+bh-1], fill=hex_to_rgb('#3a4c28'))
    return img

def draw_road(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#1E1D22'))
    # asphalt texture
    for i in range(5):
        rx = thash(tx, ty, i+90) % 36 + 2
        ry = thash(ty, tx, i+100) % 36 + 2
        d.rectangle([rx, ry, rx+1, ry], fill=rgba('#000000', 38))
    # lane line (dashed)
    if ty % 2 == 0:
        d.rectangle([18, 0, 21, TS-1], fill=hex_to_rgb('#17161B'))
    # gutter edges
    d.rectangle([0, 0, 0, TS-1], fill=rgba('#FFFFFF', 6))
    d.rectangle([TS-1, 0, TS-1, TS-1], fill=rgba('#FFFFFF', 6))
    return img

def draw_garden(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#2A3A1E'))
    # soil texture
    for i in range(4):
        px = thash(tx, ty, i+110) % 30 + 5
        py = thash(ty, tx, i+120) % 30 + 5
        d.rectangle([px, py, px+3, py+1], fill=hex_to_rgb('#243216'))
    # plants
    for i in range(4):
        px = thash(tx, ty, i+130) % 28 + 4
        py = thash(ty, tx, i+140) % 28 + 4
        sz = 2 + thash(tx, ty, i+150) % 2
        d.rectangle([px, py, px+sz-1, py+sz-1], fill=hex_to_rgb('#3A5028'))
    # occasional flower
    if thash(tx, ty, 200) % 5 == 0:
        fx = thash(tx, ty, 210) % 26 + 7
        fy = thash(ty, tx, 220) % 26 + 7
        d.rectangle([fx, fy, fx+1, fy+1], fill=hex_to_rgb('#C05890'))
    return img

def draw_lamp(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#1E1D22'))
    # glow — frame-dependent pulse
    gp = 0.35 + math.sin(frame * 0.8) * 0.1
    # radial glow approximation: concentric rectangles
    cx_c, cy_c = TS//2, 6
    for r in range(34, 0, -2):
        a = int(gp * 0.5 * 255 * (1 - r/34))
        if a > 0:
            d.rectangle([cx_c-r, cy_c-r, cx_c+r, cy_c+r//2], fill=(200, 168, 64, max(0, min(255, a))))
    # pole
    d.rectangle([TS//2-2, 10, TS//2+1, TS-1], fill=hex_to_rgb('#1E1C22'))
    d.rectangle([TS//2-1, 10, TS//2-1, TS-1], fill=rgba('#FFFFFF', 15))
    # lamp head
    d.rectangle([TS//2-8, 4, TS//2+7, 11], fill=hex_to_rgb('#2E2820'))
    # bulb
    d.rectangle([TS//2-3, 5, TS//2+2, 10], fill=(220, 190, 80, 230))
    # base plate
    d.rectangle([TS//2-5, TS-4, TS//2+4, TS-1], fill=hex_to_rgb('#2A2428'))
    return img

def draw_water(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#12202E'))
    # depth variation
    for i in range(3):
        wx = thash(tx, ty, i+230) % 28 + 6
        wy = thash(ty, tx, i+240) % 24 + 8
        d.rectangle([wx, wy, wx+7, wy+3], fill=hex_to_rgb('#0E1A26'))
    # animated wave highlights
    wp = frame * 0.75
    for i in range(3):
        wy = 6 + i*12 + int(math.sin(wp + tx*0.5 + i*1.2) * 3)
        ww = 12 + thash(tx, ty, i+250) % 16
        wx = 4 + thash(tx, ty, i+260) % 12
        wy = max(0, min(TS-2, wy))
        d.rectangle([wx, wy, wx+ww-1, wy+1], fill=hex_to_rgb('#182A3E'))
    # foam specks
    for i in range(2):
        fx = 8 + thash(tx, ty, i+270) % 24
        fy = 4 + thash(ty, tx, i+280) % 30 + int(math.sin(wp+i)*2)
        fy = max(0, min(TS-1, fy))
        d.rectangle([fx, fy, fx+1, fy], fill=rgba('#8CB4C8', 26))
    return img

def draw_carpet(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#2A1218'))
    d.rectangle([5, 5, TS-6, TS-6], fill=rgba('#C85028', 30))
    d.rectangle([6, 6, TS-7, TS-7], outline=rgba('#C85028', 50))
    d.rectangle([12, 12, TS-13, TS-13], fill=rgba('#C85028', 15))
    return img

def draw_counter(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#1E1410'))
    d.rectangle([0, 0, TS-1, 3], fill=rgba('#FFFFFF', 20))
    d.rectangle([0, 12, TS-1, 12], fill=rgba('#FFFFFF', 8))
    d.rectangle([0, 24, TS-1, 24], fill=rgba('#FFFFFF', 8))
    return img

def draw_vine(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#1E2818'))
    vp = frame * 0.5 + tx*0.5 + ty*0.3
    for i in range(4):
        vx = 5 + i*9 + int(math.sin(vp+i)*2)
        vx = max(0, min(TS-2, vx))
        vy_off = int(math.sin(vp + i*0.7) * 2)
        d.rectangle([vx, 2+vy_off, vx+1, 17+vy_off], fill=hex_to_rgb('#2E3A20'))
        hx = max(0, vx-3)
        d.rectangle([hx, 8+vy_off, hx+7, 9+vy_off], fill=hex_to_rgb('#2E3A20'))
    # leaf clusters
    for i in range(2):
        lx = 8 + i*18 + int(math.sin(vp+i*2))
        lx = max(0, min(TS-4, lx))
        ly = 4 + int(math.sin(vp + i*1.5)*2)
        d.rectangle([lx, ly, lx+3, ly+2], fill=hex_to_rgb('#3A5028'))
    return img

def draw_gate(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#1E1208'))
    # iron bars
    for i in range(4):
        d.rectangle([4+i*9, 0, 7+i*9, TS-1], fill=hex_to_rgb('#382010'))
    # crossbar
    d.rectangle([0, 16, TS-1, 20], fill=hex_to_rgb('#2A1808'))
    # lock indicator
    d.rectangle([17, 17, 22, 19], fill=hex_to_rgb('#B03020'))
    # top spikes
    for i in range(4):
        d.rectangle([5+i*9, 0, 6+i*9, 2], fill=hex_to_rgb('#4A3418'))
    return img


# ── STRUCTURE TILES ──────────────────────────────────────────────────

def draw_rubble(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#1A1818'))
    chunks = [(4,8,8,6),(16,4,10,7),(6,20,7,8),(22,18,9,6),(14,14,6,5)]
    for i, (cx_c,cy_c,cw,ch) in enumerate(chunks):
        shade = int(10 + (thash(tx,ty,i+300)%4)*4)
        d.rectangle([cx_c, cy_c, cx_c+cw-1, cy_c+ch-1], fill=(180,170,160, shade))
        d.rectangle([cx_c, cy_c, cx_c+cw-1, cy_c], fill=rgba('#FFFFFF', 10))
    # dust specks
    for i in range(4):
        dx = thash(tx,ty,i+310) % 36 + 2
        dy = thash(ty,tx,i+320) % 36 + 2
        d.rectangle([dx, dy, dx, dy], fill=rgba('#A0968C', 20))
    return img

def draw_fence(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#1E1D22'))
    # chain-link diamond pattern
    for r in range(5):
        for c in range(5):
            fx = c*8 + (r%2)*4
            fy = r*8
            d.rectangle([fx+2, fy, fx+2, fy+3], fill=rgba('#8C96A0', 46))
            d.rectangle([fx, fy+2, fx+3, fy+2], fill=rgba('#8C96A0', 46))
    # fence posts
    d.rectangle([0, 0, 2, TS-1], fill=hex_to_rgb('#3A3840'))
    d.rectangle([TS-3, 0, TS-1, TS-1], fill=hex_to_rgb('#3A3840'))
    # top rail
    d.rectangle([0, 0, TS-1, 1], fill=hex_to_rgb('#484650'))
    return img

def draw_crate(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#1E1D22'))
    # crate body
    d.rectangle([4, 6, TS-5, TS-3], fill=hex_to_rgb('#2E2418'))
    # plank lines
    for y in [14, 22, 30]:
        d.rectangle([4, y, TS-5, y], fill=hex_to_rgb('#261E12'))
    # highlight top
    d.rectangle([4, 6, TS-5, 7], fill=hex_to_rgb('#3A3020'))
    # cross bracing
    d.rectangle([6, 8, 7, TS-5], fill=hex_to_rgb('#382C1C'))
    d.rectangle([TS-8, 8, TS-7, TS-5], fill=hex_to_rgb('#382C1C'))
    # shadow
    d.rectangle([6, TS-3, TS-7, TS-2], fill=rgba('#000000', 76))
    return img

def draw_sign(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#1E1D22'))
    # post
    d.rectangle([TS//2-2, 14, TS//2+1, TS-1], fill=hex_to_rgb('#3A3430'))
    # sign board
    d.rectangle([6, 4, TS-7, 15], fill=hex_to_rgb('#2A3828'))
    d.rectangle([6, 4, TS-7, 5], fill=hex_to_rgb('#344830'))
    # text lines
    d.rectangle([10, 8, 19, 8], fill=rgba('#C8C4BC', 64))
    d.rectangle([10, 11, 25, 11], fill=rgba('#C8C4BC', 64))
    return img

def draw_roof(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#1C1A20'))
    # drainage lines
    for i in range(3):
        y = 8 + i*12
        d.rectangle([0, y, TS-1, y], fill=rgba('#FFFFFF', 8))
    # slope shading
    d.rectangle([0, TS-8, TS-1, TS-1], fill=rgba('#000000', 20))
    # optional vent cap
    if thash(tx, ty, 400) % 4 == 0:
        d.rectangle([14, 12, 25, 19], fill=hex_to_rgb('#2A2830'))
        d.rectangle([16, 14, 23, 17], fill=hex_to_rgb('#22202A'))
    return img

def draw_scaffold(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#1E1D22'))
    # vertical poles
    d.rectangle([4, 0, 6, TS-1], fill=hex_to_rgb('#484450'))
    d.rectangle([TS-7, 0, TS-5, TS-1], fill=hex_to_rgb('#484450'))
    # horizontal bars
    d.rectangle([4, 6, TS-5, 7], fill=hex_to_rgb('#3E3A46'))
    d.rectangle([4, TS-8, TS-5, TS-7], fill=hex_to_rgb('#3E3A46'))
    # diagonal brace
    for i in range(0, TS, 3):
        bx = 7 + int(i * (TS-14) / TS)
        d.rectangle([bx, i, bx+1, i+1], fill=hex_to_rgb('#3A3640'))
    # plank
    d.rectangle([6, TS-10, TS-7, TS-8], fill=hex_to_rgb('#2E2418'))
    return img

def draw_brick_alt(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#1A1210'))
    bh = 7
    for r in range(6):
        ry = r * bh
        d.rectangle([0, ry+bh-1, TS-1, ry+bh-1], fill=rgba('#8C6446', 15))
        off = 0 if r % 2 == 0 else 12
        d.rectangle([off, ry, off, ry+bh-1], fill=rgba('#8C6446', 10))
        d.rectangle([off+20, ry, off+20, ry+bh-1], fill=rgba('#8C6446', 10))
    # moss/overgrowth
    mx = thash(tx, ty, 410) % 24
    d.rectangle([mx, TS-6, mx+7, TS-3], fill=rgba('#3C6428', 30))
    if thash(tx, ty, 420) % 3 == 0:
        mx2 = thash(tx, ty, 430) % 20 + 4
        d.rectangle([mx2, 2, mx2+5, 4], fill=rgba('#3C6428', 30))
    return img

def draw_window(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#111015'))
    # window frame
    d.rectangle([6, 4, TS-7, TS-7], fill=hex_to_rgb('#2A2530'))
    # glass — faint glow pulse
    glow = int(8 + math.sin(frame * 0.4 + tx*2) * 4)
    d.rectangle([8, 6, TS-9, TS-9], fill=(100, 140, 180, max(0, glow)))
    # mullion cross
    d.rectangle([TS//2-1, 6, TS//2, TS-9], fill=hex_to_rgb('#2A2530'))
    d.rectangle([8, TS//2-2, TS-9, TS//2-1], fill=hex_to_rgb('#2A2530'))
    # sill
    d.rectangle([5, TS-6, TS-6, TS-4], fill=hex_to_rgb('#322E38'))
    return img


# ── INDUSTRIAL TILES ─────────────────────────────────────────────────

def draw_pipe_h(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#1E1D22'))
    # pipe body
    d.rectangle([0, 14, TS-1, 25], fill=hex_to_rgb('#3A3840'))
    # highlight
    d.rectangle([0, 14, TS-1, 15], fill=rgba('#FFFFFF', 15))
    # shadow
    d.rectangle([0, 24, TS-1, 26], fill=rgba('#000000', 50))
    # joint rings
    d.rectangle([8, 12, 11, 27], fill=hex_to_rgb('#4A4850'))
    d.rectangle([TS-12, 12, TS-9, 27], fill=hex_to_rgb('#4A4850'))
    # rust spot
    if thash(tx, ty, 440) % 3 == 0:
        rx = thash(tx, ty, 450) % 20 + 8
        d.rectangle([rx, 16, rx+5, 19], fill=rgba('#A05028', 30))
    return img

def draw_pipe_v(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#1E1D22'))
    d.rectangle([14, 0, 25, TS-1], fill=hex_to_rgb('#3A3840'))
    d.rectangle([14, 0, 15, TS-1], fill=rgba('#FFFFFF', 15))
    d.rectangle([24, 0, 26, TS-1], fill=rgba('#000000', 50))
    d.rectangle([12, 6, 27, 9], fill=hex_to_rgb('#4A4850'))
    d.rectangle([12, TS-10, 27, TS-7], fill=hex_to_rgb('#4A4850'))
    return img

def draw_grate(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#0A0A0E'))
    d.rectangle([3, 3, TS-4, TS-4], fill=hex_to_rgb('#060608'))
    # grate bars
    for i in range(5):
        d.rectangle([3, 4+i*8, TS-4, 5+i*8], fill=hex_to_rgb('#3A3840'))
    for i in range(5):
        d.rectangle([4+i*8, 3, 5+i*8, TS-4], fill=hex_to_rgb('#3A3840'))
    # frame
    d.rectangle([0, 0, TS-1, 2], fill=hex_to_rgb('#484650'))
    d.rectangle([0, TS-3, TS-1, TS-1], fill=hex_to_rgb('#484650'))
    d.rectangle([0, 0, 2, TS-1], fill=hex_to_rgb('#484650'))
    d.rectangle([TS-3, 0, TS-1, TS-1], fill=hex_to_rgb('#484650'))
    return img

def draw_vent(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#1E1D22'))
    # vent housing
    d.rectangle([8, 12, TS-9, TS-3], fill=hex_to_rgb('#2A2830'))
    d.rectangle([10, 14, TS-11, TS-5], fill=hex_to_rgb('#22202A'))
    # slats
    for i in range(4):
        d.rectangle([10, 15+i*5, TS-11, 16+i*5], fill=hex_to_rgb('#343240'))
    # steam puff — frame-dependent
    sp = frame * 1.5
    puff_a = max(0, (math.sin(sp) - 0.3) * 0.5) if math.sin(sp) > 0.3 else 0
    if puff_a > 0:
        a = int(puff_a * 255)
        py = int(4 - math.sin(sp)*4)
        py = max(0, py)
        d.rectangle([14, py, 17, py+2], fill=(180, 190, 200, min(255, a)))
        d.rectangle([12, max(0,py-3), 19, max(0,py-2)], fill=(180, 190, 200, min(255, a//2)))
        d.rectangle([16, max(0,py-5), 19, max(0,py-4)], fill=(180, 190, 200, min(255, a//3)))
    return img

def draw_barrel(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#1E1D22'))
    d.rectangle([8, 6, TS-9, TS-3], fill=hex_to_rgb('#2A2428'))
    # bands
    d.rectangle([7, 10, TS-8, 11], fill=hex_to_rgb('#3E3A40'))
    d.rectangle([7, TS-8, TS-8, TS-7], fill=hex_to_rgb('#3E3A40'))
    # highlight
    d.rectangle([10, 6, 13, TS-3], fill=rgba('#FFFFFF', 13))
    # lid rim
    d.rectangle([8, 4, TS-9, 7], fill=hex_to_rgb('#343038'))
    # shadow
    d.rectangle([10, TS-3, TS-11, TS-2], fill=rgba('#000000', 64))
    return img

def draw_rail(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#1A1918'))
    # crossties
    for i in range(4):
        d.rectangle([4, 2+i*10, TS-5, 5+i*10], fill=hex_to_rgb('#28221A'))
    # rails
    d.rectangle([8, 0, 10, TS-1], fill=hex_to_rgb('#585060'))
    d.rectangle([TS-11, 0, TS-9, TS-1], fill=hex_to_rgb('#585060'))
    # rail highlight
    d.rectangle([8, 0, 8, TS-1], fill=rgba('#FFFFFF', 15))
    d.rectangle([TS-11, 0, TS-11, TS-1], fill=rgba('#FFFFFF', 15))
    return img


# ── TERRAIN TILES ────────────────────────────────────────────────────

def draw_mud(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#1E1810'))
    # wet patches
    for i in range(4):
        mx = thash(tx,ty,i+500) % 26 + 7
        my = thash(ty,tx,i+510) % 26 + 7
        d.rectangle([mx, my, mx+5, my+3], fill=hex_to_rgb('#16120C'))
    # footprint impressions
    if thash(tx,ty,520) % 3 == 0:
        fx = thash(tx,ty,530) % 20 + 6
        fy = thash(ty,tx,540) % 16 + 8
        d.rectangle([fx, fy, fx+2, fy+4], fill=rgba('#000000', 38))
        d.rectangle([fx+6, fy+4, fx+8, fy+8], fill=rgba('#000000', 38))
    d.rectangle([0, TS-1, TS-1, TS-1], fill=rgba('#000000', 26))
    return img

def draw_puddle(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#1E1D22'))
    # puddle shape (ellipse)
    d.ellipse([TS//2-14, TS//2-10, TS//2+14, TS//2+10], fill=hex_to_rgb('#141E28'))
    # shimmer
    pp = frame * 1.0
    a = int(20 + math.sin(pp+tx)*10)
    d.rectangle([10, 16+int(math.sin(pp)*2), 25, 17+int(math.sin(pp)*2)], fill=(100,140,180, max(0,a)))
    d.rectangle([14, 22+int(math.sin(pp+1)), 21, 22+int(math.sin(pp+1))], fill=(100,140,180, max(0,a//2)))
    return img

def draw_bridge(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#12202E'))
    # planks
    for i in range(5):
        d.rectangle([0, i*8+1, TS-1, i*8+6], fill=hex_to_rgb('#2E2418'))
    # gaps
    for i in range(4):
        d.rectangle([0, i*8+7, TS-1, i*8+8], fill=hex_to_rgb('#0E1A26'))
    # grain
    for i in range(5):
        gx = thash(tx,ty,i+550) % 30 + 4
        d.rectangle([gx, i*8+2, gx+11, i*8+2], fill=rgba('#FFFFFF', 8))
    # side rails
    d.rectangle([0, 0, 2, TS-1], fill=hex_to_rgb('#3A3020'))
    d.rectangle([TS-3, 0, TS-1, TS-1], fill=hex_to_rgb('#3A3020'))
    return img

def draw_gravel(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#1C1A18'))
    for i in range(12):
        gx = thash(tx,ty,i+600) % 34 + 2
        gy = thash(ty,tx,i+610) % 34 + 2
        gs = 1 + thash(tx,ty,i+620) % 2
        shade = int(15 + thash(tx,ty,i+630) % 4 * 5)
        d.rectangle([gx, gy, gx+gs-1, gy+gs-1], fill=(160,155,145, shade))
    return img

def draw_cliff(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#161210'))
    # layered strata
    d.rectangle([0, 0, TS-1, 9], fill=hex_to_rgb('#1E1A16'))
    d.rectangle([0, 12, TS-1, 19], fill=hex_to_rgb('#221E18'))
    d.rectangle([0, 22, TS-1, 31], fill=hex_to_rgb('#1A1612'))
    # strata highlights
    for y in [0, 12, 22]:
        d.rectangle([0, y, TS-1, y], fill=rgba('#FFFFFF', 8))
    # cracks
    cx1 = thash(tx,ty,700) % 20 + 8
    d.rectangle([cx1, 4, cx1, 11], fill=rgba('#000000', 50))
    cx2 = thash(tx,ty,710) % 16 + 12
    d.rectangle([cx2, 16, cx2, 21], fill=rgba('#000000', 50))
    return img

def draw_sand(tx=5, ty=5, frame=0):
    img, d = new_tile()
    fill(d, hex_to_rgb('#2A2418'))
    # wind ripples
    sp = frame * 0.25
    for i in range(4):
        ry = 4 + i*9 + int(math.sin(sp + tx*0.3 + i))
        ry = max(0, min(TS-1, ry))
        d.rectangle([2, ry, TS-3, ry], fill=rgba('#FFFFFF', 8))
    # grain dots
    for i in range(5):
        gx = thash(tx,ty,i+720) % 36 + 2
        gy = thash(ty,tx,i+730) % 36 + 2
        d.rectangle([gx, gy, gx, gy], fill=rgba('#C8B48C', 15))
    return img


# ── DISPATCH TABLE ───────────────────────────────────────────────────
DRAW_FNS = {
    'FLOOR': draw_floor, 'WALL': draw_wall, 'DOOR': draw_door,
    'GRASS': draw_grass, 'ROAD': draw_road, 'GARDEN': draw_garden,
    'LAMP': draw_lamp, 'WATER': draw_water, 'CARPET': draw_carpet,
    'COUNTER': draw_counter, 'VINE': draw_vine, 'GATE': draw_gate,
    'RUBBLE': draw_rubble, 'FENCE': draw_fence, 'CRATE': draw_crate,
    'SIGN': draw_sign, 'ROOF': draw_roof, 'SCAFFOLD': draw_scaffold,
    'BRICK_ALT': draw_brick_alt, 'WINDOW': draw_window,
    'PIPE_H': draw_pipe_h, 'PIPE_V': draw_pipe_v, 'GRATE': draw_grate,
    'VENT': draw_vent, 'BARREL': draw_barrel, 'RAIL': draw_rail,
    'MUD': draw_mud, 'PUDDLE': draw_puddle, 'BRIDGE': draw_bridge,
    'GRAVEL': draw_gravel, 'CLIFF': draw_cliff, 'SAND': draw_sand,
}


# ── GENERATE ALL ─────────────────────────────────────────────────────

def generate_all():
    os.makedirs(OUT_DIR, exist_ok=True)
    total = 0

    for name, (tid, cat, desc, animated, frames) in TILE_DEFS.items():
        fn = DRAW_FNS[name]
        if animated and frames > 1:
            for f in range(frames):
                img = fn(tx=5, ty=5, frame=f)
                path = os.path.join(OUT_DIR, f"{name.lower()}_f{f}.png")
                img.save(path)
                total += 1
            print(f"  ✓ {name:<12} ID {tid:>2}  ({frames} frames)  [{cat}]")
        else:
            img = fn(tx=5, ty=5, frame=0)
            path = os.path.join(OUT_DIR, f"{name.lower()}.png")
            img.save(path)
            total += 1
            print(f"  ✓ {name:<12} ID {tid:>2}  (static)       [{cat}]")

    print(f"\nDone — {total} PNGs in {OUT_DIR}/")


def generate_preview_sheet():
    """Generate a single preview image showing all tiles."""
    cols = 8
    rows = math.ceil(len(TILE_DEFS) / cols)
    pad = 4
    label_h = 14
    cell = TS + pad * 2
    cell_h = cell + label_h

    sheet = Image.new('RGBA', (cols * cell, rows * cell_h), (10, 10, 14, 255))
    draw = ImageDraw.Draw(sheet)

    for idx, (name, (tid, cat, desc, animated, frames)) in enumerate(TILE_DEFS.items()):
        col = idx % cols
        row = idx // cols
        x = col * cell + pad
        y = row * cell_h + pad

        fn = DRAW_FNS[name]
        img = fn(tx=5, ty=5, frame=0)
        sheet.paste(img, (x, y), img)

        # label
        lx = col * cell + 2
        ly = row * cell_h + cell
        draw.text((lx, ly), f"{tid}:{name[:7]}", fill=(200, 196, 188, 180))

    path = os.path.join(OUT_DIR, "_preview_sheet.png")
    sheet.save(path)
    print(f"  ✓ Preview sheet: {path}")


# ── MAIN ─────────────────────────────────────────────────────────────

if __name__ == '__main__':
    print("Generating Sovereign Chain tile PNGs...\n")
    generate_all()

    if '--preview' in sys.argv:
        print()
        generate_preview_sheet()
