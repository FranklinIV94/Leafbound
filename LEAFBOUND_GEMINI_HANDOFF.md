# Leafbound Handoff Brief

This file is a self-contained project brief for handing the current state of `Leafbound` to Gemini / Google AI Studio.

Use it as the primary context file when asking another model to continue implementation.

## Project

- Name: `Leafbound`
- Platform: Electron desktop app
- Stack: plain JavaScript modules + CSS
- Engine style: custom renderer, no framework
- Current goal: finish the project to a release-ready level that feels at least on par with a polished Game Boy Advance RPG presentation

## Current Build Status

The game is no longer menu-first or chapter-card-first. It now has:

- a startup boot screen
- a title/menu screen
- a playable top-down overworld
- authored district routing and map warps
- chapter-triggered boss fights from NPC interaction
- a custom final encounter path for Voidrex
- a Manifest screen for field inventory / squad review
- pickups in late-game areas
- synthesized SFX for menu, warp, battle, discovery, pickup, and healing feedback

The project is materially beyond prototype stage, but it is not yet retail-ready.

## What The Player Can Do Right Now

- Launch into a startup sequence, then a real title/menu flow.
- Start a new journey or continue an existing one.
- Enter the overworld and walk around with `WASD` / arrows.
- Hold `Shift` to run.
- Interact with NPCs, signs, and warps with `Z` / `Enter` / `Space`.
- Open the Manifest from the overworld with `Esc` or `M`.
- Trigger authored chapter battles from overworld NPCs.
- Use Aura Vials and Tether Cores from the Manifest while in the field.
- See battle encounters in the newer command-deck layout.
- Reach late-game authored submaps:
  - `Saltreach Boardwalk`
  - `Caldren Foundry`
  - `Cresthaven Summit`
  - `Millhaven Break`

## Core Runtime Architecture

### `src/app.js`

This is the main runtime controller.

It currently owns:

- app mode switching
- startup / title / overworld / menu / battle / credits rendering
- persistent save/load state
- chapter battle state creation and progression
- story roster persistence
- Manifest logic
- synth-based SFX
- soundtrack cue selection
- mounting the overworld view
- mounting the bespoke Voidrex panel

Important current modes:

- `startup`
- `title`
- `overworld`
- `menu`
- `battle`
- `credits`

Important state features already present:

- `storyRoster` with persistent vitality
- `inventory`
  - `auraVials`
  - `tetherCores`
  - `dataSlates`
- `collectedPickups`
- `discoveries`
- `revivesRemaining`
- `battle.specialPhase` for Voidrex escalation
- `menuContext` to return from Manifest to either field or battle

### `src/overworldData.js`

This is the source of truth for:

- chapter order
- initial world spawn
- world map registry
- authored maps
- map warps
- signs
- NPC placement
- zone metadata
- environment profile lookup

The runtime uses object-based map data, not a separate `ZONES = {}` registry and not a different engine schema.

Map objects follow this general shape:

```js
{
  id,
  name,
  environmentId,
  tileset,
  width,
  height,
  defaultZone,
  arrivalText,
  tiles,
  zones,
  warps,
  signs,
  pickups,
  npcs
}
```

### `src/overworldView.js`

This is the playable field view.

It currently handles:

- movement
- camera
- tile rendering orchestration
- NPC patrols
- dialog
- warp triggers
- chapter battle start triggers
- contextual prompts
- transition banners
- route beaconing
- pickup detection and collection
- Manifest open input from the field

This file is closure-based. It is not a class.

### `src/environmentRenderer.js`

This is the theme-driven field renderer.

It already supports:

- district-specific backdrop rendering
- base tile rendering
- overhead rendering
- atmosphere layers
- actor reflections in Vayne Cross
- contextual prompt rendering
- field shell styling

Use the existing theme/profile system. Do not replace it.

### `src/campaignData.js`

This file defines the chapter ladder and battle content.

Current late-game ladder already exists:

- `rain`
- `lance`
- `voidrex`

`voidrex` is already marked as the only custom enemy battle path.

### `src/voidrexSprite.js`

This is the bespoke final boss panel.

It already:

- builds a custom animated UI
- accepts live battle state
- derives phase / HP ratio
- escalates presentation when Voidrex enters phase 2

Do not replace this system with a generic enemy renderer.

### `src/styles.css`

This file now contains:

- startup/title styling
- overworld command-deck styling
- battle deck styling
- Manifest styling
- vitality bars

## World / Route Status

### Main world

- `kanto_world` functions as the Aldenmere overworld hub.
- Player start is in Millhaven.
- District routing is authored through map warps and chapter anchors.

### Submaps currently authored

- `saltreach_boardwalk`
- `ironholt_foundry`
- `cresthaven_summit`
- `fracture_row`
- `saffron_home`
- `celadon_apartment`

### Late-game gating currently implemented

From `kanto_world`:

- `ironholt_foundry` requires `giovanni`
- `cresthaven_summit` requires `rain`
- `fracture_row` requires `lance`

### Late-game authored beats currently in the map layer

- Saltreach boardwalk atmosphere and pickups
- Rain confrontation in Caldren Foundry
- Harlan confrontation in Cresthaven Summit
- Voidrex encounter in Millhaven Break

## Current UX / Presentation State

### What is already good enough to build on

- boot/title flow exists
- overworld control feel is functional
- district atmosphere is much stronger than before
- title/menu/front-end no longer drops directly into a shell
- late-game routing is clearer
- Voidrex is on a special path
- Manifest exists and is mechanically useful
- pickups now create a basic exploration reward loop

### What still feels unfinished

- standard battle presentation still needs more animation polish and stronger feedback
- field-to-battle transitions can be more dramatic
- Manifest is useful but still visually sparse compared to a finished RPG menu
- the world still needs more micro-payoffs, optional content, and authored discoveries
- there are not enough one-off interactions, secrets, set pieces, and treasure moments
- SFX exist, but there is still no full asset-based soundscape
- some layouts are functional rather than beautiful

## Current Input / Interaction Rules

### Overworld

- Move: `WASD` or arrows
- Run: `Shift`
- Interact: `Z`, `Enter`, `Space`
- Open Manifest: `Esc`, `M`
- Close text: `X`

### Battle

- Click move buttons
- Click squad `Switch In`
- Open Manifest from battle rail
- Retry / Continue when battle ends

## Inventory / Pickup Logic Already Present

The Manifest currently supports:

- `Aura Vials`
  - field healing
- `Tether Cores`
  - revive collapsed partners in the field
- `Data Slates`
  - archive/lore fragments

Pickups are already authored into:

- `Saltreach Boardwalk`
- `Caldren Foundry`
- `Millhaven Break`
- `Cresthaven Summit`

## Current Chapter List

The route is currently:

1. `Badge 1 - Pamela` (`Vayne Cross`)
2. `Badge 2 - Johnson` (`Saltreach`)
3. `Badge 3 - Pike` (`Dunwall Cliffs`)
4. `Badge 4 - Marrow` (`Graymere`)
5. `Badge 5 - Erick` (`Dunwall`)
6. `Badge 6 - Kova` (`Embermoor Island`)
7. `Badge 7 - Director Vale` (`Saltreach`)
8. `Badge 8 - Rain` (`Ironholt`)
9. `Champion - Harlan` (`Cresthaven`)
10. `Two Years Later - Voidrex` (`Millhaven Break`)

## Important Constraints

Do not violate these:

- No framework migration.
- No new dependencies unless absolutely necessary.
- Preserve the current save model as much as possible.
- If state shape changes, migrate safely in `normalizeState`.
- Preserve the existing overworld architecture.
- Preserve the existing map schema in `src/overworldData.js`.
- Preserve the bespoke Voidrex path.
- Extend existing systems instead of inventing parallel ones.
- Do not reintroduce a menu-first experience.
- Keep the game exploration-first.

## Highest-Value Remaining Work

If another model is continuing implementation, these are the best next targets.

### 1. Battle feel

Raise the standard encounter presentation further:

- stronger attack confirmation
- better hit / faint / switch feedback
- more legible enemy pressure
- better motion timing and layout polish
- stronger damage-state visuals on vitality bars

### 2. Better overworld content density

The world needs more reasons to walk:

- more pickups
- optional NPCs
- optional lore slates
- one-off landmarks
- hidden caches
- minor environmental puzzles
- authored dead-end rewards

### 3. Proper pause/menu depth

The Manifest exists, but it can be expanded:

- tabs or sections
- better party detail
- better slate browsing
- clearer route log/history
- stronger visual identity

### 4. Set-piece polish

The game needs more memorable transitions:

- stronger warp transitions
- more dramatic battle entry
- more authored arrival scenes
- more map-specific ambient behavior

### 5. Final route / ending polish

Late game works, but can be elevated:

- stronger pre-Voidrex escalation
- cleaner post-Voidrex resolution
- richer credits/end-state framing

## Files Another Model Should Read First

If uploading more than one file, prioritize these:

1. `src/app.js`
2. `src/overworldData.js`
3. `src/overworldView.js`
4. `src/environmentRenderer.js`
5. `src/campaignData.js`
6. `src/voidrexSprite.js`
7. `src/styles.css`

## Recommended Prompt For Gemini / AI Studio

Use the text below as the actual ask:

---

You are continuing development on an Electron game called `Leafbound`.

Use the attached `Leafbound Handoff Brief` as the authoritative architecture summary.

Your job is not to redesign the project from scratch. Your job is to extend the existing runtime cleanly.

Priorities:

1. Make the game feel closer to a polished handheld RPG release.
2. Improve battle presentation and feedback.
3. Increase overworld content density and exploration payoffs.
4. Expand the Manifest into a stronger pause/inventory layer.
5. Polish late-game route delivery and transitions.

Rules:

- Do not invent a replacement architecture.
- Do not create a separate zone system if the existing map schema already handles it.
- Do not replace the current playable overworld.
- Do not remove the bespoke Voidrex path.
- Preserve save compatibility where possible.
- Prefer coherent extensions over parallel systems.

Output requirement:

- Give file-by-file code edits.
- Use real JavaScript and CSS, not pseudocode.
- Keep the edits compatible with the architecture described in the handoff brief.

Focus on high-value finishing work, not broad rewrites.

---

## Verification Notes

As of this snapshot:

- the project runs
- the startup/title flow works
- the overworld is playable
- the Manifest opens from the field
- pickups are implemented
- battle/menu CSS is present
- `node --check` passes on the modified runtime files
- `npm run check` passes

## Final Instruction To Another Model

If you are continuing this project, improve it by extending the current systems. Do not restart it.
