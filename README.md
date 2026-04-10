# Leafbound

A top-down creature-collecting RPG built as an Electron desktop app. Leafbound runs in a custom
JavaScript renderer with a theme-driven environment system, hand-authored districts and trails,
a command-deck battle layout, and a bespoke final-boss path for the endgame encounter.

This repository contains the full playable prototype: startup flow, title screen, overworld,
interiors, battles, the Manifest (pause / inventory / archive), and authored late-game
submaps through the Voidrex encounter.

## Status

The project is materially beyond prototype stage. The current build includes:

- A startup / boot sequence and title screen
- A playable top-down overworld with authored district routing
- 9 primary districts (Millhaven, Vayne Cross, Saltreach, Dunwall Cliffs, Dunwall, Graymere,
  Embermoor Island, Ironholt, Cresthaven) connected by 12 trail maps (`trail_1` ... `trail_12`)
- 10-chapter badge ladder culminating in a special-cased final boss
- A 3-tab Manifest screen (Squad / Gear / Archive) bound to `Esc` / `M`
- A full creature ledger (166 Vestigen entries) with procedural sprite fallbacks and bespoke
  SVG art for selected species
- Authored interiors for Rain's room, M's apartment, resort lobbies, registry annex, and the
  Ironholt records / canteen / quarters / gate office suite
- Data slate pickups, Aura Vials (field healing), and Tether Cores (field revives)
- Synthesized SFX for menu, warp, battle, discovery, pickup, and healing feedback

## Running the Game

```bash
npm install
npm start
```

This launches the Electron shell at `main.js`, which loads `src/index.html`.

To syntax-check the entry points without running Electron:

```bash
npm run check
```

## Controls

### Overworld
- **Move**: `WASD` or arrow keys
- **Run**: hold `Shift`
- **Interact / Advance dialogue**: `Z`, `Enter`, or `Space`
- **Open Manifest**: `Esc` or `M`
- **Close text**: `X`

### Battle
- Click move buttons to attack (moves show name, type, and category)
- Click a squad chip to switch in a partner
- Open the Manifest from the battle rail to use Aura Vials, Tether Cores, or Security Panels
- On win / loss, click Retry / Continue

## Architecture

Leafbound is built from plain JavaScript modules + CSS with no framework. The runtime entry
is `main.js` (Electron main process) → `preload.js` → `src/index.html` → `src/app.js`.

### Core files

| File | Role |
|---|---|
| `main.js` / `preload.js` | Electron shell and preload bridge |
| `src/index.html` | HTML entry point |
| `src/app.js` | Main runtime controller: modes, battle, Manifest, save state, SFX |
| `src/overworldView.js` | Playable field view: movement, camera, NPCs, dialogue, warps, pickups |
| `src/overworldData.js` | Authoritative map, warp, NPC, sign, encounter, and environment-profile data |
| `src/overworldBattleData.js` | Wild encounter tables and trainer scenarios per trail |
| `src/environmentRenderer.js` | Theme-driven field tile and atmosphere renderer |
| `src/sovereignTileAtlas.js` | Tile-code → atlas-name mapping per environment theme |
| `src/campaignData.js` | Chapter ladder and story battle content |
| `src/vestigenData.js` | 166-entry creature ledger (types, stats, flavor) |
| `src/vestigenBridge.js` | Adapter between legacy species IDs and the Vestigen ledger |
| `src/vestigenSpriteFallback.js` | Procedural sprite renderer with per-type body shapes |
| `src/voidrexSprite.js` | Bespoke two-phase boss panel for the final encounter |
| `src/audioData.js` | Synthesized SFX cues |
| `src/styles.css` | Styling for startup, overworld, battle deck, and Manifest |

### Key runtime modes

The `app.js` controller switches between these modes:

- `startup` — boot sequence
- `title` — title / menu flow
- `overworld` — playable field view
- `menu` — Manifest overlay (opened from field or battle)
- `battle` — command-deck battle layout
- `credits` — post-game credits

### Map schema

Maps in `src/overworldData.js` follow a shared object shape:

```js
{
  id, name, environmentId, tileset,
  width, height,
  defaultZone, arrivalText,
  tiles,       // row-of-strings grid
  zones,       // sub-regions with their own arrival text and theme overrides
  warps,       // exits; may carry `requires` (chapter gate) or `requiresSwitch`
  signs,       // readable posts
  pickups,     // aura vials, tether cores, data slates
  npcs,        // static, patrolling, or chapter-gated
  wildEncounters
}
```

### Environment profiles

Each district has a frozen profile in `environmentProfiles` (inside `overworldData.js`) keyed
by `environmentId`. Profiles define the full palette (sky, haze, floor, road, water, walls,
roofs, accents, shadow, lamp glow, UI prompt color) plus a `shell` identifier and an
`overhead` atmosphere type (`clouds`, `smokestacks`, `wires`, `snow`, `heat`, `veil`,
`fracture`, etc.). Renderers in `environmentRenderer.js` dispatch on `theme.id` and
`theme.shell` to draw district-specific variations.

### Visual / atmosphere system

All visuals are drawn procedurally on a 2D canvas — there are no external image files for
tiles. Every district renders through a layered pipeline so locations feel materially
distinct even though they share the same tile codes:

1. **Backdrop** (`drawBackdrop`) — sky / horizon gradient with per-theme prop bands
   (Vayne Cross watch panels, Saltreach lamp posts, Dunwall industrial towers, Millhaven
   houses on the horizon, Ironholt smokestacks).
2. **Base tiles** (`drawBaseTile` → `drawGround` / `drawRoad` / `drawWater` / `drawStructure`)
   — every tile type has theme-specific draw paths. Walls have brick-coursing mortar lines
   and a 3px south-face cast shadow so buildings read as having height. Water is animated
   with three independent sine-wave bands at varying speed/amplitude/parallax, a foam crest
   on the top band, and two wandering specular glints. Millhaven grass tiles render six
   deterministic blade clusters that sway from `Math.sin(tick * 1.6 + seed)`.
3. **Actors and reflections** — sprites are drawn with optional water-reflection passes
   for reflective floors (Vayne Cross).
4. **Overhead tiles** (`drawOverheadTile`) — atmosphere-layer effects driven by the
   `overhead` profile field: hanging wires, rigging, mist veils, snow drift, heat shimmer,
   fracture cracks.
5. **Warp markers** (`drawWarpMarker`) — door warps render an integrated panel glow that
   uses the local `theme.window` / `theme.accent` palette so the marker reads as game art
   rather than debug UI.
6. **Atmosphere overlay** (`drawAtmosphere`) — animated drift clouds plus a per-location
   vignette: Saltreach gets a cool sea-mist edge, Graymere a dense purple haze, Embermoor
   a warm ash glow, Dunwall and Ironholt heavy industrial fog, Cresthaven a bright snow
   vignette, Millhaven a damp coastal haze. The vignette is the cheapest and highest-impact
   way to give each district a distinct mood.

The art direction target is **neo-noir creature-collecting**: muted, weathered, and
industrial across most of the route, with each district holding its own color register
(Millhaven worn concrete, Saltreach rusted iron and salt-stained amber, Graymere fog-marsh
purple-grey, Dunwall dim industrial brown, Ironholt foundry red-orange, Embermoor ember-ash,
Cresthaven summit white). Locations should never read as the same place with different NPC
placements.

## World Overview

### Districts (main badge route)

1. **Millhaven** — harbor starter town (Rain's room, M's apartment, narrative origin)
2. **Vayne Cross** — watchline overlook (Badge 1: Pamela)
3. **Saltreach** — port district, hub with multiple entry points (Badge 2: Johnson)
4. **Dunwall Cliffs** — cliffside bridge crossing (Badge 3: Pike)
5. **Graymere** — fog-marsh memorial district (Badge 4: Marrow)
6. **Dunwall** — industrial exchange district (Badge 5: Erick)
7. **Embermoor Island** — volcanic ferry island (Badge 6: Kova)
8. **Saltreach (revisit)** — late-game pressure (Badge 7: Director Vale)
9. **Ironholt** — foundry district with the Caldren confrontation (Badge 8: Rain)
10. **Cresthaven** — summit district, champion fight (Harlan)
11. **Millhaven Break** — post-game fracture area (Voidrex)

### Trails

Trails 1 through 12 are full maps, not just warps. Each contains a trainer encounter,
citizen flavor NPCs, biome-appropriate wild encounters, data slate pickups, and a thematic
palette that shifts as the narrative progresses.

### The Manifest

Bound to `Esc` or `M`. Three tabs:

- **Squad** — party roster with vitality bars and role descriptions
- **Gear** — inventory (Aura Vials, Tether Cores, elemental vials, Security Panels) with
  per-target field-use buttons
- **Archive** — objective log, recent battle log, and Data Slate reader

The Manifest is context-aware: opening it from a battle labels itself "Battle Manifest"
and returns to the battle on close; opening it from the field behaves analogously.

## Repository Layout

```
.
├── main.js                       # Electron main process
├── preload.js                    # Electron preload bridge
├── package.json                  # Electron + npm scripts
├── LEAFBOUND_GEMINI_HANDOFF.md   # Project brief for continuing development
├── atlas_*_labeled.png           # Tile atlas reference art
├── src/                          # Runtime JS modules + CSS + HTML entry
├── assets/
│   ├── sprites/                  # Vestigen SVGs, overworld character sheets, legacy sprites
│   ├── tiles/                    # Tile atlases
│   ├── audio/                    # Audio assets (if any beyond synthesized SFX)
│   └── retro/                    # Retro-styled assets
└── tools/
    ├── overworld-sprites/        # Python character spritesheet generator
    ├── sprite-generation/        # Python Vestigen SVG generator
    └── tile-generation/          # Tile atlas generation scripts
```

## Important Constraints for Contributors

Preserve these when extending the project:

- No framework migration. Plain JS modules + CSS only.
- No new runtime dependencies unless absolutely necessary.
- Preserve the save model. If the state shape changes, migrate safely in `normalizeState`.
- Preserve the existing overworld architecture and map schema in `src/overworldData.js`.
- Preserve the bespoke Voidrex path in `src/voidrexSprite.js`; do not replace it with a
  generic enemy renderer.
- Extend existing systems instead of inventing parallel ones.
- Keep the game exploration-first; do not reintroduce a menu-first experience.
- Franklin J. Bryant IV is post-game content only. His name may appear in data slates but
  he has no overworld sprite and no battle presence.
- Voidrex (#152) is out-of-ledger. It must never be added to any encounter table.

## Further Reading

For a complete architectural summary, current feature state, and highest-value remaining
work, see `LEAFBOUND_GEMINI_HANDOFF.md` in the repository root.
