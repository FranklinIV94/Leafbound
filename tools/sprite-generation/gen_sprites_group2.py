#!/usr/bin/env python3
"""Generate Group 2 placeholder replacement vestigen SVGs."""
import os

OUT_FRONT = "sprites/front"
OUT_BACK  = "sprites/back"
VB = 128

TYPE_COLORS = {
    'VERDANT':'#3A8C28','VOLT':'#D4C030','VENOM':'#8B3A9C','DEEP':'#2848A0',
    'SHROUD':'#483868','EMBER':'#C84E28','IRON':'#8A8A9A','FRACTURE':'#B03050',
    'GLACIAL':'#70C0D8','FERAL':'#9A6830','PSYCHE':'#D070A0','CRAWL':'#6A7A40',
    'HOLLOW':'#404048','TIDE':'#3078C0','STONE':'#7A6A50','GALE':'#90B8D0',
}

def svg_wrap(inner, vb=VB):
    return f'''<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {vb} {vb}" width="{vb}" height="{vb}">
  <defs>
    <filter id="glow">
      <feGaussianBlur stdDeviation="2.5" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="softglow">
      <feGaussianBlur stdDeviation="4" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <rect width="{vb}" height="{vb}" fill="none"/>
{inner}
</svg>'''

def write_svg(name, facing, content):
    d = OUT_FRONT if facing == 'front' else OUT_BACK
    path = os.path.join(d, f"{name}.svg")
    with open(path, 'w') as f:
        f.write(svg_wrap(content))
    print(f"  ✓ {facing}/{name}.svg")

# ─────────────────────────────────────────────────────────
# 1. COILVAULT — IRON vault-serpent (replaces dragonair)
#    Overlapping lock-plate scales, broad coin-flat head
# ─────────────────────────────────────────────────────────
def coilvault():
    tc = TYPE_COLORS['IRON']
    front = f'''
  <!-- serpentine body: coiled upright, armored plates -->
  <path d="M64,34 Q82,40 86,58 Q88,76 80,92 Q72,104 64,108 Q56,104 48,92 Q40,76 42,58 Q46,40 64,34"
        fill="#3A3A44"/>
  <path d="M64,38 Q78,44 82,58 Q84,74 76,88 Q70,100 64,104 Q58,100 52,88 Q44,74 46,58 Q50,44 64,38"
        fill="#46464E"/>
  <!-- overlapping lock-plate scales -->
  <path d="M48,50 Q56,46 64,50 Q72,46 80,50" stroke="#2E2E38" stroke-width="2" fill="none"/>
  <path d="M46,62 Q54,58 64,62 Q74,58 82,62" stroke="#2E2E38" stroke-width="2" fill="none"/>
  <path d="M48,74 Q56,70 64,74 Q72,70 80,74" stroke="#2E2E38" stroke-width="2" fill="none"/>
  <path d="M50,86 Q58,82 64,86 Q70,82 78,86" stroke="#2E2E38" stroke-width="2" fill="none"/>
  <!-- keyhole emblems on scales -->
  <circle cx="56" cy="56" r="3" fill="none" stroke="{tc}" stroke-width="1" opacity="0.4"/>
  <rect x="55" y="56" width="2" height="4" rx="0.5" fill="{tc}" opacity="0.4"/>
  <circle cx="72" cy="68" r="3" fill="none" stroke="{tc}" stroke-width="1" opacity="0.4"/>
  <rect x="71" y="68" width="2" height="4" rx="0.5" fill="{tc}" opacity="0.4"/>
  <!-- broad coin-flat head -->
  <ellipse cx="64" cy="30" rx="22" ry="12" fill="#4E4E58"/>
  <ellipse cx="64" cy="28" rx="18" ry="9" fill="#565660"/>
  <!-- head plate lines -->
  <line x1="48" y1="28" x2="80" y2="28" stroke="#3A3A44" stroke-width="1.5"/>
  <line x1="64" y1="20" x2="64" y2="38" stroke="#3A3A44" stroke-width="1"/>
  <!-- coin embossing on forehead -->
  <circle cx="64" cy="26" r="5" fill="none" stroke="{tc}" stroke-width="1.5" opacity="0.5"/>
  <circle cx="64" cy="26" r="2" fill="{tc}" opacity="0.3"/>
  <!-- eyes: metallic, slit pupils -->
  <ellipse cx="54" cy="28" rx="4" ry="3" fill="#1A1A24"/>
  <ellipse cx="74" cy="28" rx="4" ry="3" fill="#1A1A24"/>
  <ellipse cx="54" cy="28" rx="1.5" ry="3" fill="{tc}" opacity="0.7"/>
  <ellipse cx="74" cy="28" rx="1.5" ry="3" fill="{tc}" opacity="0.7"/>
  <!-- tail coil visible at base -->
  <path d="M56,104 Q48,110 44,106 Q40,100 46,96" stroke="#3A3A44" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M72,104 Q80,110 84,106 Q88,100 82,96" stroke="#3A3A44" stroke-width="6" fill="none" stroke-linecap="round"/>
  <!-- rivet details -->
  <circle cx="48" cy="44" r="1.5" fill="#5A5A64"/>
  <circle cx="80" cy="44" r="1.5" fill="#5A5A64"/>
  <circle cx="46" cy="68" r="1.5" fill="#5A5A64"/>
  <circle cx="82" cy="68" r="1.5" fill="#5A5A64"/>
  '''
    back = f'''
  <!-- serpentine body rear -->
  <path d="M64,36 Q80,42 84,58 Q86,74 78,90 Q70,102 64,106 Q58,102 50,90 Q42,74 44,58 Q48,42 64,36"
        fill="#3A3A44"/>
  <path d="M64,40 Q76,46 80,58 Q82,72 74,86 Q68,98 64,102 Q60,98 54,86 Q46,72 48,58 Q52,46 64,40"
        fill="#424248"/>
  <!-- plate scales rear -->
  <path d="M50,52 Q57,48 64,52 Q71,48 78,52" stroke="#2E2E38" stroke-width="2" fill="none"/>
  <path d="M48,64 Q56,60 64,64 Q72,60 80,64" stroke="#2E2E38" stroke-width="2" fill="none"/>
  <path d="M50,76 Q57,72 64,76 Q71,72 78,76" stroke="#2E2E38" stroke-width="2" fill="none"/>
  <!-- spine hinge line -->
  <line x1="64" y1="36" x2="64" y2="100" stroke="{tc}" stroke-width="2" opacity="0.2"/>
  <!-- back of head -->
  <ellipse cx="64" cy="32" rx="20" ry="10" fill="#4E4E58"/>
  <!-- rear rivets -->
  <circle cx="50" cy="46" r="1.5" fill="#5A5A64"/>
  <circle cx="78" cy="46" r="1.5" fill="#5A5A64"/>
  <circle cx="48" cy="70" r="1.5" fill="#5A5A64"/>
  <circle cx="80" cy="70" r="1.5" fill="#5A5A64"/>
  <!-- tail coils rear -->
  <path d="M58,102 Q50,108 46,104 Q42,98 48,94" stroke="#3A3A44" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M70,102 Q78,108 82,104 Q86,98 80,94" stroke="#3A3A44" stroke-width="6" fill="none" stroke-linecap="round"/>
  '''
    write_svg('coilvault', 'front', front)
    write_svg('coilvault', 'back', back)

# ─────────────────────────────────────────────────────────
# 2. CLIFFGORATH — STONE massive seismic ram-beast (replaces rhydon)
#    Basalt spiral horns, bedrock-breaking hooves
# ─────────────────────────────────────────────────────────
def cliffgorath():
    tc = TYPE_COLORS['STONE']
    front = f'''
  <!-- massive quadruped body -->
  <ellipse cx="64" cy="76" rx="44" ry="28" fill="#3A3228"/>
  <ellipse cx="64" cy="72" rx="40" ry="26" fill="#4A4036"/>
  <!-- rock strata texture -->
  <path d="M28,68 Q46,64 64,68 Q82,64 100,68" stroke="#342E24" stroke-width="1.5" fill="none" opacity="0.6"/>
  <path d="M30,78 Q48,74 64,78 Q80,74 98,78" stroke="#342E24" stroke-width="1.5" fill="none" opacity="0.5"/>
  <!-- thick pillar legs: bedrock hooves -->
  <rect x="26" y="92" width="16" height="24" rx="4" fill="#3A3228"/>
  <rect x="86" y="92" width="16" height="24" rx="4" fill="#3A3228"/>
  <rect x="44" y="94" width="12" height="22" rx="3" fill="#362E24"/>
  <rect x="72" y="94" width="12" height="22" rx="3" fill="#362E24"/>
  <!-- hooves: dark, flat -->
  <rect x="26" y="112" width="16" height="4" rx="1" fill="#1E1A14"/>
  <rect x="86" y="112" width="16" height="4" rx="1" fill="#1E1A14"/>
  <rect x="44" y="112" width="12" height="4" rx="1" fill="#1E1A14"/>
  <rect x="72" y="112" width="12" height="4" rx="1" fill="#1E1A14"/>
  <!-- head: heavy, armored brow -->
  <path d="M40,52 Q48,36 64,30 Q80,36 88,52 L82,60 L46,60 Z" fill="#4A4036"/>
  <path d="M44,50 Q52,38 64,34 Q76,38 84,50" fill="#524838"/>
  <!-- armored brow ridge -->
  <rect x="42" y="48" width="44" height="6" rx="2" fill="#5A5044"/>
  <!-- basalt spiral horns -->
  <path d="M42,48 Q34,38 28,28 Q24,22 20,26 Q22,32 28,36" stroke="#5A5044" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M86,48 Q94,38 100,28 Q104,22 108,26 Q106,32 100,36" stroke="#5A5044" stroke-width="5" fill="none" stroke-linecap="round"/>
  <!-- horn spiral grooves -->
  <path d="M38,44 Q32,36 28,30" stroke="#342E24" stroke-width="1" fill="none" opacity="0.5"/>
  <path d="M90,44 Q96,36 100,30" stroke="#342E24" stroke-width="1" fill="none" opacity="0.5"/>
  <!-- eyes: deep-set, amber -->
  <circle cx="52" cy="46" r="4" fill="#1A1610"/>
  <circle cx="76" cy="46" r="4" fill="#1A1610"/>
  <circle cx="53" cy="45" r="2" fill="#C0A040"/>
  <circle cx="77" cy="45" r="2" fill="#C0A040"/>
  <!-- nose: flat, wide -->
  <ellipse cx="64" cy="56" rx="6" ry="3" fill="#342E24"/>
  <!-- ground cracks beneath -->
  <path d="M30,118 L36,122 L28,126" stroke="{tc}" stroke-width="1" fill="none" opacity="0.3"/>
  <path d="M96,118 L90,122 L98,126" stroke="{tc}" stroke-width="1" fill="none" opacity="0.3"/>
  '''
    back = f'''
  <!-- massive body rear -->
  <ellipse cx="64" cy="76" rx="44" ry="28" fill="#3A3228"/>
  <ellipse cx="64" cy="72" rx="40" ry="26" fill="#464036"/>
  <!-- strata rear -->
  <path d="M30,68 Q48,64 64,68 Q80,64 98,68" stroke="#342E24" stroke-width="1.5" fill="none" opacity="0.5"/>
  <path d="M32,78 Q50,74 64,78 Q78,74 96,78" stroke="#342E24" stroke-width="1.2" fill="none" opacity="0.4"/>
  <!-- spine ridge: raised stone plates -->
  <ellipse cx="52" cy="60" rx="5" ry="3" fill="#5A5044"/>
  <ellipse cx="64" cy="58" rx="6" ry="4" fill="#5A5044"/>
  <ellipse cx="76" cy="60" rx="5" ry="3" fill="#5A5044"/>
  <!-- back of head -->
  <path d="M44,52 Q52,38 64,32 Q76,38 84,52" fill="#4A4036"/>
  <!-- horns from rear -->
  <path d="M44,48 Q36,38 30,30 Q26,24 22,28" stroke="#5A5044" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M84,48 Q92,38 98,30 Q102,24 106,28" stroke="#5A5044" stroke-width="5" fill="none" stroke-linecap="round"/>
  <!-- tail: short, rocky stub -->
  <path d="M64,54 Q60,48 56,46" stroke="#4A4036" stroke-width="6" fill="none" stroke-linecap="round"/>
  <!-- legs rear -->
  <rect x="28" y="92" width="14" height="22" rx="4" fill="#3A3228"/>
  <rect x="86" y="92" width="14" height="22" rx="4" fill="#3A3228"/>
  <!-- hooves rear -->
  <rect x="28" y="110" width="14" height="4" rx="1" fill="#1E1A14"/>
  <rect x="86" y="110" width="14" height="4" rx="1" fill="#1E1A14"/>
  '''
    write_svg('cliffgorath', 'front', front)
    write_svg('cliffgorath', 'back', back)

# ─────────────────────────────────────────────────────────
# 3. COGMIND — PSYCHE tall psychic thinker (replaces alakazam)
#    Translucent skull, visible lattice of thought-arcs
# ─────────────────────────────────────────────────────────
def cogmind():
    tc = TYPE_COLORS['PSYCHE']
    front = f'''
  <!-- tall slender body -->
  <path d="M64,42 Q76,46 80,62 Q82,78 76,98 L52,98 Q46,78 48,62 Q52,46 64,42"
        fill="#2A1830"/>
  <path d="M64,46 Q74,50 76,62 Q78,76 74,94 L54,94 Q50,76 52,62 Q56,50 64,46"
        fill="#321E38"/>
  <!-- long thin arms -->
  <path d="M52,58 L36,52 L28,58 L22,52" stroke="#2A1830" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <path d="M76,58 L92,52 L100,58 L106,52" stroke="#2A1830" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <!-- fingertip thought sparks -->
  <circle cx="22" cy="52" r="2.5" fill="{tc}" filter="url(#glow)" opacity="0.6"/>
  <circle cx="106" cy="52" r="2.5" fill="{tc}" filter="url(#glow)" opacity="0.6"/>
  <!-- thin legs -->
  <rect x="54" y="94" width="6" height="20" rx="1" fill="#2A1830"/>
  <rect x="68" y="94" width="6" height="20" rx="1" fill="#2A1830"/>
  <!-- translucent skull: large, domed -->
  <ellipse cx="64" cy="28" rx="22" ry="18" fill="#3A2842" opacity="0.7"/>
  <ellipse cx="64" cy="26" rx="18" ry="15" fill="#4A3454" opacity="0.5"/>
  <!-- visible thought-arc lattice inside skull -->
  <path d="M50,22 Q56,18 62,24 Q68,18 74,22" stroke="{tc}" stroke-width="1" fill="none" filter="url(#glow)" opacity="0.6"/>
  <path d="M52,28 Q58,32 64,26 Q70,32 76,28" stroke="{tc}" stroke-width="0.8" fill="none" filter="url(#glow)" opacity="0.5"/>
  <path d="M54,18 Q60,14 64,20 Q68,14 74,18" stroke="{tc}" stroke-width="0.7" fill="none" filter="url(#glow)" opacity="0.4"/>
  <!-- thought nodes -->
  <circle cx="54" cy="20" r="1.5" fill="{tc}" filter="url(#glow)" opacity="0.5"/>
  <circle cx="74" cy="20" r="1.5" fill="{tc}" filter="url(#glow)" opacity="0.5"/>
  <circle cx="64" cy="16" r="1.5" fill="{tc}" filter="url(#glow)" opacity="0.4"/>
  <circle cx="58" cy="28" r="1" fill="{tc}" filter="url(#glow)" opacity="0.4"/>
  <circle cx="70" cy="28" r="1" fill="{tc}" filter="url(#glow)" opacity="0.4"/>
  <!-- eyes: large, psychic glow -->
  <ellipse cx="56" cy="30" rx="5" ry="4" fill="#1A0C20"/>
  <ellipse cx="72" cy="30" rx="5" ry="4" fill="#1A0C20"/>
  <ellipse cx="56" cy="30" rx="3" ry="2.5" fill="{tc}" filter="url(#softglow)" opacity="0.8"/>
  <ellipse cx="72" cy="30" rx="3" ry="2.5" fill="{tc}" filter="url(#softglow)" opacity="0.8"/>
  <circle cx="56" cy="30" r="1" fill="#FFD0F0"/>
  <circle cx="72" cy="30" r="1" fill="#FFD0F0"/>
  <!-- ambient thought particles -->
  <circle cx="36" cy="18" r="1.5" fill="{tc}" opacity="0.25"/>
  <circle cx="92" cy="20" r="1" fill="{tc}" opacity="0.2"/>
  <circle cx="40" cy="36" r="1" fill="{tc}" opacity="0.2"/>
  <circle cx="88" cy="34" r="1.2" fill="{tc}" opacity="0.2"/>
  '''
    back = f'''
  <!-- body rear -->
  <path d="M64,44 Q74,48 78,62 Q80,76 74,96 L54,96 Q48,76 50,62 Q54,48 64,44"
        fill="#2A1830"/>
  <path d="M64,48 Q72,52 74,62 Q76,74 72,92 L56,92 Q52,74 54,62 Q58,52 64,48"
        fill="#301C36"/>
  <!-- skull rear: thought lattice visible through -->
  <ellipse cx="64" cy="28" rx="22" ry="18" fill="#3A2842" opacity="0.65"/>
  <ellipse cx="64" cy="26" rx="18" ry="15" fill="#442E4E" opacity="0.4"/>
  <!-- rear thought arcs -->
  <path d="M50,24 Q57,20 64,24 Q71,20 78,24" stroke="{tc}" stroke-width="1" fill="none" filter="url(#glow)" opacity="0.5"/>
  <path d="M52,18 Q58,14 64,18 Q70,14 76,18" stroke="{tc}" stroke-width="0.8" fill="none" filter="url(#glow)" opacity="0.4"/>
  <!-- spine psyche line -->
  <line x1="64" y1="40" x2="64" y2="92" stroke="{tc}" stroke-width="2" opacity="0.2"/>
  <!-- arms rear -->
  <path d="M54,56 L38,50 L30,56" stroke="#2A1830" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <path d="M74,56 L90,50 L98,56" stroke="#2A1830" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <!-- legs rear -->
  <rect x="56" y="92" width="5" height="18" rx="1" fill="#2A1830"/>
  <rect x="67" y="92" width="5" height="18" rx="1" fill="#2A1830"/>
  '''
    write_svg('cogmind', 'front', front)
    write_svg('cogmind', 'back', back)

# ─────────────────────────────────────────────────────────
# 4. GLIMSPECT — SHROUD ornate haunted streetlamp spirit (replaces gengar)
#    Cracked lantern glass, shadow-warping light
# ─────────────────────────────────────────────────────────
def glimspect():
    tc = TYPE_COLORS['SHROUD']
    front = f'''
  <!-- lantern body: ornate streetlamp form -->
  <rect x="56" y="58" width="16" height="48" rx="2" fill="#1A1420"/>
  <rect x="58" y="62" width="12" height="40" rx="1" fill="#221A2A"/>
  <!-- ornate base -->
  <path d="M48,106 Q56,102 64,106 Q72,102 80,106 L80,112 L48,112 Z" fill="#1A1420"/>
  <rect x="50" y="108" width="28" height="4" rx="1" fill="#161020"/>
  <!-- lantern head: cracked glass housing -->
  <path d="M44,32 Q44,16 64,12 Q84,16 84,32 L84,58 L44,58 Z" fill="#1E1628"/>
  <!-- glass panels -->
  <rect x="48" y="18" width="14" height="36" rx="1" fill="#2A2036" opacity="0.6"/>
  <rect x="66" y="18" width="14" height="36" rx="1" fill="#2A2036" opacity="0.6"/>
  <!-- cracks in glass -->
  <path d="M52,22 L56,30 L54,38 L58,46" stroke="#3A3048" stroke-width="1" fill="none" opacity="0.6"/>
  <path d="M76,24 L72,34 L74,42" stroke="#3A3048" stroke-width="1" fill="none" opacity="0.6"/>
  <!-- inner glow: the ghost light -->
  <ellipse cx="64" cy="36" rx="12" ry="14" fill="{tc}" filter="url(#softglow)" opacity="0.3"/>
  <ellipse cx="64" cy="36" rx="6" ry="8" fill="#8068A0" filter="url(#softglow)" opacity="0.4"/>
  <!-- ghost face within the glow -->
  <ellipse cx="58" cy="32" rx="4" ry="3" fill="#C0A8E0" filter="url(#glow)" opacity="0.7"/>
  <ellipse cx="70" cy="32" rx="4" ry="3" fill="#C0A8E0" filter="url(#glow)" opacity="0.7"/>
  <circle cx="58" cy="32" r="1.5" fill="#1A1420"/>
  <circle cx="70" cy="32" r="1.5" fill="#1A1420"/>
  <!-- grin -->
  <path d="M56,42 Q64,48 72,42" stroke="#C0A8E0" stroke-width="1.5" fill="none" opacity="0.6"/>
  <!-- shadow warp: light distortion rays -->
  <path d="M44,36 L28,30 L24,34" stroke="{tc}" stroke-width="2" fill="none" opacity="0.25"/>
  <path d="M84,36 L100,30 L104,34" stroke="{tc}" stroke-width="2" fill="none" opacity="0.25"/>
  <path d="M44,44 L30,50 L26,46" stroke="{tc}" stroke-width="1.5" fill="none" opacity="0.2"/>
  <path d="M84,44 L98,50 L102,46" stroke="{tc}" stroke-width="1.5" fill="none" opacity="0.2"/>
  <!-- shadow pool beneath -->
  <ellipse cx="64" cy="114" rx="24" ry="6" fill="#0A0610" opacity="0.6"/>
  <!-- ornate cap on top -->
  <path d="M56,14 Q60,8 64,6 Q68,8 72,14" fill="#1A1420"/>
  <circle cx="64" cy="6" r="3" fill="{tc}" filter="url(#glow)" opacity="0.4"/>
  '''
    back = f'''
  <!-- lantern body rear -->
  <rect x="56" y="58" width="16" height="48" rx="2" fill="#1A1420"/>
  <rect x="58" y="62" width="12" height="40" rx="1" fill="#1E1826"/>
  <!-- base rear -->
  <path d="M48,106 Q56,102 64,106 Q72,102 80,106 L80,112 L48,112 Z" fill="#1A1420"/>
  <!-- lantern head rear -->
  <path d="M44,32 Q44,16 64,12 Q84,16 84,32 L84,58 L44,58 Z" fill="#1E1628"/>
  <!-- rear glass panels -->
  <rect x="48" y="18" width="14" height="36" rx="1" fill="#261E32" opacity="0.5"/>
  <rect x="66" y="18" width="14" height="36" rx="1" fill="#261E32" opacity="0.5"/>
  <!-- rear glow leaking through -->
  <ellipse cx="64" cy="36" rx="10" ry="12" fill="{tc}" filter="url(#softglow)" opacity="0.2"/>
  <!-- spine line -->
  <line x1="64" y1="14" x2="64" y2="108" stroke="{tc}" stroke-width="1.5" opacity="0.15"/>
  <!-- cap rear -->
  <path d="M56,14 Q60,8 64,6 Q68,8 72,14" fill="#1A1420"/>
  <circle cx="64" cy="6" r="3" fill="{tc}" filter="url(#glow)" opacity="0.3"/>
  <!-- shadow rays rear -->
  <path d="M44,38 L30,32" stroke="{tc}" stroke-width="1.5" fill="none" opacity="0.2"/>
  <path d="M84,38 L98,32" stroke="{tc}" stroke-width="1.5" fill="none" opacity="0.2"/>
  <!-- shadow pool -->
  <ellipse cx="64" cy="114" rx="22" ry="5" fill="#0A0610" opacity="0.5"/>
  '''
    write_svg('glimspect', 'front', front)
    write_svg('glimspect', 'back', back)

# ─────────────────────────────────────────────────────────
# 5. DAWNTALON — STONE clay-red pterosaur (replaces aerodactyl)
#    Broad leather wings; front/aerodactyl.png already exists
#    so back and mini are the urgent missing ones — but we do both
# ─────────────────────────────────────────────────────────
def dawntalon():
    tc = TYPE_COLORS['STONE']
    front = f'''
  <!-- pterosaur body: clay-red, compact -->
  <ellipse cx="64" cy="64" rx="18" ry="14" fill="#8A4030"/>
  <ellipse cx="64" cy="62" rx="14" ry="11" fill="#9A5040"/>
  <!-- broad leather wings -->
  <path d="M46,58 L18,36 L10,42 L14,52 L22,56 L30,54 L38,60"
        fill="#7A3828" stroke="#6A3020" stroke-width="1"/>
  <path d="M82,58 L110,36 L118,42 L114,52 L106,56 L98,54 L90,60"
        fill="#7A3828" stroke="#6A3020" stroke-width="1"/>
  <!-- wing membrane lines -->
  <line x1="40" y1="58" x2="16" y2="40" stroke="#6A3020" stroke-width="0.8" opacity="0.5"/>
  <line x1="36" y1="60" x2="14" y2="48" stroke="#6A3020" stroke-width="0.8" opacity="0.5"/>
  <line x1="88" y1="58" x2="112" y2="40" stroke="#6A3020" stroke-width="0.8" opacity="0.5"/>
  <line x1="92" y1="60" x2="114" y2="48" stroke="#6A3020" stroke-width="0.8" opacity="0.5"/>
  <!-- head: angular, crested -->
  <path d="M52,48 Q56,34 64,30 Q72,34 76,48 L70,54 L58,54 Z" fill="#9A5040"/>
  <!-- crest -->
  <path d="M64,30 Q60,20 58,12" stroke="#8A4030" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M64,30 Q68,22 72,16" stroke="#8A4030" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <!-- beak: sharp -->
  <path d="M58,50 Q64,58 70,50" fill="#6A3020"/>
  <path d="M60,50 Q64,54 68,50" fill="#7A3828"/>
  <!-- eyes: fierce, amber -->
  <circle cx="56" cy="40" r="4" fill="#1A1008"/>
  <circle cx="72" cy="40" r="4" fill="#1A1008"/>
  <circle cx="57" cy="39" r="2" fill="#D0A040" filter="url(#glow)"/>
  <circle cx="73" cy="39" r="2" fill="#D0A040" filter="url(#glow)"/>
  <!-- talons -->
  <path d="M56,76 L52,86 L48,84 L50,80" stroke="#6A3020" stroke-width="2" fill="none"/>
  <path d="M60,78 L58,88 L56,86" stroke="#6A3020" stroke-width="1.5" fill="none"/>
  <path d="M72,76 L76,86 L80,84 L78,80" stroke="#6A3020" stroke-width="2" fill="none"/>
  <path d="M68,78 L70,88 L72,86" stroke="#6A3020" stroke-width="1.5" fill="none"/>
  <!-- tail -->
  <path d="M64,76 Q64,86 60,94 Q58,98 62,96" stroke="#8A4030" stroke-width="3" fill="none" stroke-linecap="round"/>
  '''
    back = f'''
  <!-- body rear -->
  <ellipse cx="64" cy="64" rx="18" ry="14" fill="#8A4030"/>
  <ellipse cx="64" cy="62" rx="14" ry="11" fill="#944838"/>
  <!-- broad wings from behind — dominant feature -->
  <path d="M46,56 L16,34 L8,40 L12,52 L20,56 L30,54 L40,58"
        fill="#7A3828" stroke="#6A3020" stroke-width="1"/>
  <path d="M82,56 L112,34 L120,40 L116,52 L108,56 L98,54 L88,58"
        fill="#7A3828" stroke="#6A3020" stroke-width="1"/>
  <!-- wing membrane lines rear -->
  <line x1="38" y1="58" x2="14" y2="38" stroke="#6A3020" stroke-width="0.8" opacity="0.5"/>
  <line x1="34" y1="58" x2="12" y2="46" stroke="#6A3020" stroke-width="0.8" opacity="0.5"/>
  <line x1="90" y1="58" x2="114" y2="38" stroke="#6A3020" stroke-width="0.8" opacity="0.5"/>
  <line x1="94" y1="58" x2="116" y2="46" stroke="#6A3020" stroke-width="0.8" opacity="0.5"/>
  <!-- spine ridge -->
  <ellipse cx="58" cy="58" rx="4" ry="2.5" fill="#7A3828"/>
  <ellipse cx="64" cy="56" rx="4" ry="3" fill="#7A3828"/>
  <ellipse cx="70" cy="58" rx="4" ry="2.5" fill="#7A3828"/>
  <!-- back of head + crest -->
  <path d="M54,48 Q58,36 64,32 Q70,36 74,48" fill="#9A5040"/>
  <path d="M64,32 Q60,22 58,14" stroke="#8A4030" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M64,32 Q68,24 72,18" stroke="#8A4030" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <!-- tail rear: more visible -->
  <path d="M64,74 Q64,86 58,96 Q56,102 60,98" stroke="#8A4030" stroke-width="4" fill="none" stroke-linecap="round"/>
  <!-- talons dangling -->
  <path d="M56,76 L54,84" stroke="#6A3020" stroke-width="2" fill="none"/>
  <path d="M72,76 L74,84" stroke="#6A3020" stroke-width="2" fill="none"/>
  '''
    write_svg('dawntalon', 'front', front)
    write_svg('dawntalon', 'back', back)

# ─────────────────────────────────────────────────────────
if __name__ == '__main__':
    os.makedirs(OUT_FRONT, exist_ok=True)
    os.makedirs(OUT_BACK, exist_ok=True)
    print("Group 2 — Generating placeholder replacement sprites...\n")
    coilvault()
    cliffgorath()
    cogmind()
    glimspect()
    dawntalon()
    print(f"\nDone — 10 SVGs (5 front + 5 back)")
