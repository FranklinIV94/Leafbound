#!/usr/bin/env python3
"""Sovereign Chain - Complete Vestigen SVG Sprite Generator (25 creatures, 50 SVGs)"""
import os

OUT_FRONT = "sprites/front"
OUT_BACK  = "sprites/back"
VB = 128  # viewBox dimension

# Type color palette (matches P.TYPE in prototype)
TYPE_COLORS = {
    'VERDANT':  '#3A8C28',
    'VOLT':     '#D4C030',
    'VENOM':    '#8B3A9C',
    'DEEP':     '#2848A0',
    'SHROUD':   '#483868',
    'EMBER':    '#C84E28',
    'IRON':     '#8A8A9A',
    'FRACTURE': '#B03050',
    'GLACIAL':  '#70C0D8',
    'FERAL':    '#9A6830',
    'PSYCHE':   '#D070A0',
    'CRAWL':    '#6A7A40',
    'HOLLOW':   '#404048',
    'TIDE':     '#3078C0',
    'STONE':    '#7A6A50',
    'GALE':     '#90B8D0',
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
    with open(path, 'w', encoding='utf-8') as f:
        f.write(svg_wrap(content))
    print(f"  + {facing}/{name}.svg")

# ============================================================
# BATCH 1: 15 ORIGINALS
# ============================================================

# ─────────────────────────────────────────────────────────
# 1. THORNBACK — VERDANT bunker-beast
# ─────────────────────────────────────────────────────────
def thornback():
    tc = TYPE_COLORS['VERDANT']
    front = f'''
  <!-- body: heavy low quadruped -->
  <ellipse cx="64" cy="82" rx="42" ry="22" fill="#1A2C10"/>
  <ellipse cx="64" cy="78" rx="38" ry="26" fill="#243814"/>
  <!-- legs: thick root stumps -->
  <rect x="30" y="92" width="14" height="18" rx="3" fill="#1A2408"/>
  <rect x="84" y="92" width="14" height="18" rx="3" fill="#1A2408"/>
  <rect x="44" y="96" width="10" height="14" rx="2" fill="#1E2A0C"/>
  <rect x="74" y="96" width="10" height="14" rx="2" fill="#1E2A0C"/>
  <!-- thorn ridge -->
  <polygon points="38,56 42,28 46,54" fill="{tc}"/>
  <polygon points="52,52 56,20 60,50" fill="{tc}" opacity="0.9"/>
  <polygon points="66,50 70,18 74,48" fill="{tc}"/>
  <polygon points="78,54 82,30 86,52" fill="{tc}" opacity="0.9"/>
  <polygon points="58,54 64,12 70,52" fill="#4AA030"/>
  <!-- head -->
  <ellipse cx="64" cy="58" rx="22" ry="16" fill="#1E3010"/>
  <ellipse cx="64" cy="56" rx="18" ry="12" fill="#243812"/>
  <!-- eyes: patient, low-set -->
  <ellipse cx="54" cy="58" rx="5" ry="4" fill="{tc}" filter="url(#glow)"/>
  <ellipse cx="74" cy="58" rx="5" ry="4" fill="{tc}" filter="url(#glow)"/>
  <ellipse cx="55" cy="58" rx="2" ry="3" fill="#0A1404"/>
  <ellipse cx="75" cy="58" rx="2" ry="3" fill="#0A1404"/>
  <!-- root tendrils from base -->
  <path d="M30,100 Q20,112 16,120" stroke="#1A2408" stroke-width="3" fill="none"/>
  <path d="M98,100 Q108,112 112,120" stroke="#1A2408" stroke-width="3" fill="none"/>
  '''
    back = f'''
  <!-- body from behind -->
  <ellipse cx="64" cy="82" rx="42" ry="22" fill="#1A2C10"/>
  <ellipse cx="64" cy="78" rx="38" ry="26" fill="#1E3010"/>
  <!-- legs rear -->
  <rect x="32" y="94" width="12" height="16" rx="3" fill="#1A2408"/>
  <rect x="84" y="94" width="12" height="16" rx="3" fill="#1A2408"/>
  <!-- thorn ridge from behind — prominent spine -->
  <polygon points="46,56 50,24 54,54" fill="{tc}"/>
  <polygon points="56,52 60,14 64,50" fill="#4AA030"/>
  <polygon points="64,50 68,14 72,48" fill="{tc}"/>
  <polygon points="74,54 78,26 82,52" fill="{tc}" opacity="0.9"/>
  <!-- spine glow line -->
  <line x1="64" y1="30" x2="64" y2="90" stroke="{tc}" stroke-width="3" opacity="0.4"/>
  <!-- back of head -->
  <ellipse cx="64" cy="56" rx="20" ry="14" fill="#1E3010"/>
  <!-- root tendrils -->
  <path d="M34,102 Q24,114 18,124" stroke="#1A2408" stroke-width="3" fill="none"/>
  <path d="M94,102 Q104,114 110,124" stroke="#1A2408" stroke-width="3" fill="none"/>
  '''
    write_svg('thornback', 'front', front)
    write_svg('thornback', 'back', back)


# ─────────────────────────────────────────────────────────
# 2. GRIDWRAITH — VOLT angular electric ghost
# ─────────────────────────────────────────────────────────
def gridwraith():
    tc = TYPE_COLORS['VOLT']
    front = f'''
  <!-- cable body: angular pylon shape -->
  <path d="M64,16 L82,40 L86,80 L76,108 L52,108 L42,80 L46,40 Z" fill="#1A1A24" stroke="#282830" stroke-width="1"/>
  <!-- internal grid lines -->
  <line x1="50" y1="40" x2="78" y2="40" stroke="{tc}" stroke-width="0.7" opacity="0.5"/>
  <line x1="46" y1="60" x2="82" y2="60" stroke="{tc}" stroke-width="0.7" opacity="0.5"/>
  <line x1="44" y1="80" x2="84" y2="80" stroke="{tc}" stroke-width="0.7" opacity="0.5"/>
  <line x1="58" y1="20" x2="54" y2="105" stroke="{tc}" stroke-width="0.5" opacity="0.3"/>
  <line x1="70" y1="20" x2="74" y2="105" stroke="{tc}" stroke-width="0.5" opacity="0.3"/>
  <!-- pylon arms: broken streetlight geometry -->
  <path d="M46,44 L22,32 L18,36 L20,40" stroke="#282830" stroke-width="3" fill="none"/>
  <path d="M82,44 L106,32 L110,36 L108,40" stroke="#282830" stroke-width="3" fill="none"/>
  <!-- spark nodes -->
  <circle cx="18" cy="34" r="4" fill="{tc}" filter="url(#glow)" opacity="0.8"/>
  <circle cx="110" cy="34" r="4" fill="{tc}" filter="url(#glow)" opacity="0.8"/>
  <!-- eyes: electric slits -->
  <rect x="52" y="30" width="8" height="3" rx="1" fill="{tc}" filter="url(#glow)"/>
  <rect x="68" y="30" width="8" height="3" rx="1" fill="{tc}" filter="url(#glow)"/>
  <!-- arc discharge -->
  <path d="M56,34 L50,50 L60,46 L52,64" stroke="{tc}" stroke-width="1.5" fill="none" opacity="0.6"/>
  <path d="M72,34 L78,50 L68,46 L76,64" stroke="{tc}" stroke-width="1.5" fill="none" opacity="0.6"/>
  '''
    back = f'''
  <!-- body rear -->
  <path d="M64,18 L80,42 L84,80 L74,108 L54,108 L44,80 L48,42 Z" fill="#1A1A24" stroke="#282830" stroke-width="1"/>
  <!-- rear grid lines -->
  <line x1="52" y1="42" x2="76" y2="42" stroke="{tc}" stroke-width="0.7" opacity="0.4"/>
  <line x1="48" y1="62" x2="80" y2="62" stroke="{tc}" stroke-width="0.7" opacity="0.4"/>
  <line x1="46" y1="82" x2="82" y2="82" stroke="{tc}" stroke-width="0.7" opacity="0.4"/>
  <!-- spine conduit -->
  <line x1="64" y1="22" x2="64" y2="106" stroke="{tc}" stroke-width="2" opacity="0.5"/>
  <!-- pylon arms rear -->
  <path d="M48,44 L26,34 L22,38" stroke="#282830" stroke-width="3" fill="none"/>
  <path d="M80,44 L102,34 L106,38" stroke="#282830" stroke-width="3" fill="none"/>
  <circle cx="22" cy="36" r="3" fill="{tc}" filter="url(#glow)" opacity="0.6"/>
  <circle cx="106" cy="36" r="3" fill="{tc}" filter="url(#glow)" opacity="0.6"/>
  '''
    write_svg('gridwraith', 'front', front)
    write_svg('gridwraith', 'back', back)


# ─────────────────────────────────────────────────────────
# 3. CORRODENT — VENOM acid-scarred rodent/crab hybrid
# ─────────────────────────────────────────────────────────
def corrodent():
    tc = TYPE_COLORS['VENOM']
    front = f'''
  <!-- body: hunched scavenger -->
  <ellipse cx="64" cy="76" rx="32" ry="24" fill="#3A2818"/>
  <!-- rust plating patches -->
  <ellipse cx="52" cy="70" rx="14" ry="10" fill="#5A3420" opacity="0.7"/>
  <ellipse cx="78" cy="72" rx="12" ry="9" fill="#6A3A1A" opacity="0.6"/>
  <!-- crab claw arms -->
  <path d="M32,68 L16,56 L10,60 L18,68 L14,74 L22,70 Z" fill="#4A2C14" stroke="#3A2010" stroke-width="1"/>
  <path d="M96,68 L112,56 L118,60 L110,68 L114,74 L106,70 Z" fill="#4A2C14" stroke="#3A2010" stroke-width="1"/>
  <!-- acid drip jaw -->
  <path d="M50,82 L56,94 L60,92 L64,96 L68,92 L72,94 L78,82" fill="#2E1C0E" stroke="#3A2010" stroke-width="1"/>
  <circle cx="58" cy="98" r="2" fill="{tc}" opacity="0.7"/>
  <circle cx="66" cy="100" r="1.5" fill="{tc}" opacity="0.5"/>
  <circle cx="70" cy="97" r="2" fill="{tc}" opacity="0.6"/>
  <!-- head -->
  <ellipse cx="64" cy="58" rx="20" ry="14" fill="#3E2C16"/>
  <!-- acid scar lines -->
  <path d="M50,52 Q48,58 52,64" stroke="{tc}" stroke-width="1.5" fill="none" opacity="0.6"/>
  <path d="M78,50 Q82,56 76,62" stroke="{tc}" stroke-width="1.5" fill="none" opacity="0.6"/>
  <!-- eyes: beady, chemical-burnt -->
  <circle cx="56" cy="56" r="4" fill="#C8A020"/>
  <circle cx="72" cy="56" r="4" fill="#C8A020"/>
  <circle cx="57" cy="56" r="2" fill="#1A0C04"/>
  <circle cx="73" cy="56" r="2" fill="#1A0C04"/>
  <!-- legs -->
  <rect x="38" y="94" width="10" height="14" rx="2" fill="#3A2414"/>
  <rect x="80" y="94" width="10" height="14" rx="2" fill="#3A2414"/>
  <rect x="52" y="96" width="8" height="12" rx="2" fill="#3A2414"/>
  <rect x="68" y="96" width="8" height="12" rx="2" fill="#3A2414"/>
  '''
    back = f'''
  <!-- body rear -->
  <ellipse cx="64" cy="76" rx="32" ry="24" fill="#3A2818"/>
  <ellipse cx="64" cy="72" rx="28" ry="20" fill="#3E2C16"/>
  <!-- rust plating rear -->
  <ellipse cx="56" cy="68" rx="16" ry="12" fill="#5A3420" opacity="0.5"/>
  <ellipse cx="76" cy="70" rx="10" ry="8" fill="#6A3A1A" opacity="0.4"/>
  <!-- spine ridge -->
  <circle cx="56" cy="60" r="4" fill="#4A2C14"/>
  <circle cx="64" cy="56" r="5" fill="#4A2C14"/>
  <circle cx="72" cy="60" r="4" fill="#4A2C14"/>
  <!-- acid trail -->
  <path d="M60,96 Q62,104 58,112" stroke="{tc}" stroke-width="2" fill="none" opacity="0.5"/>
  <path d="M68,96 Q70,106 66,114" stroke="{tc}" stroke-width="1.5" fill="none" opacity="0.4"/>
  <!-- back of head -->
  <ellipse cx="64" cy="54" rx="18" ry="12" fill="#3E2C16"/>
  <!-- legs rear -->
  <rect x="40" y="94" width="10" height="14" rx="2" fill="#3A2414"/>
  <rect x="78" y="94" width="10" height="14" rx="2" fill="#3A2414"/>
  '''
    write_svg('corrodent', 'front', front)
    write_svg('corrodent', 'back', back)


# ─────────────────────────────────────────────────────────
# 4. PRESSURLING — DEEP compact abyssal pressure creature
# ─────────────────────────────────────────────────────────
def pressurling():
    tc = TYPE_COLORS['DEEP']
    front = f'''
  <!-- sediment shell: compressed sphere -->
  <ellipse cx="64" cy="68" rx="36" ry="34" fill="#1C2030"/>
  <ellipse cx="64" cy="66" rx="32" ry="30" fill="#242838"/>
  <!-- pressure cracks -->
  <path d="M40,50 L44,62 L38,74" stroke="{tc}" stroke-width="1" fill="none" opacity="0.5"/>
  <path d="M88,48 L84,60 L90,72" stroke="{tc}" stroke-width="1" fill="none" opacity="0.5"/>
  <path d="M64,36 L62,48 L66,58" stroke="{tc}" stroke-width="0.8" fill="none" opacity="0.4"/>
  <!-- sediment layers -->
  <path d="M36,72 Q64,68 92,72" stroke="#1A1C28" stroke-width="2" fill="none"/>
  <path d="M38,80 Q64,76 90,80" stroke="#1A1C28" stroke-width="1.5" fill="none"/>
  <!-- stubby powerful legs -->
  <rect x="38" y="96" width="14" height="16" rx="4" fill="#1C2030"/>
  <rect x="76" y="96" width="14" height="16" rx="4" fill="#1C2030"/>
  <!-- deep-sea eyes: bioluminescent -->
  <circle cx="52" cy="60" r="6" fill="#0A0E18"/>
  <circle cx="76" cy="60" r="6" fill="#0A0E18"/>
  <circle cx="52" cy="60" r="3.5" fill="{tc}" filter="url(#glow)"/>
  <circle cx="76" cy="60" r="3.5" fill="{tc}" filter="url(#glow)"/>
  <circle cx="53" cy="59" r="1.2" fill="#80B0FF"/>
  <circle cx="77" cy="59" r="1.2" fill="#80B0FF"/>
  <!-- weight lines beneath -->
  <line x1="44" y1="104" x2="44" y2="118" stroke="#14182A" stroke-width="2" opacity="0.4"/>
  <line x1="84" y1="104" x2="84" y2="118" stroke="#14182A" stroke-width="2" opacity="0.4"/>
  '''
    back = f'''
  <!-- shell rear -->
  <ellipse cx="64" cy="68" rx="36" ry="34" fill="#1C2030"/>
  <ellipse cx="64" cy="66" rx="32" ry="30" fill="#202436"/>
  <!-- pressure cracks rear -->
  <path d="M42,52 L46,64 L40,76" stroke="{tc}" stroke-width="1" fill="none" opacity="0.4"/>
  <path d="M86,50 L82,62 L88,74" stroke="{tc}" stroke-width="1" fill="none" opacity="0.4"/>
  <!-- sediment rings -->
  <ellipse cx="64" cy="66" rx="26" ry="24" fill="none" stroke="#1A1C28" stroke-width="1.5"/>
  <ellipse cx="64" cy="66" rx="18" ry="16" fill="none" stroke="#1A1C28" stroke-width="1"/>
  <!-- spine glow -->
  <line x1="64" y1="36" x2="64" y2="96" stroke="{tc}" stroke-width="2" opacity="0.3"/>
  <!-- legs rear -->
  <rect x="40" y="96" width="12" height="14" rx="4" fill="#1C2030"/>
  <rect x="76" y="96" width="12" height="14" rx="4" fill="#1C2030"/>
  <!-- back of head -->
  <ellipse cx="64" cy="44" rx="16" ry="10" fill="#202436"/>
  '''
    write_svg('pressurling', 'front', front)
    write_svg('pressurling', 'back', back)


# ─────────────────────────────────────────────────────────
# 5. ASHVEIL — SHROUD half-erased ash assassin
# ─────────────────────────────────────────────────────────
def ashveil():
    tc = TYPE_COLORS['SHROUD']
    front = f'''
  <!-- smoke-cloak body: uncertain edges -->
  <ellipse cx="64" cy="74" rx="28" ry="36" fill="#18121E" opacity="0.9"/>
  <ellipse cx="64" cy="72" rx="24" ry="32" fill="#201828"/>
  <!-- dissolving edges — fragmented shapes -->
  <path d="M38,60 Q32,72 36,88 Q30,94 34,102" stroke="#18121E" stroke-width="4" fill="none" opacity="0.5"/>
  <path d="M90,58 Q96,70 92,86 Q98,92 94,100" stroke="#18121E" stroke-width="4" fill="none" opacity="0.5"/>
  <!-- ash particles drifting -->
  <circle cx="40" cy="48" r="1.5" fill="#484050" opacity="0.5"/>
  <circle cx="88" cy="44" r="1" fill="#484050" opacity="0.4"/>
  <circle cx="46" cy="36" r="1.2" fill="#484050" opacity="0.3"/>
  <circle cx="82" cy="52" r="1" fill="#484050" opacity="0.4"/>
  <circle cx="36" cy="66" r="1.5" fill="#484050" opacity="0.3"/>
  <!-- face that fails to resolve -->
  <ellipse cx="64" cy="50" rx="16" ry="14" fill="#1C1424"/>
  <!-- eyes: flickering, not quite there -->
  <ellipse cx="56" cy="48" rx="5" ry="3" fill="{tc}" filter="url(#softglow)" opacity="0.7"/>
  <ellipse cx="72" cy="48" rx="5" ry="3" fill="{tc}" filter="url(#softglow)" opacity="0.7"/>
  <!-- mouth: barely visible slit -->
  <line x1="58" y1="58" x2="70" y2="58" stroke="{tc}" stroke-width="0.8" opacity="0.3"/>
  <!-- lower dissolution -->
  <path d="M48,100 Q46,110 50,120" stroke="#18121E" stroke-width="3" fill="none" opacity="0.4"/>
  <path d="M80,100 Q82,110 78,120" stroke="#18121E" stroke-width="3" fill="none" opacity="0.4"/>
  <path d="M64,106 Q64,114 62,124" stroke="#18121E" stroke-width="2" fill="none" opacity="0.3"/>
  '''
    back = f'''
  <!-- smoke body rear -->
  <ellipse cx="64" cy="74" rx="28" ry="36" fill="#18121E" opacity="0.85"/>
  <ellipse cx="64" cy="72" rx="24" ry="32" fill="#1C1626"/>
  <!-- spine void -->
  <line x1="64" y1="38" x2="64" y2="104" stroke="{tc}" stroke-width="1.5" opacity="0.25"/>
  <!-- dissolving wisps -->
  <path d="M40,56 Q34,68 38,82" stroke="#18121E" stroke-width="5" fill="none" opacity="0.4"/>
  <path d="M88,54 Q94,66 90,80" stroke="#18121E" stroke-width="5" fill="none" opacity="0.4"/>
  <!-- ash particles -->
  <circle cx="44" cy="42" r="1.5" fill="#484050" opacity="0.4"/>
  <circle cx="84" cy="46" r="1" fill="#484050" opacity="0.3"/>
  <circle cx="50" cy="34" r="1.2" fill="#484050" opacity="0.35"/>
  <!-- back of head: barely formed -->
  <ellipse cx="64" cy="48" rx="14" ry="12" fill="#1C1424" opacity="0.8"/>
  <!-- trailing dissolution -->
  <path d="M50,102 Q48,114 52,126" stroke="#18121E" stroke-width="3" fill="none" opacity="0.35"/>
  <path d="M78,102 Q80,114 76,126" stroke="#18121E" stroke-width="3" fill="none" opacity="0.35"/>
  '''
    write_svg('ashveil', 'front', front)
    write_svg('ashveil', 'back', back)


# ─────────────────────────────────────────────────────────
# 6. BLEACHSNOUT — FERAL Syndicate patrol hound
# ─────────────────────────────────────────────────────────
def bleachsnout():
    tc = TYPE_COLORS['FERAL']
    front = f'''
  <!-- muscular hound body -->
  <ellipse cx="64" cy="72" rx="30" ry="22" fill="#3A3430"/>
  <ellipse cx="64" cy="70" rx="26" ry="18" fill="#484040"/>
  <!-- chemical scars -->
  <path d="M44,64 Q48,72 42,78" stroke="#706060" stroke-width="1.5" fill="none" opacity="0.5"/>
  <path d="M82,62 Q78,70 84,76" stroke="#706060" stroke-width="1.5" fill="none" opacity="0.5"/>
  <!-- powerful front legs -->
  <rect x="36" y="86" width="12" height="22" rx="3" fill="#3A3430"/>
  <rect x="80" y="86" width="12" height="22" rx="3" fill="#3A3430"/>
  <!-- rear legs -->
  <rect x="44" y="88" width="10" height="20" rx="3" fill="#343030"/>
  <rect x="74" y="88" width="10" height="20" rx="3" fill="#343030"/>
  <!-- head: blocky, kennel-bred -->
  <rect x="44" y="38" width="40" height="28" rx="6" fill="#484040"/>
  <!-- pale muzzle -->
  <ellipse cx="64" cy="58" rx="14" ry="8" fill="#C8B8A8"/>
  <ellipse cx="64" cy="56" rx="10" ry="5" fill="#D8C8B8"/>
  <!-- nose -->
  <ellipse cx="64" cy="54" rx="4" ry="3" fill="#2A2220"/>
  <!-- eyes: alert, trained -->
  <circle cx="52" cy="46" r="4" fill="#C0A020"/>
  <circle cx="76" cy="46" r="4" fill="#C0A020"/>
  <circle cx="53" cy="46" r="2" fill="#1A1410"/>
  <circle cx="77" cy="46" r="2" fill="#1A1410"/>
  <!-- ears: cropped, pointed -->
  <polygon points="44,38 40,22 50,36" fill="#484040"/>
  <polygon points="84,38 88,22 78,36" fill="#484040"/>
  <!-- containment collar -->
  <rect x="46" y="64" width="36" height="5" rx="2" fill="#2A1810"/>
  <circle cx="64" cy="67" r="2" fill="{tc}" opacity="0.6"/>
  '''
    back = f'''
  <!-- body rear -->
  <ellipse cx="64" cy="72" rx="30" ry="22" fill="#3A3430"/>
  <ellipse cx="64" cy="70" rx="26" ry="18" fill="#444038"/>
  <!-- spine line -->
  <line x1="64" y1="44" x2="64" y2="88" stroke="#3A3430" stroke-width="3"/>
  <!-- tail: docked short -->
  <path d="M64,52 Q68,44 72,42" stroke="#484040" stroke-width="5" stroke-linecap="round" fill="none"/>
  <!-- rear legs -->
  <rect x="38" y="86" width="12" height="22" rx="3" fill="#3A3430"/>
  <rect x="78" y="86" width="12" height="22" rx="3" fill="#3A3430"/>
  <!-- chemical scar rear -->
  <path d="M50,66 Q54,74 48,80" stroke="#706060" stroke-width="1.5" fill="none" opacity="0.4"/>
  <!-- back of head -->
  <ellipse cx="64" cy="44" rx="18" ry="12" fill="#484040"/>
  <!-- ears rear -->
  <polygon points="48,38 44,24 52,36" fill="#484040"/>
  <polygon points="80,38 84,24 76,36" fill="#484040"/>
  <!-- collar rear -->
  <rect x="48" y="58" width="32" height="4" rx="2" fill="#2A1810"/>
  '''
    write_svg('bleachsnout', 'front', front)
    write_svg('bleachsnout', 'back', back)


# ─────────────────────────────────────────────────────────
# 7. LOCKJAW — IRON checkpoint beast
# ─────────────────────────────────────────────────────────
def lockjaw():
    tc = TYPE_COLORS['IRON']
    front = f'''
  <!-- blocky iron body: gate/turnstile language -->
  <rect x="34" y="48" width="60" height="50" rx="4" fill="#4A4A54"/>
  <rect x="38" y="52" width="52" height="42" rx="2" fill="#3A3A44"/>
  <!-- panel lines -->
  <line x1="64" y1="52" x2="64" y2="94" stroke="#2A2A34" stroke-width="2"/>
  <line x1="38" y1="72" x2="90" y2="72" stroke="#2A2A34" stroke-width="1.5"/>
  <!-- clamp-maw -->
  <path d="M38,42 L42,28 L56,24 L64,30 L72,24 L86,28 L90,42" fill="#50505A" stroke="#3A3A44" stroke-width="1"/>
  <!-- teeth: industrial bolts -->
  <rect x="46" y="34" width="4" height="8" rx="1" fill="#6A6A74"/>
  <rect x="54" y="32" width="4" height="10" rx="1" fill="#6A6A74"/>
  <rect x="70" y="32" width="4" height="10" rx="1" fill="#6A6A74"/>
  <rect x="78" y="34" width="4" height="8" rx="1" fill="#6A6A74"/>
  <!-- eyes: indicator lights -->
  <circle cx="50" cy="60" r="5" fill="#1A1A24"/>
  <circle cx="78" cy="60" r="5" fill="#1A1A24"/>
  <circle cx="50" cy="60" r="3" fill="#D04040" filter="url(#glow)"/>
  <circle cx="78" cy="60" r="3" fill="#D04040" filter="url(#glow)"/>
  <!-- lock emblem -->
  <circle cx="64" cy="82" r="6" fill="none" stroke="{tc}" stroke-width="2"/>
  <rect x="61" y="82" width="6" height="8" rx="1" fill="{tc}"/>
  <!-- thick legs: pillars -->
  <rect x="38" y="96" width="16" height="20" rx="3" fill="#4A4A54"/>
  <rect x="74" y="96" width="16" height="20" rx="3" fill="#4A4A54"/>
  '''
    back = f'''
  <!-- body rear -->
  <rect x="36" y="50" width="56" height="48" rx="4" fill="#4A4A54"/>
  <rect x="40" y="54" width="48" height="40" rx="2" fill="#3A3A44"/>
  <!-- panel lines rear -->
  <line x1="64" y1="54" x2="64" y2="92" stroke="#2A2A34" stroke-width="2"/>
  <line x1="40" y1="74" x2="88" y2="74" stroke="#2A2A34" stroke-width="1.5"/>
  <!-- back plate rivets -->
  <circle cx="48" cy="62" r="2" fill="#5A5A64"/>
  <circle cx="80" cy="62" r="2" fill="#5A5A64"/>
  <circle cx="48" cy="84" r="2" fill="#5A5A64"/>
  <circle cx="80" cy="84" r="2" fill="#5A5A64"/>
  <!-- back of jaw -->
  <rect x="40" y="42" width="48" height="10" rx="3" fill="#50505A"/>
  <!-- pillar legs rear -->
  <rect x="40" y="96" width="14" height="18" rx="3" fill="#4A4A54"/>
  <rect x="74" y="96" width="14" height="18" rx="3" fill="#4A4A54"/>
  '''
    write_svg('lockjaw', 'front', front)
    write_svg('lockjaw', 'back', back)


# ─────────────────────────────────────────────────────────
# 8. RIFTSHARD — FRACTURE floating crystal predator
# ─────────────────────────────────────────────────────────
def riftshard():
    tc = TYPE_COLORS['FRACTURE']
    front = f'''
  <!-- impossible floating crystal cluster -->
  <!-- main shard -->
  <polygon points="64,14 80,48 74,90 54,90 48,48" fill="#2A1828" stroke="{tc}" stroke-width="1" opacity="0.9"/>
  <!-- secondary shards: jagged impossible geometry -->
  <polygon points="40,30 52,44 46,72 32,64" fill="#221424" stroke="{tc}" stroke-width="0.8" opacity="0.7"/>
  <polygon points="88,28 96,62 82,70 76,44" fill="#221424" stroke="{tc}" stroke-width="0.8" opacity="0.7"/>
  <polygon points="50,70 58,58 68,58 78,70 72,96 56,96" fill="#1E1220" stroke="{tc}" stroke-width="0.8"/>
  <!-- glowing seam lines -->
  <line x1="64" y1="18" x2="64" y2="86" stroke="{tc}" stroke-width="2" filter="url(#glow)" opacity="0.7"/>
  <line x1="46" y1="48" x2="82" y2="48" stroke="{tc}" stroke-width="1.5" filter="url(#glow)" opacity="0.5"/>
  <line x1="50" y1="70" x2="78" y2="70" stroke="{tc}" stroke-width="1" filter="url(#glow)" opacity="0.5"/>
  <!-- eyes: glowing fracture nodes -->
  <circle cx="54" cy="52" r="4" fill="{tc}" filter="url(#glow)"/>
  <circle cx="74" cy="52" r="4" fill="{tc}" filter="url(#glow)"/>
  <circle cx="54" cy="52" r="1.5" fill="#FFD0E0"/>
  <circle cx="74" cy="52" r="1.5" fill="#FFD0E0"/>
  <!-- floating debris -->
  <rect x="24" y="44" width="5" height="5" fill="#2A1828" opacity="0.6" transform="rotate(15 26 46)"/>
  <rect x="98" y="40" width="4" height="4" fill="#2A1828" opacity="0.5" transform="rotate(-20 100 42)"/>
  <rect x="30" y="80" width="3" height="3" fill="#2A1828" opacity="0.4" transform="rotate(30 31 81)"/>
  '''
    back = f'''
  <!-- crystal cluster rear -->
  <polygon points="64,16 78,50 72,88 56,88 50,50" fill="#2A1828" stroke="{tc}" stroke-width="1" opacity="0.85"/>
  <polygon points="42,32 54,46 48,70 34,62" fill="#221424" stroke="{tc}" stroke-width="0.8" opacity="0.6"/>
  <polygon points="86,30 94,60 80,68 74,46" fill="#221424" stroke="{tc}" stroke-width="0.8" opacity="0.6"/>
  <!-- rear seam glow -->
  <line x1="64" y1="20" x2="64" y2="84" stroke="{tc}" stroke-width="2.5" filter="url(#glow)" opacity="0.6"/>
  <!-- fracture web -->
  <path d="M50,40 L64,50 L78,42" stroke="{tc}" stroke-width="1" fill="none" opacity="0.4"/>
  <path d="M52,66 L64,72 L76,66" stroke="{tc}" stroke-width="1" fill="none" opacity="0.4"/>
  <!-- floating debris rear -->
  <rect x="26" y="46" width="4" height="4" fill="#2A1828" opacity="0.5" transform="rotate(25 28 48)"/>
  <rect x="96" y="42" width="4" height="4" fill="#2A1828" opacity="0.4" transform="rotate(-15 98 44)"/>
  '''
    write_svg('riftshard', 'front', front)
    write_svg('riftshard', 'back', back)


# ─────────────────────────────────────────────────────────
# 9. CINDERLING — EMBER palm-sized lava salamander
# ─────────────────────────────────────────────────────────
def cinderling():
    tc = TYPE_COLORS['EMBER']
    front = f'''
  <!-- small salamander body -->
  <ellipse cx="64" cy="72" rx="22" ry="14" fill="#3A3438"/>
  <ellipse cx="64" cy="70" rx="18" ry="11" fill="#484044"/>
  <!-- ember crack lines -->
  <path d="M50,66 Q54,72 48,76" stroke="{tc}" stroke-width="1.5" fill="none" opacity="0.7"/>
  <path d="M78,64 Q74,70 80,74" stroke="{tc}" stroke-width="1.5" fill="none" opacity="0.7"/>
  <path d="M60,62 L62,72 L58,78" stroke="{tc}" stroke-width="1" fill="none" opacity="0.5"/>
  <!-- small splayed legs -->
  <path d="M44,76 L32,86 L28,84 L30,80 L34,82" fill="#3A3438" stroke="#2E282C" stroke-width="0.8"/>
  <path d="M84,76 L96,86 L100,84 L98,80 L94,82" fill="#3A3438" stroke="#2E282C" stroke-width="0.8"/>
  <path d="M48,80 L38,92 L36,90" fill="#3A3438" stroke="#2E282C" stroke-width="0.8"/>
  <path d="M80,80 L90,92 L92,90" fill="#3A3438" stroke="#2E282C" stroke-width="0.8"/>
  <!-- head: rounded lizard -->
  <ellipse cx="64" cy="56" rx="14" ry="10" fill="#484044"/>
  <ellipse cx="64" cy="54" rx="10" ry="7" fill="#504848"/>
  <!-- eyes: bright orange with black sclera -->
  <circle cx="56" cy="52" r="4" fill="#0A0808"/>
  <circle cx="72" cy="52" r="4" fill="#0A0808"/>
  <circle cx="57" cy="51" r="2" fill="{tc}" filter="url(#glow)"/>
  <circle cx="73" cy="51" r="2" fill="{tc}" filter="url(#glow)"/>
  <!-- tail-flame -->
  <path d="M64,84 Q60,92 56,98 Q62,94 64,100 Q66,94 72,98 Q68,92 64,84" fill="{tc}" filter="url(#glow)"/>
  <path d="M64,88 Q62,94 60,96 Q64,92 64,98 Q64,92 68,96 Q66,94 64,88" fill="#FFA040"/>
  <path d="M64,92 Q63,96 64,98 Q65,96 64,92" fill="#FFE080"/>
  '''
    back = f'''
  <!-- body rear -->
  <ellipse cx="64" cy="72" rx="22" ry="14" fill="#3A3438"/>
  <ellipse cx="64" cy="70" rx="18" ry="11" fill="#444040"/>
  <!-- ember cracks rear -->
  <path d="M54,64 L56,72 L52,76" stroke="{tc}" stroke-width="1.2" fill="none" opacity="0.6"/>
  <path d="M74,64 L72,72 L76,76" stroke="{tc}" stroke-width="1.2" fill="none" opacity="0.6"/>
  <!-- spine ember line -->
  <line x1="64" y1="58" x2="64" y2="82" stroke="{tc}" stroke-width="1.5" opacity="0.4"/>
  <!-- legs rear -->
  <path d="M46,76 L34,86 L32,84" fill="#3A3438"/>
  <path d="M82,76 L94,86 L96,84" fill="#3A3438"/>
  <!-- back of head -->
  <ellipse cx="64" cy="56" rx="12" ry="8" fill="#484044"/>
  <!-- tail-flame prominent from back -->
  <path d="M64,82 Q58,94 52,104 Q60,96 64,108 Q68,96 76,104 Q70,94 64,82" fill="{tc}" filter="url(#glow)"/>
  <path d="M64,88 Q60,98 58,102 Q64,96 64,106 Q64,96 70,102 Q68,98 64,88" fill="#FFA040"/>
  '''
    write_svg('cinderling', 'front', front)
    write_svg('cinderling', 'back', back)


# ─────────────────────────────────────────────────────────
# 10. COLDREIGN — GLACIAL stasis regent
# ─────────────────────────────────────────────────────────
def coldreign():
    tc = TYPE_COLORS['GLACIAL']
    front = f'''
  <!-- regal upright body: pale blue-white -->
  <path d="M64,28 Q84,36 88,60 Q90,84 80,104 L48,104 Q38,84 40,60 Q44,36 64,28" fill="#C8D8E8"/>
  <path d="M64,32 Q80,40 84,60 Q86,82 78,100 L50,100 Q42,82 44,60 Q48,40 64,32" fill="#D8E4F0"/>
  <!-- frost rings: suspended, unnatural stillness -->
  <ellipse cx="64" cy="48" rx="32" ry="4" fill="none" stroke="{tc}" stroke-width="1.5" opacity="0.5"/>
  <ellipse cx="64" cy="64" rx="36" ry="4" fill="none" stroke="{tc}" stroke-width="1.2" opacity="0.4"/>
  <ellipse cx="64" cy="80" rx="30" ry="3" fill="none" stroke="{tc}" stroke-width="1" opacity="0.3"/>
  <!-- crown: ice formation -->
  <polygon points="52,30 56,16 60,28" fill="{tc}" opacity="0.6"/>
  <polygon points="60,28 64,10 68,28" fill="{tc}" opacity="0.7"/>
  <polygon points="68,30 72,16 76,30" fill="{tc}" opacity="0.6"/>
  <!-- face: serene but unnervingly still -->
  <ellipse cx="64" cy="44" rx="14" ry="10" fill="#E0E8F4"/>
  <!-- eyes: pale, unblinking -->
  <ellipse cx="58" cy="42" rx="4" ry="3" fill="#A0C8E0"/>
  <ellipse cx="70" cy="42" rx="4" ry="3" fill="#A0C8E0"/>
  <circle cx="58" cy="42" r="1.5" fill="#406080"/>
  <circle cx="70" cy="42" r="1.5" fill="#406080"/>
  <!-- thin limbs -->
  <rect x="44" y="98" width="8" height="18" rx="2" fill="#C0D0E0"/>
  <rect x="76" y="98" width="8" height="18" rx="2" fill="#C0D0E0"/>
  <!-- frost mist base -->
  <ellipse cx="64" cy="116" rx="28" ry="6" fill="{tc}" opacity="0.15"/>
  '''
    back = f'''
  <!-- body rear -->
  <path d="M64,30 Q82,38 86,60 Q88,82 78,102 L50,102 Q40,82 42,60 Q46,38 64,30" fill="#C0D0E4"/>
  <path d="M64,34 Q78,42 82,60 Q84,80 76,98 L52,98 Q44,80 46,60 Q50,42 64,34" fill="#D0DCF0"/>
  <!-- frost rings rear -->
  <ellipse cx="64" cy="50" rx="30" ry="3" fill="none" stroke="{tc}" stroke-width="1.2" opacity="0.4"/>
  <ellipse cx="64" cy="66" rx="34" ry="3" fill="none" stroke="{tc}" stroke-width="1" opacity="0.35"/>
  <ellipse cx="64" cy="82" rx="28" ry="3" fill="none" stroke="{tc}" stroke-width="0.8" opacity="0.25"/>
  <!-- crown rear -->
  <polygon points="54,30 58,18 62,28" fill="{tc}" opacity="0.5"/>
  <polygon points="62,28 64,12 66,28" fill="{tc}" opacity="0.6"/>
  <polygon points="66,30 70,18 74,30" fill="{tc}" opacity="0.5"/>
  <!-- spine glow -->
  <line x1="64" y1="32" x2="64" y2="98" stroke="{tc}" stroke-width="2" opacity="0.2"/>
  <!-- legs rear -->
  <rect x="46" y="98" width="8" height="16" rx="2" fill="#C0D0E0"/>
  <rect x="74" y="98" width="8" height="16" rx="2" fill="#C0D0E0"/>
  '''
    write_svg('coldreign', 'front', front)
    write_svg('coldreign', 'back', back)


# ─────────────────────────────────────────────────────────
# 11. CREEPLINE — CRAWL infrastructure crawler
# ─────────────────────────────────────────────────────────
def creepline():
    tc = TYPE_COLORS['CRAWL']
    front = f'''
  <!-- cable-centipede body: segmented -->
  <ellipse cx="64" cy="62" rx="18" ry="12" fill="#2A3020"/>
  <ellipse cx="52" cy="70" rx="14" ry="10" fill="#283018"/>
  <ellipse cx="76" cy="70" rx="14" ry="10" fill="#283018"/>
  <ellipse cx="44" cy="78" rx="12" ry="8" fill="#243014"/>
  <ellipse cx="84" cy="78" rx="12" ry="8" fill="#243014"/>
  <!-- cable/vine legs — many, thin -->
  <path d="M38,74 L24,86 L20,84" stroke="#1E2810" stroke-width="2" fill="none"/>
  <path d="M34,80 L18,94 L14,92" stroke="#1E2810" stroke-width="2" fill="none"/>
  <path d="M90,74 L104,86 L108,84" stroke="#1E2810" stroke-width="2" fill="none"/>
  <path d="M94,80 L110,94 L114,92" stroke="#1E2810" stroke-width="2" fill="none"/>
  <path d="M48,82 L40,98 L38,96" stroke="#1E2810" stroke-width="1.5" fill="none"/>
  <path d="M80,82 L88,98 L90,96" stroke="#1E2810" stroke-width="1.5" fill="none"/>
  <!-- drain-vent segments -->
  <rect x="58" y="56" width="12" height="4" rx="1" fill="#1E2810"/>
  <rect x="46" y="64" width="10" height="3" rx="1" fill="#1E2810"/>
  <rect x="72" y="64" width="10" height="3" rx="1" fill="#1E2810"/>
  <!-- head: angular, duct-like -->
  <path d="M54,50 L64,38 L74,50 L70,58 L58,58 Z" fill="#344028"/>
  <!-- eyes: dim sensor nodes -->
  <circle cx="60" cy="48" r="3" fill="{tc}" filter="url(#glow)" opacity="0.7"/>
  <circle cx="68" cy="48" r="3" fill="{tc}" filter="url(#glow)" opacity="0.7"/>
  <!-- antennae: cable whiskers -->
  <path d="M58,42 L46,30 L42,32" stroke="#344028" stroke-width="1.5" fill="none"/>
  <path d="M70,42 L82,30 L86,32" stroke="#344028" stroke-width="1.5" fill="none"/>
  '''
    back = f'''
  <!-- segmented body rear -->
  <ellipse cx="64" cy="60" rx="18" ry="12" fill="#2A3020"/>
  <ellipse cx="56" cy="68" rx="14" ry="10" fill="#283018"/>
  <ellipse cx="72" cy="68" rx="14" ry="10" fill="#283018"/>
  <ellipse cx="48" cy="76" rx="12" ry="8" fill="#243014"/>
  <ellipse cx="80" cy="76" rx="12" ry="8" fill="#243014"/>
  <!-- segment lines -->
  <line x1="56" y1="56" x2="72" y2="56" stroke="#1E2810" stroke-width="2"/>
  <line x1="48" y1="64" x2="80" y2="64" stroke="#1E2810" stroke-width="1.5"/>
  <!-- cable legs rear -->
  <path d="M40,72 L26,84" stroke="#1E2810" stroke-width="2" fill="none"/>
  <path d="M36,78 L20,92" stroke="#1E2810" stroke-width="2" fill="none"/>
  <path d="M88,72 L102,84" stroke="#1E2810" stroke-width="2" fill="none"/>
  <path d="M92,78 L108,92" stroke="#1E2810" stroke-width="2" fill="none"/>
  <!-- tail segments trailing -->
  <ellipse cx="42" cy="84" rx="8" ry="6" fill="#1E2810"/>
  <ellipse cx="86" cy="84" rx="8" ry="6" fill="#1E2810"/>
  <!-- back of head -->
  <path d="M56,48 L64,40 L72,48 L68,56 L60,56 Z" fill="#344028"/>
  '''
    write_svg('creepline', 'front', front)
    write_svg('creepline', 'back', back)


# ─────────────────────────────────────────────────────────
# 12. AURALITH — PSYCHE memory monolith
# ─────────────────────────────────────────────────────────
def auralith():
    tc = TYPE_COLORS['PSYCHE']
    front = f'''
  <!-- heavy crystal cluster base -->
  <polygon points="40,110 34,70 44,44 56,36 64,32 72,36 84,44 94,70 88,110" fill="#2C1830"/>
  <polygon points="44,108 38,72 48,48 58,40 64,36 70,40 80,48 90,72 84,108" fill="#381E3C"/>
  <!-- crystal facets -->
  <polygon points="56,38 64,34 64,80 52,78" fill="#3E2244" opacity="0.6"/>
  <polygon points="72,38 64,34 64,80 76,78" fill="#4A2850" opacity="0.5"/>
  <!-- rune-like glow lines -->
  <path d="M52,56 L58,50 L64,56 L70,50 L76,56" stroke="{tc}" stroke-width="1.5" fill="none" filter="url(#glow)" opacity="0.6"/>
  <path d="M48,72 L56,66 L64,72 L72,66 L80,72" stroke="{tc}" stroke-width="1.2" fill="none" filter="url(#glow)" opacity="0.5"/>
  <path d="M50,88 L58,82 L64,88 L70,82 L78,88" stroke="{tc}" stroke-width="1" fill="none" filter="url(#glow)" opacity="0.4"/>
  <!-- oracle eye -->
  <ellipse cx="64" cy="58" rx="8" ry="10" fill="#1A0C20"/>
  <ellipse cx="64" cy="58" rx="5" ry="7" fill="{tc}" filter="url(#softglow)" opacity="0.8"/>
  <ellipse cx="64" cy="58" rx="2" ry="3" fill="#FFD0F0"/>
  <!-- minor floating crystal shards -->
  <rect x="24" y="50" width="6" height="8" rx="1" fill="#381E3C" opacity="0.5" transform="rotate(-15 27 54)"/>
  <rect x="98" y="48" width="5" height="7" rx="1" fill="#381E3C" opacity="0.5" transform="rotate(20 100 51)"/>
  <rect x="28" y="80" width="4" height="6" rx="1" fill="#381E3C" opacity="0.3" transform="rotate(10 30 83)"/>
  '''
    back = f'''
  <!-- monolith rear -->
  <polygon points="42,108 36,72 46,46 58,38 64,34 70,38 82,46 92,72 86,108" fill="#2C1830"/>
  <polygon points="46,106 40,72 50,50 60,42 64,38 68,42 78,50 88,72 82,106" fill="#341A38"/>
  <!-- rear facets -->
  <polygon points="58,40 64,36 64,78 54,76" fill="#3A2040" opacity="0.5"/>
  <polygon points="70,40 64,36 64,78 74,76" fill="#422648" opacity="0.4"/>
  <!-- rear rune glow -->
  <path d="M50,58 L58,52 L64,58 L70,52 L78,58" stroke="{tc}" stroke-width="1.2" fill="none" filter="url(#glow)" opacity="0.4"/>
  <path d="M48,76 L56,70 L64,76 L72,70 L80,76" stroke="{tc}" stroke-width="1" fill="none" filter="url(#glow)" opacity="0.35"/>
  <!-- spine glow -->
  <line x1="64" y1="38" x2="64" y2="106" stroke="{tc}" stroke-width="2" opacity="0.25"/>
  '''
    write_svg('auralith', 'front', front)
    write_svg('auralith', 'back', back)


# ─────────────────────────────────────────────────────────
# 13. NULLFORM — HOLLOW negative-space ghost
# ─────────────────────────────────────────────────────────
def nullform():
    tc = TYPE_COLORS['HOLLOW']
    front = f'''
  <!-- silhouette defined by absence -->
  <path d="M64,18 Q88,24 92,52 Q96,78 82,102 L46,102 Q32,78 36,52 Q40,24 64,18" fill="#0C0C10" stroke="#282830" stroke-width="0.5"/>
  <!-- void hollows: holes in the form -->
  <ellipse cx="52" cy="50" rx="8" ry="10" fill="#020204"/>
  <ellipse cx="76" cy="50" rx="8" ry="10" fill="#020204"/>
  <ellipse cx="64" cy="76" rx="10" ry="8" fill="#020204"/>
  <!-- self-erasing edges: fragments missing -->
  <path d="M40,36 Q36,32 38,26" stroke="#0C0C10" stroke-width="4" fill="none" opacity="0.6"/>
  <path d="M88,34 Q92,30 90,24" stroke="#0C0C10" stroke-width="4" fill="none" opacity="0.6"/>
  <path d="M36,80 Q30,84 32,92" stroke="#0C0C10" stroke-width="3" fill="none" opacity="0.5"/>
  <path d="M92,78 Q98,82 96,90" stroke="#0C0C10" stroke-width="3" fill="none" opacity="0.5"/>
  <!-- dim outline of where features should be -->
  <ellipse cx="52" cy="50" rx="10" ry="12" fill="none" stroke="{tc}" stroke-width="0.8" opacity="0.3"/>
  <ellipse cx="76" cy="50" rx="10" ry="12" fill="none" stroke="{tc}" stroke-width="0.8" opacity="0.3"/>
  <!-- barely-there eye pinpoints -->
  <circle cx="52" cy="50" r="1.5" fill="{tc}" filter="url(#glow)" opacity="0.5"/>
  <circle cx="76" cy="50" r="1.5" fill="{tc}" filter="url(#glow)" opacity="0.5"/>
  <!-- static/noise texture suggestion -->
  <circle cx="58" cy="34" r="0.8" fill="{tc}" opacity="0.2"/>
  <circle cx="70" cy="38" r="0.6" fill="{tc}" opacity="0.15"/>
  <circle cx="48" cy="68" r="0.7" fill="{tc}" opacity="0.2"/>
  <circle cx="80" cy="66" r="0.5" fill="{tc}" opacity="0.15"/>
  '''
    back = f'''
  <!-- rear silhouette -->
  <path d="M64,20 Q86,26 90,52 Q94,76 80,100 L48,100 Q34,76 38,52 Q42,26 64,20" fill="#0C0C10" stroke="#282830" stroke-width="0.5"/>
  <!-- void hollows rear -->
  <ellipse cx="54" cy="52" rx="7" ry="9" fill="#020204"/>
  <ellipse cx="74" cy="52" rx="7" ry="9" fill="#020204"/>
  <ellipse cx="64" cy="78" rx="8" ry="6" fill="#020204"/>
  <!-- erasing edges rear -->
  <path d="M42,38 Q38,34 40,28" stroke="#0C0C10" stroke-width="3" fill="none" opacity="0.5"/>
  <path d="M86,36 Q90,32 88,26" stroke="#0C0C10" stroke-width="3" fill="none" opacity="0.5"/>
  <!-- spine absence -->
  <line x1="64" y1="24" x2="64" y2="96" stroke="#020204" stroke-width="3" opacity="0.4"/>
  <!-- dim outlines -->
  <ellipse cx="54" cy="52" rx="9" ry="11" fill="none" stroke="{tc}" stroke-width="0.6" opacity="0.2"/>
  <ellipse cx="74" cy="52" rx="9" ry="11" fill="none" stroke="{tc}" stroke-width="0.6" opacity="0.2"/>
  '''
    write_svg('nullform', 'front', front)
    write_svg('nullform', 'back', back)


# ─────────────────────────────────────────────────────────
# 14. MIRIUM — FRACTURE+PSYCHE witness entity (archival/angelic)
# ─────────────────────────────────────────────────────────
def mirium():
    tc = TYPE_COLORS['FRACTURE']
    tc2 = TYPE_COLORS['PSYCHE']
    front = f'''
  <!-- luminous upright form -->
  <path d="M64,24 Q82,32 86,56 Q88,80 78,106 L50,106 Q40,80 42,56 Q46,32 64,24" fill="#E8E0F0" opacity="0.9"/>
  <path d="M64,28 Q78,36 82,56 Q84,78 76,102 L52,102 Q44,78 46,56 Q50,36 64,28" fill="#F0E8F8"/>
  <!-- archival wing shapes: translucent, halo-like -->
  <path d="M42,44 Q20,36 14,50 Q12,64 26,72 Q36,68 42,56" fill="{tc2}" opacity="0.15"/>
  <path d="M86,44 Q108,36 114,50 Q116,64 102,72 Q92,68 86,56" fill="{tc2}" opacity="0.15"/>
  <path d="M42,44 Q22,38 16,50 Q14,62 28,70" fill="none" stroke="{tc2}" stroke-width="0.8" opacity="0.4"/>
  <path d="M86,44 Q106,38 112,50 Q114,62 100,70" fill="none" stroke="{tc2}" stroke-width="0.8" opacity="0.4"/>
  <!-- fracture seam: vertical -->
  <line x1="64" y1="26" x2="64" y2="104" stroke="{tc}" stroke-width="1.5" opacity="0.3"/>
  <!-- face: serene -->
  <ellipse cx="64" cy="46" rx="12" ry="10" fill="#F4F0FA"/>
  <!-- eyes: luminous, knowing -->
  <ellipse cx="58" cy="44" rx="4" ry="3" fill="{tc2}" filter="url(#softglow)" opacity="0.8"/>
  <ellipse cx="70" cy="44" rx="4" ry="3" fill="{tc2}" filter="url(#softglow)" opacity="0.8"/>
  <circle cx="58" cy="44" r="1.2" fill="#FFFFFF"/>
  <circle cx="70" cy="44" r="1.2" fill="#FFFFFF"/>
  <!-- gentle mouth -->
  <path d="M60,52 Q64,54 68,52" stroke="{tc2}" stroke-width="0.6" fill="none" opacity="0.4"/>
  <!-- halo ring -->
  <ellipse cx="64" cy="26" rx="16" ry="4" fill="none" stroke="{tc2}" stroke-width="1" filter="url(#softglow)" opacity="0.5"/>
  <!-- floating sigils -->
  <circle cx="36" cy="60" r="2" fill="{tc}" opacity="0.3"/>
  <circle cx="92" cy="58" r="2" fill="{tc}" opacity="0.3"/>
  <circle cx="40" cy="84" r="1.5" fill="{tc2}" opacity="0.2"/>
  <circle cx="88" cy="82" r="1.5" fill="{tc2}" opacity="0.2"/>
  '''
    back = f'''
  <!-- luminous form rear -->
  <path d="M64,26 Q80,34 84,56 Q86,78 76,104 L52,104 Q42,78 44,56 Q48,34 64,26" fill="#E0D8EC" opacity="0.85"/>
  <path d="M64,30 Q76,38 80,56 Q82,76 74,100 L54,100 Q46,76 48,56 Q52,38 64,30" fill="#ECE4F4"/>
  <!-- wing shapes rear -->
  <path d="M44,46 Q24,38 18,52 Q16,64 30,70" fill="{tc2}" opacity="0.12"/>
  <path d="M84,46 Q104,38 110,52 Q112,64 98,70" fill="{tc2}" opacity="0.12"/>
  <!-- spine glow -->
  <line x1="64" y1="28" x2="64" y2="102" stroke="{tc}" stroke-width="2" opacity="0.25"/>
  <!-- halo rear -->
  <ellipse cx="64" cy="28" rx="14" ry="3" fill="none" stroke="{tc2}" stroke-width="0.8" filter="url(#softglow)" opacity="0.4"/>
  '''
    write_svg('mirium', 'front', front)
    write_svg('mirium', 'back', back)


# ─────────────────────────────────────────────────────────
# 15. VOIDREX — FRACTURE apex dragon (small, proportionally WRONG)
# ─────────────────────────────────────────────────────────
def voidrex():
    tc = TYPE_COLORS['FRACTURE']
    front = f'''
  <!-- deliberately small body: horror of indifference, not scale -->
  <!-- torso: compact but wrong proportions -->
  <path d="M64,44 Q80,48 84,64 Q86,80 76,92 L52,92 Q42,80 44,64 Q48,48 64,44" fill="#1A0C18"/>
  <path d="M64,48 Q76,52 80,64 Q82,78 74,88 L54,88 Q46,78 48,64 Q52,52 64,48" fill="#22101E"/>
  <!-- void seams: too many, glowing wrongly -->
  <line x1="52" y1="50" x2="48" y2="86" stroke="{tc}" stroke-width="1.5" filter="url(#glow)" opacity="0.7"/>
  <line x1="76" y1="50" x2="80" y2="86" stroke="{tc}" stroke-width="1.5" filter="url(#glow)" opacity="0.7"/>
  <line x1="58" y1="48" x2="56" y2="90" stroke="{tc}" stroke-width="1" filter="url(#glow)" opacity="0.5"/>
  <line x1="70" y1="48" x2="72" y2="90" stroke="{tc}" stroke-width="1" filter="url(#glow)" opacity="0.5"/>
  <line x1="44" y1="64" x2="84" y2="64" stroke="{tc}" stroke-width="0.8" filter="url(#glow)" opacity="0.4"/>
  <line x1="46" y1="76" x2="82" y2="76" stroke="{tc}" stroke-width="0.8" filter="url(#glow)" opacity="0.4"/>
  <!-- head: too large for body, unsettling -->
  <path d="M64,22 Q82,26 88,40 Q90,52 80,56 L48,56 Q38,52 40,40 Q46,26 64,22" fill="#1E1020"/>
  <!-- wrong-looking eyes: asymmetric, different sizes -->
  <circle cx="52" cy="38" r="7" fill="#0A040C"/>
  <circle cx="76" cy="40" r="5" fill="#0A040C"/>
  <circle cx="52" cy="38" r="4" fill="{tc}" filter="url(#glow)"/>
  <circle cx="76" cy="40" r="2.5" fill="{tc}" filter="url(#glow)"/>
  <circle cx="53" cy="37" r="1.5" fill="#FFD0E0"/>
  <circle cx="77" cy="39" r="1" fill="#FFD0E0"/>
  <!-- mouth: thin, too wide -->
  <path d="M44,50 Q64,56 84,50" stroke="{tc}" stroke-width="1" fill="none" opacity="0.6"/>
  <!-- vestigial wings: stunted, wrong -->
  <path d="M44,56 L28,44 L22,52 L34,58" fill="#1A0C18" opacity="0.7"/>
  <path d="M84,56 L100,44 L106,52 L94,58" fill="#1A0C18" opacity="0.7"/>
  <!-- thin wrong legs -->
  <rect x="50" y="90" width="6" height="18" rx="1" fill="#1A0C18"/>
  <rect x="72" y="90" width="6" height="18" rx="1" fill="#1A0C18"/>
  <!-- tail: jagged, partially undecided -->
  <path d="M64,88 Q56,96 50,100 Q54,102 48,110 Q56,106 52,116" stroke="#1A0C18" stroke-width="3" fill="none"/>
  <path d="M50,100 L46,98" stroke="{tc}" stroke-width="1" opacity="0.4"/>
  <path d="M48,110 L44,108" stroke="{tc}" stroke-width="1" opacity="0.3"/>
  <!-- void static around form -->
  <circle cx="32" cy="36" r="1.5" fill="{tc}" opacity="0.3"/>
  <circle cx="96" cy="34" r="1" fill="{tc}" opacity="0.25"/>
  <circle cx="38" cy="72" r="1" fill="{tc}" opacity="0.2"/>
  <circle cx="90" cy="70" r="1.5" fill="{tc}" opacity="0.2"/>
  <rect x="26" y="56" width="3" height="2" fill="{tc}" opacity="0.2" transform="rotate(20 27 57)"/>
  <rect x="100" y="60" width="2" height="3" fill="{tc}" opacity="0.15" transform="rotate(-10 101 61)"/>
  '''
    back = f'''
  <!-- small body rear -->
  <path d="M64,46 Q78,50 82,64 Q84,78 74,90 L54,90 Q44,78 46,64 Q50,50 64,46" fill="#1A0C18"/>
  <path d="M64,50 Q74,54 78,64 Q80,76 72,86 L56,86 Q48,76 50,64 Q54,54 64,50" fill="#201020"/>
  <!-- void seams rear -->
  <line x1="54" y1="52" x2="50" y2="84" stroke="{tc}" stroke-width="1.5" filter="url(#glow)" opacity="0.6"/>
  <line x1="74" y1="52" x2="78" y2="84" stroke="{tc}" stroke-width="1.5" filter="url(#glow)" opacity="0.6"/>
  <line x1="46" y1="64" x2="82" y2="64" stroke="{tc}" stroke-width="0.8" filter="url(#glow)" opacity="0.35"/>
  <!-- oversized head rear -->
  <path d="M64,24 Q80,28 86,40 Q88,50 78,54 L50,54 Q40,50 42,40 Q48,28 64,24" fill="#1E1020"/>
  <!-- vestigial wings rear -->
  <path d="M46,54 L30,44 L24,52 L36,56" fill="#1A0C18" opacity="0.6"/>
  <path d="M82,54 L98,44 L104,52 L92,56" fill="#1A0C18" opacity="0.6"/>
  <!-- spine seam -->
  <line x1="64" y1="28" x2="64" y2="88" stroke="{tc}" stroke-width="2" filter="url(#glow)" opacity="0.5"/>
  <!-- tail rear: more prominent -->
  <path d="M64,86 Q54,96 48,102 Q52,104 46,114 Q54,108 50,120" stroke="#1A0C18" stroke-width="4" fill="none"/>
  <path d="M48,102 L44,100" stroke="{tc}" stroke-width="1" opacity="0.4"/>
  <path d="M46,114 L42,112" stroke="{tc}" stroke-width="1" opacity="0.3"/>
  <!-- legs rear -->
  <rect x="52" y="88" width="6" height="16" rx="1" fill="#1A0C18"/>
  <rect x="70" y="88" width="6" height="16" rx="1" fill="#1A0C18"/>
  '''
    write_svg('voidrex', 'front', front)
    write_svg('voidrex', 'back', back)

# ─────────────────────────────────────────────────────────
# RUN ALL
# ─────────────────────────────────────────────────────────

# ============================================================
# BATCH 2: GROUP 1 PLACEHOLDER REPLACEMENTS
# ============================================================

# ─────────────────────────────────────────────────────────
# 1. MOORFYRE — full bog-flame spirit (replaces weezing)
#    Humanoid but liquid, blue-green fire with calm ancient face
#    Type: VERDANT (bog spirit)
# ─────────────────────────────────────────────────────────
def moorfyre():
    tc = TYPE_COLORS['VERDANT']
    front = f'''
  <!-- liquid fire body: humanoid but flowing -->
  <path d="M64,30 Q82,38 86,58 Q90,78 80,98 Q72,108 64,110 Q56,108 48,98 Q38,78 42,58 Q46,38 64,30"
        fill="#1A3828" opacity="0.9"/>
  <path d="M64,34 Q78,42 82,58 Q86,76 76,94 Q70,104 64,106 Q58,104 52,94 Q42,76 46,58 Q50,42 64,34"
        fill="#1E4430"/>
  <!-- blue-green flame wisps rising -->
  <path d="M52,34 Q48,22 52,14 Q54,20 56,28" fill="#40C8A0" opacity="0.5"/>
  <path d="M64,30 Q62,16 66,8 Q68,18 66,26" fill="#38B888" opacity="0.6"/>
  <path d="M76,34 Q80,22 76,12 Q74,20 72,28" fill="#40C8A0" opacity="0.5"/>
  <!-- inner glow -->
  <ellipse cx="64" cy="62" rx="16" ry="20" fill="#2A6848" opacity="0.5"/>
  <ellipse cx="64" cy="60" rx="10" ry="14" fill="#38A078" opacity="0.3"/>
  <!-- calm ancient face -->
  <ellipse cx="64" cy="52" rx="14" ry="12" fill="#1E4430" opacity="0.8"/>
  <!-- eyes: ancient, knowing, soft glow -->
  <ellipse cx="57" cy="50" rx="4" ry="3" fill="#80E8C0" filter="url(#softglow)" opacity="0.8"/>
  <ellipse cx="71" cy="50" rx="4" ry="3" fill="#80E8C0" filter="url(#softglow)" opacity="0.8"/>
  <circle cx="57" cy="50" r="1.2" fill="#C0FFF0"/>
  <circle cx="71" cy="50" r="1.2" fill="#C0FFF0"/>
  <!-- serene mouth line -->
  <path d="M58,58 Q64,61 70,58" stroke="#60C098" stroke-width="0.8" fill="none" opacity="0.5"/>
  <!-- liquid arm wisps -->
  <path d="M42,60 Q32,54 28,48 Q30,52 26,58" stroke="#1E4430" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M86,60 Q96,54 100,48 Q98,52 102,58" stroke="#1E4430" stroke-width="4" fill="none" stroke-linecap="round"/>
  <!-- dripping base -->
  <path d="M50,106 Q48,114 50,122" stroke="#1A3828" stroke-width="3" fill="none" opacity="0.5"/>
  <path d="M64,110 Q64,118 62,126" stroke="#1A3828" stroke-width="2" fill="none" opacity="0.4"/>
  <path d="M78,106 Q80,114 78,122" stroke="#1A3828" stroke-width="3" fill="none" opacity="0.5"/>
  '''
    back = f'''
  <!-- liquid fire body rear -->
  <path d="M64,32 Q80,40 84,58 Q88,76 78,96 Q70,106 64,108 Q58,106 50,96 Q40,76 44,58 Q48,40 64,32"
        fill="#1A3828" opacity="0.85"/>
  <path d="M64,36 Q76,44 80,58 Q84,74 74,92 Q68,102 64,104 Q60,102 54,92 Q44,74 48,58 Q52,44 64,36"
        fill="#1C3E2C"/>
  <!-- flame wisps from back -->
  <path d="M54,36 Q50,24 54,14" fill="#40C8A0" opacity="0.45"/>
  <path d="M64,32 Q62,18 66,10" fill="#38B888" opacity="0.5"/>
  <path d="M74,36 Q78,24 74,14" fill="#40C8A0" opacity="0.45"/>
  <!-- spine glow -->
  <line x1="64" y1="36" x2="64" y2="104" stroke="#60C098" stroke-width="2" opacity="0.25"/>
  <!-- arm wisps rear -->
  <path d="M44,58 Q34,52 30,46" stroke="#1C3E2C" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M84,58 Q94,52 98,46" stroke="#1C3E2C" stroke-width="4" fill="none" stroke-linecap="round"/>
  <!-- dripping base -->
  <path d="M52,104 Q50,114 52,120" stroke="#1A3828" stroke-width="3" fill="none" opacity="0.4"/>
  <path d="M76,104 Q78,114 76,120" stroke="#1A3828" stroke-width="3" fill="none" opacity="0.4"/>
  '''
    write_svg('moorfyre', 'front', front)
    write_svg('moorfyre', 'back', back)


# ─────────────────────────────────────────────────────────
# 2. BOGTANGLE — huge bog ambush predator (replaces muk)
#    Frogfish/carnivorous marsh plant hybrid with lure filament
#    Type: VENOM
# ─────────────────────────────────────────────────────────
def bogtangle():
    tc = TYPE_COLORS['VENOM']
    front = f'''
  <!-- massive low body: frogfish meets pitcher plant -->
  <ellipse cx="64" cy="82" rx="48" ry="28" fill="#1E2010"/>
  <ellipse cx="64" cy="78" rx="44" ry="26" fill="#283418"/>
  <!-- mottled marsh patches -->
  <ellipse cx="48" cy="74" rx="12" ry="8" fill="#2E3C1E" opacity="0.6"/>
  <ellipse cx="82" cy="76" rx="10" ry="7" fill="#344220" opacity="0.5"/>
  <ellipse cx="64" cy="86" rx="14" ry="6" fill="#2A361A" opacity="0.4"/>
  <!-- carnivorous maw: wide, pitcher-plant lipped -->
  <path d="M34,70 Q42,58 54,56 Q64,54 74,56 Q86,58 94,70" fill="#1A1C0C" stroke="#283418" stroke-width="1"/>
  <!-- inner maw: reddish-purple digestive -->
  <path d="M40,68 Q52,60 64,58 Q76,60 88,68" fill="{tc}" opacity="0.2"/>
  <!-- teeth: thorn-like -->
  <polygon points="42,68 44,62 46,68" fill="#3A4424"/>
  <polygon points="52,66 54,58 56,66" fill="#3A4424"/>
  <polygon points="72,66 74,58 76,66" fill="#3A4424"/>
  <polygon points="84,68 86,62 88,68" fill="#3A4424"/>
  <!-- lure filament: glowing bioluminescent tip -->
  <path d="M64,56 Q58,36 52,24 Q48,16 50,10" stroke="#344220" stroke-width="2" fill="none"/>
  <circle cx="50" cy="10" r="5" fill="{tc}" filter="url(#glow)" opacity="0.7"/>
  <circle cx="50" cy="10" r="2.5" fill="#D080D0"/>
  <!-- eyes: half-submerged, barely visible -->
  <circle cx="44" cy="70" r="4" fill="#0C0E06"/>
  <circle cx="84" cy="70" r="4" fill="#0C0E06"/>
  <circle cx="44" cy="70" r="2" fill="#A0B040" opacity="0.7"/>
  <circle cx="84" cy="70" r="2" fill="#A0B040" opacity="0.7"/>
  <!-- vine tendrils spread out -->
  <path d="M22,80 Q14,76 8,80 Q12,84 6,90" stroke="#1E2810" stroke-width="3" fill="none"/>
  <path d="M106,80 Q114,76 120,80 Q116,84 122,90" stroke="#1E2810" stroke-width="3" fill="none"/>
  <!-- mud base -->
  <ellipse cx="64" cy="106" rx="40" ry="8" fill="#161C0A" opacity="0.5"/>
  '''
    back = f'''
  <!-- massive body rear -->
  <ellipse cx="64" cy="82" rx="48" ry="28" fill="#1E2010"/>
  <ellipse cx="64" cy="78" rx="44" ry="26" fill="#263216"/>
  <!-- mottled patches -->
  <ellipse cx="50" cy="72" rx="14" ry="10" fill="#2E3C1E" opacity="0.5"/>
  <ellipse cx="80" cy="74" rx="12" ry="8" fill="#344220" opacity="0.4"/>
  <!-- lure from behind — curving over head -->
  <path d="M64,60 Q60,40 54,28 Q50,18 52,12" stroke="#344220" stroke-width="2" fill="none"/>
  <circle cx="52" cy="12" r="4" fill="{tc}" filter="url(#glow)" opacity="0.6"/>
  <!-- dorsal humps -->
  <ellipse cx="50" cy="64" rx="10" ry="6" fill="#2A361A"/>
  <ellipse cx="78" cy="66" rx="8" ry="5" fill="#2A361A"/>
  <!-- vine tendrils rear -->
  <path d="M20,82 Q12,78 6,82" stroke="#1E2810" stroke-width="3" fill="none"/>
  <path d="M108,82 Q116,78 122,82" stroke="#1E2810" stroke-width="3" fill="none"/>
  <!-- spine line -->
  <line x1="64" y1="58" x2="64" y2="98" stroke="{tc}" stroke-width="1.5" opacity="0.2"/>
  '''
    write_svg('bogtangle', 'front', front)
    write_svg('bogtangle', 'back', back)


# ─────────────────────────────────────────────────────────
# 3. SHROOMANCER — gaunt fungal necromancer (replaces parasect)
#    Split crown-cap, mycelium fingers, toxic bioluminescent lining
#    Type: VERDANT
# ─────────────────────────────────────────────────────────
def shroomancer():
    tc = TYPE_COLORS['VERDANT']
    front = f'''
  <!-- gaunt upright body -->
  <path d="M64,48 Q74,52 78,68 Q80,84 74,104 L54,104 Q48,84 50,68 Q54,52 64,48"
        fill="#1C1810"/>
  <path d="M64,52 Q72,56 74,68 Q76,82 72,100 L56,100 Q52,82 54,68 Q58,56 64,52"
        fill="#241E14"/>
  <!-- mycelium fingers: long, spindly -->
  <path d="M50,72 L36,64 L30,68 L26,62 L22,66" stroke="#1C1810" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M78,72 L92,64 L98,68 L102,62 L106,66" stroke="#1C1810" stroke-width="2" fill="none" stroke-linecap="round"/>
  <!-- finger tip glow -->
  <circle cx="22" cy="66" r="2" fill="{tc}" filter="url(#glow)" opacity="0.5"/>
  <circle cx="106" cy="66" r="2" fill="{tc}" filter="url(#glow)" opacity="0.5"/>
  <!-- split crown-cap mushroom head -->
  <path d="M36,46 Q40,18 64,12 Q88,18 92,46" fill="#2A2218"/>
  <!-- split down the middle -->
  <line x1="64" y1="14" x2="64" y2="46" stroke="#0E0C08" stroke-width="2"/>
  <!-- cap left half -->
  <path d="M38,44 Q42,20 64,14" fill="#322A1C" opacity="0.7"/>
  <!-- toxic bioluminescent lining under cap -->
  <path d="M40,46 Q52,42 64,46 Q76,42 88,46" fill="none" stroke="{tc}" stroke-width="2" filter="url(#glow)" opacity="0.6"/>
  <!-- gill lines under cap -->
  <line x1="44" y1="44" x2="48" y2="38" stroke="{tc}" stroke-width="0.8" opacity="0.4"/>
  <line x1="52" y1="44" x2="54" y2="36" stroke="{tc}" stroke-width="0.8" opacity="0.4"/>
  <line x1="76" y1="44" x2="74" y2="36" stroke="{tc}" stroke-width="0.8" opacity="0.4"/>
  <line x1="84" y1="44" x2="80" y2="38" stroke="{tc}" stroke-width="0.8" opacity="0.4"/>
  <!-- face: hollow, necromantic -->
  <ellipse cx="64" cy="40" rx="10" ry="8" fill="#1A1610"/>
  <!-- eyes: sunken, glowing -->
  <circle cx="58" cy="38" r="3" fill="#0C0A06"/>
  <circle cx="70" cy="38" r="3" fill="#0C0A06"/>
  <circle cx="58" cy="38" r="1.5" fill="{tc}" filter="url(#glow)"/>
  <circle cx="70" cy="38" r="1.5" fill="{tc}" filter="url(#glow)"/>
  <!-- thin legs -->
  <rect x="54" y="100" width="6" height="16" rx="1" fill="#1C1810"/>
  <rect x="68" y="100" width="6" height="16" rx="1" fill="#1C1810"/>
  <!-- spore particles -->
  <circle cx="38" cy="50" r="1.5" fill="{tc}" opacity="0.3"/>
  <circle cx="90" cy="48" r="1" fill="{tc}" opacity="0.25"/>
  <circle cx="44" cy="56" r="1" fill="{tc}" opacity="0.2"/>
  <circle cx="86" cy="54" r="1.2" fill="{tc}" opacity="0.2"/>
  '''
    back = f'''
  <!-- gaunt body rear -->
  <path d="M64,50 Q72,54 76,68 Q78,82 72,102 L56,102 Q50,82 52,68 Q56,54 64,50"
        fill="#1C1810"/>
  <path d="M64,54 Q70,58 72,68 Q74,80 70,98 L58,98 Q54,80 56,68 Q60,58 64,54"
        fill="#221C12"/>
  <!-- crown-cap rear: dome shape -->
  <path d="M38,46 Q42,20 64,14 Q86,20 90,46" fill="#2A2218"/>
  <!-- split -->
  <line x1="64" y1="16" x2="64" y2="46" stroke="#0E0C08" stroke-width="2"/>
  <!-- bioluminescent lining rear -->
  <path d="M42,46 Q53,42 64,46 Q75,42 86,46" fill="none" stroke="{tc}" stroke-width="1.5" filter="url(#glow)" opacity="0.5"/>
  <!-- mycelium arms rear -->
  <path d="M52,70 L38,62 L32,66" stroke="#1C1810" stroke-width="2" fill="none"/>
  <path d="M76,70 L90,62 L96,66" stroke="#1C1810" stroke-width="2" fill="none"/>
  <!-- spine line -->
  <line x1="64" y1="46" x2="64" y2="100" stroke="{tc}" stroke-width="1.5" opacity="0.2"/>
  <!-- legs rear -->
  <rect x="56" y="98" width="5" height="14" rx="1" fill="#1C1810"/>
  <rect x="67" y="98" width="5" height="14" rx="1" fill="#1C1810"/>
  '''
    write_svg('shroomancer', 'front', front)
    write_svg('shroomancer', 'back', back)


# ─────────────────────────────────────────────────────────
# 4. ASHCOIL — serpentine lava reptile (replaces charmeleon)
#    Three-foot, split tail-flame, black sclera/orange eyes
#    Type: EMBER
# ─────────────────────────────────────────────────────────
def ashcoil():
    tc = TYPE_COLORS['EMBER']
    front = f'''
  <!-- serpentine upright body: coiled posture -->
  <path d="M64,36 Q78,40 82,56 Q86,72 80,88 Q74,100 64,104 Q54,100 48,88 Q42,72 46,56 Q50,40 64,36"
        fill="#2A2228"/>
  <path d="M64,40 Q74,44 78,56 Q82,70 76,86 Q70,96 64,100 Q58,96 52,86 Q46,70 50,56 Q54,44 64,40"
        fill="#342A30"/>
  <!-- lava seam lines -->
  <path d="M52,48 Q54,60 50,72 Q48,82 52,90" stroke="{tc}" stroke-width="1.5" fill="none" opacity="0.6"/>
  <path d="M76,48 Q74,60 78,72 Q80,82 76,90" stroke="{tc}" stroke-width="1.5" fill="none" opacity="0.6"/>
  <path d="M64,42 Q62,56 64,68 Q66,80 64,92" stroke="{tc}" stroke-width="1" fill="none" opacity="0.4"/>
  <!-- scale texture suggestion -->
  <path d="M56,56 L60,54 L64,56 L68,54 L72,56" stroke="#3E3438" stroke-width="1" fill="none" opacity="0.5"/>
  <path d="M54,68 L58,66 L62,68 L66,66 L70,68 L74,66" stroke="#3E3438" stroke-width="1" fill="none" opacity="0.5"/>
  <!-- head: angular reptilian -->
  <path d="M50,34 Q54,22 64,18 Q74,22 78,34 L72,40 L56,40 Z" fill="#342A30"/>
  <path d="M52,32 Q56,24 64,20 Q72,24 76,32" fill="#3A3036"/>
  <!-- eyes: black sclera, orange iris -->
  <circle cx="56" cy="28" r="5" fill="#0A0808"/>
  <circle cx="72" cy="28" r="5" fill="#0A0808"/>
  <circle cx="57" cy="27" r="2.5" fill="{tc}" filter="url(#glow)"/>
  <circle cx="73" cy="27" r="2.5" fill="{tc}" filter="url(#glow)"/>
  <circle cx="57" cy="27" r="1" fill="#FFD060"/>
  <circle cx="73" cy="27" r="1" fill="#FFD060"/>
  <!-- snout -->
  <path d="M58,34 Q64,38 70,34" stroke="#2A2228" stroke-width="1" fill="none"/>
  <!-- split tail-flame -->
  <path d="M58,100 Q52,108 46,114 Q50,112 48,120" stroke="#342A30" stroke-width="3" fill="none"/>
  <path d="M70,100 Q76,108 82,114 Q78,112 80,120" stroke="#342A30" stroke-width="3" fill="none"/>
  <!-- flame tips -->
  <path d="M46,114 Q44,118 48,122 Q46,120 48,124" fill="{tc}" filter="url(#glow)" opacity="0.8"/>
  <path d="M82,114 Q84,118 80,122 Q82,120 80,124" fill="{tc}" filter="url(#glow)" opacity="0.8"/>
  <!-- small forelimbs -->
  <path d="M48,60 L38,56 L34,60" stroke="#2A2228" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <path d="M80,60 L90,56 L94,60" stroke="#2A2228" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  '''
    back = f'''
  <!-- serpentine body rear -->
  <path d="M64,38 Q76,42 80,56 Q84,70 78,86 Q72,98 64,102 Q56,98 50,86 Q44,70 48,56 Q52,42 64,38"
        fill="#2A2228"/>
  <path d="M64,42 Q72,46 76,56 Q80,68 74,84 Q68,94 64,98 Q60,94 54,84 Q48,68 52,56 Q56,46 64,42"
        fill="#302830"/>
  <!-- lava seams rear -->
  <path d="M54,50 Q56,62 52,74" stroke="{tc}" stroke-width="1.2" fill="none" opacity="0.5"/>
  <path d="M74,50 Q72,62 76,74" stroke="{tc}" stroke-width="1.2" fill="none" opacity="0.5"/>
  <!-- spine ridge -->
  <line x1="64" y1="38" x2="64" y2="96" stroke="{tc}" stroke-width="2" opacity="0.3"/>
  <!-- back of head -->
  <path d="M52,36 Q58,26 64,22 Q70,26 76,36" fill="#342A30"/>
  <!-- split tail from rear — more prominent -->
  <path d="M56,98 Q48,108 42,116 Q46,114 44,124" stroke="#2A2228" stroke-width="4" fill="none"/>
  <path d="M72,98 Q80,108 86,116 Q82,114 84,124" stroke="#2A2228" stroke-width="4" fill="none"/>
  <path d="M42,116 Q40,120 44,126" fill="{tc}" filter="url(#glow)" opacity="0.7"/>
  <path d="M86,116 Q88,120 84,126" fill="{tc}" filter="url(#glow)" opacity="0.7"/>
  '''
    write_svg('ashcoil', 'front', front)
    write_svg('ashcoil', 'back', back)


# ─────────────────────────────────────────────────────────
# 5. BRIMHOUND — hellhound of compacted black ash (replaces arcanine)
#    Ember seams, cinder tracks, massive presence
#    Type: EMBER
# ─────────────────────────────────────────────────────────
def brimhound():
    tc = TYPE_COLORS['EMBER']
    front = f'''
  <!-- massive hound body: compacted black ash -->
  <ellipse cx="64" cy="70" rx="38" ry="26" fill="#141014"/>
  <ellipse cx="64" cy="68" rx="34" ry="22" fill="#1C1618"/>
  <!-- ember seam cracks across body -->
  <path d="M36,60 Q42,66 38,74" stroke="{tc}" stroke-width="1.5" fill="none" opacity="0.6"/>
  <path d="M92,58 Q86,64 90,72" stroke="{tc}" stroke-width="1.5" fill="none" opacity="0.6"/>
  <path d="M56,58 Q58,66 54,74" stroke="{tc}" stroke-width="1" fill="none" opacity="0.5"/>
  <path d="M72,56 Q70,64 74,72" stroke="{tc}" stroke-width="1" fill="none" opacity="0.5"/>
  <path d="M64,54 L64,80" stroke="{tc}" stroke-width="0.8" fill="none" opacity="0.3"/>
  <!-- powerful legs -->
  <rect x="30" y="86" width="14" height="26" rx="3" fill="#141014"/>
  <rect x="84" y="86" width="14" height="26" rx="3" fill="#141014"/>
  <rect x="46" y="88" width="10" height="24" rx="2" fill="#181218"/>
  <rect x="72" y="88" width="10" height="24" rx="2" fill="#181218"/>
  <!-- ember glow at paw base -->
  <ellipse cx="37" cy="112" rx="6" ry="2" fill="{tc}" opacity="0.25"/>
  <ellipse cx="91" cy="112" rx="6" ry="2" fill="{tc}" opacity="0.25"/>
  <!-- massive head -->
  <path d="M40,42 Q46,26 64,20 Q82,26 88,42 L82,52 L46,52 Z" fill="#1C1618"/>
  <path d="M44,40 Q50,28 64,24 Q78,28 84,40" fill="#201A1E"/>
  <!-- muzzle: dark with ember glow inside -->
  <path d="M52,46 Q64,54 76,46" fill="#0E0A0C"/>
  <path d="M56,48 Q64,52 72,48" stroke="{tc}" stroke-width="1" fill="none" opacity="0.4"/>
  <!-- eyes: deep ember orange -->
  <circle cx="52" cy="36" r="5" fill="#0A0608"/>
  <circle cx="76" cy="36" r="5" fill="#0A0608"/>
  <circle cx="53" cy="35" r="3" fill="{tc}" filter="url(#glow)"/>
  <circle cx="77" cy="35" r="3" fill="{tc}" filter="url(#glow)"/>
  <circle cx="53" cy="35" r="1.2" fill="#FFD060"/>
  <circle cx="77" cy="35" r="1.2" fill="#FFD060"/>
  <!-- pointed ears -->
  <polygon points="42,38 34,16 50,32" fill="#1C1618"/>
  <polygon points="86,38 94,16 78,32" fill="#1C1618"/>
  <!-- mane: ash wisps -->
  <path d="M44,48 Q38,42 34,50 Q36,44 30,48" stroke="#141014" stroke-width="3" fill="none" opacity="0.7"/>
  <path d="M84,48 Q90,42 94,50 Q92,44 98,48" stroke="#141014" stroke-width="3" fill="none" opacity="0.7"/>
  <!-- cinder trail particles -->
  <circle cx="34" cy="114" r="1.5" fill="{tc}" opacity="0.3"/>
  <circle cx="94" cy="114" r="1" fill="{tc}" opacity="0.25"/>
  <circle cx="50" cy="116" r="1" fill="{tc}" opacity="0.2"/>
  '''
    back = f'''
  <!-- massive body rear -->
  <ellipse cx="64" cy="70" rx="38" ry="26" fill="#141014"/>
  <ellipse cx="64" cy="68" rx="34" ry="22" fill="#1A1418"/>
  <!-- ember seams rear -->
  <path d="M40,58 Q44,66 40,74" stroke="{tc}" stroke-width="1.2" fill="none" opacity="0.5"/>
  <path d="M88,56 Q84,64 88,72" stroke="{tc}" stroke-width="1.2" fill="none" opacity="0.5"/>
  <!-- spine ember line -->
  <line x1="64" y1="38" x2="64" y2="82" stroke="{tc}" stroke-width="2" opacity="0.3"/>
  <!-- back of head -->
  <path d="M44,42 Q50,28 64,22 Q78,28 84,42" fill="#1C1618"/>
  <!-- ears rear -->
  <polygon points="44,38 36,18 52,34" fill="#1C1618"/>
  <polygon points="84,38 92,18 76,34" fill="#1C1618"/>
  <!-- mane wisps rear -->
  <path d="M46,46 Q40,40 36,48" stroke="#141014" stroke-width="3" fill="none" opacity="0.6"/>
  <path d="M82,46 Q88,40 92,48" stroke="#141014" stroke-width="3" fill="none" opacity="0.6"/>
  <!-- tail: thick, ember-tipped -->
  <path d="M64,54 Q56,44 48,40 Q52,38 46,32" stroke="#141014" stroke-width="5" fill="none" stroke-linecap="round"/>
  <circle cx="46" cy="32" r="4" fill="{tc}" filter="url(#glow)" opacity="0.5"/>
  <!-- legs rear -->
  <rect x="32" y="86" width="12" height="24" rx="3" fill="#141014"/>
  <rect x="84" y="86" width="12" height="24" rx="3" fill="#141014"/>
  <!-- cinder trail -->
  <circle cx="36" cy="112" r="1.5" fill="{tc}" opacity="0.25"/>
  <circle cx="92" cy="112" r="1" fill="{tc}" opacity="0.2"/>
  '''
    write_svg('brimhound', 'front', front)
    write_svg('brimhound', 'back', back)

# ─────────────────────────────────────────────────────────

# ============================================================
# BATCH 3: GROUP 2 PLACEHOLDER REPLACEMENTS
# ============================================================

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

# ============================================================
# BATCH 4: MISSING REQUIRED VESTIGEN
# ============================================================

# ─────────────────────────────────────────────────────────
# tanglevine — VERDANT
# ─────────────────────────────────────────────────────────
def tanglevine():
    tc = TYPE_COLORS['VERDANT']
    front = f'''
  <!-- serpentine vine body -->
  <path d="M64,24 Q76,30 80,48 Q84,68 64,80 Q44,92 50,110 Q54,120 70,120" stroke="#1E4430" stroke-width="14" fill="none" stroke-linecap="round"/>
  <path d="M64,24 Q76,30 80,48 Q84,68 64,80 Q44,92 50,110 Q54,120 70,120" stroke="#2A6848" stroke-width="10" fill="none" stroke-linecap="round"/>
  <!-- coiling tendrils -->
  <path d="M80,48 Q94,54 88,68 Q82,82 64,80" stroke="#2A6848" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M50,110 Q32,106 38,92 Q42,84 64,80" stroke="#2A6848" stroke-width="4" fill="none" stroke-linecap="round"/>
  <!-- leafy crown -->
  <path d="M64,18 L54,8 L64,12 L74,8 Z" fill="#38A078"/>
  <path d="M64,18 L48,16 L60,22 Z" fill="#38A078"/>
  <path d="M64,18 L80,16 L68,22 Z" fill="#38A078"/>
  <path d="M64,24 L56,14 L64,18 L72,14 Z" fill="#40C8A0"/>
  <!-- eyes: small beads -->
  <circle cx="60" cy="26" r="2.5" fill="#1A3828"/>
  <circle cx="68" cy="26" r="2.5" fill="#1A3828"/>
  <circle cx="60" cy="26" r="1" fill="{tc}" filter="url(#glow)"/>
  <circle cx="68" cy="26" r="1" fill="{tc}" filter="url(#glow)"/>
  <!-- glowing veins -->
  <path d="M64,30 Q74,38 72,50 Q66,66 54,72" stroke="{tc}" stroke-width="1.5" fill="none" filter="url(#glow)" opacity="0.6"/>
  '''
    back = f'''
  <!-- serpentine vine body rear -->
  <path d="M64,24 Q76,30 80,48 Q84,68 64,80 Q44,92 50,110 Q54,120 70,120" stroke="#1A3828" stroke-width="14" fill="none" stroke-linecap="round"/>
  <path d="M64,24 Q76,30 80,48 Q84,68 64,80 Q44,92 50,110 Q54,120 70,120" stroke="#1E4430" stroke-width="10" fill="none" stroke-linecap="round"/>
  <!-- tendrils rear -->
  <path d="M80,48 Q94,54 88,68 Q82,82 64,80" stroke="#2A6848" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.7"/>
  <path d="M50,110 Q32,106 38,92 Q42,84 64,80" stroke="#2A6848" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.7"/>
  <!-- rear spine glow -->
  <path d="M64,24 Q76,30 80,48 Q84,68 64,80 Q44,92 50,110 Q54,120 70,120" stroke="{tc}" stroke-width="2" fill="none" filter="url(#glow)" opacity="0.4"/>
  <!-- crown rear -->
  <path d="M64,16 L52,6 L64,10 L76,6 Z" fill="#2A6848"/>
  <path d="M64,16 L46,14 L58,20 Z" fill="#2A6848"/>
  <path d="M64,16 L82,14 L70,20 Z" fill="#2A6848"/>
  '''
    write_svg('tanglevine', 'front', front)
    write_svg('tanglevine', 'back', back)

# ─────────────────────────────────────────────────────────
# bublin — TIDE
# ─────────────────────────────────────────────────────────
def bublin():
    tc = TYPE_COLORS['TIDE']
    front = f'''
  <!-- translucent dome body -->
  <ellipse cx="64" cy="60" rx="28" ry="26" fill="#1C3858" opacity="0.8"/>
  <ellipse cx="64" cy="58" rx="24" ry="22" fill="#285888" opacity="0.7"/>
  <ellipse cx="60" cy="50" rx="8" ry="5" fill="#5898D8" opacity="0.6"/>
  <!-- water droplet tail hanging from base -->
  <path d="M64,86 Q72,96 64,108 Q56,96 64,86" fill="#285888" opacity="0.8"/>
  <path d="M64,90 Q68,98 64,104 Q60,98 64,90" fill="#1C3858" opacity="0.6"/>
  <!-- internal core float -->
  <circle cx="64" cy="62" r="10" fill="#0C1C30"/>
  <circle cx="64" cy="62" r="8" fill="#1A3858"/>
  <!-- bubble eyes -->
  <circle cx="56" cy="60" r="3" fill="#102038"/>
  <circle cx="72" cy="60" r="3" fill="#102038"/>
  <circle cx="56" cy="60" r="1" fill="{tc}" filter="url(#glow)"/>
  <circle cx="72" cy="60" r="1" fill="{tc}" filter="url(#glow)"/>
  <!-- highlight arc -->
  <path d="M44,48 Q64,34 84,48" stroke="#78B8F0" stroke-width="2" fill="none" opacity="0.4"/>
  '''
    back = f'''
  <!-- dome body rear -->
  <ellipse cx="64" cy="60" rx="28" ry="26" fill="#183050" opacity="0.9"/>
  <ellipse cx="64" cy="58" rx="24" ry="22" fill="#204870" opacity="0.8"/>
  <!-- tail rear -->
  <path d="M64,86 Q72,96 64,108 Q56,96 64,86" fill="#204870" opacity="0.9"/>
  <path d="M64,90 Q68,98 64,104 Q60,98 64,90" fill="#183050" opacity="0.7"/>
  <!-- inner core rear barely visible -->
  <circle cx="64" cy="60" r="10" fill="#102038" opacity="0.8"/>
  <!-- dorsal glow line -->
  <path d="M64,36 Q64,60 64,84" stroke="{tc}" stroke-width="2" fill="none" opacity="0.3"/>
  '''
    write_svg('bublin', 'front', front)
    write_svg('bublin', 'back', back)

# ─────────────────────────────────────────────────────────
# frondling — VERDANT
# ─────────────────────────────────────────────────────────
def frondling():
    tc = TYPE_COLORS['VERDANT']
    front = f'''
  <!-- round compact body grub-like -->
  <ellipse cx="64" cy="74" rx="22" ry="18" fill="#2A3818"/>
  <ellipse cx="64" cy="72" rx="18" ry="14" fill="#384820"/>
  <!-- ribbed segments -->
  <path d="M46,74 Q64,80 82,74" stroke="#1E2C10" stroke-width="1.5" fill="none"/>
  <path d="M48,80 Q64,86 80,80" stroke="#1E2C10" stroke-width="1.5" fill="none"/>
  <!-- fern frond wings -->
  <path d="M46,68 Q24,60 12,44 Q30,52 48,60" fill="#38A078" stroke="#1E4430" stroke-width="1"/>
  <path d="M82,68 Q104,60 116,44 Q98,52 80,60" fill="#38A078" stroke="#1E4430" stroke-width="1"/>
  <path d="M44,72 Q20,68 10,58 Q28,64 46,68" fill="#2A6848" opacity="0.8"/>
  <path d="M84,72 Q108,68 118,58 Q100,64 82,68" fill="#2A6848" opacity="0.8"/>
  <!-- head section -->
  <ellipse cx="64" cy="60" rx="14" ry="10" fill="#2A3818"/>
  <circle cx="58" cy="58" r="3" fill="#1A2810"/>
  <circle cx="70" cy="58" r="3" fill="#1A2810"/>
  <circle cx="58" cy="58" r="1.5" fill="{tc}" filter="url(#glow)"/>
  <circle cx="70" cy="58" r="1.5" fill="{tc}" filter="url(#glow)"/>
  <!-- tiny feeding legs -->
  <rect x="52" y="90" width="4" height="6" rx="2" fill="#1E2C10"/>
  <rect x="60" y="92" width="4" height="6" rx="2" fill="#1E2C10"/>
  <rect x="64" y="92" width="4" height="6" rx="2" fill="#1E2C10"/>
  <rect x="72" y="90" width="4" height="6" rx="2" fill="#1E2C10"/>
  '''
    back = f'''
  <!-- grub body rear -->
  <ellipse cx="64" cy="74" rx="22" ry="18" fill="#1E2C10"/>
  <ellipse cx="64" cy="72" rx="18" ry="14" fill="#2A3818"/>
  <!-- rear ribbed segments -->
  <path d="M46,70 Q64,76 82,70" stroke="#16200A" stroke-width="1.5" fill="none"/>
  <path d="M48,76 Q64,82 80,76" stroke="#16200A" stroke-width="1.5" fill="none"/>
  <path d="M52,82 Q64,88 76,82" stroke="#16200A" stroke-width="1.5" fill="none"/>
  <!-- wide fern wings dominating from behind -->
  <path d="M48,66 Q24,56 10,40 Q32,50 50,56" fill="#2A6848" stroke="#1E4430" stroke-width="1.5"/>
  <path d="M80,66 Q104,56 118,40 Q96,50 78,56" fill="#2A6848" stroke="#1E4430" stroke-width="1.5"/>
  <!-- dorsal spine line -->
  <line x1="64" y1="56" x2="64" y2="88" stroke="{tc}" stroke-width="1.2" opacity="0.4"/>
  '''
    write_svg('frondling', 'front', front)
    write_svg('frondling', 'back', back)

# ─────────────────────────────────────────────────────────
# willowsp — GALE
# ─────────────────────────────────────────────────────────
def willowsp():
    tc = TYPE_COLORS['GALE']
    front = f'''
  <!-- wispy elongated cloud form -->
  <path d="M64,24 Q78,34 72,56 Q66,78 64,104 Q62,78 56,56 Q50,34 64,24" fill="#4B667D" opacity="0.85"/>
  <path d="M64,32 Q74,40 68,58 Q64,74 64,96 Q64,74 60,58 Q54,40 64,32" fill="#759CBF" opacity="0.75"/>
  <!-- luminous gale core -->
  <circle cx="64" cy="48" r="8" fill="#E6FAFF" filter="url(#glow)"/>
  <circle cx="64" cy="48" r="4" fill="#FFFFFF"/>
  <!-- trailing filament hairs -->
  <path d="M64,24 Q80,28 84,40 Q88,52 76,64" stroke="#759CBF" stroke-width="2.5" fill="none" opacity="0.6"/>
  <path d="M64,24 Q48,28 44,40 Q40,52 52,64" stroke="#759CBF" stroke-width="2.5" fill="none" opacity="0.6"/>
  <path d="M72,36 Q88,44 86,56 Q84,68 76,80" stroke="#759CBF" stroke-width="1.5" fill="none" opacity="0.5"/>
  <path d="M56,36 Q40,44 42,56 Q44,68 52,80" stroke="#759CBF" stroke-width="1.5" fill="none" opacity="0.5"/>
  <!-- eyes inside core -->
  <circle cx="60" cy="48" r="1.5" fill="#283A48"/>
  <circle cx="68" cy="48" r="1.5" fill="#283A48"/>
  <!-- floating wind streaks -->
  <path d="M40,70 Q48,74 52,70" stroke="{tc}" stroke-width="1" fill="none" opacity="0.4"/>
  <path d="M88,70 Q80,74 76,70" stroke="{tc}" stroke-width="1" fill="none" opacity="0.4"/>
  '''
    back = f'''
  <!-- elongated back form -->
  <path d="M64,24 Q76,34 70,56 Q66,76 64,100 Q62,76 58,56 Q52,34 64,24" fill="#364A5E" opacity="0.9"/>
  <path d="M64,30 Q72,38 68,56 Q65,72 64,90 Q63,72 60,56 Q56,38 64,30" fill="#4B667D" opacity="0.8"/>
  <!-- obscured core -->
  <circle cx="64" cy="48" r="10" fill="#759CBF" filter="url(#glow)" opacity="0.4"/>
  <!-- trailing hairs rear -->
  <path d="M64,26 Q82,30 86,44 Q90,56 78,68" stroke="#4B667D" stroke-width="2" fill="none" opacity="0.7"/>
  <path d="M64,26 Q46,30 42,44 Q38,56 50,68" stroke="#4B667D" stroke-width="2" fill="none" opacity="0.7"/>
  <!-- faint spine wind line -->
  <line x1="64" y1="36" x2="64" y2="88" stroke="{tc}" stroke-width="1.5" opacity="0.3"/>
  '''
    write_svg('willowsp', 'front', front)
    write_svg('willowsp', 'back', back)

# ─────────────────────────────────────────────────────────
# murklet — DEEP
# ─────────────────────────────────────────────────────────
def murklet():
    tc = TYPE_COLORS['DEEP']
    front = f'''
  <!-- squat bottom dweller -->
  <ellipse cx="64" cy="80" rx="36" ry="20" fill="#0C1420"/>
  <ellipse cx="64" cy="76" rx="32" ry="16" fill="#142438"/>
  <!-- wide flat head -->
  <ellipse cx="64" cy="62" rx="28" ry="14" fill="#0C1420"/>
  <path d="M38,62 Q64,74 90,62 Q64,50 38,62" fill="#1A2D44"/>
  <!-- vestigial fin-arms -->
  <path d="M32,74 L18,80 L22,86 Z" fill="#142438" stroke="#0A101C" stroke-width="1"/>
  <path d="M96,74 L110,80 L106,86 Z" fill="#142438" stroke="#0A101C" stroke-width="1"/>
  <path d="M42,88 L30,96 L36,102 Z" fill="#0C1420" stroke="#0A101C" stroke-width="1"/>
  <path d="M86,88 L98,96 L92,102 Z" fill="#0C1420" stroke="#0A101C" stroke-width="1"/>
  <!-- glowing bioluminescent spots -->
  <circle cx="46" cy="62" r="2.5" fill="{tc}" filter="url(#glow)"/>
  <circle cx="82" cy="62" r="2.5" fill="{tc}" filter="url(#glow)"/>
  <circle cx="56" cy="82" r="1.5" fill="#E0F0FF" filter="url(#glow)"/>
  <circle cx="64" cy="84" r="1.5" fill="#E0F0FF" filter="url(#glow)"/>
  <circle cx="72" cy="82" r="1.5" fill="#E0F0FF" filter="url(#glow)"/>
  <!-- blank fishy eyes -->
  <circle cx="52" cy="56" r="3" fill="#E0F0FF"/>
  <circle cx="76" cy="56" r="3" fill="#E0F0FF"/>
  <circle cx="52" cy="56" r="1" fill="#04080E"/>
  <circle cx="76" cy="56" r="1" fill="#04080E"/>
  <!-- wide murky mouth -->
  <path d="M54,66 Q64,70 74,66" stroke="#0A101C" stroke-width="1.5" fill="none"/>
  '''
    back = f'''
  <!-- squat rear -->
  <ellipse cx="64" cy="78" rx="36" ry="20" fill="#0A101C"/>
  <ellipse cx="64" cy="74" rx="32" ry="16" fill="#101C2E"/>
  <!-- back of wide head -->
  <ellipse cx="64" cy="60" rx="28" ry="14" fill="#0A101C"/>
  <path d="M38,60 Q64,72 90,60 Q64,48 38,60" fill="#142438"/>
  <!-- fin-arms rear -->
  <path d="M34,74 L20,78 L26,84 Z" fill="#0C1420"/>
  <path d="M94,74 L108,78 L102,84 Z" fill="#0C1420"/>
  <!-- dorsal spots -->
  <circle cx="54" cy="64" r="2" fill="{tc}" filter="url(#glow)" opacity="0.6"/>
  <circle cx="74" cy="64" r="2" fill="{tc}" filter="url(#glow)" opacity="0.6"/>
  <circle cx="64" cy="58" r="2" fill="{tc}" filter="url(#glow)" opacity="0.8"/>
  <!-- dorsal ridge -->
  <line x1="64" y1="52" x2="64" y2="88" stroke="#1A2D44" stroke-width="2"/>
  '''
    write_svg('murklet', 'front', front)
    write_svg('murklet', 'back', back)

# ─────────────────────────────────────────────────────────

# ============================================================
# RUN ALL
# ============================================================
if __name__ == '__main__':
    os.makedirs(OUT_FRONT, exist_ok=True)
    os.makedirs(OUT_BACK, exist_ok=True)
    print("Generating all 25 vestigen sprites (50 SVGs)...\n")
    # Batch 1: Originals
    thornback()
    gridwraith()
    corrodent()
    pressurling()
    ashveil()
    bleachsnout()
    lockjaw()
    riftshard()
    cinderling()
    coldreign()
    creepline()
    auralith()
    nullform()
    mirium()
    voidrex()
    # Batch 2: Group 1 Replacements
    moorfyre()
    bogtangle()
    shroomancer()
    ashcoil()
    brimhound()
    # Batch 3: Group 2 Replacements
    coilvault()
    cliffgorath()
    cogmind()
    glimspect()
    dawntalon()
    # Batch 4: Missing Required Vestigen
    tanglevine()
    bublin()
    frondling()
    willowsp()
    murklet()
    print(f"\nDone — 60 SVGs in {OUT_FRONT}/ and {OUT_BACK}/")
