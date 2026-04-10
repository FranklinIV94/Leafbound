import { decorateFighterBlueprint } from "./vestigenBridge.js";

const DEFAULT_TEMPLATE = Object.freeze({
  types: ["Normal"],
  moves: ["tackle", "growl", "quickAttack", "bodySlam"],
  stats: {
    maxHp: 22,
    attack: 10,
    defense: 10,
    spAttack: 10,
    spDefense: 10,
    speed: 10
  }
});

const SPECIES_TEMPLATES = Object.freeze({
  poliwag: {
    types: ["Water"],
    moves: ["bubble", "waterGun", "hypnosis", "tackle"],
    stats: { maxHp: 22, attack: 10, defense: 10, spAttack: 12, spDefense: 12, speed: 13 }
  },
  tangela: {
    types: ["Grass"],
    moves: ["vineWhip", "absorb", "sleepPowder", "constrict"],
    stats: { maxHp: 24, attack: 12, defense: 14, spAttack: 14, spDefense: 13, speed: 10 }
  },
  bellsprout: {
    types: ["Grass", "Poison"],
    moves: ["vineWhip", "wrap", "sleepPowder", "acid"],
    stats: { maxHp: 21, attack: 12, defense: 10, spAttack: 12, spDefense: 10, speed: 11 }
  },
  caterpie: {
    types: ["Bug"],
    moves: ["tackle", "growl", "quickAttack", "bodySlam"],
    stats: { maxHp: 20, attack: 9, defense: 9, spAttack: 8, spDefense: 8, speed: 11 }
  },
  pidgey: {
    types: ["Normal", "Flying"],
    moves: ["quickAttack", "growl", "tackle", "agility"],
    stats: { maxHp: 20, attack: 10, defense: 9, spAttack: 9, spDefense: 9, speed: 13 }
  },
  krabby: {
    types: ["Water"],
    moves: ["scratch", "bubble", "bite", "bodySlam"],
    stats: { maxHp: 24, attack: 14, defense: 13, spAttack: 9, spDefense: 10, speed: 10 }
  },
  sandshrew: {
    types: ["Ground"],
    moves: ["scratch", "rockTomb", "rollout", "slash"],
    stats: { maxHp: 23, attack: 13, defense: 14, spAttack: 8, spDefense: 9, speed: 11 }
  },
  staryu: {
    types: ["Water", "Psychic"],
    moves: ["waterGun", "swift", "psychic", "recover"],
    stats: { maxHp: 22, attack: 9, defense: 11, spAttack: 14, spDefense: 12, speed: 13 }
  },
  geodude: {
    types: ["Rock", "Ground"],
    moves: ["tackle", "rockTomb", "rollout", "bodySlam"],
    stats: { maxHp: 25, attack: 14, defense: 16, spAttack: 8, spDefense: 9, speed: 7 }
  },
  machop: {
    types: ["Fighting"],
    moves: ["karateChop", "tackle", "growl", "bodySlam"],
    stats: { maxHp: 24, attack: 15, defense: 12, spAttack: 8, spDefense: 9, speed: 10 }
  },
  zubat: {
    types: ["Poison", "Flying"],
    moves: ["bite", "quickAttack", "growl", "agility"],
    stats: { maxHp: 21, attack: 11, defense: 9, spAttack: 9, spDefense: 10, speed: 14 }
  },
  grimer: {
    types: ["Poison"],
    moves: ["acid", "sludge", "tackle", "bite"],
    stats: { maxHp: 25, attack: 13, defense: 12, spAttack: 11, spDefense: 10, speed: 8 }
  },
  koffing: {
    types: ["Poison"],
    moves: ["smog", "sludge", "tackle", "explosion"],
    stats: { maxHp: 23, attack: 11, defense: 14, spAttack: 13, spDefense: 12, speed: 8 }
  },
  parasect: {
    types: ["Bug", "Grass"],
    moves: ["slash", "spore", "absorb", "bodySlam"],
    stats: { maxHp: 26, attack: 14, defense: 13, spAttack: 11, spDefense: 11, speed: 9 }
  },
  gloom: {
    types: ["Grass", "Poison"],
    moves: ["absorb", "acid", "sleepPowder", "bodySlam"],
    stats: { maxHp: 26, attack: 12, defense: 12, spAttack: 14, spDefense: 13, speed: 9 }
  },
  weezing: {
    types: ["Poison"],
    moves: ["smog", "sludge", "bodySlam", "explosion"],
    stats: { maxHp: 28, attack: 13, defense: 16, spAttack: 15, spDefense: 14, speed: 8 }
  },
  muk: {
    types: ["Poison"],
    moves: ["acid", "sludge", "bodySlam", "bite"],
    stats: { maxHp: 30, attack: 16, defense: 13, spAttack: 14, spDefense: 12, speed: 8 }
  },
  charmeleon: {
    types: ["Fire"],
    moves: ["ember", "flamethrower", "scratch", "bite"],
    stats: { maxHp: 25, attack: 14, defense: 11, spAttack: 14, spDefense: 11, speed: 13 }
  },
  arcanine: {
    types: ["Fire"],
    moves: ["flamethrower", "bite", "quickAttack", "fireBlast"],
    stats: { maxHp: 30, attack: 17, defense: 13, spAttack: 16, spDefense: 13, speed: 15 }
  },
  gengar: {
    types: ["Ghost", "Poison"],
    moves: ["nightShade", "hypnosis", "psychic", "bite"],
    stats: { maxHp: 24, attack: 12, defense: 11, spAttack: 18, spDefense: 14, speed: 16 }
  },
  alakazam: {
    types: ["Psychic"],
    moves: ["psychic", "barrier", "recover", "swift"],
    stats: { maxHp: 22, attack: 9, defense: 9, spAttack: 20, spDefense: 16, speed: 17 }
  },
  dragonair: {
    types: ["Dragon"],
    moves: ["dragonRage", "wrap", "agility", "surf"],
    stats: { maxHp: 28, attack: 15, defense: 13, spAttack: 14, spDefense: 14, speed: 13 }
  },
  dragonite: {
    types: ["Dragon", "Flying"],
    moves: ["dragonRage", "fly", "hyperBeam", "bite"],
    stats: { maxHp: 32, attack: 18, defense: 15, spAttack: 15, spDefense: 15, speed: 13 }
  },
  aerodactyl: {
    types: ["Rock", "Flying"],
    moves: ["rockTomb", "bite", "fly", "hyperBeam"],
    stats: { maxHp: 28, attack: 17, defense: 12, spAttack: 10, spDefense: 11, speed: 17 }
  },
  gyarados: {
    types: ["Water", "Dragon"],
    moves: ["bite", "surf", "dragonRage", "hyperBeam"],
    stats: { maxHp: 33, attack: 18, defense: 14, spAttack: 12, spDefense: 13, speed: 13 }
  },
  rhydon: {
    types: ["Ground", "Rock"],
    moves: ["rollout", "rockTomb", "earthquake", "hornDrill"],
    stats: { maxHp: 32, attack: 18, defense: 16, spAttack: 9, spDefense: 10, speed: 9 }
  }
});

function scaleStats(baseStats, level) {
  const liveLevel = Math.max(1, Number(level) || 1);
  return {
    maxHp: Math.max(18, Math.round((baseStats.maxHp ?? DEFAULT_TEMPLATE.stats.maxHp) + liveLevel * 3.2)),
    attack: Math.max(10, Math.round((baseStats.attack ?? DEFAULT_TEMPLATE.stats.attack) + liveLevel * 1.6)),
    defense: Math.max(10, Math.round((baseStats.defense ?? DEFAULT_TEMPLATE.stats.defense) + liveLevel * 1.45)),
    spAttack: Math.max(10, Math.round((baseStats.spAttack ?? DEFAULT_TEMPLATE.stats.spAttack) + liveLevel * 1.55)),
    spDefense: Math.max(10, Math.round((baseStats.spDefense ?? DEFAULT_TEMPLATE.stats.spDefense) + liveLevel * 1.45)),
    speed: Math.max(10, Math.round((baseStats.speed ?? DEFAULT_TEMPLATE.stats.speed) + liveLevel * 1.35))
  };
}

function buildEncounterBlueprint(id, level, overrides = {}) {
  const template = SPECIES_TEMPLATES[id] ?? DEFAULT_TEMPLATE;
  return decorateFighterBlueprint({
    id,
    name: overrides.name ?? template.name ?? id,
    level,
    types: [...(overrides.types ?? template.types)],
    stats: scaleStats({ ...template.stats, ...(overrides.stats ?? {}) }, level),
    moves: [...(overrides.moves ?? template.moves)]
  });
}

export function buildWildEncounterBlueprint(entry, level) {
  return buildEncounterBlueprint(entry.id, level, entry.blueprint ?? {});
}

function createTrainerScenario({
  id,
  title,
  region,
  summary,
  note,
  outcome,
  enemyTeam
}) {
  return Object.freeze({
    id,
    title,
    region,
    summary,
    note,
    outcome,
    enemyTeam
  });
}

const OVERWORLD_TRAINER_BATTLES = Object.freeze({
  trail_1_rhea: createTrainerScenario({
    id: "trail_1_rhea",
    title: "Route Trainer - Scout Rhea",
    region: "Vayne Switchback",
    summary: "A watchline scout checks whether Rain can keep a clean lane through the first brush pass.",
    note: "Beat her clean and the route briefing gets a lot shorter.",
    outcome: "Scout Rhea steps aside and marks the lantern path as clear.",
    enemyTeam: [
      buildEncounterBlueprint("bellsprout", 8),
      buildEncounterBlueprint("pidgey", 9)
    ]
  }),
  trail_2_niall: createTrainerScenario({
    id: "trail_2_niall",
    title: "Route Trainer - Niall",
    region: "Saltreach Coast Road",
    summary: "A dock runner treats the coast road like a checkpoint and makes every traveler prove they belong on it.",
    note: "Hold the beach lane and keep moving south for Saltreach.",
    outcome: "Niall yields the boardwalk and tells you the town gate is just ahead.",
    enemyTeam: [
      buildEncounterBlueprint("poliwag", 11),
      buildEncounterBlueprint("sandshrew", 12)
    ]
  }),
  trail_3_hale: createTrainerScenario({
    id: "trail_3_hale",
    title: "Route Trainer - Cliffhand Hale",
    region: "Cliffline Pass",
    summary: "A cliff worker tests whether you can survive the road before Pike does.",
    note: "This pass only opens if you can fight while the ground keeps moving.",
    outcome: "Hale clears the inside lane and warns that Pike keeps the west gate himself.",
    enemyTeam: [
      buildEncounterBlueprint("geodude", 16),
      buildEncounterBlueprint("machop", 17)
    ]
  }),
  trail_4_sera: createTrainerScenario({
    id: "trail_4_sera",
    title: "Route Trainer - Sera",
    region: "Graymere Approach",
    summary: "A quarantine courier makes sure nobody reaches Graymere without feeling the pressure first.",
    note: "Keep your footing. The straight road is there on purpose.",
    outcome: "Sera concedes and points you at the Graymere gate.",
    enemyTeam: [
      buildEncounterBlueprint("koffing", 21),
      buildEncounterBlueprint("grimer", 22)
    ]
  }),
  trail_5_vern: createTrainerScenario({
    id: "trail_5_vern",
    title: "Route Trainer - Vern",
    region: "Dunwall Exchange Road",
    summary: "An exchange enforcer keeps the industrial road mean enough that only serious challengers reach Dunwall.",
    note: "This is the last clean lane before the arcade district.",
    outcome: "Vern backs off and leaves the exchange road open into Dunwall.",
    enemyTeam: [
      buildEncounterBlueprint("gloom", 27),
      buildEncounterBlueprint("koffing", 27),
      buildEncounterBlueprint("parasect", 28)
    ]
  }),
  trail_6_iona: createTrainerScenario({
    id: "trail_6_iona",
    title: "Route Trainer - Iona",
    region: "Ember Ferry Reach",
    summary: "A ferry duelist keeps the dock approach honest before anyone sails toward Embermoor.",
    note: "Beat the ferry line and the southern dock stays open.",
    outcome: "Iona waves you onto the Embermoor ferry lane.",
    enemyTeam: [
      buildEncounterBlueprint("krabby", 31),
      buildEncounterBlueprint("staryu", 32),
      buildEncounterBlueprint("charmeleon", 32)
    ]
  }),
  trail_7_dax: createTrainerScenario({
    id: "trail_7_dax",
    title: "Route Trainer - Dax",
    region: "Resort Service Strand",
    summary: "A resort security runner treats the service strand like private ground and tries to bounce you off it.",
    note: "Stand your line and the north pier stays in play.",
    outcome: "Dax drops the act and leaves the north pier route open.",
    enemyTeam: [
      buildEncounterBlueprint("tangela", 36),
      buildEncounterBlueprint("arcanine", 37)
    ]
  }),
  trail_8_holt: createTrainerScenario({
    id: "trail_8_holt",
    title: "Route Trainer - Foreman Holt",
    region: "Ironholt Service Road",
    summary: "An Ironholt foreman turns the factory road into a pressure test before the foundry proper.",
    note: "Keep the center lane and do not let the fumes dictate the pace.",
    outcome: "Holt stands down and the road into Ironholt is yours.",
    enemyTeam: [
      buildEncounterBlueprint("grimer", 43),
      buildEncounterBlueprint("weezing", 44),
      buildEncounterBlueprint("muk", 45)
    ]
  }),
  trail_9_sorin: createTrainerScenario({
    id: "trail_9_sorin",
    title: "Route Trainer - Sorin",
    region: "Cresthaven Ascent",
    summary: "A summit challenger keeps the final climb sharp before Harlan sees you.",
    note: "Beat the ascent trainer and the snowline stops pretending to be a wall.",
    outcome: "Sorin clears the climb and points you toward Cresthaven proper.",
    enemyTeam: [
      buildEncounterBlueprint("aerodactyl", 50),
      buildEncounterBlueprint("dragonair", 51)
    ]
  }),
  trail_10_vesk: createTrainerScenario({
    id: "trail_10_vesk",
    title: "Route Trainer - Researcher Vesk",
    region: "Containment Transit",
    summary: "A Caldren researcher uses the transit road to screen anyone headed toward the sealed works.",
    note: "This lane is narrow by design. Win here and the east gate stays readable.",
    outcome: "Vesk cuts power to the checkpoint locks and lets you through.",
    enemyTeam: [
      buildEncounterBlueprint("alakazam", 55),
      buildEncounterBlueprint("rhydon", 54),
      buildEncounterBlueprint("dragonair", 56)
    ]
  }),
  trail_11_morrow: createTrainerScenario({
    id: "trail_11_morrow",
    title: "Route Trainer - Morrow",
    region: "Breakside Thicket",
    summary: "A fracture watcher keeps the southern thicket clear by forcing everyone through one more battle.",
    note: "Win here and the breakline path stays clean into the burn.",
    outcome: "Morrow nods once and leaves the southern thicket open.",
    enemyTeam: [
      buildEncounterBlueprint("gengar", 58),
      buildEncounterBlueprint("muk", 58)
    ]
  }),
  trail_12_tala: createTrainerScenario({
    id: "trail_12_tala",
    title: "Route Trainer - Tala",
    region: "Burnline Crossing",
    summary: "A veteran pathfinder makes the last optional crossing feel earned.",
    note: "Hold the burnline and Embermoor stays linked to the break route.",
    outcome: "Tala marks the crossing safe enough to traverse again.",
    enemyTeam: [
      buildEncounterBlueprint("arcanine", 60),
      buildEncounterBlueprint("gyarados", 60),
      buildEncounterBlueprint("aerodactyl", 61)
    ]
  })
});

export function getOverworldTrainerBattle(id) {
  return OVERWORLD_TRAINER_BATTLES[id] ?? null;
}
