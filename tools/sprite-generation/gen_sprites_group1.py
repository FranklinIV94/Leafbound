#!/usr/bin/env python3
"""Generate Group 1 placeholder replacement vestigen SVGs."""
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
if __name__ == '__main__':
    os.makedirs(OUT_FRONT, exist_ok=True)
    os.makedirs(OUT_BACK, exist_ok=True)
    print("Group 1 — Generating placeholder replacement sprites...\n")
    moorfyre()
    bogtangle()
    shroomancer()
    ashcoil()
    brimhound()
    print(f"\nDone — 10 SVGs (5 front + 5 back)")
