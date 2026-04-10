#!/usr/bin/env python3
"""
Generate Sovereign Chain overworld character sprite sheets.
Each character: 4×4 grid (4 frames × 4 directions) at 32×48 per cell.
Sheet size: 128×192 per character.

Directions (rows):  0=Down, 1=Left, 2=Right, 3=Up
Frames (columns):   0=Stand, 1=WalkA, 2=Stand, 3=WalkB

Usage:
    python gen_overworld_sprites.py              # all characters
    python gen_overworld_sprites.py --preview    # + contact sheet
"""

import os
import sys
import math
from PIL import Image, ImageDraw

OUT_DIR = "sprites_overworld"
CW, CH = 32, 48       # cell width/height
COLS, ROWS = 4, 4      # frames × directions
SHEET_W = CW * COLS     # 128
SHEET_H = CH * ROWS     # 192

# Direction constants (row order in sheet)
DOWN, LEFT, RIGHT, UP = 0, 1, 2, 3
# Map to prototype dir codes: proto 0=up,1=right,2=down,3=left
DIR_TO_PROTO = {DOWN: 2, LEFT: 3, RIGHT: 1, UP: 0}


# ── HELPERS ──────────────────────────────────────────────────────────

def hex_to_rgb(h):
    h = h.lstrip('#')
    return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))

def rgba(h, a=255):
    return hex_to_rgb(h) + (a,)

def darken(rgb, amt=30):
    return tuple(max(0, c - amt) for c in rgb)

def lighten(rgb, amt=20):
    return tuple(min(255, c + amt) for c in rgb)

def rect(d, x, y, w, h, color):
    """Draw a filled rectangle. Clips to cell bounds."""
    if w <= 0 or h <= 0:
        return
    d.rectangle([x, y, x + w - 1, y + h - 1], fill=color)


# ── BASE CHARACTER SYSTEM ────────────────────────────────────────────
# All coordinates relative to cell top-left (0,0).
# CX=16 is horizontal center of the 32-wide cell.

CX = CW // 2  # 16


def draw_shadow(d, cx=CX, y=43):
    """Ground shadow ellipse."""
    d.ellipse([cx - 10, y - 2, cx + 10, y + 2], fill=(0, 0, 0, 70))


def draw_base_char(d, direction, frame, p):
    """
    Draw a character from params dict `p`.

    Required keys in p:
      hair, skin, coat, pants, shoes  — RGB tuples
      head_w, head_h                  — head dimensions
      body_w, body_h                  — torso dimensions
      leg_w, leg_h                    — per-leg dimensions
      arm_w, arm_h                    — per-arm dimensions
      foot_w, foot_h                  — per-foot dimensions
      hair_style                      — 'short','long','spiky','slick','bald','hood','cap','helmet','hat'

    Optional:
      shoulder_pad    — extra width on shoulders (0)
      coat_ext        — coat extends below body by N px (0)
      collar_h        — high collar height (0)
      eye_color       — RGB for eye accent (None = default dark)
      detail_fn       — callable(d, direction, frame, p, bx, by) for extras
    """
    hair_c  = p['hair']
    skin_c  = p['skin']
    coat_c  = p['coat']
    pants_c = p['pants']
    shoes_c = p['shoes']

    head_w  = p.get('head_w', 12)
    head_h  = p.get('head_h', 11)
    body_w  = p.get('body_w', 16)
    body_h  = p.get('body_h', 10)
    leg_w   = p.get('leg_w', 5)
    leg_h   = p.get('leg_h', 12)
    arm_w   = p.get('arm_w', 4)
    arm_h   = p.get('arm_h', 10)
    foot_w  = p.get('foot_w', 5)
    foot_h  = p.get('foot_h', 4)
    spad    = p.get('shoulder_pad', 0)
    coat_ext = p.get('coat_ext', 0)
    collar_h = p.get('collar_h', 0)
    eye_col  = p.get('eye_color', None)

    # Walk animation offsets
    is_walk = (frame == 1 or frame == 3)
    walk_sign = 1 if frame == 1 else -1
    foot_off = 2 * walk_sign if is_walk else 0
    arm_swing = 2 if is_walk else 0

    # Vertical layout (bottom-up from shadow)
    shadow_y = 43
    foot_bot = shadow_y - 1
    foot_top = foot_bot - foot_h
    leg_bot  = foot_top
    leg_top  = leg_bot - leg_h
    body_bot = leg_top + 2  # slight overlap
    body_top = body_bot - body_h
    head_bot = body_top + 2  # slight overlap
    head_top = head_bot - head_h

    # Horizontal positions
    bx = CX - body_w // 2  # body left edge
    hx = CX - head_w // 2  # head left edge

    # Left/right leg x positions
    leg_gap = body_w - leg_w * 2 - 2
    ll_x = bx + 1  # left leg
    rl_x = bx + body_w - leg_w - 1  # right leg

    # ── SHADOW ──
    draw_shadow(d, CX, shadow_y)

    # ── FEET ──
    if direction in (DOWN, UP):
        rect(d, ll_x, foot_top, foot_w, foot_h, shoes_c)
        rect(d, rl_x, foot_top, foot_w, foot_h, shoes_c)
    elif direction == LEFT:
        rect(d, ll_x - abs(foot_off), foot_top + (1 if is_walk else 0), foot_w, foot_h, shoes_c)
        rect(d, rl_x + abs(foot_off), foot_top, foot_w, foot_h, shoes_c)
    else:  # RIGHT
        rect(d, ll_x + abs(foot_off), foot_top, foot_w, foot_h, shoes_c)
        rect(d, rl_x - abs(foot_off), foot_top + (1 if is_walk else 0), foot_w, foot_h, shoes_c)

    # ── LEGS ──
    rect(d, ll_x, leg_top, leg_w + 1, leg_h, pants_c)
    rect(d, rl_x, leg_top, leg_w + 1, leg_h, pants_c)

    # ── COAT EXTENSION (long coats) ──
    if coat_ext > 0:
        rect(d, bx, body_bot, body_w, coat_ext, coat_c)
        # Coat hem highlight
        rect(d, bx, body_bot + coat_ext - 1, body_w, 1, darken(coat_c, 15))

    # ── ARMS ──
    arm_x_l = bx - arm_w + 1
    arm_x_r = bx + body_w - 1
    arm_top = body_top + 2

    if direction == RIGHT:
        rect(d, arm_x_r + spad, arm_top + arm_swing, arm_w, arm_h, coat_c)
        rect(d, arm_x_l, arm_top, arm_w, arm_h, coat_c)
    elif direction == LEFT:
        rect(d, arm_x_l - spad, arm_top + arm_swing, arm_w, arm_h, coat_c)
        rect(d, arm_x_r, arm_top, arm_w, arm_h, coat_c)
    else:
        rect(d, arm_x_l, arm_top, arm_w, arm_h + 1, coat_c)
        rect(d, arm_x_r + spad, arm_top, arm_w, arm_h + 1, coat_c)

    # ── BODY / COAT ──
    rect(d, bx, body_top, body_w, body_h, coat_c)
    # Shoulder shadow
    rect(d, bx, body_top, body_w, 2, darken(coat_c, 25))
    # Shoulder pads
    if spad > 0:
        rect(d, bx - spad, body_top, spad, 3, coat_c)
        rect(d, bx + body_w, body_top, spad, 3, coat_c)

    # ── HIGH COLLAR ──
    if collar_h > 0:
        rect(d, hx + 1, body_top - collar_h + 1, head_w - 2, collar_h + 1, coat_c)

    # ── HEAD ──
    rect(d, hx, head_top, head_w, head_h, skin_c)

    # ── HAIR ──
    hs = p.get('hair_style', 'short')
    _draw_hair(d, direction, hx, head_top, head_w, head_h, hair_c, skin_c, hs)

    # ── EYES ──
    _draw_eyes(d, direction, hx, head_top, head_w, head_h, eye_col)

    # ── CUSTOM DETAILS ──
    detail_fn = p.get('detail_fn', None)
    if detail_fn:
        detail_fn(d, direction, frame, p, bx, body_top)


def _draw_hair(d, direction, hx, hy, hw, hh, hair_c, skin_c, style):
    """Draw hair based on style."""
    if style == 'short':
        # Standard short hair — top cap + side pieces
        rect(d, hx - 1, hy - 1, hw + 2, 5, hair_c)
        if direction != UP:
            rect(d, hx - 1, hy - 1, 3, hh // 2 + 2, hair_c)
        if direction not in (UP, LEFT):
            rect(d, hx + hw - 2, hy - 1, 3, hh // 2 + 1, hair_c)
        if direction == DOWN:
            # Show face below hair
            rect(d, hx + 1, hy + 4, hw - 2, hh - 4, skin_c)

    elif style == 'long':
        # Shoulder-length hair
        rect(d, hx - 1, hy - 1, hw + 2, 5, hair_c)
        rect(d, hx - 2, hy, 3, hh + 3, hair_c)
        rect(d, hx + hw - 1, hy, 3, hh + 3, hair_c)
        if direction == DOWN:
            rect(d, hx + 1, hy + 4, hw - 2, hh - 4, skin_c)
        if direction == UP:
            rect(d, hx - 1, hy + 2, hw + 2, hh - 1, hair_c)

    elif style == 'spiky':
        # Spiky/messy — jagged top
        rect(d, hx - 1, hy - 1, hw + 2, 4, hair_c)
        # Spikes
        rect(d, hx + 1, hy - 3, 2, 3, hair_c)
        rect(d, hx + 5, hy - 4, 2, 4, hair_c)
        rect(d, hx + 9, hy - 3, 2, 3, hair_c)
        if direction != UP:
            rect(d, hx - 1, hy - 1, 3, hh // 2, hair_c)
        if direction not in (UP, LEFT):
            rect(d, hx + hw - 2, hy - 1, 3, hh // 2, hair_c)
        if direction == DOWN:
            rect(d, hx + 1, hy + 3, hw - 2, hh - 3, skin_c)

    elif style == 'slick':
        # Slicked back — smooth top, no side volume
        rect(d, hx, hy - 1, hw, 4, hair_c)
        if direction == UP:
            rect(d, hx, hy, hw, hh - 2, hair_c)
        elif direction == DOWN:
            rect(d, hx + 1, hy + 3, hw - 2, hh - 3, skin_c)

    elif style == 'bald':
        # Bald — just skin with a slight highlight
        rect(d, hx, hy - 1, hw, 2, lighten(skin_c, 10))

    elif style == 'hood':
        # Hood — covers top and sides of head
        rect(d, hx - 2, hy - 2, hw + 4, hh + 1, hair_c)
        if direction == DOWN:
            # Face opening
            rect(d, hx + 1, hy + 2, hw - 2, hh - 3, skin_c)
        elif direction in (LEFT, RIGHT):
            fx = hx + 2 if direction == RIGHT else hx
            rect(d, fx, hy + 2, hw - 4, hh - 3, skin_c)

    elif style == 'cap':
        # Worker cap / baseball cap
        rect(d, hx - 1, hy - 1, hw + 2, 4, hair_c)
        # Bill
        if direction == DOWN:
            rect(d, hx - 2, hy + 2, hw + 4, 2, hair_c)
            rect(d, hx + 1, hy + 4, hw - 2, hh - 4, skin_c)
        elif direction == UP:
            rect(d, hx, hy - 1, hw, 4, hair_c)
        elif direction == LEFT:
            rect(d, hx - 4, hy + 2, 5, 2, hair_c)
            rect(d, hx, hy + 3, hw - 3, hh - 4, skin_c)
        else:
            rect(d, hx + hw - 1, hy + 2, 5, 2, hair_c)
            rect(d, hx + 3, hy + 3, hw - 3, hh - 4, skin_c)

    elif style == 'helmet':
        # Security/military helmet
        rect(d, hx - 2, hy - 2, hw + 4, 6, hair_c)
        rect(d, hx - 2, hy - 2, hw + 4, hh - 1, hair_c)
        # Visor slit
        if direction == DOWN:
            rect(d, hx, hy + 4, hw, 2, darken(hair_c, 30))
            rect(d, hx + 1, hy + 6, hw - 2, hh - 7, skin_c)
        elif direction in (LEFT, RIGHT):
            rect(d, hx + 1, hy + 4, hw - 2, 2, darken(hair_c, 30))

    elif style == 'hat':
        # Wide-brim hat (merchant/western)
        rect(d, hx - 1, hy - 1, hw + 2, 3, hair_c)
        rect(d, hx - 3, hy + 1, hw + 6, 2, hair_c)  # brim
        if direction == DOWN:
            rect(d, hx + 1, hy + 3, hw - 2, hh - 3, skin_c)
        elif direction == UP:
            rect(d, hx, hy + 2, hw, hh - 3, hair_c)


def _draw_eyes(d, direction, hx, hy, hw, hh, eye_col=None):
    """Draw eyes based on facing direction."""
    eye_y = hy + hh // 2 + 1
    eye_dark = (10, 10, 12, 204)
    shine = (255, 255, 255, 128)

    if direction == DOWN:
        # Two eyes visible
        lx = hx + 2
        rx = hx + hw - 4
        rect(d, lx, eye_y, 2, 3, eye_dark)
        rect(d, rx, eye_y, 2, 3, eye_dark)
        # Eyeshine
        rect(d, lx + 1, eye_y, 1, 1, shine)
        rect(d, rx + 1, eye_y, 1, 1, shine)
    elif direction == LEFT:
        lx = hx + 1
        rect(d, lx, eye_y, 2, 3, eye_dark)
        rect(d, lx, eye_y, 1, 1, shine)
    elif direction == RIGHT:
        rx = hx + hw - 3
        rect(d, rx, eye_y, 2, 3, eye_dark)
        rect(d, rx + 1, eye_y, 1, 1, shine)
    # UP = no eyes visible


# ══════════════════════════════════════════════════════════════════════
# CHARACTER DEFINITIONS
# ══════════════════════════════════════════════════════════════════════

def _detail_player(d, direction, frame, p, bx, by):
    """Player: center coat seam line."""
    rect(d, CX, by + 1, 1, p['body_h'] - 1, lighten(p['coat'], 8))

def _detail_rain_radio(d, direction, frame, p, bx, by):
    """Rain: shoulder radio/earpiece."""
    if direction in (DOWN, RIGHT):
        rect(d, bx + p['body_w'] - 1, by - 1, 2, 3, (80, 90, 80))
    if direction == DOWN:
        # Sporty vest V-neck hint
        rect(d, CX - 1, by + 2, 2, 3, darken(p['coat'], 20))

def _detail_corvin_accent(d, direction, frame, p, bx, by):
    """Corvin: red accent stripe on coat."""
    rect(d, bx, by + p['body_h'] - 2, p['body_w'], 1, (176, 48, 32))

def _detail_oleander_badge(d, direction, frame, p, bx, by):
    """Oleander: warden badge on chest + long coat."""
    if direction == DOWN:
        rect(d, CX - 1, by + 3, 3, 2, (200, 162, 39))  # gold badge
    elif direction in (LEFT, RIGHT):
        bx2 = bx + 2 if direction == RIGHT else bx + p['body_w'] - 5
        rect(d, bx2, by + 3, 2, 2, (200, 162, 39))

def _detail_vale_tie(d, direction, frame, p, bx, by):
    """Vale: necktie detail."""
    if direction == DOWN:
        rect(d, CX, by + 1, 1, 6, (100, 48, 48))  # dark red tie
    elif direction in (LEFT, RIGHT):
        tx = CX + 1 if direction == RIGHT else CX - 1
        rect(d, tx, by + 2, 1, 4, (100, 48, 48))

def _detail_harlan_belt(d, direction, frame, p, bx, by):
    """Harlan: belt + badge."""
    belt_y = by + p['body_h'] - 2
    rect(d, bx + 1, belt_y, p['body_w'] - 2, 2, (60, 50, 40))
    if direction == DOWN:
        rect(d, CX - 1, belt_y, 2, 2, (180, 160, 60))  # buckle

def _detail_erick_collar(d, direction, frame, p, bx, by):
    """Erick: open collar, slight sheen."""
    if direction == DOWN:
        rect(d, CX - 2, by, 1, 3, lighten(p['coat'], 15))
        rect(d, CX + 2, by, 1, 3, lighten(p['coat'], 15))

def _detail_m_cloak(d, direction, frame, p, bx, by):
    """M: cloak hem and mysterious glow hint."""
    # Cloak drape extending lower
    ext = p.get('coat_ext', 0)
    rect(d, bx - 1, by + p['body_h'] + ext - 1, p['body_w'] + 2, 1,
         darken(p['coat'], 10))
    # Subtle teal glow at hem
    rect(d, bx + 2, by + p['body_h'] + ext, p['body_w'] - 4, 1,
         (48, 122, 106, 40))

def _detail_dock_vest(d, direction, frame, p, bx, by):
    """Dock worker: reflective vest stripes."""
    rect(d, bx + 1, by + 3, p['body_w'] - 2, 1, (200, 180, 60, 100))
    rect(d, bx + 1, by + 6, p['body_w'] - 2, 1, (200, 180, 60, 100))

def _detail_merchant_apron(d, direction, frame, p, bx, by):
    """Merchant: apron front."""
    if direction in (DOWN, LEFT, RIGHT):
        ax = bx + 3
        aw = p['body_w'] - 6
        rect(d, ax, by + 4, aw, p['body_h'] - 3, lighten(p['coat'], 25))
        rect(d, ax, by + 4, aw, 1, lighten(p['coat'], 35))

def _detail_syndicate_stripe(d, direction, frame, p, bx, by):
    """Syndicate agent: angular red stripe."""
    rect(d, bx, by + 2, 2, p['body_h'] - 2, (176, 48, 32))
    rect(d, bx + p['body_w'] - 2, by + 2, 2, p['body_h'] - 2, (176, 48, 32))

def _detail_researcher_coat(d, direction, frame, p, bx, by):
    """Researcher: lab coat pockets + glasses."""
    # Pockets
    if direction == DOWN:
        rect(d, bx + 2, by + 5, 3, 3, darken(p['coat'], 12))
        rect(d, bx + p['body_w'] - 5, by + 5, 3, 3, darken(p['coat'], 12))
    # Glasses are drawn via eye_color already, but add frame hint
    head_top = by - p['head_h'] + 1
    eye_y = head_top + p['head_h'] // 2 + 1
    if direction == DOWN:
        hx = CX - p['head_w'] // 2
        rect(d, hx + 1, eye_y - 1, p['head_w'] - 2, 1, (80, 80, 90, 100))


# ── CHARACTER ROSTER ─────────────────────────────────────────────────

CHARACTERS = {
    'player': {
        'hair': hex_to_rgb('#181830'), 'skin': hex_to_rgb('#C08060'),
        'coat': hex_to_rgb('#283448'), 'pants': hex_to_rgb('#18202E'),
        'shoes': hex_to_rgb('#0E0E14'),
        'hair_style': 'short',
        'head_w': 12, 'head_h': 11, 'body_w': 16, 'body_h': 10,
        'leg_w': 5, 'leg_h': 12, 'arm_w': 4, 'arm_h': 10,
        'foot_w': 5, 'foot_h': 4,
        'detail_fn': _detail_player,
    },

    'rain': {
        'hair': hex_to_rgb('#1A3028'), 'skin': hex_to_rgb('#B08858'),
        'coat': hex_to_rgb('#2A4038'), 'pants': hex_to_rgb('#1A1E18'),
        'shoes': hex_to_rgb('#141410'),
        'hair_style': 'long',
        'head_w': 12, 'head_h': 11, 'body_w': 16, 'body_h': 10,
        'leg_w': 5, 'leg_h': 13, 'arm_w': 4, 'arm_h': 10,
        'foot_w': 5, 'foot_h': 4,
        'coat_ext': 3,
        'detail_fn': _detail_rain_radio,
    },

    'corvin': {
        'hair': hex_to_rgb('#2A1018'), 'skin': hex_to_rgb('#C89068'),
        'coat': hex_to_rgb('#1E1420'), 'pants': hex_to_rgb('#141018'),
        'shoes': hex_to_rgb('#100C10'),
        'hair_style': 'spiky',
        'head_w': 13, 'head_h': 11, 'body_w': 17, 'body_h': 11,
        'leg_w': 5, 'leg_h': 12, 'arm_w': 4, 'arm_h': 11,
        'foot_w': 6, 'foot_h': 4,
        'collar_h': 2,
        'detail_fn': _detail_corvin_accent,
    },

    'oleander': {
        'hair': hex_to_rgb('#303830'), 'skin': hex_to_rgb('#A07850'),
        'coat': hex_to_rgb('#1E2818'), 'pants': hex_to_rgb('#141810'),
        'shoes': hex_to_rgb('#0C0E0A'),
        'hair_style': 'short',
        'head_w': 13, 'head_h': 11, 'body_w': 18, 'body_h': 11,
        'leg_w': 6, 'leg_h': 11, 'arm_w': 5, 'arm_h': 11,
        'foot_w': 6, 'foot_h': 4,
        'shoulder_pad': 2, 'coat_ext': 5,
        'detail_fn': _detail_oleander_badge,
    },

    'vale': {
        'hair': hex_to_rgb('#181418'), 'skin': hex_to_rgb('#C8A078'),
        'coat': hex_to_rgb('#1A1A28'), 'pants': hex_to_rgb('#141420'),
        'shoes': hex_to_rgb('#0E0C14'),
        'hair_style': 'slick',
        'head_w': 11, 'head_h': 12, 'body_w': 14, 'body_h': 10,
        'leg_w': 5, 'leg_h': 14, 'arm_w': 3, 'arm_h': 10,
        'foot_w': 4, 'foot_h': 4,
        'collar_h': 4,
        'detail_fn': _detail_vale_tie,
    },

    'harlan': {
        'hair': hex_to_rgb('#28201C'), 'skin': hex_to_rgb('#A87850'),
        'coat': hex_to_rgb('#282018'), 'pants': hex_to_rgb('#1A1810'),
        'shoes': hex_to_rgb('#100E08'),
        'hair_style': 'short',
        'head_w': 13, 'head_h': 10, 'body_w': 22, 'body_h': 12,
        'leg_w': 6, 'leg_h': 10, 'arm_w': 5, 'arm_h': 11,
        'foot_w': 6, 'foot_h': 4,
        'shoulder_pad': 3,
        'detail_fn': _detail_harlan_belt,
    },

    'erick': {
        'hair': hex_to_rgb('#201810'), 'skin': hex_to_rgb('#C89870'),
        'coat': hex_to_rgb('#2A2218'), 'pants': hex_to_rgb('#1E1A14'),
        'shoes': hex_to_rgb('#141008'),
        'hair_style': 'slick',
        'head_w': 12, 'head_h': 11, 'body_w': 15, 'body_h': 10,
        'leg_w': 5, 'leg_h': 12, 'arm_w': 4, 'arm_h': 10,
        'foot_w': 5, 'foot_h': 4,
        'detail_fn': _detail_erick_collar,
    },

    'margaux': {
        'hair': hex_to_rgb('#2A3830'), 'skin': hex_to_rgb('#B89068'),
        'coat': hex_to_rgb('#1E2A28'), 'pants': hex_to_rgb('#141C1A'),
        'shoes': hex_to_rgb('#0E1210'),
        'hair_style': 'hood',
        'head_w': 12, 'head_h': 11, 'body_w': 16, 'body_h': 10,
        'leg_w': 4, 'leg_h': 11, 'arm_w': 4, 'arm_h': 10,
        'foot_w': 4, 'foot_h': 3,
        'coat_ext': 4,
        'detail_fn': _detail_m_cloak,
    },

    'renata': {
        'hair': hex_to_rgb('#2A3830'), 'skin': hex_to_rgb('#B89068'),
        'coat': hex_to_rgb('#1E2A28'), 'pants': hex_to_rgb('#141C1A'),
        'shoes': hex_to_rgb('#0E1210'),
        'hair_style': 'slick',
        'head_w': 11, 'head_h': 10, 'body_w': 14, 'body_h': 11,
        'leg_w': 4, 'leg_h': 12, 'arm_w': 3, 'arm_h': 11,
        'foot_w': 4, 'foot_h': 3,
        'collar_h': 2,
        'shoulder_pad': 1,
        'detail_fn': None,
    },

    'dock_worker': {
        'hair': hex_to_rgb('#484030'), 'skin': hex_to_rgb('#A07048'),
        'coat': hex_to_rgb('#3A3020'), 'pants': hex_to_rgb('#222018'),
        'shoes': hex_to_rgb('#181410'),
        'hair_style': 'cap',
        'head_w': 13, 'head_h': 10, 'body_w': 19, 'body_h': 10,
        'leg_w': 6, 'leg_h': 11, 'arm_w': 5, 'arm_h': 10,
        'foot_w': 6, 'foot_h': 5,
        'shoulder_pad': 1,
        'detail_fn': _detail_dock_vest,
    },

    'merchant': {
        'hair': hex_to_rgb('#3A2818'), 'skin': hex_to_rgb('#C8A070'),
        'coat': hex_to_rgb('#2E2820'), 'pants': hex_to_rgb('#1E1A14'),
        'shoes': hex_to_rgb('#141008'),
        'hair_style': 'hat',
        'head_w': 12, 'head_h': 10, 'body_w': 18, 'body_h': 11,
        'leg_w': 5, 'leg_h': 10, 'arm_w': 4, 'arm_h': 10,
        'foot_w': 5, 'foot_h': 4,
        'detail_fn': _detail_merchant_apron,
    },

    'citizen': {
        'hair': hex_to_rgb('#302820'), 'skin': hex_to_rgb('#B87858'),
        'coat': hex_to_rgb('#3A3028'), 'pants': hex_to_rgb('#181410'),
        'shoes': hex_to_rgb('#0E0A0A'),
        'hair_style': 'short',
        'head_w': 12, 'head_h': 11, 'body_w': 15, 'body_h': 9,
        'leg_w': 5, 'leg_h': 12, 'arm_w': 4, 'arm_h': 9,
        'foot_w': 5, 'foot_h': 4,
        'detail_fn': None,
    },

    'syndicate_agent': {
        'hair': hex_to_rgb('#1A1010'), 'skin': hex_to_rgb('#B87858'),
        'coat': hex_to_rgb('#201014'), 'pants': hex_to_rgb('#140C0C'),
        'shoes': hex_to_rgb('#0C0808'),
        'hair_style': 'short',
        'head_w': 12, 'head_h': 11, 'body_w': 16, 'body_h': 10,
        'leg_w': 5, 'leg_h': 12, 'arm_w': 4, 'arm_h': 10,
        'foot_w': 5, 'foot_h': 4,
        'collar_h': 2,
        'detail_fn': _detail_syndicate_stripe,
    },

    'researcher': {
        'hair': hex_to_rgb('#282830'), 'skin': hex_to_rgb('#C8A880'),
        'coat': hex_to_rgb('#C8C0B0'), 'pants': hex_to_rgb('#242428'),
        'shoes': hex_to_rgb('#141418'),
        'hair_style': 'short',
        'head_w': 12, 'head_h': 11, 'body_w': 16, 'body_h': 10,
        'leg_w': 5, 'leg_h': 12, 'arm_w': 4, 'arm_h': 10,
        'foot_w': 5, 'foot_h': 4,
        'coat_ext': 4,
        'eye_color': (80, 80, 100),
        'detail_fn': _detail_researcher_coat,
    },
}


# ══════════════════════════════════════════════════════════════════════
# SHEET GENERATION
# ══════════════════════════════════════════════════════════════════════

def generate_sheet(name, params):
    """Generate a 128×192 spritesheet for one character."""
    sheet = Image.new('RGBA', (SHEET_W, SHEET_H), (0, 0, 0, 0))

    directions = [DOWN, LEFT, RIGHT, UP]
    frames = [0, 1, 0, 3]  # stand, walkA, stand, walkB

    for row, direction in enumerate(directions):
        for col, frame in enumerate(frames):
            # Create cell
            cell = Image.new('RGBA', (CW, CH), (0, 0, 0, 0))
            cd = ImageDraw.Draw(cell)

            draw_base_char(cd, direction, frame, params)

            # Paste into sheet
            sheet.paste(cell, (col * CW, row * CH), cell)

    path = os.path.join(OUT_DIR, f"{name}.png")
    sheet.save(path)
    return path


def generate_preview():
    """Generate a contact sheet showing all characters facing down (frame 0)."""
    n = len(CHARACTERS)
    cols = min(n, 7)
    rows = math.ceil(n / cols)
    pad = 4
    label_h = 12
    pw = cols * (CW + pad) + pad
    ph = rows * (CH + pad + label_h) + pad

    preview = Image.new('RGBA', (pw, ph), (10, 10, 14, 255))
    pd = ImageDraw.Draw(preview)

    for idx, (name, params) in enumerate(CHARACTERS.items()):
        col = idx % cols
        row = idx // cols
        x = pad + col * (CW + pad)
        y = pad + row * (CH + pad + label_h)

        # Draw character facing down, standing
        cell = Image.new('RGBA', (CW, CH), (0, 0, 0, 0))
        cd = ImageDraw.Draw(cell)
        draw_base_char(cd, DOWN, 0, params)
        preview.paste(cell, (x, y), cell)

        # Label
        pd.text((x, y + CH + 1), name[:10].upper(), fill=(200, 196, 188, 180))

    path = os.path.join(OUT_DIR, "_preview.png")
    preview.save(path)
    print(f"  + Preview: {path}")


# ── MAIN ─────────────────────────────────────────────────────────────

def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    print("Generating Sovereign Chain overworld sprites...\n")

    for name, params in CHARACTERS.items():
        path = generate_sheet(name, params)
        # Count unique features
        features = []
        if params.get('shoulder_pad', 0) > 0: features.append('broad')
        if params.get('coat_ext', 0) > 0: features.append('long-coat')
        if params.get('collar_h', 0) > 0: features.append('collar')
        if params.get('detail_fn'): features.append('details')
        feat_str = ', '.join(features) if features else 'base'
        print(f"  + {name:<20} {params['hair_style']:<8} [{feat_str}]")

    print(f"\nDone — {len(CHARACTERS)} sheets ({SHEET_W}×{SHEET_H} each) in {OUT_DIR}/")

    if '--preview' in sys.argv:
        print()
        generate_preview()


if __name__ == '__main__':
    main()
