import { chapters } from "./campaignData.js";
import {
  getEnvironmentProfile,
  getFieldBriefing,
  getLocationFlavor,
  getNextChapterId,
  getObjectiveText,
  getOverworldMap,
  getZoneName,
  initialWorldState
} from "./overworldData.js";
import {
  buildWildEncounterBlueprint,
  getOverworldTrainerBattle
} from "./overworldBattleData.js";
import { resolveSoundtrackCue } from "./audioData.js";
import { createOverworldView } from "./overworldView.js";
import { decorateFighterBlueprint } from "./vestigenBridge.js";
import {
  battleSpriteAssetPath,
  battleSpriteFallbackDataUri,
  miniSpriteAssetPath,
  miniSpriteFallbackDataUri
} from "./vestigenSpriteFallback.js";
import { createVoidrexPanel } from "./voidrexSprite.js";

export function getActivePassiveBuff(state) {
  const leaderId = state.battle?.party?.[0]?.id;
  let leader = null;
  
  if (leaderId) {
    const rosterKey = Object.keys(state.storyRoster).find(k => state.storyRoster[k].id === leaderId);
    if (rosterKey) leader = state.storyRoster[rosterKey];
  }
  
  if (!leader) {
    const firstKey = Object.keys(state.storyRoster)[0];
    if (firstKey) leader = state.storyRoster[firstKey];
  }

  if (!leader || !leader.sigilTypes || leader.sigilTypes.length === 0) {
    return { type: 'none', value: 1 };
  }

  const buffs = {
    "Grass": { id: "GHILLIE", effect: "encounter_rate", mod: 0.5 },
    "Psychic": { id: "FORESIGHT", effect: "pickup_range", mod: 2.0 },
    "Electric": { id: "OVERCLOCK", effect: "run_speed", mod: 1.3 },
    "Dragon": { id: "INTIMIDATE", effect: "level_gate", mod: 5 }
  };

  return buffs[leader.sigilTypes[0]] || { type: 'none', value: 1 };
}

const SAVE_KEY = "leafbound-campaign";
const LEGACY_SAVE_KEY = "leafbound-voidrex";
const LOG_LIMIT = 24;
const BATTLE_LOG_LIMIT = 18;
const FLOW_MAX = 3;
const DEFEAT_RECOVERY_DELAY_MS = 1800;
const PROJECT_NAME = "Leafbound";
const REGION_NAME = "Aldenmere";
const CARETAKER_NAME = "M";
const CARETAKER_LOCATION = "Dunwall";
const COLLAPSED_LABEL = "COLLAPSED";
const AUDIO_VOLUME_KEY = "leafbound-volume";
const AUDIO_MUTED_KEY = "leafbound-muted";
const LEGACY_AUDIO_VOLUME_KEY = "sovereign-chain-volume";
const LEGACY_AUDIO_MUTED_KEY = "sovereign-chain-muted";
const WIDE_SPRITES = new Set(["aerodactyl", "charizard", "dragonite", "exeggutor", "gyarados", "kangaskhan", "lapras", "onix", "rhydon", "voidrex"]);
const JOURNEY_START = Object.freeze({
  ...initialWorldState,
  mapId: "saffron_home",
  x: 5,
  y: 8,
  direction: "up"
});
const TYPE_DISPLAY_NAMES = Object.freeze({
  Normal: "FERAL",
  Fire: "EMBER",
  Water: "TIDE",
  Electric: "VOLT",
  Grass: "VERDANT",
  Ice: "GLACIAL",
  Fighting: "FRACTURE",
  Poison: "VENOM",
  Ground: "STONE",
  Flying: "GALE",
  Psychic: "PSYCHE",
  Bug: "CRAWL",
  Rock: "STONE",
  Ghost: "HOLLOW",
  Dragon: "DEEP",
  Steel: "IRON",
  Dark: "SHROUD"
});
const TYPE_ACCENT_COLORS = Object.freeze({
  FERAL: "#a39a86",
  EMBER: "#d86b3e",
  TIDE: "#4f89bb",
  VOLT: "#d8bb42",
  VERDANT: "#6ea95d",
  GLACIAL: "#98cada",
  FRACTURE: "#bf5a44",
  VENOM: "#8753b0",
  STONE: "#81735f",
  GALE: "#89a3b8",
  PSYCHE: "#d97cab",
  CRAWL: "#829c35",
  HOLLOW: "#5d5878",
  DEEP: "#5840aa",
  IRON: "#a6adba",
  SHROUD: "#8a72b0"
});
const STORY_ROSTER_KEY_BY_ID = Object.freeze({
  bulbasaur: "starter-grass",
  charmander: "starter-fire",
  ivysaur: "starter-grass",
  venusaur: "starter-grass",
  charmeleon: "starter-fire",
  charizard: "starter-fire",
  squirtle: "starter-water",
  wartortle: "starter-water",
  blastoise: "starter-water",
  pikachu: "pika-line",
  raichu: "pika-line",
  nidorina: "nido-line",
  nidoqueen: "nido-line",
  primeape: "primeape-line",
  lapras: "lapras-line",
  dragonair: "dragon-line",
  dragonite: "dragon-line",
  mew: "mew-line",
  mewtwo: "mewtwo-line"
});
const STORY_ROSTER_ORDER = [
  "starter-grass",
  "starter-fire",
  "starter-water",
  "pika-line",
  "nido-line",
  "primeape-line",
  "lapras-line",
  "dragon-line",
  "mew-line",
  "mewtwo-line"
];
const MANIFEST_TABS = ["chain", "supplies", "archive"];
const SUPPLY_ITEM_DEFINITIONS = Object.freeze({
  auraVials: Object.freeze({
    key: "auraVials",
    label: "Aura Vial",
    pluralLabel: "Aura Vials",
    price: 24,
    description: "Restores vitality to a chain member. In battle, it costs the turn."
  }),
  tetherCores: Object.freeze({
    key: "tetherCores",
    label: "Tether Core",
    pluralLabel: "Tether Cores",
    price: 72,
    description: "Rethreads a collapsed partner back into the chain."
  }),
  basicPanels: Object.freeze({
    key: "basicPanels",
    label: "Basic Panel",
    pluralLabel: "Basic Panels",
    price: 32,
    description: "Secures wild Vestigen cleanly through level 30.",
    captureMaxLevel: 30
  }),
  veteranPanels: Object.freeze({
    key: "veteranPanels",
    label: "Veteran Panel",
    pluralLabel: "Veteran Panels",
    price: 58,
    description: "Secures wild Vestigen cleanly through level 40.",
    captureMaxLevel: 40
  }),
  executivePanels: Object.freeze({
    key: "executivePanels",
    label: "Executive Panel",
    pluralLabel: "Executive Panels",
    price: 96,
    description: "Secures wild Vestigen cleanly through level 50.",
    captureMaxLevel: 50
  }),
  masterPanels: Object.freeze({
    key: "masterPanels",
    label: "Master Panel",
    pluralLabel: "Master Panels",
    price: 180,
    description: "Secures any wild Vestigen, but cannot lock Voidrex.",
    captureMaxLevel: Infinity,
    excludes: ["voidrex"]
  }),
  staticVials: Object.freeze({
    key: "staticVials",
    label: "Static Vial",
    pluralLabel: "Static Vials",
    price: 120,
    description: "Raises one Vestigen by a full level and applies the normal deterministic growth pass."
  }),
  chloroVials: Object.freeze({
    key: "chloroVials",
    label: "Chloro Vial",
    pluralLabel: "Chloro Vials",
    price: 96,
    description: "Permanently increases Attack output. It boosts both strike and special damage profiles."
  }),
  flameVials: Object.freeze({
    key: "flameVials",
    label: "Flame Vial",
    pluralLabel: "Flame Vials",
    price: 96,
    description: "Permanently reinforces Defense. It boosts both physical and special damage resistance."
  })
});
const SUPPLY_ITEM_KEYS = Object.freeze(Object.keys(SUPPLY_ITEM_DEFINITIONS));
const SECURITY_PANEL_KEYS = Object.freeze([
  "basicPanels",
  "veteranPanels",
  "executivePanels",
  "masterPanels"
]);
const PANEL_SHOP_UNLOCKS = Object.freeze({
  veteranPanels: Object.freeze({
    chapterId: "pike",
    label: "Unlocks after Badge 3 - Pike."
  }),
  executivePanels: Object.freeze({
    chapterId: "blue",
    label: "Unlocks after Badge 6 - Kova."
  }),
  masterPanels: Object.freeze({
    chapterId: null,
    label: "Master Panels are never sold. Only two exist in the story."
  })
});
const MASTER_PANEL_MILESTONES = Object.freeze([
  Object.freeze({
    chapterId: "lance",
    rewardFlag: "lanceMasterPanelGranted",
    logLines: [
      "Main story clearance secured a Master Panel.",
      "Rain banks the panel before the two-years-later break arrives."
    ]
  }),
  Object.freeze({
    chapterId: "voidrex",
    rewardFlag: "voidrexMasterPanelGranted",
    logLines: [
      "Voidrex fallout yields the final Master Panel.",
      "The last executive-grade panel is added to the manifest."
    ]
  })
]);
const SHOP_DEFINITIONS = Object.freeze({
  vayne_watch_supply: Object.freeze({
    id: "vayne_watch_supply",
    name: "Watch Supply Counter",
    location: "Vayne Watch Office",
    shopkeeper: "Watch Clerk",
    description: "Emergency route stock for scouts, floodline runners, and anybody trying to keep the first district from unraveling.",
    note: "Vayne sells clean stabilizers and field growth stock before the bigger towns start charging you for the same honesty.",
    stock: ["auraVials", "basicPanels", "staticVials"]
  }),
  saltreach_promenade_kiosk: Object.freeze({
    id: "saltreach_promenade_kiosk",
    name: "Promenade Kiosk",
    location: "Saltreach",
    shopkeeper: "Attendant",
    description: "Guest-facing supplies up front, harder route medicine tucked just far enough behind the counter to stay deniable.",
    note: "Saltreach prices the polished stock like a resort and the useful stock like contraband.",
    stock: ["auraVials", "tetherCores", "basicPanels", "veteranPanels", "chloroVials"]
  }),
  meridian_registry_desk: Object.freeze({
    id: "meridian_registry_desk",
    name: "Meridian Registry Desk",
    location: "Meridian Lobby",
    shopkeeper: "Concierge",
    description: "The front desk keeps a tidy shelf of route triage supplies for guests who pretend they are not walking straight into live anomaly traffic.",
    note: "If Saltreach is going to keep pretending it is a spa town, the desk may as well sell the tools people actually need outside.",
    stock: ["auraVials", "tetherCores", "veteranPanels", "staticVials", "chloroVials"]
  }),
  ironholt_records_counter: Object.freeze({
    id: "ironholt_records_counter",
    name: "Records Counter",
    location: "Ironholt Records",
    shopkeeper: "Clerk",
    description: "Stamped paper on one side, hard-to-source field reagents on the other. Ironholt only trusts what it can ledger.",
    note: "Records sells the expensive tuning stock because the town assumes only serious travelers will ask for it in writing.",
    stock: ["auraVials", "veteranPanels", "executivePanels", "staticVials", "chloroVials", "flameVials"]
  }),
  ironholt_canteen_window: Object.freeze({
    id: "ironholt_canteen_window",
    name: "Canteen Window",
    location: "Boiler Canteen",
    shopkeeper: "Host",
    description: "Shift meals, rumor, and practical route stock all move through the same window if you know how to ask without sounding official.",
    note: "The canteen is where Ironholt actually takes care of people, so it carries the broadest recovery stock in town.",
    stock: ["auraVials", "tetherCores", "basicPanels", "veteranPanels", "chloroVials", "flameVials"]
  }),
  dunwall_exchange_kiosk: Object.freeze({
    id: "dunwall_exchange_kiosk",
    name: "Exchange Kiosk",
    location: "Dunwall",
    shopkeeper: "Broker",
    description: "Dunwall turns every practical need into a transaction. The kiosk is clean, fast, and never cheap.",
    note: "If you need to hard-tune a chain before the next badge, Dunwall will gladly sell you the answer.",
    stock: ["auraVials", "tetherCores", "veteranPanels", "executivePanels", "staticVials", "chloroVials", "flameVials"]
  })
});
const INTRO_BRIEFING = Object.freeze([
  {
    speaker: "M // Millhaven",
    title: "Aldenmere does not start clean.",
    body: "The districts run on badge trials, syndicate pressure, and half-buried reports about a fracture under the harbor. By the time Rain comes home, the city is already lying to itself about what it saw."
  },
  {
    speaker: "M // Sovereign Chain",
    title: "Vestigen are not pets. They are tethered witnesses.",
    body: "A Sovereign Chain is the link that lets Rain carry Vestigen without losing himself in the feedback. One clean bond is enough to survive the first route. The rest of the chain comes later."
  },
  {
    speaker: "M // First Deployment",
    title: "Choose a first Vestigen, clear the harbor drill, then move north.",
    body: "Pamela in Vayne Cross is the first open trial. Win the drill first so the command rail, vitality pressure, and route rules make sense before Aldenmere stops being patient."
  }
]);

function starterBlueprint(id, name, level, types, stats, moves) {
  return decorateFighterBlueprint({
    id,
    name,
    level,
    types,
    stats,
    moves
  });
}

const STARTER_BLUEPRINTS = Object.freeze({
  "starter-grass": starterBlueprint("thornback", "Thornback", 7, ["Grass", "Poison"], { maxHp: 34, attack: 18, defense: 18, spAttack: 22, spDefense: 22, speed: 15 }, ["barbedSlam", "tackle", "growl", "vineWhip"]),
  "starter-fire": starterBlueprint("cinderling", "Cinderling", 7, ["Fire"], { maxHp: 30, attack: 19, defense: 16, spAttack: 22, spDefense: 18, speed: 18 }, ["cinderScreen", "flameChip", "ember", "scratch"]),
  "starter-water": starterBlueprint("pressurling", "Pressurling", 7, ["Water"], { maxHp: 36, attack: 17, defense: 22, spAttack: 18, spDefense: 21, speed: 14 }, ["tidalCrush", "depthCharge", "waterGun", "tackle"])
});
const STARTER_ORDER = Object.freeze(Object.keys(STARTER_BLUEPRINTS));
const TUTORIAL_ENCOUNTER = Object.freeze({
  id: "tutorial_harbor_drill",
  title: "Harbor Drill - M",
  region: "Millhaven",
  summary: "M runs a live harbor drill so Rain can feel how a single chain answers under pressure before the route opens.",
  note: "Use your first Vestigen, read the battle feed, and finish the drill clean. Switching and deeper chain management arrive after the first district opens.",
  outcome: "The first tether holds. M sends Rain out of the house and points him north toward Pamela in Vayne Cross.",
  enemyTeam: [
    starterBlueprint("pressurling", "Pressurling", 5, ["Water"], { maxHp: 22, attack: 11, defense: 10, spAttack: 10, spDefense: 10, speed: 14 }, ["tidalCrush", "depthCharge", "bubble", "hypnosis"]),
    starterBlueprint("ashveil", "Ashveil", 6, ["Poison"], { maxHp: 24, attack: 11, defense: 13, spAttack: 11, spDefense: 11, speed: 9 }, ["nightfall", "smokescreen", "smog", "tackle"])
  ]
});
const TUTORIAL_TIPS = Object.freeze({
  swap_intro: {
    label: "Tutorial // Command Deck",
    text: "Strike wins the Harbor Drill. Swap comes online once Rain's chain holds more than one Vestigen."
  },
  manifest_intro: {
    label: "Tutorial // Manifest",
    text: "Low vitality carries into the field. Press Esc to open the Manifest and use Aura Vials between route fights."
  },
  run_intro: {
    label: "Tutorial // Traversal",
    text: "Hold Shift to run through districts. Use the extra pace to close route beacons, clear alleys, and break patrol sightlines."
  }
});
const creditsSections = [
  {
    heading: "Presented By",
    entries: [
      "Team Seventeen Entertainment"
    ]
  },
  {
    heading: "Written And Directed By",
    entries: [
      "Franklin J Bryant IV"
    ]
  },
  {
    heading: "Lead Development",
    entries: [
      "Gemini",
      "Nano Banana 2"
    ]
  },
  {
    heading: "Production Districts",
    entries: [
      "Saltreach Boardwalk",
      "Ironholt Foundry",
      "Cresthaven Summit"
    ]
  },
  {
    heading: "Special Thanks",
    entries: [
      "The citizens of Miami, Florida"
    ]
  }
];

const damageMove = (name, type, category, power, accuracy = 100, effect = {}) => ({
  name,
  type,
  category,
  power,
  accuracy,
  effect
});

const statusMove = (name, type, accuracy = 100, effect = {}) => ({
  name,
  type,
  category: "status",
  accuracy,
  effect
});

const moveData = {
  absorb: damageMove("Absorb", "Grass", "special", 20, 100, { drainRatio: 0.5 }),
  acid: damageMove("Acid", "Poison", "special", 40, 100, { targetStage: ["defense", -1, 0.2] }),
  agility: statusMove("Agility", "Psychic", 100, { selfStage: ["speed", 2] }),
  ancientPressure: statusMove("Ancient Pressure", "Normal", 100, { lowerAll: 1 }),
  barrier: statusMove("Barrier", "Psychic", 100, { selfStage: ["defense", 2] }),
  bite: damageMove("Bite", "Normal", "physical", 60),
  bodySlam: damageMove("Body Slam", "Normal", "physical", 85, 100, { status: ["paralyze", 1, 0.18] }),
  bubble: damageMove("Bubble", "Water", "special", 40, 100, { targetStage: ["speed", -1, 0.25] }),
  confuseRay: statusMove("Confuse Ray", "Ghost", 100, { status: ["confuse", 2] }),
  constrict: damageMove("Constrict", "Normal", "physical", 10, 100, { targetStage: ["speed", -1, 0.3] }),
  dragonRage: damageMove("Dragon Rage", "Dragon", "special", 80),
  earthquake: damageMove("Earthquake", "Ground", "physical", 100),
  eggBomb: damageMove("Egg Bomb", "Normal", "physical", 100, 75),
  ember: damageMove("Ember", "Fire", "special", 40),
  explosion: damageMove("Explosion", "Normal", "physical", 170, 100, { selfDamageRatio: 1 }),
  fireBlast: damageMove("Fire Blast", "Fire", "special", 110, 85),
  flamethrower: damageMove("Flamethrower", "Fire", "special", 90),
  fly: damageMove("Fly", "Flying", "physical", 90, 95),
  growl: statusMove("Growl", "Normal", 100, { targetStage: ["attack", -1] }),
  growth: statusMove("Growth", "Normal", 100, { selfStage: ["spAttack", 1] }),
  hornDrill: damageMove("Horn Drill", "Normal", "physical", 95, 60),
  hyperBeam: damageMove("Hyper Beam", "Normal", "special", 110, 90),
  hypnosis: statusMove("Hypnosis", "Psychic", 60, { status: ["sleep", 2] }),
  iceBeam: damageMove("Ice Beam", "Ice", "special", 90),
  karateChop: damageMove("Karate Chop", "Fighting", "physical", 50),
  leechLife: damageMove("Leech Life", "Bug", "physical", 20, 100, { drainRatio: 0.5 }),
  leechSeed: statusMove("Leech Seed", "Grass", 90, { status: ["seeded", 1] }),
  lick: damageMove("Lick", "Ghost", "physical", 30, 100, { status: ["paralyze", 1, 0.15] }),
  lowKick: damageMove("Low Kick", "Fighting", "physical", 55),
  nightShade: damageMove("Night Shade", "Ghost", "special", 75),
  outrage: damageMove("Outrage", "Dragon", "physical", 110),
  payDay: damageMove("Pay Day", "Normal", "physical", 40),
  poisonSting: damageMove("Poison Sting", "Poison", "physical", 15, 100, { status: ["poison", 1, 0.2] }),
  psychic: damageMove("Psychic", "Psychic", "special", 90, 100, { targetStage: ["spDefense", -1, 0.2] }),
  psychicCollapse: damageMove("Psychic Collapse", "Psychic", "special", 115, 100, { status: ["confuse", 2, 0.3] }),
  quickAttack: damageMove("Quick Attack", "Normal", "physical", 40),
  razorLeaf: damageMove("Razor Leaf", "Grass", "physical", 55, 95),
  recover: statusMove("Recover", "Normal", 100, { healRatio: 0.5 }),
  reflect: statusMove("Reflect", "Psychic", 100, { selfStage: ["defense", 2] }),
  resonanceDrain: statusMove("Resonance Drain", "Psychic", 100, { copyBestStat: true, healRatio: 0.25 }),
  rockTomb: damageMove("Rock Tomb", "Rock", "physical", 60, 95, { targetStage: ["speed", -1] }),
  rollout: damageMove("Rollout", "Rock", "physical", 65, 90),
  sandAttack: statusMove("Sand Attack", "Ground", 100, { targetStage: ["defense", -1] }),
  scratch: damageMove("Scratch", "Normal", "physical", 40),
  screech: statusMove("Screech", "Normal", 85, { targetStage: ["defense", -2] }),
  sing: statusMove("Sing", "Normal", 60, { status: ["sleep", 2] }),
  slash: damageMove("Slash", "Normal", "physical", 70),
  sleepPowder: statusMove("Sleep Powder", "Grass", 75, { status: ["sleep", 2] }),
  sludge: damageMove("Sludge", "Poison", "special", 65, 100, { status: ["poison", 1, 0.3] }),
  smog: damageMove("Smog", "Poison", "special", 30, 70, { status: ["poison", 1, 0.25] }),
  smokescreen: statusMove("Smokescreen", "Normal", 100, { targetStage: ["attack", -1] }),
  solarBeam: damageMove("Solar Beam", "Grass", "special", 120),
  spore: statusMove("Spore", "Grass", 100, { status: ["sleep", 3] }),
  stomp: damageMove("Stomp", "Normal", "physical", 65),
  submission: damageMove("Submission", "Fighting", "physical", 80, 80, { selfDamageRatio: 0.12 }),
  surf: damageMove("Surf", "Water", "special", 90),
  swift: damageMove("Swift", "Normal", "special", 60),
  sweetScent: statusMove("Sweet Scent", "Grass", 100, { targetStage: ["defense", -1] }),
  tackle: damageMove("Tackle", "Normal", "physical", 40),
  tailWhip: statusMove("Tail Whip", "Normal", 100, { targetStage: ["defense", -1] }),
  thunderShock: damageMove("Thunder Shock", "Electric", "special", 40, 100, { status: ["paralyze", 1, 0.2] }),
  thunderWave: statusMove("Thunder Wave", "Electric", 90, { status: ["paralyze", 1] }),
  thunderbolt: damageMove("Thunderbolt", "Electric", "special", 90, 100, { status: ["paralyze", 1, 0.1] }),
  thrash: damageMove("Thrash", "Normal", "physical", 100),
  toxic: statusMove("Toxic", "Poison", 85, { status: ["poison", 1] }),
  transform: statusMove("Transform", "Psychic", 100, { copyBestStat: true, selfStage: ["spAttack", 1] }),
  vineWhip: damageMove("Vine Whip", "Grass", "physical", 45),
  voidFracture: damageMove("Void Fracture", "Dragon", "special", 130, 100, { targetStage: ["spDefense", -2, 0.2] }),
  waterGun: damageMove("Water Gun", "Water", "special", 40),
  withdraw: statusMove("Withdraw", "Water", 100, { selfStage: ["defense", 1] }),
  wrap: damageMove("Wrap", "Normal", "physical", 35, 90, { status: ["bound", 2] }),
  barbedSlam: damageMove("Barbed Slam", "Fracture", "physical", 80),
  nightfall: statusMove("Nightfall", "Shroud", 100, { targetStage: ["speed", -2] }),
  cinderScreen: statusMove("Smoke Screen", "Ember", 100, { targetStage: ["speed", -2] }),
  flameChip: damageMove("Flame Chip", "Ember", "physical", 30, 100, { status: ["poison", 1] }),
  acidSeep: statusMove("Acid Seep", "Venom", 100, { status: ["poison", 1] }),
  toxicLace: damageMove("Toxic Lace", "Venom", "special", 50, 100, { status: ["poison", 1] }),
  signalVoid: statusMove("Signal Void", "Hollow", 100, { targetStage: ["spAttack", -1] }),
  erasureField: statusMove("Erasure Field", "Hollow", 100, { selfStage: ["defense", 1], targetStage: ["defense", -1] }),
  temporalEdge: damageMove("Temporal Edge", "Fracture", "physical", 60, 100),
  memoryBleed: statusMove("Memory Bleed", "Psyche", 100, { targetStage: ["speed", -2], status: ["poison", 1] }),
  gridPulse: damageMove("Grid Pulse", "Volt", "special", 55, 100, { targetStage: ["speed", -1, 0.3] }),
  discharge: damageMove("Discharge", "Volt", "special", 85, 100, { selfDamageRatio: 0.25 }),
  tidalCrush: damageMove("Tidal Crush", "Deep", "special", 90),
  depthCharge: damageMove("Depth Charge", "Deep", "special", 80),
  frenzyBite: damageMove("Frenzy Bite", "Feral", "physical", 80),
  venomRake: damageMove("Venom Rake", "Venom", "physical", 65, 100, { status: ["poison", 1, 0.3] }),
  entrenched: statusMove("Entrenched", "Iron", 100, { selfStage: ["defense", 2] }),
  lockdown: statusMove("Lockdown", "Iron", 100, { status: ["bound", 3] }),
  tunnel: damageMove("Tunnel", "Crawl", "physical", 80),
  clog: statusMove("Clog", "Crawl", 100, { targetStage: ["spAttack", -2] }),
  hoarfrost: damageMove("Hoarfrost", "Glacial", "special", 70, 100, { targetStage: ["speed", -2, 0.5] }),
  cryoShell: statusMove("Cryo Shell", "Glacial", 100, { selfStage: ["defense", 1] }),
  fractureTruth: damageMove("Fracture Truth", "Fracture", "special", 95),
  witnessRecord: statusMove("Witness Record", "Psyche", 100, { selfStage: ["defense", 2] })
};

const typeChart = {
  Normal: { Rock: 0.5, Ghost: 0 },
  Fire: { Fire: 0.5, Water: 0.5, Grass: 2, Ice: 2, Bug: 2, Rock: 0.5, Dragon: 0.5 },
  Water: { Fire: 2, Water: 0.5, Grass: 0.5, Ground: 2, Rock: 2, Dragon: 0.5 },
  Electric: { Water: 2, Electric: 0.5, Grass: 0.5, Ground: 0, Flying: 2, Dragon: 0.5 },
  Grass: { Fire: 0.5, Water: 2, Grass: 0.5, Poison: 0.5, Ground: 2, Flying: 0.5, Bug: 0.5, Rock: 2, Dragon: 0.5 },
  Ice: { Fire: 0.5, Water: 0.5, Grass: 2, Ground: 2, Flying: 2, Dragon: 2, Ice: 0.5 },
  Fighting: { Normal: 2, Ice: 2, Poison: 0.5, Flying: 0.5, Psychic: 0.5, Bug: 0.5, Rock: 2, Ghost: 0 },
  Poison: { Grass: 2, Poison: 0.5, Ground: 0.5, Bug: 2, Rock: 0.5, Ghost: 0.5 },
  Ground: { Fire: 2, Electric: 2, Grass: 0.5, Poison: 2, Flying: 0, Bug: 0.5, Rock: 2 },
  Flying: { Electric: 0.5, Grass: 2, Fighting: 2, Bug: 2, Rock: 0.5 },
  Psychic: { Fighting: 2, Poison: 2, Psychic: 0.5 },
  Bug: { Fire: 0.5, Grass: 2, Fighting: 0.5, Poison: 2, Flying: 0.5, Psychic: 2, Ghost: 0.5 },
  Rock: { Fire: 2, Ice: 2, Fighting: 0.5, Ground: 0.5, Flying: 2, Bug: 2 },
  Ghost: { Normal: 0, Psychic: 2, Ghost: 2 },
  Dragon: { Dragon: 2 }
};

function displayType(type) {
  return TYPE_DISPLAY_NAMES[type] ?? type.toUpperCase();
}

function displayTypes(types) {
  return [...new Set(types.map(displayType))];
}

function fighterDisplayTypes(fighter) {
  return fighter?.sigilTypes?.length ? fighter.sigilTypes : fighter?.types ?? [];
}

function sigilColorsForTypes(types) {
  const [primary, secondary = primary] = displayTypes(types);
  return [
    TYPE_ACCENT_COLORS[primary] ?? "#7b8f7d",
    TYPE_ACCENT_COLORS[secondary] ?? TYPE_ACCENT_COLORS[primary] ?? "#c4a882"
  ];
}

function sigilStyle(types) {
  const [primary, secondary] = sigilColorsForTypes(types);
  return `style="--sigil-primary:${primary}; --sigil-secondary:${secondary};"`;
}

function fighterGlyph(fighter) {
  if (fighter?.vestigenIcon) {
    return fighter.vestigenIcon;
  }
  const words = String(fighter?.name ?? "").split(/[^A-Za-z0-9]+/).filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  const compact = String(fighter?.name ?? "").replace(/[^A-Za-z0-9]+/g, "").toUpperCase();
  return compact.slice(0, 2) || "VG";
}

const stage = document.querySelector("#mainStage");
const rail = document.querySelector("#sideRail");
const logOutput = document.querySelector("#logOutput");
const saveButton = document.querySelector("#saveButton");
const loadButton = document.querySelector("#loadButton");
const resetButton = document.querySelector("#resetButton");
const savePathEl = document.querySelector("#savePath");
const musicToggleButton = document.querySelector("#musicToggle");
const musicVolumeInput = document.querySelector("#musicVolume");
const musicNowPlayingEl = document.querySelector("#musicNowPlaying");

const soundtrackPlayer = new Audio();
soundtrackPlayer.loop = true;
soundtrackPlayer.preload = "auto";

const audioState = {
  volume: loadStoredVolume(),
  muted: loadStoredMuted(),
  activeCueId: ""
};

soundtrackPlayer.volume = audioState.volume;
soundtrackPlayer.muted = audioState.muted;

let state = createInitialState();
let voidrexView = null;
let overworldView = null;
let mapOpen = false;
let persistTimer = 0;
let appView = "startup";
let startupTimer = 0;
let hasStoredCampaign = false;
let tutorialTipTimer = 0;
let defeatRecoveryTimer = 0;
let defeatRecoveryKey = "";
const tutorialTipDelayTimers = new Set();

function viewMode() {
  return appView === "game" ? state.mode : appView;
}

function clearStartupTimer() {
  if (startupTimer) {
    window.clearTimeout(startupTimer);
    startupTimer = 0;
  }
}

function clearTutorialTipTimers() {
  if (tutorialTipTimer) {
    window.clearTimeout(tutorialTipTimer);
    tutorialTipTimer = 0;
  }
  tutorialTipDelayTimers.forEach((timerId) => window.clearTimeout(timerId));
  tutorialTipDelayTimers.clear();
}

function clearDefeatRecoveryTimer() {
  if (defeatRecoveryTimer) {
    window.clearTimeout(defeatRecoveryTimer);
    defeatRecoveryTimer = 0;
  }
  defeatRecoveryKey = "";
}

function currentDefeatRecoveryKey(currentState) {
  if (!shouldReloadOnDefeat(currentState) || appView !== "game") {
    return "";
  }
  const battle = currentState.battle;
  return [
    battle.chapterId ?? "battle",
    battle.turn,
    battle.activePlayerIndex,
    currentState.lastOutcome,
    battle.battleLog.slice(-2).join("|")
  ].join("::");
}

function restoreCheckpointAfterDefeat() {
  const checkpointLabel = checkpointLocationLabel(state);
  state = restoreLastCheckpoint(state, {
    outcome: `All usable Vestigen collapsed. Rain stabilizes back at ${checkpointLabel}.`,
    logLine: `Field recovery engaged. Returned to ${checkpointLabel}.`
  });
  return checkpointLabel;
}

function scheduleDefeatRecoveryIfNeeded() {
  const recoveryKey = currentDefeatRecoveryKey(state);
  if (!recoveryKey) {
    clearDefeatRecoveryTimer();
    return;
  }
  if (defeatRecoveryTimer && defeatRecoveryKey === recoveryKey) {
    return;
  }
  clearDefeatRecoveryTimer();
  defeatRecoveryKey = recoveryKey;
  defeatRecoveryTimer = window.setTimeout(async () => {
    const expectedKey = defeatRecoveryKey;
    defeatRecoveryTimer = 0;
    defeatRecoveryKey = "";
    if (!expectedKey || currentDefeatRecoveryKey(state) !== expectedKey) {
      return;
    }
    restoreCheckpointAfterDefeat();
    await persist();
    render();
    queueContextualTutorialTips(state);
  }, DEFEAT_RECOVERY_DELAY_MS);
}

function loadStoredVolume() {
  const raw = Number(localStorage.getItem(AUDIO_VOLUME_KEY) ?? localStorage.getItem(LEGACY_AUDIO_VOLUME_KEY) ?? 68);
  return clamp(Number.isFinite(raw) ? raw / 100 : 0.68, 0, 1);
}

function loadStoredMuted() {
  return (localStorage.getItem(AUDIO_MUTED_KEY) ?? localStorage.getItem(LEGACY_AUDIO_MUTED_KEY)) === "1";
}

function currentZoneName(currentState) {
  const map = getOverworldMap(currentState.world?.mapId ?? initialWorldState.mapId);
  if (!map) {
    return "";
  }
  return getZoneName(
    map,
    Number(currentState.world?.x ?? initialWorldState.x),
    Number(currentState.world?.y ?? initialWorldState.y)
  );
}

function currentSoundtrackCue(currentState) {
  if (appView !== "game") {
    return resolveSoundtrackCue({
      mode: "title",
      chapterId: "",
      region: "",
      mapId: "",
      zoneName: ""
    });
  }
  const battle = currentState.battle;
  const mode = currentState.mode === "menu"
    ? (currentState.menuContext === "battle" && battle ? "battle" : "overworld")
    : currentState.mode;
  const cue = resolveSoundtrackCue({
    mode,
    chapterId: battle?.chapterId ?? currentState.currentChapterId ?? "",
    region: battle?.region ?? "",
    mapId: currentState.world?.mapId ?? "",
    zoneName: currentZoneName(currentState)
  });
  return cue;
}

function updateAudioUi(cue = currentSoundtrackCue(state)) {
  if (musicVolumeInput) {
    musicVolumeInput.value = String(Math.round(audioState.volume * 100));
  }
  if (musicToggleButton) {
    musicToggleButton.textContent = audioState.muted ? "Unmute" : "Mute";
  }
  if (musicNowPlayingEl) {
    musicNowPlayingEl.textContent = cue
      ? `Music: ${cue.title}${audioState.muted ? " (muted)" : ""}`
      : "Music offline";
  }
}

async function syncSoundtrack() {
  const cue = currentSoundtrackCue(state);
  if (!cue) {
    soundtrackPlayer.pause();
    updateAudioUi(null);
    return;
  }

  soundtrackPlayer.volume = audioState.volume;
  soundtrackPlayer.muted = audioState.muted;

  if (audioState.activeCueId !== cue.id) {
    soundtrackPlayer.src = cue.href;
    audioState.activeCueId = cue.id;
  }

  updateAudioUi(cue);

  try {
    await soundtrackPlayer.play();
  } catch {
    // Electron may still require a first user gesture on some systems.
  }
}

function bindAudioControls() {
  if (musicToggleButton) {
    musicToggleButton.addEventListener("click", async () => {
      audioState.muted = !audioState.muted;
      localStorage.setItem(AUDIO_MUTED_KEY, audioState.muted ? "1" : "0");
      localStorage.removeItem(LEGACY_AUDIO_MUTED_KEY);
      soundtrackPlayer.muted = audioState.muted;
      updateAudioUi();
      await syncSoundtrack();
    });
  }

  if (musicVolumeInput) {
    musicVolumeInput.addEventListener("input", async () => {
      const nextValue = clamp(Number(musicVolumeInput.value) / 100, 0, 1);
      audioState.volume = nextValue;
      localStorage.setItem(AUDIO_VOLUME_KEY, String(Math.round(nextValue * 100)));
      localStorage.removeItem(LEGACY_AUDIO_VOLUME_KEY);
      soundtrackPlayer.volume = nextValue;
      updateAudioUi();
      await syncSoundtrack();
    });
  }
}

let sfxContext = null;

function getSfxContext() {
  if (!sfxContext) {
    sfxContext = new window.AudioContext();
  }
  if (sfxContext.state === "suspended") {
    void sfxContext.resume();
  }
  return sfxContext;
}

function scheduleSfxTone(context, startTime, {
  type = "square",
  duration = 0.08,
  from = 440,
  to = from,
  gain = 0.05
}) {
  const oscillator = context.createOscillator();
  const envelope = context.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(from, startTime);
  oscillator.frequency.exponentialRampToValueAtTime(Math.max(40, to), startTime + duration);
  envelope.gain.setValueAtTime(0.0001, startTime);
  envelope.gain.exponentialRampToValueAtTime(Math.max(0.0001, gain), startTime + 0.01);
  envelope.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
  oscillator.connect(envelope);
  envelope.connect(context.destination);
  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.02);
}

function playSfx(kind) {
  if (audioState.muted || audioState.volume <= 0.01) {
    return;
  }

  const context = getSfxContext();
  const start = context.currentTime + 0.01;
  const gain = 0.018 + audioState.volume * 0.045;

  switch (kind) {
    case "warp":
      scheduleSfxTone(context, start, { type: "square", duration: 0.08, from: 880, to: 560, gain });
      scheduleSfxTone(context, start + 0.03, { type: "triangle", duration: 0.1, from: 660, to: 420, gain: gain * 0.9 });
      break;
    case "discover":
      scheduleSfxTone(context, start, { type: "sine", duration: 0.16, from: 420, to: 760, gain });
      scheduleSfxTone(context, start + 0.05, { type: "triangle", duration: 0.18, from: 640, to: 920, gain: gain * 0.7 });
      break;
    case "battle":
      scheduleSfxTone(context, start, { type: "sawtooth", duration: 0.12, from: 300, to: 180, gain });
      scheduleSfxTone(context, start + 0.04, { type: "square", duration: 0.14, from: 540, to: 260, gain: gain * 0.95 });
      break;
    case "pickup":
      scheduleSfxTone(context, start, { type: "triangle", duration: 0.12, from: 520, to: 820, gain });
      scheduleSfxTone(context, start + 0.04, { type: "sine", duration: 0.12, from: 820, to: 1040, gain: gain * 0.7 });
      break;
    case "menu":
      scheduleSfxTone(context, start, { type: "triangle", duration: 0.08, from: 600, to: 760, gain: gain * 0.8 });
      break;
    case "heal":
      scheduleSfxTone(context, start, { type: "sine", duration: 0.12, from: 480, to: 720, gain: gain * 0.92 });
      scheduleSfxTone(context, start + 0.05, { type: "triangle", duration: 0.12, from: 720, to: 920, gain: gain * 0.62 });
      break;
    case "hit":
      scheduleSfxTone(context, start, { type: "square", duration: 0.06, from: 180, to: 120, gain: gain * 0.95 });
      scheduleSfxTone(context, start + 0.02, { type: "sawtooth", duration: 0.05, from: 300, to: 160, gain: gain * 0.55 });
      break;
    case "faint":
      scheduleSfxTone(context, start, { type: "triangle", duration: 0.14, from: 260, to: 90, gain });
      scheduleSfxTone(context, start + 0.05, { type: "sine", duration: 0.16, from: 180, to: 60, gain: gain * 0.72 });
      break;
    case "phase":
      scheduleSfxTone(context, start, { type: "sawtooth", duration: 0.16, from: 360, to: 960, gain });
      scheduleSfxTone(context, start + 0.03, { type: "triangle", duration: 0.2, from: 720, to: 240, gain: gain * 0.85 });
      break;
    default:
      break;
  }
}

function schedulePersist(delay = 220) {
  if (persistTimer) {
    window.clearTimeout(persistTimer);
  }
  persistTimer = window.setTimeout(() => {
    persistTimer = 0;
    void persist();
  }, delay);
}

function clearTutorialTip(currentState) {
  if (!currentState?.currentTip) {
    return currentState;
  }
  const next = clone(currentState);
  next.currentTip = null;
  return next;
}

function scheduleTutorialTip(id, { delay = 0, duration = 4200 } = {}) {
  const tip = TUTORIAL_TIPS[id];
  if (!tip || state.seenTips?.includes(id)) {
    return false;
  }

  const showTip = () => {
    if (appView !== "game") {
      return;
    }
    const liveTip = TUTORIAL_TIPS[id];
    if (!liveTip || state.seenTips?.includes(id)) {
      return;
    }

    if (tutorialTipTimer) {
      window.clearTimeout(tutorialTipTimer);
      tutorialTipTimer = 0;
    }

    const next = clone(state);
    next.currentTip = {
      id,
      label: liveTip.label,
      text: liveTip.text
    };
    next.seenTips = [...new Set([...(next.seenTips ?? []), id])];
    state = next;
    render();
    schedulePersist();

    tutorialTipTimer = window.setTimeout(() => {
      tutorialTipTimer = 0;
      if (state.currentTip?.id === id) {
        state = clearTutorialTip(state);
        render();
      }
    }, duration);
  };

  if (delay > 0) {
    const timerId = window.setTimeout(() => {
      tutorialTipDelayTimers.delete(timerId);
      showTip();
    }, delay);
    tutorialTipDelayTimers.add(timerId);
    return true;
  }

  showTip();
  return true;
}

function rosterKeyForFighterId(id) {
  return STORY_ROSTER_KEY_BY_ID[id] ?? id;
}

function blueprintMaxHp(blueprint) {
  return Math.max(1, Number(blueprint?.stats?.maxHp ?? blueprint?.stats?.hp ?? blueprint?.maxHp ?? 1));
}

function createRosterEntry(blueprint) {
  const maxHp = blueprintMaxHp(blueprint);
  return {
    key: rosterKeyForFighterId(blueprint.id),
    id: blueprint.id,
    name: blueprint.name,
    vestigenId: blueprint.vestigenId ?? null,
    vestigenClass: blueprint.vestigenClass ?? null,
    vestigenCategory: blueprint.vestigenCategory ?? null,
    vestigenRarity: blueprint.vestigenRarity ?? null,
    vestigenIcon: blueprint.vestigenIcon ?? null,
    sigilTypes: [...(blueprint.sigilTypes ?? blueprint.types ?? [])],
    level: Number(blueprint.level ?? 1),
    xp: Number(blueprint.xp ?? 0),
    stats: {
      attack: Number(blueprint.attack ?? blueprint.stats?.attack ?? 50),
      defense: Number(blueprint.defense ?? blueprint.stats?.defense ?? 50),
      spAttack: Number(blueprint.spAttack ?? blueprint.stats?.spAttack ?? 50),
      spDefense: Number(blueprint.spDefense ?? blueprint.stats?.spDefense ?? 50),
      speed: Number(blueprint.speed ?? blueprint.stats?.speed ?? 50)
    },
    moves: Array.isArray(blueprint.moves) ? [...blueprint.moves] : [],
    maxHp,
    currentHp: maxHp,
    fainted: false,
    revived: false,
    revivesUsed: 0,
    winsCarried: 0
  };
}

function ensureRosterEntry(roster, blueprint) {
  const key = rosterKeyForFighterId(blueprint.id);
  if (!roster[key]) {
    roster[key] = createRosterEntry(blueprint);
    return roster[key];
  }

  roster[key] = {
    ...roster[key],
    key,
    id: roster[key].id || blueprint.id,
    name: roster[key].name || blueprint.name,
    vestigenId: roster[key].vestigenId ?? blueprint.vestigenId ?? null,
    vestigenClass: roster[key].vestigenClass ?? blueprint.vestigenClass ?? null,
    vestigenCategory: roster[key].vestigenCategory ?? blueprint.vestigenCategory ?? null,
    vestigenRarity: roster[key].vestigenRarity ?? blueprint.vestigenRarity ?? null,
    vestigenIcon: roster[key].vestigenIcon ?? blueprint.vestigenIcon ?? null,
    sigilTypes: roster[key].sigilTypes?.length ? roster[key].sigilTypes : [...(blueprint.sigilTypes ?? blueprint.types ?? [])],
    level: Number(roster[key].level ?? 1),
    xp: Number(roster[key].xp ?? 0),
    stats: roster[key].stats ?? {
      attack: Number(blueprint.attack ?? blueprint.stats?.attack ?? 50),
      defense: Number(blueprint.defense ?? blueprint.stats?.defense ?? 50),
      spAttack: Number(blueprint.spAttack ?? blueprint.stats?.spAttack ?? 50),
      spDefense: Number(blueprint.spDefense ?? blueprint.stats?.spDefense ?? 50),
      speed: Number(blueprint.speed ?? blueprint.stats?.speed ?? 50)
    },
    moves: Array.isArray(roster[key].moves) && roster[key].moves.length > 0 ? [...roster[key].moves] : (Array.isArray(blueprint.moves) ? [...blueprint.moves] : []),
    maxHp: Number(roster[key].maxHp ?? blueprintMaxHp(blueprint)),
    currentHp: clamp(
      Number(roster[key].currentHp ?? blueprintMaxHp(blueprint)),
      0,
      Number(roster[key].maxHp ?? blueprintMaxHp(blueprint))
    )
  };
  return roster[key];
}

function sortRosterEntries(entries) {
  return entries.slice().sort((left, right) => {
    const leftIndex = STORY_ROSTER_ORDER.indexOf(left.key);
    const rightIndex = STORY_ROSTER_ORDER.indexOf(right.key);
    const safeLeft = leftIndex === -1 ? STORY_ROSTER_ORDER.length : leftIndex;
    const safeRight = rightIndex === -1 ? STORY_ROSTER_ORDER.length : rightIndex;
    return safeLeft - safeRight || left.name.localeCompare(right.name);
  });
}

function stableGrowthSeed(value = "") {
  return Array.from(String(value)).reduce((total, char, index) => total + char.charCodeAt(0) * (index + 3), 17);
}

function deterministicStatGain(entry, nextLevel, statKey, min, max) {
  const seed = stableGrowthSeed(`${entry.key ?? entry.id ?? entry.name}-${statKey}`);
  return min + ((seed + nextLevel * 11) % (max - min + 1));
}

function xpToNextLevel(level = 1) {
  return Math.max(40, Math.max(1, Number(level) || 1) * 40);
}

function xpProgressPercent(level = 1, xp = 0) {
  return clamp(Math.round((Math.max(0, Number(xp) || 0) / xpToNextLevel(level)) * 100), 0, 100);
}

function applyDeterministicLevelUp(entry) {
  const nextLevel = Number(entry.level ?? 1) + 1;
  const hpGain = deterministicStatGain(entry, nextLevel, "maxHp", 2, 4);
  const attackGain = deterministicStatGain(entry, nextLevel, "attack", 1, 2);
  const defenseGain = deterministicStatGain(entry, nextLevel, "defense", 1, 2);
  const spAttackGain = deterministicStatGain(entry, nextLevel, "spAttack", 1, 2);
  const spDefenseGain = deterministicStatGain(entry, nextLevel, "spDefense", 1, 2);
  const speedGain = deterministicStatGain(entry, nextLevel, "speed", 1, 2);

  entry.level = nextLevel;
  entry.maxHp += hpGain;
  entry.currentHp = clamp(Number(entry.currentHp ?? entry.maxHp) + hpGain, 0, entry.maxHp);
  entry.stats = {
    ...(entry.stats ?? {}),
    attack: Number(entry.stats?.attack ?? 1) + attackGain,
    defense: Number(entry.stats?.defense ?? 1) + defenseGain,
    spAttack: Number(entry.stats?.spAttack ?? 1) + spAttackGain,
    spDefense: Number(entry.stats?.spDefense ?? 1) + spDefenseGain,
    speed: Number(entry.stats?.speed ?? 1) + speedGain
  };
  return {
    level: nextLevel,
    hpGain,
    attackGain,
    defenseGain,
    spAttackGain,
    spDefenseGain,
    speedGain
  };
}

function syncBattleFighterFromRosterEntry(fighter, entry) {
  if (!fighter || !entry) {
    return;
  }
  fighter.level = Number(entry.level ?? fighter.level ?? 1);
  fighter.xp = Number(entry.xp ?? fighter.xp ?? 0);
  fighter.maxHp = Number(entry.maxHp ?? fighter.maxHp ?? 1);
  fighter.hp = clamp(Number(entry.currentHp ?? fighter.hp ?? fighter.maxHp), 0, fighter.maxHp);
  fighter.attack = Number(entry.stats?.attack ?? fighter.attack ?? 1);
  fighter.defense = Number(entry.stats?.defense ?? fighter.defense ?? 1);
  fighter.spAttack = Number(entry.stats?.spAttack ?? fighter.spAttack ?? 1);
  fighter.spDefense = Number(entry.stats?.spDefense ?? fighter.spDefense ?? 1);
  fighter.speed = Number(entry.stats?.speed ?? fighter.speed ?? 1);
}

function buildStoryParty(playerTeam, storyRoster) {
  return playerTeam.map((blueprint) => {
    const rosterKey = rosterKeyForFighterId(blueprint.id);
    const entry = storyRoster?.[rosterKey] ?? createRosterEntry(blueprint);
    
    const fighter = createFighter({
      id: entry.id,
      name: entry.name,
      vestigenId: entry.vestigenId,
      vestigenClass: entry.vestigenClass,
      vestigenCategory: entry.vestigenCategory,
      vestigenRarity: entry.vestigenRarity,
      vestigenIcon: entry.vestigenIcon,
      types: entry.sigilTypes || [],
      level: entry.level,
      xp: entry.xp || 0,
      stats: { ...(entry.stats || {}), maxHp: entry.maxHp },
      moves: entry.moves || []
    });
    
    fighter.rosterKey = rosterKey;
    fighter.storyFainted = Boolean(entry.fainted);
    fighter.wasRevived = Boolean(entry.revived);
    fighter.storyWins = Number(entry.winsCarried ?? 0);
    fighter.maxHp = entry.maxHp;
    if (fighter.storyFainted) {
      fighter.hp = 0;
    } else {
      fighter.hp = clamp(Number(entry.currentHp ?? fighter.maxHp), 1, fighter.maxHp);
    }
    return fighter;
  });
}

function buildWildParty(storyRoster) {
  return sortRosterEntries(Object.values(storyRoster || {})).map((entry) => {
    const fighter = createFighter({
      id: entry.id,
      name: entry.name,
      vestigenId: entry.vestigenId,
      vestigenClass: entry.vestigenClass,
      vestigenCategory: entry.vestigenCategory,
      vestigenRarity: entry.vestigenRarity,
      vestigenIcon: entry.vestigenIcon,
      types: entry.sigilTypes || [],
      level: entry.level,
      xp: entry.xp || 0,
      stats: { ...(entry.stats || {}), maxHp: entry.maxHp },
      moves: entry.moves || []
    });
    fighter.rosterKey = entry.key;
    fighter.storyFainted = Boolean(entry.fainted);
    fighter.wasRevived = Boolean(entry.revived);
    fighter.storyWins = Number(entry.winsCarried ?? 0);
    fighter.maxHp = entry.maxHp;
    if (fighter.storyFainted) {
      fighter.hp = 0;
    } else {
      fighter.hp = clamp(Number(entry.currentHp ?? fighter.maxHp), 1, fighter.maxHp);
    }
    return fighter;
  });
}

function previewStoryTeam(playerTeam, storyRoster) {
  return playerTeam.map((fighter) => {
    const rosterKey = rosterKeyForFighterId(fighter.id);
    const rosterEntry = storyRoster?.[rosterKey] ?? null;
    const maxHp = Math.max(blueprintMaxHp(fighter), Number(rosterEntry?.maxHp ?? 0));
    const currentHp = Boolean(rosterEntry?.fainted)
      ? 0
      : clamp(Number(rosterEntry?.currentHp ?? maxHp), 0, maxHp);
    return {
      ...fighter,
      id: rosterEntry?.id ?? fighter.id,
      name: rosterEntry?.name ?? fighter.name,
      level: Math.max(1, Number(rosterEntry?.level ?? fighter.level ?? 1)),
      rosterKey,
      maxHp,
      currentHp,
      storyFainted: Boolean(rosterEntry?.fainted),
      wasRevived: Boolean(rosterEntry?.revived),
      storyWins: Number(rosterEntry?.winsCarried ?? 0)
    };
  });
}

function faintedRosterEntries(storyRoster) {
  return sortRosterEntries(Object.values(storyRoster ?? {}).filter((entry) => entry.fainted));
}

function hasLivingStoryParty(chapter, storyRoster) {
  return anyConscious(buildWildParty(storyRoster));
}

function pickReviveCandidate(currentState) {
  const nextChapterId = getNextChapterId(currentState.completedChapters);
  const nextChapter = nextChapterId ? chapterById(nextChapterId) : null;
  if (nextChapter) {
    for (const fighter of nextChapter.playerTeam) {
      const key = rosterKeyForFighterId(fighter.id);
      const entry = currentState.storyRoster?.[key] ?? null;
      if (entry?.fainted) {
        return {
          ...entry,
          id: fighter.id,
          name: fighter.name,
          level: Math.max(1, Number(entry.level ?? 1))
        };
      }
    }
  }
  return faintedRosterEntries(currentState.storyRoster)[0] ?? null;
}

function reviveNextRosterEntry(currentState) {
  const next = clone(currentState);
  if (next.revivesRemaining <= 0) {
    next.lastOutcome = "M has nothing left to give.";
    pushStateLog(next, ["M: I told you three."]);
    return next;
  }

  const candidate = pickReviveCandidate(next);
  if (!candidate) {
    next.lastOutcome = "No partner needs M right now.";
    pushStateLog(next, [`${CARETAKER_NAME} studies the belt and says nothing. Nobody is marked ${COLLAPSED_LABEL} right now.`]);
    return next;
  }

  const entry = next.storyRoster[candidate.key];
  const usesBefore = next.revivesRemaining;
  entry.id = candidate.id;
  entry.name = candidate.name;
  entry.level = Math.max(1, Number(entry.level ?? 1));
  entry.fainted = false;
  entry.revived = true;
  entry.currentHp = Number(entry.maxHp ?? candidate.maxHp ?? blueprintMaxHp(candidate));
  entry.revivesUsed = Number(entry.revivesUsed ?? 0) + 1;
  next.revivesRemaining -= 1;

  const dialogue = usesBefore === 3
    ? [
        "M takes the Poke Ball without looking away.",
        "\"I can do this three times,\" she says. \"Now it's two.\"",
        `${entry.name} is still here.`
      ]
    : usesBefore === 2
      ? [
          "\"Again,\" M says.",
          `"I've got ${next.revivesRemaining} left after this. Use them well."`,
          `${entry.name} steadies and answers the ball again.`
        ]
      : [
          "\"This is the last one,\" M says quietly.",
          "\"Whatever you're heading toward, know what it costs the things that come with you.\"",
          `${entry.name} returns, and M has nothing left afterward.`
        ];

  next.lastOutcome = `M revives ${entry.name}. ${next.revivesRemaining} use${next.revivesRemaining === 1 ? "" : "s"} remain.`;
  pushStateLog(next, dialogue);
  return next;
}

function syncRosterVitals(next, turnLog) {
  const battle = next.battle;
  if (!battle) {
    return;
  }

  next.storyRoster = { ...(next.storyRoster ?? {}) };
  battle.party.forEach((fighter) => {
    if (!fighter.rosterKey) {
      return;
    }
    const entry = next.storyRoster[fighter.rosterKey];
    if (!entry) {
      return;
    }
    entry.maxHp = Math.max(Number(entry.maxHp ?? 1), Number(fighter.maxHp ?? 1));
    entry.currentHp = clamp(Number(fighter.hp ?? entry.currentHp ?? entry.maxHp), 0, entry.maxHp);
    if (fighter.hp > 0) {
      entry.fainted = false;
      return;
    }
    if (!entry.fainted) {
      entry.fainted = true;
      turnLog.push(`${entry.name} is marked ${COLLAPSED_LABEL} until ${CARETAKER_NAME} can reach it in ${CARETAKER_LOCATION}.`);
    }
  });
}

function stabilizeTutorialBattle(battle, turnLog) {
  if (!battle?.tutorial || anyConscious(battle.party)) {
    return false;
  }

  const tether = battle.party.find((fighter) => fighter.rosterKey) ?? battle.party[0];
  if (!tether) {
    return false;
  }

  tether.hp = Math.max(1, Math.round(tether.maxHp * 0.4));
  tether.stages = { attack: 0, defense: 0, spAttack: 0, spDefense: 0, speed: 0 };
  tether.status = { sleep: 0, confuse: 0, paralyze: false, poison: false, seeded: false, bound: 0 };
  tether.storyFainted = false;
  battle.activePlayerIndex = Math.max(0, battle.party.indexOf(tether));
  battle.assistedClear = true;
  turnLog.push("M catches the tether before it breaks and cuts the drill short.");
  turnLog.push(`${tether.name} steadies at ${tether.hp} VIT. The lesson still counts, but Rain felt the chain slip.`);
  return true;
}

function awardRosterExperience(next, turnLog) {
  const battle = next.battle;
  if (!battle || battle.tutorial) {
    battle.rewardSummary = null;
    return null;
  }

  const totalEnemyLevel = battle.enemyParty.reduce((sum, e) => sum + (e.level || 1), 0);
  const baseXp = Math.max(10, totalEnemyLevel * 15);
  const scripReward = Math.max(
    battle.isWild ? 12 : 20,
    Math.round(totalEnemyLevel * (battle.isWild ? 2 : battle.isTrainer ? 3 : battle.isGrotto ? 3 : 4))
  );
  
  const eligibleFighters = battle.party.filter((f) => f.rosterKey && f.hp > 0);
  if (eligibleFighters.length === 0) {
    battle.rewardSummary = null;
    return null;
  }
  
  next.inventory.routeScrip = Math.max(0, Number(next.inventory.routeScrip ?? 0)) + scripReward;
  turnLog.push(`Recovered ${scripReward} Route Scrip.`);
  const xpPerFighter = Math.ceil(baseXp / eligibleFighters.length);
  const rewardSummary = {
    totalEnemyLevel,
    baseXp,
    scripReward,
    xpPerFighter,
    fighters: []
  };

  eligibleFighters.forEach((fighter) => {
    const entry = next.storyRoster[fighter.rosterKey];
    if (!entry) {
      return;
    }
    
    const levelBefore = Number(entry.level ?? fighter.level ?? 1);
    const xpBefore = Number(entry.xp ?? fighter.xp ?? 0);
    entry.xp = (entry.xp || 0) + xpPerFighter;
    turnLog.push(`${fighter.name} gained ${xpPerFighter} XP.`);
    const levelUps = [];

    while (entry.xp >= xpToNextLevel(entry.level)) {
      entry.xp -= xpToNextLevel(entry.level);
      const gains = applyDeterministicLevelUp(entry);
      levelUps.push(gains);
      turnLog.push(`${fighter.name} grew to level ${entry.level}!`);
    }

    syncBattleFighterFromRosterEntry(fighter, entry);
    rewardSummary.fighters.push({
      rosterKey: fighter.rosterKey,
      name: fighter.name,
      xpGained: xpPerFighter,
      levelBefore,
      levelAfter: Number(entry.level ?? levelBefore),
      xpBefore,
      xpAfter: Number(entry.xp ?? 0),
      levelUps
    });
  });

  battle.rewardSummary = rewardSummary.fighters.length ? rewardSummary : null;
  return battle.rewardSummary;
}

function awardRosterWins(next) {
  const battle = next.battle;
  if (!battle) {
    return;
  }

  const seen = new Set();
  battle.party.forEach((fighter) => {
    if (!fighter.rosterKey || seen.has(fighter.rosterKey) || !next.storyRoster?.[fighter.rosterKey]) {
      return;
    }
    seen.add(fighter.rosterKey);
    next.storyRoster[fighter.rosterKey].winsCarried = Number(next.storyRoster[fighter.rosterKey].winsCarried ?? 0) + 1;
  });
}

function hpLabel(fighter) {
  return fighter.storyFainted ? COLLAPSED_LABEL : `${fighter.hp} / ${fighter.maxHp} VIT`;
}

function createFighter(blueprint) {
  const stats = blueprint.stats ?? {};
  const maxHp = Number(stats.maxHp ?? stats.hp ?? 1);
  return {
    id: blueprint.id,
    name: blueprint.name,
    vestigenId: blueprint.vestigenId ?? null,
    vestigenClass: blueprint.vestigenClass ?? null,
    vestigenCategory: blueprint.vestigenCategory ?? null,
    vestigenRarity: blueprint.vestigenRarity ?? null,
    vestigenIcon: blueprint.vestigenIcon ?? null,
    vestigenInspired: blueprint.vestigenInspired ?? null,
    vestigenDesc: blueprint.vestigenDesc ?? null,
    sigilTypes: [...(blueprint.sigilTypes ?? blueprint.types ?? [])],
    level: blueprint.level,
    xp: Number(blueprint.xp ?? 0),
    types: [...blueprint.types],
    maxHp,
    hp: clamp(Number(stats.hp ?? maxHp), 0, maxHp),
    attack: Number(stats.attack ?? 1),
    defense: Number(stats.defense ?? 1),
    spAttack: Number(stats.spAttack ?? 1),
    spDefense: Number(stats.spDefense ?? 1),
    speed: Number(stats.speed ?? 1),
    moves: blueprint.moves.filter((moveKey) => moveData[moveKey]),
    stages: { attack: 0, defense: 0, spAttack: 0, spDefense: 0, speed: 0 },
    status: { sleep: 0, confuse: 0, paralyze: false, poison: false, seeded: false, bound: 0 },
    rosterKey: rosterKeyForFighterId(blueprint.id),
    storyFainted: false,
    wasRevived: false,
    storyWins: 0
  };
}

function hydrateFighter(saved, template) {
  const base = createFighter(template);
  if (!saved) {
    return base;
  }
  return {
    ...base,
    xp: Number(saved.xp ?? base.xp ?? 0),
    hp: clamp(Number(saved.hp ?? base.hp), 0, base.maxHp),
    attack: Number(saved.attack ?? base.attack),
    defense: Number(saved.defense ?? base.defense),
    spAttack: Number(saved.spAttack ?? base.spAttack),
    spDefense: Number(saved.spDefense ?? base.spDefense),
    speed: Number(saved.speed ?? base.speed),
    moves: Array.isArray(saved.moves) && saved.moves.length ? saved.moves.filter((moveKey) => moveData[moveKey]) : base.moves,
    stages: {
      attack: clamp(Number(saved.stages?.attack ?? 0), -6, 6),
      defense: clamp(Number(saved.stages?.defense ?? 0), -6, 6),
      spAttack: clamp(Number(saved.stages?.spAttack ?? 0), -6, 6),
      spDefense: clamp(Number(saved.stages?.spDefense ?? 0), -6, 6),
      speed: clamp(Number(saved.stages?.speed ?? 0), -6, 6)
    },
    status: {
      sleep: clamp(Number(saved.status?.sleep ?? 0), 0, 3),
      confuse: clamp(Number(saved.status?.confuse ?? 0), 0, 3),
      paralyze: Boolean(saved.status?.paralyze),
      poison: Boolean(saved.status?.poison),
      seeded: Boolean(saved.status?.seeded),
      bound: clamp(Number(saved.status?.bound ?? 0), 0, 3)
    },
    rosterKey: saved.rosterKey ?? base.rosterKey,
    storyFainted: Boolean(saved.storyFainted),
    wasRevived: Boolean(saved.wasRevived),
    storyWins: Number(saved.storyWins ?? 0)
  };
}

function createBattleFromScenario(
  scenario,
  storyRoster = {},
  { chapterIndex = -1, tutorial = false, isWild = false, isTrainer = false, trainerId = null, useCurrentRoster = false } = {}
) {
  const party = useCurrentRoster || isWild || isTrainer
    ? buildWildParty(storyRoster)
    : buildStoryParty(scenario.playerTeam, storyRoster);
  const enemyParty = scenario.enemyTeam.map(createFighter);
  const initialBattleLog = scenario.id === "voidrex"
    ? [
        "Millhaven Break.",
        "The row houses split and the fracture answers.",
        `${enemyParty[0].name} rises inside the break.`
      ]
    : [
        `${scenario.region}.`,
        `${scenario.title} begins.`,
        `${enemyParty[0].name} is waiting on the field.`
      ];
  return {
    chapterId: scenario.id,
    chapterIndex,
    chapterTitle: scenario.title,
    region: scenario.region,
    summary: scenario.summary,
    note: scenario.note,
    outcome: scenario.outcome,
    customEnemy: Boolean(scenario.customEnemy),
    tutorial,
    isWild,
    isTrainer,
    trainerId,
    assistedClear: false,
    state: "active",
    turn: 1,
    activePlayerIndex: chooseReplacement(party),
    activeEnemyIndex: chooseReplacement(enemyParty),
    specialPhase: scenario.id === "voidrex" ? 1 : null,
    flow: { player: 0, enemy: 0 },
    party,
    enemyParty,
    battleLog: initialBattleLog,
    rewardSummary: null,
    fx: { player: "enter", enemy: "enter" }
  };
}

function createBattleFromChapter(chapter, chapterIndex, storyRoster = {}) {
  return createBattleFromScenario(chapter, storyRoster, { chapterIndex, useCurrentRoster: true });
}

function createOnboardingState(overrides = {}) {
  return {
    introComplete: false,
    briefingStep: 0,
    starterChoice: null,
    tutorialCleared: false,
    ...overrides
  };
}

function createProgressRewards(overrides = {}) {
  return {
    lanceMasterPanelGranted: false,
    voidrexMasterPanelGranted: false,
    ...overrides
  };
}

function starterBlueprintForChoice(starterChoice) {
  return STARTER_BLUEPRINTS[starterChoice] ?? null;
}

function syncStarterSelection(currentState, starterChoice, { prune = false } = {}) {
  const starter = starterBlueprintForChoice(starterChoice);
  currentState.storyRoster = { ...(currentState.storyRoster ?? {}) };
  if (prune) {
    STARTER_ORDER.forEach((key) => {
      delete currentState.storyRoster[key];
    });
  }
  if (starter) {
    ensureRosterEntry(currentState.storyRoster, starter);
  }
  return starter;
}

function createInitialState() {
  return {
    version: 15,
    mode: "overworld",
    menuContext: "overworld",
    menuTab: "chain",
    selectedSlateId: null,
    activeShopId: null,
    currentTip: null,
    seenTips: [],
    onboarding: createOnboardingState(),
    progressIndex: 0,
    completedChapters: [],
    currentChapterId: null,
    progressRewards: createProgressRewards(),
    world: {
      ...JOURNEY_START,
      switches: {}
    },
    discoveries: {
      maps: [JOURNEY_START.mapId],
      zones: []
    },
    battleReturnWorld: null,
    storyRoster: {},
    inventory: {
      routeScrip: 180,
      auraVials: 2,
      tetherCores: 1,
      basicPanels: 3,
      veteranPanels: 0,
      executivePanels: 0,
      masterPanels: 0,
      staticVials: 0,
      chloroVials: 0,
      flameVials: 0,
      dataSlates: []
    },
    collectedPickups: [],
    defeatedTrainers: [],
    revivesRemaining: 3,
    endingSeen: false,
    creditsRoll: 0,
    wins: 0,
    losses: 0,
    checkpointState: null,
    lastOutcome: "M is waiting in Millhaven with the first field briefing.",
    battle: null,
    log: [
      "Millhaven briefing queue opened.",
      "M flagged Vayne Cross as the first stable district trial.",
      "Rain still needs a first tether before the route leaves the house."
    ]
  };
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function stripStateForSave(currentState) {
  const snapshot = clone(currentState);
  delete snapshot.checkpointState;
  return snapshot;
}

function canRefreshCheckpoint(currentState) {
  return currentState.mode === "overworld" || (currentState.mode === "menu" && currentState.menuContext === "overworld");
}

function buildCheckpointState(currentState) {
  const snapshot = stripStateForSave(currentState);
  snapshot.mode = "overworld";
  snapshot.menuContext = "overworld";
  snapshot.battleReturnWorld = null;
  snapshot.battle = null;
  return snapshot;
}

function normalizeCheckpointState(rawCheckpoint) {
  if (!rawCheckpoint || typeof rawCheckpoint !== "object") {
    return null;
  }
  const checkpoint = normalizeState({ ...rawCheckpoint, checkpointState: null });
  const safeCheckpoint = checkpoint.mode === "overworld" ? checkpoint : returnToOverworld(checkpoint);
  return buildCheckpointState(safeCheckpoint);
}

function restoreLastCheckpoint(currentState, {
  outcome = "All usable Vestigen collapsed. Reloaded the last stable save.",
  logLine = "All usable Vestigen collapsed. Restored the last stable save."
} = {}) {
  const restored = normalizeCheckpointState(currentState.checkpointState) ?? buildCheckpointState(createInitialState());
  const next = normalizeState({ ...restored, checkpointState: restored });
  next.lastOutcome = outcome;
  next.log = [logLine, ...next.log].slice(0, LOG_LIMIT);
  return next;
}

function shouldReloadOnDefeat(currentState) {
  return currentState.mode === "battle"
    && Boolean(currentState.battle)
    && currentState.battle.state === "lost"
    && !currentState.battle.tutorial;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function supplyItemDefinition(key) {
  return SUPPLY_ITEM_DEFINITIONS[key] ?? null;
}

function supplyItemLabel(key, count = 1) {
  const definition = supplyItemDefinition(key);
  if (!definition) {
    return String(key);
  }
  return count === 1 ? definition.label : definition.pluralLabel;
}

function shopById(shopId) {
  return SHOP_DEFINITIONS[String(shopId)] ?? null;
}

function shopStock(shopId) {
  const shop = shopById(shopId);
  return Array.isArray(shop?.stock)
    ? shop.stock.filter((key) => supplyItemDefinition(key))
    : [];
}

function hasCompletedChapter(currentState, chapterId) {
  return Boolean(chapterId)
    && Array.isArray(currentState?.completedChapters)
    && currentState.completedChapters.includes(String(chapterId));
}

function shopItemAvailability(currentState, itemKey) {
  const requirement = PANEL_SHOP_UNLOCKS[String(itemKey)];
  if (!requirement) {
    return { available: true, reason: "" };
  }
  if (!requirement.chapterId) {
    return { available: false, reason: requirement.label };
  }
  return hasCompletedChapter(currentState, requirement.chapterId)
    ? { available: true, reason: "" }
    : { available: false, reason: requirement.label };
}

function securityPanelDefinition(key) {
  const definition = supplyItemDefinition(key);
  return definition && SECURITY_PANEL_KEYS.includes(definition.key) ? definition : null;
}

function totalSecurityPanels(inventory = {}) {
  return SECURITY_PANEL_KEYS.reduce((sum, key) => sum + Math.max(0, Number(inventory?.[key] ?? 0)), 0);
}

function securityPanelCountLabel(inventory = {}) {
  return SECURITY_PANEL_KEYS
    .filter((key) => Math.max(0, Number(inventory?.[key] ?? 0)) > 0)
    .map((key) => `${Math.max(0, Number(inventory?.[key] ?? 0))} ${supplyItemDefinition(key)?.label ?? key}`)
    .join(" // ");
}

function panelCanSecureTarget(panelKey, fighter) {
  const panel = securityPanelDefinition(panelKey);
  if (!panel || !fighter) {
    return false;
  }
  if (Array.isArray(panel.excludes) && panel.excludes.includes(String(fighter.id))) {
    return false;
  }
  const level = Math.max(1, Number(fighter.level ?? 1));
  return !Number.isFinite(panel.captureMaxLevel) || level <= panel.captureMaxLevel;
}

function panelTargetRestrictionText(panelKey, fighter) {
  const panel = securityPanelDefinition(panelKey);
  if (!panel || !fighter) {
    return "Target lock unavailable.";
  }
  if (Array.isArray(panel.excludes) && panel.excludes.includes(String(fighter.id))) {
    return `${panel.label} cannot secure ${fighter.name}.`;
  }
  if (Number.isFinite(panel.captureMaxLevel) && Number(fighter.level ?? 1) > panel.captureMaxLevel) {
    return `${panel.label} only locks wild Vestigen through level ${panel.captureMaxLevel}.`;
  }
  return "";
}

function countEarnedMasterPanels(currentState) {
  return MASTER_PANEL_MILESTONES.reduce(
    (sum, milestone) => sum + (hasCompletedChapter(currentState, milestone.chapterId) ? 1 : 0),
    0
  );
}

function capMasterPanelInventory(currentState) {
  const inventory = currentState.inventory ?? {};
  const cap = countEarnedMasterPanels(currentState);
  inventory.masterPanels = clamp(Math.max(0, Number(inventory.masterPanels ?? 0)), 0, cap);
  currentState.inventory = inventory;
}

function syncMasterPanelMilestones(currentState, { logLines = null } = {}) {
  currentState.progressRewards = createProgressRewards(currentState.progressRewards);
  const granted = [];
  for (const milestone of MASTER_PANEL_MILESTONES) {
    if (!hasCompletedChapter(currentState, milestone.chapterId) || currentState.progressRewards[milestone.rewardFlag]) {
      continue;
    }
    currentState.progressRewards[milestone.rewardFlag] = true;
    currentState.inventory.masterPanels = Math.max(0, Number(currentState.inventory?.masterPanels ?? 0)) + 1;
    granted.push(milestone);
    if (Array.isArray(logLines)) {
      logLines.push(...milestone.logLines);
    }
  }
  capMasterPanelInventory(currentState);
  return granted;
}

function fighterToBlueprint(fighter) {
  return {
    id: fighter.id,
    name: fighter.name,
    types: [...(fighter.types ?? fighter.sigilTypes ?? [])],
    sigilTypes: [...(fighter.types ?? fighter.sigilTypes ?? [])],
    level: Number(fighter.level ?? 1),
    xp: Number(fighter.xp ?? 0),
    stats: {
      maxHp: Number(fighter.maxHp ?? 1),
      hp: Number(fighter.hp ?? fighter.maxHp ?? 1),
      attack: Number(fighter.attack ?? 1),
      defense: Number(fighter.defense ?? 1),
      spAttack: Number(fighter.spAttack ?? 1),
      spDefense: Number(fighter.spDefense ?? 1),
      speed: Number(fighter.speed ?? 1)
    },
    moves: Array.isArray(fighter.moves) ? [...fighter.moves] : []
  };
}

function chapterIndexById(id) {
  return chapters.findIndex((chapter) => chapter.id === id);
}

function chapterById(id) {
  const index = chapterIndexById(id);
  return index >= 0 ? chapters[index] : null;
}

function normalizeState(rawState) {
  if (!rawState || typeof rawState !== "object") {
    return createInitialState();
  }

  // Pre-process rawState for migrations
  const state = { ...rawState };
  if (!state.completedChapters) state.completedChapters = [];
  if (!state.manifestUnlocked) state.manifestUnlocked = false; // Assuming this is a new property
  if (!state.repelsActive) state.repelsActive = 0; // Assuming this is a new property
  if (!state.inventory) state.inventory = {}; // Ensure inventory exists before accessing its properties
  if (!state.inventory.routeScrip) state.inventory.routeScrip = 0;
  if (!state.inventory.auraVials) state.inventory.auraVials = 0;
  if (!state.inventory.tetherCores) state.inventory.tetherCores = 0;
  if (!state.inventory.basicPanels) state.inventory.basicPanels = 0;
  if (!state.inventory.veteranPanels) state.inventory.veteranPanels = 0;
  if (!state.inventory.executivePanels) state.inventory.executivePanels = 0;
  if (!state.inventory.masterPanels) state.inventory.masterPanels = 0;
  if (!state.inventory.staticVials) state.inventory.staticVials = 0;
  if (!state.inventory.chloroVials) state.inventory.chloroVials = 0;
  if (!state.inventory.flameVials) state.inventory.flameVials = 0;
  if (!state.inventory.dataSlates) state.inventory.dataSlates = []; // Renamed from dataBox
  if (!state.storyRoster) state.storyRoster = {};
  if (!state.collectedPickups) state.collectedPickups = []; // Renamed from seenPickups

  // Migrate old monolithic 'kanto_world' saves
  if (state.world?.mapId === "kanto_world") {
    state.world.mapId = "aldenmere_map";
    state.world.x = 8;
    state.world.y = 3;
    state.world.direction = "down";
  }

  // Continue with existing normalization logic using the pre-processed 'state'
  if (!state.mode || !Array.isArray(state.completedChapters)) {
    const migrated = createInitialState();
      migrated.wins = Number(rawState.wins ?? 0);
      migrated.losses = Number(rawState.losses ?? 0);
      migrated.lastOutcome = rawState.lastOutcome || "Legacy save detected. Campaign flow reset.";
      migrated.log = [
      `Legacy Voidrex save detected. Progress restarted in the ${REGION_NAME} overworld.`,
        ...migrated.log
      ].slice(0, LOG_LIMIT);
      return migrated;
  }

  const next = createInitialState();
  next.mode = ["battle", "credits", "menu", "overworld", "shop"].includes(rawState.mode) ? rawState.mode : "overworld";
  next.menuContext = ["battle", "overworld"].includes(rawState.menuContext) ? rawState.menuContext : "overworld";
  next.menuTab = MANIFEST_TABS.includes(rawState.menuTab) ? rawState.menuTab : "chain";
  next.selectedSlateId = typeof rawState.selectedSlateId === "string" ? rawState.selectedSlateId : null;
  next.activeShopId = shopById(rawState.activeShopId) ? String(rawState.activeShopId) : null;
  next.currentTip = null;
  const hasLegacyJourney = Boolean(rawState.endingSeen) || (Array.isArray(rawState.completedChapters) && rawState.completedChapters.length > 0) || (rawState.storyRoster && Object.keys(rawState.storyRoster).length > 0);
  const seenTips = Array.isArray(rawState.seenTips)
    ? [...new Set(rawState.seenTips.filter((entry) => TUTORIAL_TIPS[String(entry)]).map((entry) => String(entry)))]
    : (hasLegacyJourney ? Object.keys(TUTORIAL_TIPS) : []);
  next.seenTips = seenTips;
  const rawOnboarding = rawState.onboarding && typeof rawState.onboarding === "object" ? rawState.onboarding : null;
  next.onboarding = createOnboardingState({
    introComplete: rawOnboarding ? Boolean(rawOnboarding.introComplete) : hasLegacyJourney,
    briefingStep: rawOnboarding ? clamp(Number(rawOnboarding.briefingStep ?? 0), 0, INTRO_BRIEFING.length) : (hasLegacyJourney ? INTRO_BRIEFING.length : 0),
    starterChoice: STARTER_ORDER.includes(rawOnboarding?.starterChoice) ? rawOnboarding.starterChoice : null,
    tutorialCleared: rawOnboarding ? Boolean(rawOnboarding.tutorialCleared) : hasLegacyJourney
  });
  next.progressIndex = clamp(Number(rawState.progressIndex ?? 0), 0, chapters.length - 1);
  next.completedChapters = rawState.completedChapters.filter((id) => chapterById(id));
  next.currentChapterId = chapterById(rawState.currentChapterId) ? rawState.currentChapterId : null;
  next.progressRewards = createProgressRewards(rawState.progressRewards && typeof rawState.progressRewards === "object"
    ? {
      lanceMasterPanelGranted: Boolean(rawState.progressRewards.lanceMasterPanelGranted),
      voidrexMasterPanelGranted: Boolean(rawState.progressRewards.voidrexMasterPanelGranted)
    }
    : {});
  next.world = {
    mapId: rawState.world?.mapId ?? JOURNEY_START.mapId,
    x: Number(rawState.world?.x ?? JOURNEY_START.x),
    y: Number(rawState.world?.y ?? JOURNEY_START.y),
    direction: rawState.world?.direction ?? JOURNEY_START.direction,
    switches: rawState.world?.switches && typeof rawState.world.switches === "object"
      ? Object.fromEntries(Object.entries(rawState.world.switches).map(([key, value]) => [String(key), Boolean(value)]))
      : {}
  };
  next.discoveries = {
    maps: Array.isArray(rawState.discoveries?.maps) ? [...new Set(rawState.discoveries.maps.filter(Boolean))] : [next.world.mapId],
    zones: Array.isArray(rawState.discoveries?.zones) ? [...new Set(rawState.discoveries.zones.filter(Boolean))] : []
  };
  if (!next.discoveries.maps.includes(next.world.mapId)) {
    next.discoveries.maps.push(next.world.mapId);
  }
  next.battleReturnWorld = rawState.battleReturnWorld ? {
    mapId: rawState.battleReturnWorld.mapId,
    x: Number(rawState.battleReturnWorld.x),
    y: Number(rawState.battleReturnWorld.y),
    direction: rawState.battleReturnWorld.direction ?? "down",
    switches: rawState.battleReturnWorld.switches && typeof rawState.battleReturnWorld.switches === "object"
      ? Object.fromEntries(Object.entries(rawState.battleReturnWorld.switches).map(([key, value]) => [String(key), Boolean(value)]))
      : {}
  } : null;
  next.storyRoster = Object.fromEntries(
    Object.entries(rawState.storyRoster ?? {}).map(([key, value]) => [
      key,
      {
        key,
        id: value?.id ?? key,
        name: value?.name ?? key,
        vestigenId: Number.isFinite(Number(value?.vestigenId)) ? Number(value.vestigenId) : null,
        vestigenClass: value?.vestigenClass ?? null,
        vestigenCategory: value?.vestigenCategory ?? null,
        vestigenRarity: value?.vestigenRarity ?? null,
        vestigenIcon: value?.vestigenIcon ?? null,
        sigilTypes: Array.isArray(value?.sigilTypes) && value.sigilTypes.length ? value.sigilTypes : [],
        level: Math.max(1, Number(value?.level ?? 1)),
        xp: Math.max(0, Number(value?.xp ?? 0)),
        stats: value?.stats ?? { attack: 50, defense: 50, spAttack: 50, spDefense: 50, speed: 50 },
        moves: Array.isArray(value?.moves) ? value.moves : [],
        maxHp: Math.max(1, Number(value?.maxHp ?? value?.currentHp ?? 1)),
        currentHp: Math.max(0, Number(value?.currentHp ?? value?.maxHp ?? 1)),
        fainted: Boolean(value?.fainted),
        revived: Boolean(value?.revived),
        revivesUsed: Math.max(0, Number(value?.revivesUsed ?? 0)),
        winsCarried: Math.max(0, Number(value?.winsCarried ?? 0))
      }
    ])
  );
  Object.values(next.storyRoster).forEach((entry) => {
    entry.currentHp = clamp(Number(entry.currentHp ?? entry.maxHp), 0, entry.maxHp);
    if (entry.currentHp <= 0) {
      entry.fainted = true;
    }
  });
  if (next.onboarding.introComplete) {
    next.onboarding.briefingStep = INTRO_BRIEFING.length;
    next.onboarding.tutorialCleared = true;
  } else if (next.onboarding.starterChoice && !next.storyRoster[next.onboarding.starterChoice]) {
    syncStarterSelection(next, next.onboarding.starterChoice, { prune: Object.keys(next.storyRoster).length === 0 });
  }
  next.inventory = {
    routeScrip: Math.max(
      0,
      Number(
        rawState.inventory?.routeScrip
        ?? (180 + next.completedChapters.length * 50)
      )
    ),
    auraVials: Math.max(0, Number(rawState.inventory?.auraVials ?? 2)),
    tetherCores: Math.max(0, Number(rawState.inventory?.tetherCores ?? 1)),
    basicPanels: Math.max(0, Number(rawState.inventory?.basicPanels ?? 3)),
    veteranPanels: Math.max(0, Number(rawState.inventory?.veteranPanels ?? 0)),
    executivePanels: Math.max(0, Number(rawState.inventory?.executivePanels ?? 0)),
    masterPanels: Math.max(0, Number(rawState.inventory?.masterPanels ?? 0)),
    staticVials: Math.max(0, Number(rawState.inventory?.staticVials ?? 0)),
    chloroVials: Math.max(0, Number(rawState.inventory?.chloroVials ?? 0)),
    flameVials: Math.max(0, Number(rawState.inventory?.flameVials ?? 0)),
    dataSlates: Array.isArray(rawState.inventory?.dataSlates)
      ? rawState.inventory.dataSlates
        .filter((entry) => entry && typeof entry === "object" && entry.id && entry.title)
        .map((entry) => ({
          id: String(entry.id),
          title: String(entry.title),
          text: String(entry.text ?? "")
        }))
      : []
  };
  syncMasterPanelMilestones(next);
  if (next.selectedSlateId && !next.inventory.dataSlates.some((entry) => entry.id === next.selectedSlateId)) {
    next.selectedSlateId = null;
  }
  next.collectedPickups = Array.isArray(rawState.collectedPickups)
    ? [...new Set(rawState.collectedPickups.filter(Boolean).map((entry) => String(entry)))]
    : [];
  next.defeatedTrainers = Array.isArray(rawState.defeatedTrainers)
    ? [...new Set(rawState.defeatedTrainers.filter(Boolean).map((entry) => String(entry)))]
    : [];
  next.revivesRemaining = clamp(Number(rawState.revivesRemaining ?? 3), 0, 3);
  next.endingSeen = Boolean(rawState.endingSeen);
  next.creditsRoll = Math.max(0, Number(rawState.creditsRoll ?? 0));
  next.wins = Number(rawState.wins ?? 0);
  next.losses = Number(rawState.losses ?? 0);
  next.lastOutcome = rawState.lastOutcome || next.lastOutcome;
  next.log = Array.isArray(rawState.log) && rawState.log.length ? rawState.log.slice(0, LOG_LIMIT) : next.log;
  next.checkpointState = normalizeCheckpointState(rawState.checkpointState);

  if (rawState.battle?.chapterId) {
    const chapterIndex = chapterIndexById(rawState.battle.chapterId);
    if (chapterIndex >= 0) {
      const chapter = chapters[chapterIndex];
      const freshBattle = createBattleFromChapter(chapter, chapterIndex, next.storyRoster);
      const partyTemplates = freshBattle.party.map(fighterToBlueprint);
      const party = partyTemplates.map((fighter, index) => hydrateFighter(rawState.battle.party?.[index], fighter));
      const enemyParty = chapter.enemyTeam.map((fighter, index) => hydrateFighter(rawState.battle.enemyParty?.[index], fighter));
      next.battle = {
        ...freshBattle,
        state: ["active", "won", "lost"].includes(rawState.battle.state) ? rawState.battle.state : "active",
        turn: Math.max(1, Number(rawState.battle.turn ?? 1)),
        activePlayerIndex: resolveActiveIndex(rawState.battle.activePlayerIndex, party),
        activeEnemyIndex: resolveActiveIndex(rawState.battle.activeEnemyIndex, enemyParty),
        flow: {
          player: clamp(Number(rawState.battle.flow?.player ?? 0), 0, FLOW_MAX),
          enemy: clamp(Number(rawState.battle.flow?.enemy ?? 0), 0, FLOW_MAX)
        },
        assistedClear: Boolean(rawState.battle.assistedClear),
        party,
        enemyParty,
        battleLog: Array.isArray(rawState.battle.battleLog) && rawState.battle.battleLog.length ? rawState.battle.battleLog.slice(-BATTLE_LOG_LIMIT) : freshBattle.battleLog,
        rewardSummary: rawState.battle.rewardSummary ?? null,
        fx: {
          player: rawState.battle.fx?.player || "idle",
          enemy: rawState.battle.fx?.enemy || "idle"
        }
      };
      if (chapter.id === "voidrex") {
        const enemy = next.battle.enemyParty[next.battle.activeEnemyIndex];
        next.battle.specialPhase = Number(rawState.battle.specialPhase ?? ((enemy?.hp ?? 0) <= (enemy?.maxHp ?? 1) * 0.5 ? 2 : 1)) === 2 ? 2 : 1;
      }
      next.currentChapterId = next.battle.chapterId;
    }
  }

  if (next.completedChapters.length === chapters.length) {
    next.progressIndex = chapters.length - 1;
  } else {
    next.progressIndex = Math.max(next.progressIndex, next.completedChapters.length === 0 ? 0 : firstUnlockedIndex(next.completedChapters));
  }

  if (["battle", "credits"].includes(next.mode) && !next.battle) {
    next.mode = "overworld";
  }
  if (next.mode === "shop" && !next.activeShopId) {
    next.mode = "overworld";
  }

  if (!next.checkpointState) {
    next.checkpointState = buildCheckpointState(next);
  }

  return next;
}

function firstUnlockedIndex(completedChapters) {
  const nextIndex = chapters.findIndex((chapter) => !completedChapters.includes(chapter.id));
  return nextIndex === -1 ? chapters.length - 1 : nextIndex;
}

function resolveActiveIndex(candidate, party) {
  const normalized = Number(candidate);
  if (Number.isInteger(normalized) && party[normalized]?.hp > 0) {
    return normalized;
  }
  const fallback = chooseReplacement(party);
  return fallback === -1 ? 0 : fallback;
}

function stageMultiplier(stage) {
  return stage >= 0 ? (2 + stage) / 2 : 2 / (2 + Math.abs(stage));
}

function effectiveStat(fighter, key) {
  const base = Math.max(1, Number(fighter[key] ?? 1));
  const staged = Math.round(base * stageMultiplier(fighter.stages[key] || 0));
  if (key === "speed" && fighter.status.paralyze) {
    return Math.max(1, Math.round(staged * 0.75));
  }
  return Math.max(1, staged);
}

function typeModifier(moveType, targetTypes) {
  return targetTypes.reduce((total, type) => {
    const chart = typeChart[moveType] || {};
    return total * (chart[type] ?? 1);
  }, 1);
}

function anyConscious(party) {
  return party.some((fighter) => fighter.hp > 0);
}

function chooseReplacement(party) {
  return party.findIndex((fighter) => fighter.hp > 0);
}

function activePlayer(battle) {
  return battle.party[battle.activePlayerIndex] ?? battle.party[0];
}

function activeEnemy(battle) {
  return battle.enemyParty[battle.activeEnemyIndex] ?? battle.enemyParty[0];
}

function describeEffectiveness(value) {
  if (value === 0) {
    return "It does nothing.";
  }
  if (value >= 2) {
    return "It hits hard.";
  }
  if (value <= 0.5) {
    return "The target shrugs most of it off.";
  }
  return "The strike connects.";
}

function bestStatKey(fighter) {
  return ["attack", "defense", "spAttack", "spDefense", "speed"].sort((left, right) => fighter[right] - fighter[left])[0];
}

function opposingSide(side) {
  return side === "player" ? "enemy" : "player";
}

function applyTempoShift(battle, side, attacker, result, log) {
  if (!battle.flow) {
    battle.flow = { player: 0, enemy: 0 };
  }

  if (!result?.move) {
    battle.flow[side] = Math.max(0, battle.flow[side] - 1);
    return;
  }

  if (result.move.category === "status") {
    battle.flow[side] = clamp(battle.flow[side] + 1, 0, FLOW_MAX);
    return;
  }

  if (!result.hit) {
    battle.flow[side] = Math.max(0, battle.flow[side] - 1);
    return;
  }

  let gain = 1;
  if (result.modifier > 1) {
    gain += 1;
  }
  if (result.knockedOut) {
    gain += 1;
  }

  const previousFlow = battle.flow[side];
  battle.flow[side] = clamp(battle.flow[side] + gain, 0, FLOW_MAX);
  battle.flow[opposingSide(side)] = Math.max(0, battle.flow[opposingSide(side)] - 1);

  if (previousFlow < FLOW_MAX && battle.flow[side] === FLOW_MAX && attacker.hp > 0) {
    const surge = Math.max(6, Math.round(attacker.maxHp * 0.06));
    attacker.hp = Math.min(attacker.maxHp, attacker.hp + surge);
    log.push(`${attacker.name} rides the tempo and restores ${surge} HP.`);
  }
}

function canCleanSwitch(battle, incoming, enemy) {
  return (battle.flow?.player ?? 0) >= 2 || effectiveStat(incoming, "speed") > effectiveStat(enemy, "speed");
}

function tempoMeterMarkup(value) {
  return `
    <div class="tempo-meter" aria-label="Tempo ${value} of ${FLOW_MAX}">
      ${Array.from({ length: FLOW_MAX }, (_, index) => `<span class="tempo-pip ${index < value ? "is-filled" : ""}"></span>`).join("")}
    </div>
  `;
}

function canAct(fighter, log) {
  if (!fighter || fighter.hp <= 0) {
    return false;
  }

  if (fighter.status.sleep > 0) {
    fighter.status.sleep -= 1;
    log.push(fighter.status.sleep === 0 ? `${fighter.name} wakes up, but loses the turn.` : `${fighter.name} is asleep.`);
    return false;
  }

  if (fighter.status.paralyze && Math.random() < 0.25) {
    log.push(`${fighter.name} locks up from paralysis.`);
    return false;
  }

  if (fighter.status.confuse > 0) {
    fighter.status.confuse -= 1;
    if (Math.random() < 0.33) {
      const selfHit = Math.max(8, Math.round(fighter.maxHp * 0.08));
      fighter.hp = Math.max(0, fighter.hp - selfHit);
      log.push(`${fighter.name} hurts itself in confusion for ${selfHit}.`);
      return false;
    }
    if (fighter.status.confuse === 0) {
      log.push(`${fighter.name} regains its bearings.`);
    }
  }

  return true;
}

function applyStatusEffect(target, effect, log) {
  if (!effect) {
    return;
  }

  const [kind, turns, chance = 1] = effect;
  if (Math.random() > chance) {
    return;
  }

  if (kind === "sleep" && target.status.sleep === 0) {
    target.status.sleep = turns;
    log.push(`${target.name} falls asleep.`);
  }

  if (kind === "confuse" && target.status.confuse === 0) {
    target.status.confuse = turns;
    log.push(`${target.name} becomes confused.`);
  }

  if (kind === "paralyze" && !target.status.paralyze) {
    target.status.paralyze = true;
    log.push(`${target.name} is paralyzed.`);
  }

  if (kind === "poison" && !target.status.poison) {
    target.status.poison = true;
    log.push(`${target.name} is poisoned.`);
  }

  if (kind === "seeded" && !target.status.seeded) {
    target.status.seeded = true;
    log.push(`${target.name} is seeded and starts leaking HP.`);
  }

  if (kind === "bound" && target.status.bound === 0) {
    target.status.bound = turns;
    log.push(`${target.name} is pinned in place.`);
  }
}

function applyStageChange(target, stageEffect, log, label) {
  if (!stageEffect) {
    return;
  }

  const [stat, amount, chance = 1] = stageEffect;
  if (Math.random() > chance) {
    return;
  }

  target.stages[stat] = clamp((target.stages[stat] || 0) + amount, -6, 6);
  log.push(`${label}'s ${formatStageLabel(stat)} ${amount > 0 ? "rises" : "falls"}.`);
}

function formatStageLabel(stat) {
  switch (stat) {
    case "spAttack":
      return "Sp. Atk";
    case "spDefense":
      return "Sp. Def";
    default:
      return stat.charAt(0).toUpperCase() + stat.slice(1);
  }
}

function applyResidualEffects(fighter, log) {
  if (!fighter || fighter.hp <= 0) {
    return;
  }

  if (fighter.status.poison) {
    const poisonDamage = Math.max(6, Math.round(fighter.maxHp * 0.08));
    fighter.hp = Math.max(0, fighter.hp - poisonDamage);
    log.push(`${fighter.name} takes ${poisonDamage} poison damage.`);
  }

  if (fighter.status.seeded) {
    const seededDamage = Math.max(6, Math.round(fighter.maxHp * 0.07));
    fighter.hp = Math.max(0, fighter.hp - seededDamage);
    log.push(`${fighter.name} is drained for ${seededDamage}.`);
  }

  if (fighter.status.bound > 0) {
    const boundDamage = Math.max(4, Math.round(fighter.maxHp * 0.06));
    fighter.status.bound -= 1;
    fighter.hp = Math.max(0, fighter.hp - boundDamage);
    log.push(`${fighter.name} is squeezed for ${boundDamage}.`);
  }
}

function resolveMove(attacker, defender, moveKey, log) {
  const move = moveData[moveKey];
  if (!move) {
    return null;
  }

  const result = {
    move,
    hit: false,
    modifier: 1,
    dealtDamage: 0,
    knockedOut: false
  };

  log.push(`${attacker.name} uses ${move.name}.`);

  if (move.accuracy && Math.random() * 100 > move.accuracy) {
    log.push(`${attacker.name} misses.`);
    return result;
  }

  if (move.category === "status") {
    result.hit = true;
    if (move.effect.healRatio) {
      const healed = Math.max(1, Math.round(attacker.maxHp * move.effect.healRatio));
      attacker.hp = Math.min(attacker.maxHp, attacker.hp + healed);
      log.push(`${attacker.name} restores ${healed} HP.`);
    }
    if (move.effect.selfStage) {
      applyStageChange(attacker, move.effect.selfStage, log, attacker.name);
    }
    if (move.effect.targetStage) {
      applyStageChange(defender, move.effect.targetStage, log, defender.name);
    }
    if (move.effect.status) {
      applyStatusEffect(defender, move.effect.status, log);
    }
    if (move.effect.copyBestStat) {
      const bestStat = bestStatKey(defender);
      attacker.stages[bestStat] = clamp(attacker.stages[bestStat] + 2, -6, 6);
      log.push(`${attacker.name} mirrors ${defender.name}'s ${formatStageLabel(bestStat)}.`);
    }
    if (move.effect.lowerAll) {
      ["attack", "defense", "spAttack", "spDefense", "speed"].forEach((stat) => {
        defender.stages[stat] = clamp(defender.stages[stat] - move.effect.lowerAll, -6, 6);
      });
      log.push(`${defender.name}'s whole profile buckles.`);
    }
    return result;
  }

  const offenseStat = move.category === "physical" ? effectiveStat(attacker, "attack") : effectiveStat(attacker, "spAttack");
  const defenseStat = move.category === "physical" ? effectiveStat(defender, "defense") : effectiveStat(defender, "spDefense");
  const stab = attacker.types.includes(move.type) ? 1.5 : 1;
  const modifier = typeModifier(move.type, defender.types);
  const randomFactor = 0.9 + Math.random() * 0.18;
  const baseDamage = (((2 * attacker.level) / 5 + 2) * move.power * offenseStat) / Math.max(1, defenseStat);
  const damage = Math.max(4, Math.round(((baseDamage / 50) + 2) * stab * modifier * randomFactor));
  defender.hp = Math.max(0, defender.hp - damage);
  result.hit = true;
  result.modifier = modifier;
  result.dealtDamage = damage;
  result.knockedOut = defender.hp <= 0;
  log.push(`${defender.name} takes ${damage} damage. ${describeEffectiveness(modifier)}`);

  if (move.effect.drainRatio) {
    const healed = Math.max(1, Math.round(damage * move.effect.drainRatio));
    attacker.hp = Math.min(attacker.maxHp, attacker.hp + healed);
    log.push(`${attacker.name} drains ${healed} HP back.`);
  }

  if (move.effect.selfDamageRatio) {
    const recoil = move.effect.selfDamageRatio === 1 ? attacker.hp : Math.max(4, Math.round(damage * move.effect.selfDamageRatio));
    attacker.hp = Math.max(0, attacker.hp - recoil);
    log.push(`${attacker.name} takes ${recoil} recoil damage.`);
  }

  if (move.effect.selfStage) {
    applyStageChange(attacker, move.effect.selfStage, log, attacker.name);
  }
  if (move.effect.targetStage) {
    applyStageChange(defender, move.effect.targetStage, log, defender.name);
  }
  if (move.effect.status) {
    applyStatusEffect(defender, move.effect.status, log);
  }

  return result;
}

function estimateMoveScore(attacker, defender, moveKey) {
  const move = moveData[moveKey];
  if (!move) {
    return 0;
  }

  if (move.category === "status") {
    let score = 18;
    if (move.effect.healRatio) {
      score += attacker.hp <= attacker.maxHp * 0.5 ? 38 : 8;
    }
    if (move.effect.status) {
      const [kind] = move.effect.status;
      if (kind === "sleep" && defender.status.sleep === 0) {
        score += 28;
      }
      if (kind === "paralyze" && !defender.status.paralyze) {
        score += 22;
      }
      if (kind === "poison" && !defender.status.poison) {
        score += 20;
      }
      if (kind === "confuse" && defender.status.confuse === 0) {
        score += 16;
      }
      if (kind === "seeded" && !defender.status.seeded) {
        score += 18;
      }
    }
    if (move.effect.selfStage) {
      score += 12;
    }
    if (move.effect.targetStage) {
      score += 14;
    }
    if (move.effect.copyBestStat) {
      score += 22;
    }
    if (move.effect.lowerAll) {
      score += 26;
    }
    return score * ((move.accuracy ?? 100) / 100);
  }

  let score = move.power;
  score *= typeModifier(move.type, defender.types);
  if (attacker.types.includes(move.type)) {
    score *= 1.15;
  }
  if (move.effect.status) {
    score += 10;
  }
  if (move.effect.targetStage) {
    score += 8;
  }
  if (move.effect.drainRatio && attacker.hp < attacker.maxHp * 0.6) {
    score += 18;
  }
  if (move.effect.selfDamageRatio && attacker.hp < attacker.maxHp * 0.3) {
    score -= 16;
  }
  return score * ((move.accuracy ?? 100) / 100);
}

function pickEnemyMove(attacker, defender) {
  const rankedMoves = attacker.moves
    .filter((moveKey) => moveData[moveKey])
    .map((moveKey) => ({ moveKey, score: estimateMoveScore(attacker, defender, moveKey) }))
    .sort((left, right) => right.score - left.score);

  if (rankedMoves.length === 0) {
    return attacker.moves[0];
  }

  const shortlist = rankedMoves.slice(0, Math.min(2, rankedMoves.length));
  return shortlist[Math.floor(Math.random() * shortlist.length)].moveKey;
}

function pushStateLog(next, lines) {
  next.log = [...lines.slice().reverse(), ...next.log].slice(0, LOG_LIMIT);
}

function updateBattleRecord(battle, log) {
  battle.battleLog = [...battle.battleLog, ...log].slice(-BATTLE_LOG_LIMIT);
}

function finishBattleProgress(next, turnLog, fx) {
  const battle = next.battle;
  let playerAlive = anyConscious(battle.party);
  const enemyAlive = anyConscious(battle.enemyParty);

  if (!playerAlive) {
    playerAlive = stabilizeTutorialBattle(battle, turnLog) || playerAlive;
  }

  syncRosterVitals(next, turnLog);

  if (battle.tutorial && battle.assistedClear) {
    battle.state = "won";
    battle.rewardSummary = null;
    next.onboarding = createOnboardingState(next.onboarding);
    next.onboarding.tutorialCleared = true;
    next.onboarding.briefingStep = INTRO_BRIEFING.length;
    next.lastOutcome = "M arrests the drill before the tether snaps. Rain still clears the lesson and gets pushed into the field.";
    turnLog.push("Harbor drill complete. Millhaven field deployment approved.");
    fx.player = "switch";
    return;
  }

  if (!playerAlive) {
    battle.state = "lost";
    battle.rewardSummary = null;
    if (!battle.tutorial) {
      next.losses += 1;
    }
    next.lastOutcome = battle.tutorial
      ? "The harbor drill fails. M tells Rain to reset the chain and try again."
      : `${battle.chapterTitle} failed at ${battle.region}.`;
    turnLog.push(battle.tutorial ? "M cuts the drill before the chain destabilizes." : "Leaf's line collapses here.");
    fx.player = "faint";
    return;
  }

  if (!enemyAlive) {
    battle.state = "won";
    if (!battle.tutorial) {
      next.wins += 1;
    }
    if (battle.tutorial) {
      next.onboarding = createOnboardingState(next.onboarding);
      next.onboarding.tutorialCleared = true;
      next.onboarding.briefingStep = INTRO_BRIEFING.length;
    } else if (battle.isWild) {
      awardRosterExperience(next, turnLog);
      // No chapter progress for wild battles
    } else if (battle.isTrainer) {
      awardRosterWins(next);
      awardRosterExperience(next, turnLog);
      next.defeatedTrainers = [...new Set([...(next.defeatedTrainers ?? []), String(battle.trainerId ?? battle.chapterId)])];
    } else if (battle.isGrotto) {
      awardRosterExperience(next, turnLog);
      // Add grotto reward and clear switch
      if (battle.grottoReward) {
          if (battle.grottoReward === "TETHER_CORE_02") {
              next.inventory.tetherCores += 2;
              turnLog.push(`Obtained 2 Tether Cores.`);
          } else {
              // Add other generic reward logic if needed
              turnLog.push(`Obtained ${battle.grottoReward}.`);
          }
      }
      if (next.world && battle.guardianId) {
          next.world.switches = next.world.switches || {};
          next.world.switches[`${battle.guardianId}_cleared`] = true;
      }
    } else {
      awardRosterWins(next);
      awardRosterExperience(next, turnLog);
      if (!next.completedChapters.includes(battle.chapterId)) {
        next.completedChapters = [...next.completedChapters, battle.chapterId];
      }
      next.progressIndex = Math.max(next.progressIndex, Math.min(chapters.length - 1, battle.chapterIndex + 1));
      syncMasterPanelMilestones(next, { logLines: turnLog });
    }
    next.lastOutcome = battle.outcome;
    turnLog.push(battle.outcome);
    fx.enemy = "faint";
    if (!battle.tutorial && !battle.isWild && battle.chapterId === "voidrex") {
      next.endingSeen = true;
      next.creditsRoll += 1;
      next.mode = "credits";
      turnLog.push("The fracture seals long enough for the credits to roll.");
    }
    return;
  }

  if (activePlayer(battle)?.hp <= 0) {
    const replacementIndex = chooseReplacement(battle.party);
    if (replacementIndex >= 0) {
      battle.activePlayerIndex = replacementIndex;
      turnLog.push(`${battle.party[replacementIndex].name} is forced in.`);
      fx.player = "switch";
    }
  }

  if (activeEnemy(battle)?.hp <= 0) {
    const replacementIndex = chooseReplacement(battle.enemyParty);
    if (replacementIndex >= 0) {
      battle.activeEnemyIndex = replacementIndex;
      turnLog.push(`${battle.enemyParty[replacementIndex].name} is sent out.`);
      fx.enemy = "switch";
    }
  }
}

function syncSpecialBattleState(battle, turnLog) {
  if (!battle || battle.chapterId !== "voidrex") {
    return false;
  }

  const enemy = activeEnemy(battle);
  if (!enemy || enemy.hp <= 0) {
    return false;
  }

  const nextPhase = enemy.hp <= enemy.maxHp * 0.5 ? 2 : 1;
  if ((battle.specialPhase ?? 1) === nextPhase) {
    return false;
  }

  battle.specialPhase = nextPhase;
  turnLog.push("Voidrex tears the fracture wider. The row stops holding still.");
  return true;
}

function executeTurn(currentState, moveKey) {
  if (!moveData[moveKey]) {
    return currentState;
  }

  const next = clone(currentState);
  const battle = next.battle;
  if (!battle || battle.state !== "active") {
    return next;
  }

  const player = activePlayer(battle);
  const enemy = activeEnemy(battle);
  const enemyMoveKey = pickEnemyMove(enemy, player);
  const turnLog = [];
  const fx = { player: "idle", enemy: "idle" };
  const queue = effectiveStat(player, "speed") >= effectiveStat(enemy, "speed")
    ? [["player", moveKey], ["enemy", enemyMoveKey]]
    : [["enemy", enemyMoveKey], ["player", moveKey]];

  for (const [side, chosenMove] of queue) {
    const attacker = side === "player" ? player : enemy;
    const defender = side === "player" ? enemy : player;
    if (attacker.hp <= 0 || defender.hp <= 0) {
      continue;
    }
    if (!canAct(attacker, turnLog)) {
      continue;
    }

    const result = resolveMove(attacker, defender, chosenMove, turnLog);
    applyTempoShift(battle, side, attacker, result, turnLog);
    if (result?.dealtDamage > 0) {
      void playSfx(result.knockedOut ? "faint" : "hit");
    }
    if (side === "player") {
      fx.player = "attack";
      fx.enemy = defender.hp <= 0 ? "faint" : "hit";
    } else {
      fx.enemy = "attack";
      fx.player = defender.hp <= 0 ? "faint" : "hit";
    }

    if (defender.hp <= 0) {
      turnLog.push(`${defender.name} drops out of the fight.`);
      break;
    }
    if (attacker.hp <= 0) {
      turnLog.push(`${attacker.name} burns itself out.`);
      break;
    }
  }

  applyResidualEffects(player, turnLog);
  applyResidualEffects(enemy, turnLog);
  if (syncSpecialBattleState(battle, turnLog)) {
    void playSfx("phase");
  }
  finishBattleProgress(next, turnLog, fx);

  battle.turn += 1;
  battle.fx = fx;
  updateBattleRecord(battle, turnLog);
  pushStateLog(next, turnLog);
  return next;
}

function switchActive(currentState, index) {
  const next = clone(currentState);
  const battle = next.battle;
  if (!battle || battle.state !== "active") {
    return next;
  }

  if (index === battle.activePlayerIndex || battle.party[index]?.hp <= 0) {
    return next;
  }

  const turnLog = [];
  const fx = { player: "switch", enemy: "idle" };
  const previous = activePlayer(battle);
  battle.activePlayerIndex = index;
  const incoming = activePlayer(battle);
  turnLog.push(`Leaf pulls ${previous.name} back and sends ${incoming.name}.`);

  const enemy = activeEnemy(battle);
  if (enemy.hp > 0 && canCleanSwitch(battle, incoming, enemy)) {
    battle.flow.player = Math.max(0, (battle.flow?.player ?? 0) - 1);
    turnLog.push(`${incoming.name} slips in cleanly and keeps the pace.`);
  } else if (enemy.hp > 0 && canAct(enemy, turnLog)) {
    const enemyMoveKey = pickEnemyMove(enemy, incoming);
    const result = resolveMove(enemy, incoming, enemyMoveKey, turnLog);
    applyTempoShift(battle, "enemy", enemy, result, turnLog);
    if (result?.dealtDamage > 0) {
      void playSfx(result.knockedOut ? "faint" : "hit");
    }
    fx.enemy = "attack";
    fx.player = incoming.hp <= 0 ? "faint" : "hit";
  }

  applyResidualEffects(incoming, turnLog);
  applyResidualEffects(enemy, turnLog);
  finishBattleProgress(next, turnLog, fx);

  battle.fx = fx;
  updateBattleRecord(battle, turnLog);
  pushStateLog(next, turnLog);
  return next;
}

function deploySecurityPanel(currentState, panelKey) {
  const next = clone(currentState);
  const battle = next.battle;
  if (!battle || !battle.isWild || battle.state !== "active") return next;

  const panel = securityPanelDefinition(panelKey);
  if (!panel) {
    return next;
  }
  if (Math.max(0, Number(next.inventory[panel.key] ?? 0)) <= 0) {
    next.lastOutcome = `No ${panel.pluralLabel} remain.`;
    return next;
  }

  const enemy = activeEnemy(battle);
  const restrictionText = panelTargetRestrictionText(panel.key, enemy);
  if (restrictionText) {
    next.lastOutcome = restrictionText;
    return next;
  }

  next.inventory[panel.key] -= 1;
  const turnLog = [];
  const fx = { player: "attack", enemy: "idle" };

  turnLog.push(`Leaf deploys a ${panel.label}.`);
  turnLog.push(`${enemy.name} is secured and folded cleanly into the chain.`);
  battle.state = "won";
  battle.outcome = `${enemy.name} secured with ${panel.label}.`;
  next.lastOutcome = battle.outcome;
  fx.enemy = "faint";

  const key = `wild-${enemy.id}-${Date.now()}`;
  const entry = createRosterEntry(enemy);
  entry.key = key;
  next.storyRoster = next.storyRoster || {};
  next.storyRoster[key] = entry;
  awardRosterExperience(next, turnLog);

  void playSfx("heal");

  updateBattleRecord(battle, turnLog);
  pushStateLog(next, turnLog);
  battle.fx = fx;
  return next;
}

function attemptFlee(currentState) {
  const next = clone(currentState);
  const battle = next.battle;
  if (!battle || !battle.isWild || battle.state !== "active") return next;

  const turnLog = [];
  const fx = { player: "idle", enemy: "idle" };

  turnLog.push(`Leaf attempts to escape the encounter...`);
  
  if (Math.random() < 0.7) {
    turnLog.push(`Got away safely!`);
    next.mode = "overworld";
    if (!next.battle?.isWild) {
      next.currentChapterId = next.battle?.chapterId ?? next.currentChapterId;
    }
    next.world = next.battleReturnWorld ? { ...next.battleReturnWorld } : next.world;
    next.battleReturnWorld = null;
    next.battle = null;
    next.lastOutcome = "Fled the encounter.";
    pushStateLog(next, turnLog);
    return next;
  } else {
    turnLog.push(`Couldn't get away!`);
    void playSfx("hit");
    
    // Enemy retaliates
    const player = activePlayer(battle);
    const enemy = activeEnemy(battle);
    const enemyMoveKey = pickEnemyMove(enemy, player);
    const result = resolveMove(enemy, player, enemyMoveKey, turnLog);
    applyTempoShift(battle, "enemy", enemy, result, turnLog);
    if (result?.dealtDamage > 0) {
      void playSfx(result.knockedOut ? "faint" : "hit");
    }
    fx.enemy = "attack";
    fx.player = player.hp <= 0 ? "faint" : "hit";

    applyResidualEffects(enemy, turnLog);
    applyResidualEffects(player, turnLog);
    finishBattleProgress(next, turnLog, fx);

    battle.turn += 1;
    battle.fx = fx;
    updateBattleRecord(battle, turnLog);
    pushStateLog(next, turnLog);
    return next;
  }
}

function canAccessChapter(index) {
  return index <= state.progressIndex || state.completedChapters.includes(chapters[index].id);
}

function startChapter(currentState, chapterId, worldSnapshot = currentState.world) {
  const chapterIndex = chapterIndexById(chapterId);
  if (chapterIndex === -1) {
    return currentState;
  }
  if (chapterIndex > currentState.progressIndex && !currentState.completedChapters.includes(chapterId)) {
    return currentState;
  }

  const chapter = chapters[chapterIndex];
  const next = clone(currentState);
  if (chapterId === "voidrex" && next.storyRoster["mewtwo-line"]?.fainted) {
    const leadName = chapter.playerTeam[0]?.name ?? "The lead vestigen";
    next.lastOutcome = `${leadName} is still marked ${COLLAPSED_LABEL}. ${CARETAKER_NAME} in ${CARETAKER_LOCATION} is the only way to bring it back.`;
    pushStateLog(next, [
      `Voidrex will not trigger while ${leadName} is marked ${COLLAPSED_LABEL}.`,
      `Find ${CARETAKER_NAME} in the ${CARETAKER_LOCATION} apartments before returning to Millhaven.`
    ]);
    return next;
  }
  if (!hasLivingStoryParty(chapter, next.storyRoster)) {
    next.lastOutcome = "No living story party is ready for this battle.";
    pushStateLog(next, [
      `Every available partner for this route is marked ${COLLAPSED_LABEL}.`,
      `Find ${CARETAKER_NAME} in ${CARETAKER_LOCATION} or reload an earlier save.`
    ]);
    return next;
  }

  next.mode = "battle";
  next.currentChapterId = chapterId;
  next.battleReturnWorld = worldSnapshot ? { ...worldSnapshot } : currentState.battleReturnWorld;
  next.battle = createBattleFromChapter(chapter, chapterIndex, next.storyRoster);
  next.lastOutcome = chapterId === "voidrex"
    ? "Millhaven Break opens and the fracture answers."
    : `Deploying to ${chapter.title}.`;
  pushStateLog(next, [chapterId === "voidrex" ? "Millhaven Break fractures open." : `${chapter.title} engaged.`, chapter.note]);
  return next;
}

function startGrottoBattle(currentState, guardianId, worldSnapshot = currentState.world) {
  const grottoData = grottoGuardians[guardianId];
  if (!grottoData) {
     return currentState;
  }
  const next = clone(currentState);
  next.mode = "battle";
  next.currentChapterId = guardianId; // Temporary ID for retry handling
  next.battleReturnWorld = worldSnapshot ? { ...worldSnapshot } : currentState.battleReturnWorld;
  
  next.battle = createBattleFromScenario(
    {
      id: guardianId,
      title: grottoData.title,
      region: grottoData.region,
      summary: grottoData.summary,
      note: grottoData.note,
      outcome: grottoData.outcome,
      enemyTeam: grottoData.enemyTeam,
      customEnemy: false
    },
    next.storyRoster,
    { isGrotto: true }
  );
  
  // Track that we are in a grotto battle for post-battle cleanup
  next.battle.isGrotto = true;
  next.battle.grottoReward = grottoData.reward;
  next.battle.guardianId = guardianId;

  next.lastOutcome = `Engaging ${grottoData.enemyTeam[0]?.name ?? "the Guardian"}.`;
  pushStateLog(next, [`${grottoData.title} engaged.`, grottoData.note]);
  return next;
}

function startOverworldTrainerBattle(currentState, trainerId, worldSnapshot = currentState.world) {
  const trainerBattle = getOverworldTrainerBattle(trainerId);
  if (!trainerBattle) {
    return currentState;
  }

  const next = clone(currentState);
  if (next.defeatedTrainers?.includes(trainerId)) {
    next.lastOutcome = `${trainerBattle.title} is already clear.`;
    return next;
  }

  const party = buildWildParty(next.storyRoster);
  if (!anyConscious(party)) {
    next.lastOutcome = `${trainerBattle.title} waits, but your team is too exhausted to fight.`;
    return next;
  }

  next.mode = "battle";
  next.menuContext = "overworld";
  next.battleReturnWorld = worldSnapshot ? { ...worldSnapshot } : currentState.battleReturnWorld;
  next.battle = createBattleFromScenario(
    trainerBattle,
    next.storyRoster,
    { isTrainer: true, trainerId }
  );
  next.lastOutcome = `Engaged ${trainerBattle.title}.`;
  pushStateLog(next, [`${trainerBattle.title} engaged.`, trainerBattle.note]);
  return next;
}

function retryCurrentBattle(currentState) {
  const battle = currentState.battle;
  if (!battle) {
    return currentState;
  }
  const checkpoint = shouldReloadOnDefeat(currentState)
    ? normalizeCheckpointState(currentState.checkpointState)
    : null;
  const retryBase = checkpoint
    ? normalizeState({ ...checkpoint, checkpointState: checkpoint })
    : clone(currentState);
  if (battle.tutorial) {
    return startTutorialBattle({ ...currentState, mode: "overworld", battle: null, battleReturnWorld: null });
  }
  if (battle.isGrotto) {
    return startGrottoBattle({ ...retryBase, mode: "overworld", battle: null, battleReturnWorld: null }, battle.guardianId);
  }
  if (battle.isTrainer) {
    return startOverworldTrainerBattle({ ...retryBase, mode: "overworld", battle: null, battleReturnWorld: null }, battle.trainerId);
  }
  if (battle.isWild) {
    return restoreLastCheckpoint(currentState, {
      outcome: `The route breaks the line. Rain falls back to ${checkpointLocationLabel(currentState)}.`,
      logLine: `Wild pressure forced a retreat to ${checkpointLocationLabel(currentState)}.`
    });
  }
  return startChapter({ ...retryBase, mode: "overworld", battle: null, battleReturnWorld: null }, battle.chapterId);
}

function returnToOverworld(currentState) {
  if (shouldReloadOnDefeat(currentState)) {
    const checkpointLabel = checkpointLocationLabel(currentState);
    return restoreLastCheckpoint(currentState, {
      outcome: `All usable Vestigen collapsed. Rain stabilizes back at ${checkpointLabel}.`,
      logLine: `Field recovery engaged. Returned to ${checkpointLabel}.`
    });
  }
  const next = clone(currentState);
  if (next.battle?.tutorial) {
    return next.battle.state === "won" ? finishOnboarding(next) : returnToIntro(next);
  }
  next.mode = "overworld";
  if (!next.battle?.isWild && !next.battle?.isTrainer) {
    next.currentChapterId = next.battle?.chapterId ?? next.currentChapterId;
  }
  next.world = next.battleReturnWorld ? { ...next.battleReturnWorld } : next.world;
  next.battleReturnWorld = null;
  next.battle = null;
  return next;
}

function hpPercent(fighter) {
  return Math.max(0, Math.round((fighter.hp / fighter.maxHp) * 100));
}

function formatTypes(types) {
  return displayTypes(types).join(" / ");
}

function formatFighterTypes(fighter) {
  return formatTypes(fighterDisplayTypes(fighter));
}

function resolveBattleScene(currentState) {
  const snapshot = currentState.battleReturnWorld ?? currentState.world ?? initialWorldState;
  const map = getOverworldMap(snapshot?.mapId ?? initialWorldState.mapId);
  const theme = getEnvironmentProfile(map, snapshot?.x ?? 0, snapshot?.y ?? 0);
  const key = map?.id === "trail_7" || theme.id === "service_strand"
    ? "service-strand"
    : map?.id === "aldenmere_map" || theme.id === "millhaven"
      ? "millhaven"
      : theme.id === "ironholt"
        ? "ironholt"
        : theme.id === "saltreach"
          ? "saltreach"
          : "standard";

  return { map, theme, key };
}

function battleSceneStyle(theme) {
  if (!theme) {
    return "";
  }

  return [
    `--battle-stage-sky-top: ${theme.skyTop}`,
    `--battle-stage-sky-mid: ${theme.skyBottom}`,
    `--battle-stage-floor-top: ${theme.groundLight}`,
    `--battle-stage-floor-bottom: ${theme.groundDark}`,
    `--battle-stage-glow: ${theme.lamp}`,
    `--battle-stage-structure: ${theme.wall}`,
    `--battle-stage-structure-edge: ${theme.shadow}`,
    `--battle-stage-horizon-line: ${theme.accent}`,
    `--battle-stage-highlight: ${theme.prompt}`,
    `--battle-stage-water: ${theme.water}`,
    `--battle-stage-water-hi: ${theme.waterHi}`,
    `--battle-stage-mist: ${theme.haze}`
  ].join("; ");
}

function fighterRoleText(fighter) {
  return fighter.vestigenClass ?? "Field Vestigen";
}

function fighterFieldText(fighter) {
  const parts = [fighter.vestigenCategory, fighter.vestigenRarity ? fighter.vestigenRarity.toUpperCase() : ""].filter(Boolean);
  return parts.join(" - ");
}

function moveMetaText(move) {
  return `${displayType(move.type)} ${String(move.category).toUpperCase()}`;
}

function moveAccentStyle(move) {
  const accent = TYPE_ACCENT_COLORS[displayType(move.type)] ?? "#7b8f7d";
  return `style="--move-accent:${accent}"`;
}

function chapterStatus(index, chapterId) {
  if (state.completedChapters.includes(chapterId)) {
    return "Cleared";
  }
  if (index === firstUnlockedIndex(state.completedChapters)) {
    return "Current";
  }
  return "Unlocked";
}

function fighterSpriteMarkup(fighter, side, fx) {
  const wideClass = WIDE_SPRITES.has(fighter.id) ? " battle-sprite--wide" : "";
  const fieldNote = fighterFieldText(fighter);
  const fallbackSrc = battleSpriteFallbackDataUri(fighter, side);
  const spriteSrc = battleSpriteAssetPath(fighter.id, side);
  
  // Create an image element that defaults to a local path based on the fighter ID and side.
  // If the image cannot load (because it doesn't exist yet), the onerror handler hides the image
  // and unhides the CSS sigil text fallback.
  return `
    <div class="battle-visual">
      <div class="battle-sprite-frame ${side} fx-${fx}">
        <img class="battle-sprite-image battle-sprite${wideClass}" src="${spriteSrc}" alt="${fighter.name}" data-fallback-src="${fallbackSrc}" onerror="if(this.dataset.fallbackApplied !== 'true'){ this.dataset.fallbackApplied='true'; this.src=this.dataset.fallbackSrc; return; } this.style.display='none'; this.nextElementSibling.style.display='flex';" />
        <div class="battle-sprite battle-sigil${wideClass}" style="display: none;" ${sigilStyle(fighterDisplayTypes(fighter))} data-rarity="${fighter.vestigenRarity ?? "standard"}">
          <span class="battle-sigil__glyph">${fighterGlyph(fighter)}</span>
          <span class="battle-sigil__name">${fighter.name}</span>
          <span class="battle-sigil__meta">${fighterRoleText(fighter)}</span>
          ${fieldNote ? `<span class="battle-sigil__field">${fieldNote}</span>` : ""}
        </div>
      </div>
    </div>
  `;
}

function smallSpriteMarkup(fighter) {
  const fallbackSrc = miniSpriteFallbackDataUri(fighter);
  const spriteSrc = miniSpriteAssetPath(fighter.id);
  return `
    <div class="mini-sprite-container">
      <img class="mini-sprite-image mini-sprite" src="${spriteSrc}" alt="${fighter.name}" data-fallback-src="${fallbackSrc}" onerror="if(this.dataset.fallbackApplied !== 'true'){ this.dataset.fallbackApplied='true'; this.src=this.dataset.fallbackSrc; return; } this.style.display='none'; this.nextElementSibling.style.display='flex';" />
      <div class="mini-sprite mini-sigil" style="display: none;" ${sigilStyle(fighterDisplayTypes(fighter))} data-rarity="${fighter.vestigenRarity ?? "standard"}">
        <span>${fighterGlyph(fighter)}</span>
      </div>
    </div>
  `;
}

function fieldRosterEntries(currentState, nextChapter) {
  return sortRosterEntries(Object.values(currentState.storyRoster ?? {})).map((entry) => ({
    ...entry,
    types: entry.types ?? entry.sigilTypes ?? []
  }));
}

function fieldRosterStatus(entry) {
  if (entry.storyFainted ?? entry.fainted) {
    return COLLAPSED_LABEL;
  }
  if (entry.wasRevived ?? entry.revived) {
    return "Revived";
  }
  const wins = Number(entry.storyWins ?? entry.winsCarried ?? 0);
  return wins > 0 ? `${wins} clear${wins === 1 ? "" : "s"}` : "Ready";
}

function rosterMaxHp(entry) {
  return Math.max(1, Number(entry?.maxHp ?? entry?.stats?.maxHp ?? entry?.stats?.hp ?? 1));
}

function rosterCurrentHp(entry) {
  return clamp(Number(entry?.currentHp ?? rosterMaxHp(entry)), 0, rosterMaxHp(entry));
}

function rosterHpPercent(entry) {
  return Math.max(0, Math.round((rosterCurrentHp(entry) / rosterMaxHp(entry)) * 100));
}

function vitalityToneClassFromPercent(percent) {
  if (percent > 60) {
    return "vit-hi";
  }
  if (percent > 28) {
    return "vit-mid";
  }
  return "vit-lo";
}

function vitalityToneClass(fighter) {
  return vitalityToneClassFromPercent(hpPercent(fighter));
}

function rosterVitalityToneClass(entry) {
  return vitalityToneClassFromPercent(rosterHpPercent(entry));
}

function battleVitalityMarkup(fighter, prefix = "battle-vitality", extraClass = "") {
  const percent = hpPercent(fighter);
  return `
    <div class="${prefix}${extraClass ? ` ${extraClass}` : ""}">
      <div class="${prefix}__track">
        <span class="${prefix}__fill ${vitalityToneClassFromPercent(percent)}" style="width:${percent}%"></span>
      </div>
      <div class="${prefix}__meta">
        <strong>${fighter.hp} / ${fighter.maxHp} VIT</strong>
        <span>${percent}%</span>
      </div>
    </div>
  `;
}

function battleStatusPlateMarkup(fighter, { isPlayer = false, slotLabel = "", rewardEntry = null } = {}) {
  const percent = hpPercent(fighter);
  const toneClass = vitalityToneClassFromPercent(percent);
  const [primaryType] = displayTypes(fighterDisplayTypes(fighter));
  const accentColor = TYPE_ACCENT_COLORS[primaryType] ?? "#7b8f7d";
  const xpPercent = xpProgressPercent(fighter.level, fighter.xp ?? 0);
  const xpNeeded = xpToNextLevel(fighter.level);
  const leveledUp = Boolean(rewardEntry?.levelUps?.length);
  const xpText = rewardEntry
    ? leveledUp
      ? `+${rewardEntry.xpGained} XP // LEVEL UP`
      : `+${rewardEntry.xpGained} XP`
    : `${fighter.xp ?? 0}/${xpNeeded} XP`;
  return `
    <div class="battle-plate ${isPlayer ? "battle-plate--player" : "battle-plate--enemy"} ${leveledUp ? "is-level-up" : ""}" style="--battle-plate-accent:${accentColor}">
      <span class="battle-plate__accent"></span>
      <div class="battle-plate__top">
        <div>
          <strong>${fighter.name}</strong>
          <span>Lv. ${fighter.level}</span>
        </div>
        <span class="battle-plate__type">${formatFighterTypes(fighter)}</span>
      </div>
      <div class="battle-plate__bar">
        <span class="battle-plate__label">VIT</span>
        <div class="battle-plate__track">
          <span class="battle-plate__fill ${toneClass}" style="width:${percent}%"></span>
        </div>
      </div>
      ${isPlayer ? `
        <div class="battle-plate__bar battle-plate__bar--xp">
          <span class="battle-plate__label">XP</span>
          <div class="battle-plate__track battle-plate__track--xp">
            <span class="battle-plate__fill battle-plate__fill--xp ${leveledUp ? "is-level-up" : ""}" style="width:${xpPercent}%"></span>
          </div>
        </div>
      ` : ""}
      <div class="battle-plate__bottom">
        <span>${isPlayer ? `${fighter.hp}/${fighter.maxHp} VIT` : fighterRoleText(fighter)}</span>
        <span>${slotLabel}</span>
      </div>
      ${isPlayer ? `
        <div class="battle-plate__bottom battle-plate__bottom--xp">
          <span>${xpText}</span>
          <span>${fighter.xp ?? 0}/${xpNeeded}</span>
        </div>
      ` : ""}
    </div>
  `;
}

function formatLevelUpGainSummary(gains) {
  if (!gains) {
    return "";
  }
  return `HP +${gains.hpGain} / ATK +${gains.attackGain} / DEF +${gains.defenseGain} / SPA +${gains.spAttackGain} / SPD +${gains.spDefenseGain} / SPE +${gains.speedGain}`;
}

function battleRewardSummaryMarkup(rewardSummary) {
  const rewards = rewardSummary?.fighters ?? [];
  if (!rewards.length) {
    return "";
  }

  return `
    <div class="battle-reward-card">
      <div class="field-section-head">
        <h3>Battle Rewards</h3>
        <span>${rewardSummary.baseXp} total XP // ${rewardSummary.scripReward ?? 0} Scrip</span>
      </div>
      <div class="battle-reward-list">
        ${rewards.map((reward) => `
          <article class="battle-reward-row ${reward.levelUps.length ? "is-level-up" : ""}">
            <div class="battle-reward-row__top">
              <strong>${reward.name}</strong>
              <span>Lv. ${reward.levelBefore} -> ${reward.levelAfter}</span>
            </div>
            <div class="battle-reward-row__meta">
              <span>+${reward.xpGained} XP</span>
              <span>${reward.xpAfter}/${xpToNextLevel(reward.levelAfter)} XP</span>
            </div>
            <p class="${reward.levelUps.length ? "" : "muted"}">
              ${reward.levelUps.length
                ? reward.levelUps.map((gains) => `LEVEL ${gains.level} // ${formatLevelUpGainSummary(gains)}`).join(" | ")
                : `Next level at ${xpToNextLevel(reward.levelAfter)} XP.`}
            </p>
          </article>
        `).join("")}
      </div>
    </div>
  `;
}

function checkpointLocationLabel(currentState) {
  const checkpointMapId = currentState.checkpointState?.world?.mapId ?? null;
  if (!checkpointMapId) {
    return "last stable field position";
  }
  return getOverworldMap(checkpointMapId)?.name ?? "last stable field position";
}

function battleDefeatSummary(currentState) {
  const collapsed = faintedRosterEntries(currentState.storyRoster);
  return {
    collapsedCount: collapsed.length,
    checkpointLabel: checkpointLocationLabel(currentState)
  };
}

function rosterVitalityMarkup(entry, prefix = "battle-vitality", extraClass = "") {
  const percent = rosterHpPercent(entry);
  const currentHp = rosterCurrentHp(entry);
  const maxHp = rosterMaxHp(entry);
  return `
    <div class="${prefix}${extraClass ? ` ${extraClass}` : ""}">
      <div class="${prefix}__track">
        <span class="${prefix}__fill ${rosterVitalityToneClass(entry)}" style="width:${percent}%"></span>
      </div>
      <div class="${prefix}__meta">
        <strong>${entry.fainted ? COLLAPSED_LABEL : `${currentHp} / ${maxHp} VIT`}</strong>
        <span>${percent}%</span>
      </div>
    </div>
  `;
}

function battleSquadStatus(fighter, activeIndex, index) {
  if (fighter.storyFainted) {
    return COLLAPSED_LABEL;
  }
  if (index === activeIndex) {
    return "Active";
  }
  return fighter.hp > 0 ? "Ready" : "Down";
}

function manifestRosterEntries(currentState) {
  if (currentState.menuContext === "battle" && currentState.battle?.party?.length) {
    return currentState.battle.party.map((fighter) => ({
      ...fighter,
      types: fighter.types ?? fighter.sigilTypes ?? [],
      currentHp: fighter.hp,
      maxHp: fighter.maxHp,
      fainted: fighter.hp <= 0 || fighter.storyFainted,
      revived: fighter.wasRevived,
      winsCarried: Number(currentState.storyRoster?.[fighter.rosterKey]?.winsCarried ?? fighter.storyWins ?? 0)
    }));
  }

  const nextChapterId = getNextChapterId(currentState.completedChapters);
  const nextChapter = nextChapterId ? chapterById(nextChapterId) : null;
  const rosterEntries = sortRosterEntries(Object.values(currentState.storyRoster ?? {})).map((entry) => ({
    ...entry,
    rosterKey: entry.rosterKey ?? entry.key ?? rosterKeyForFighterId(entry.id)
  }));
  if (rosterEntries.length) {
    return rosterEntries;
  }
  return fieldRosterEntries(currentState, nextChapter);
}

function setManifestTab(currentState, tab) {
  const next = clone(currentState);
  next.menuTab = MANIFEST_TABS.includes(tab) ? tab : "chain";
  if (next.menuTab !== "archive") {
    next.selectedSlateId = null;
  }
  return next;
}

function selectSlate(currentState, slateId) {
  const next = clone(currentState);
  next.menuTab = "archive";
  next.selectedSlateId = next.inventory.dataSlates.some((entry) => entry.id === slateId) ? slateId : null;
  return next;
}

function clearSelectedSlate(currentState) {
  const next = clone(currentState);
  next.selectedSlateId = null;
  return next;
}

function openManifest(currentState, context = currentState.mode) {
  const next = clone(currentState);
  next.menuContext = context === "battle" ? "battle" : "overworld";
  next.menuTab = MANIFEST_TABS.includes(next.menuTab) ? next.menuTab : "chain";
  next.mode = "menu";
  return next;
}

function closeManifest(currentState) {
  const next = clone(currentState);
  next.selectedSlateId = null;
  next.mode = next.menuContext === "battle" && next.battle ? "battle" : "overworld";
  next.menuContext = next.mode === "battle" ? "battle" : "overworld";
  return next;
}

function openShop(currentState, shopId) {
  if (!shopById(shopId)) {
    return currentState;
  }
  const next = clone(currentState);
  next.mode = "shop";
  next.activeShopId = String(shopId);
  next.selectedSlateId = null;
  return next;
}

function closeShop(currentState) {
  const next = clone(currentState);
  next.mode = "overworld";
  next.activeShopId = null;
  next.selectedSlateId = null;
  return next;
}

function resolveBattleSupplyTurn(next, turnLog, fx) {
  const battle = next.battle;
  if (!battle || battle.state !== "active") {
    return next;
  }

  const player = activePlayer(battle);
  const enemy = activeEnemy(battle);

  if (enemy.hp > 0 && player.hp > 0 && canAct(enemy, turnLog)) {
    const enemyMoveKey = pickEnemyMove(enemy, player);
    const result = resolveMove(enemy, player, enemyMoveKey, turnLog);
    applyTempoShift(battle, "enemy", enemy, result, turnLog);
    fx.enemy = "attack";
    fx.player = player.hp <= 0 ? "faint" : "hit";
  }

  applyResidualEffects(activePlayer(battle), turnLog);
  applyResidualEffects(enemy, turnLog);
  finishBattleProgress(next, turnLog, fx);

  battle.turn += 1;
  battle.fx = fx;
  updateBattleRecord(battle, turnLog);
  pushStateLog(next, turnLog);
  if (next.mode !== "credits") {
    next.mode = "battle";
  }
  next.menuContext = "battle";
  next.selectedSlateId = null;
  return next;
}

function useStaticVial(currentState, rosterKey) {
  const next = clone(currentState);
  const entry = next.storyRoster?.[rosterKey];
  if (!entry) {
    return next;
  }
  if (next.inventory.staticVials <= 0) {
    next.lastOutcome = "No Static Vials remain in the manifest.";
    return next;
  }
  if (entry.fainted) {
    next.lastOutcome = `${entry.name} needs a Tether Core before a Static Vial can tune the chain.`;
    return next;
  }

  const levelBefore = Number(entry.level ?? 1);
  const maxHpBefore = Number(entry.maxHp ?? 1);
  const currentHpBefore = Number(entry.currentHp ?? maxHpBefore);
  const statsBefore = { ...(entry.stats ?? {}) };
  const gains = applyDeterministicLevelUp(entry);
  next.inventory.staticVials -= 1;
  const turnLog = [
    `Static Vial surges through ${entry.name}.`,
    `${entry.name} reaches level ${gains.level}. ${formatLevelUpGainSummary(gains)}.`
  ];
  next.lastOutcome = `Static Vial raises ${entry.name} to level ${gains.level}.`;

  if (next.menuContext === "battle" && next.battle?.state === "active") {
    const battleTarget = next.battle.party.find((fighter) => fighter.rosterKey === rosterKey);
    if (!battleTarget) {
      next.lastOutcome = `${entry.name} is not on the live chain right now.`;
      next.inventory.staticVials += 1;
      entry.level = levelBefore;
      entry.maxHp = maxHpBefore;
      entry.currentHp = currentHpBefore;
      entry.stats = statsBefore;
      return next;
    }
    syncBattleFighterFromRosterEntry(battleTarget, entry);
    return resolveBattleSupplyTurn(next, turnLog, { player: "idle", enemy: "idle" });
  }

  pushStateLog(next, turnLog);
  return next;
}

function useChloroVial(currentState, rosterKey) {
  const next = clone(currentState);
  const entry = next.storyRoster?.[rosterKey];
  if (!entry) {
    return next;
  }
  if (next.inventory.chloroVials <= 0) {
    next.lastOutcome = "No Chloro Vials remain in the manifest.";
    return next;
  }
  if (entry.fainted) {
    next.lastOutcome = `${entry.name} needs a Tether Core before offense tuning can hold.`;
    return next;
  }

  const attackBefore = Number(entry.stats?.attack ?? 1);
  const spAttackBefore = Number(entry.stats?.spAttack ?? 1);
  entry.stats = {
    ...(entry.stats ?? {}),
    attack: attackBefore + 4,
    spAttack: spAttackBefore + 4
  };
  next.inventory.chloroVials -= 1;
  next.lastOutcome = `Chloro Vial sharpens ${entry.name}. ATK ${attackBefore} -> ${entry.stats.attack}.`;
  const turnLog = [
    `Chloro Vial sharpens ${entry.name}.`,
    `${entry.name}'s strike profile climbs to ATK ${entry.stats.attack} / SPA ${entry.stats.spAttack}.`
  ];

  if (next.menuContext === "battle" && next.battle?.state === "active") {
    const battleTarget = next.battle.party.find((fighter) => fighter.rosterKey === rosterKey);
    if (!battleTarget) {
      next.lastOutcome = `${entry.name} is not on the live chain right now.`;
      next.inventory.chloroVials += 1;
      entry.stats.attack = attackBefore;
      entry.stats.spAttack = spAttackBefore;
      return next;
    }
    syncBattleFighterFromRosterEntry(battleTarget, entry);
    return resolveBattleSupplyTurn(next, turnLog, { player: "idle", enemy: "idle" });
  }

  pushStateLog(next, turnLog);
  return next;
}

function useFlameVial(currentState, rosterKey) {
  const next = clone(currentState);
  const entry = next.storyRoster?.[rosterKey];
  if (!entry) {
    return next;
  }
  if (next.inventory.flameVials <= 0) {
    next.lastOutcome = "No Flame Vials remain in the manifest.";
    return next;
  }
  if (entry.fainted) {
    next.lastOutcome = `${entry.name} needs a Tether Core before defense tuning can hold.`;
    return next;
  }

  const defenseBefore = Number(entry.stats?.defense ?? 1);
  const spDefenseBefore = Number(entry.stats?.spDefense ?? 1);
  entry.stats = {
    ...(entry.stats ?? {}),
    defense: defenseBefore + 4,
    spDefense: spDefenseBefore + 4
  };
  next.inventory.flameVials -= 1;
  next.lastOutcome = `Flame Vial reinforces ${entry.name}. DEF ${defenseBefore} -> ${entry.stats.defense}.`;
  const turnLog = [
    `Flame Vial reinforces ${entry.name}.`,
    `${entry.name}'s soak profile climbs to DEF ${entry.stats.defense} / SPD ${entry.stats.spDefense}.`
  ];

  if (next.menuContext === "battle" && next.battle?.state === "active") {
    const battleTarget = next.battle.party.find((fighter) => fighter.rosterKey === rosterKey);
    if (!battleTarget) {
      next.lastOutcome = `${entry.name} is not on the live chain right now.`;
      next.inventory.flameVials += 1;
      entry.stats.defense = defenseBefore;
      entry.stats.spDefense = spDefenseBefore;
      return next;
    }
    syncBattleFighterFromRosterEntry(battleTarget, entry);
    return resolveBattleSupplyTurn(next, turnLog, { player: "idle", enemy: "idle" });
  }

  pushStateLog(next, turnLog);
  return next;
}

function useAuraVial(currentState, rosterKey) {
  const next = clone(currentState);
  const entry = next.storyRoster?.[rosterKey];
  if (!entry) {
    return next;
  }
  if (next.inventory.auraVials <= 0) {
    next.lastOutcome = "No Aura Vials remain in the manifest.";
    return next;
  }
  if (entry.fainted) {
    next.lastOutcome = `${entry.name} needs a Tether Core, not an Aura Vial.`;
    return next;
  }

  const healAmount = Math.max(24, Math.round(entry.maxHp * 0.45));
  const previousHp = clamp(Number(entry.currentHp ?? entry.maxHp), 0, entry.maxHp);
  if (previousHp >= entry.maxHp && !(next.menuContext === "battle" && next.battle?.state === "active")) {
    next.lastOutcome = `${entry.name} is already at full vitality.`;
    return next;
  }

  if (next.menuContext === "battle" && next.battle?.state === "active") {
    const battleTarget = next.battle.party.find((fighter) => fighter.rosterKey === rosterKey);
    if (!battleTarget) {
      next.lastOutcome = `${entry.name} is not on the live chain right now.`;
      return next;
    }
    if (battleTarget.hp <= 0) {
      next.lastOutcome = `${entry.name} needs a Tether Core, not an Aura Vial.`;
      return next;
    }
    const battlePreviousHp = clamp(Number(battleTarget.hp ?? previousHp), 0, battleTarget.maxHp);
    if (battlePreviousHp >= battleTarget.maxHp) {
      next.lastOutcome = `${entry.name} is already at full vitality.`;
      return next;
    }

    battleTarget.hp = clamp(battlePreviousHp + healAmount, 0, battleTarget.maxHp);
    entry.currentHp = battleTarget.hp;
    entry.fainted = false;
    entry.revived = false;
    next.inventory.auraVials -= 1;
    next.lastOutcome = `Aura Vial restores ${entry.name} to ${entry.currentHp}/${entry.maxHp} VIT.`;
    return resolveBattleSupplyTurn(next, [
      `Aura Vial engaged for ${entry.name}.`,
      `${entry.name} stabilizes at ${entry.currentHp}/${entry.maxHp} VIT.`
    ], { player: "idle", enemy: "idle" });
  }

  entry.currentHp = clamp(previousHp + healAmount, 0, entry.maxHp);
  next.inventory.auraVials -= 1;
  next.lastOutcome = `Aura Vial restores ${entry.name} to ${entry.currentHp}/${entry.maxHp} VIT.`;
  pushStateLog(next, [
    `Aura Vial engaged for ${entry.name}.`,
    `${entry.name} stabilizes at ${entry.currentHp}/${entry.maxHp} VIT.`
  ]);
  return next;
}

function useTetherCore(currentState, rosterKey) {
  const next = clone(currentState);
  const entry = next.storyRoster?.[rosterKey];
  if (!entry) {
    return next;
  }
  if (next.inventory.tetherCores <= 0) {
    next.lastOutcome = "No Tether Cores remain in the manifest.";
    return next;
  }
  if (!entry.fainted) {
    next.lastOutcome = `${entry.name} is still holding the chain.`;
    return next;
  }

  if (next.menuContext === "battle" && next.battle?.state === "active") {
    const battleTarget = next.battle.party.find((fighter) => fighter.rosterKey === rosterKey);
    if (!battleTarget) {
      next.lastOutcome = `${entry.name} is not on the live chain right now.`;
      return next;
    }

    entry.fainted = false;
    entry.revived = true;
    entry.currentHp = Math.max(1, Math.round(entry.maxHp * 0.5));
    battleTarget.storyFainted = false;
    battleTarget.wasRevived = true;
    battleTarget.hp = entry.currentHp;
    next.inventory.tetherCores -= 1;
    next.lastOutcome = `Tether Core rethreads ${entry.name} at ${entry.currentHp}/${entry.maxHp} VIT.`;
    return resolveBattleSupplyTurn(next, [
      `Tether Core rethreads ${entry.name}.`,
      `${entry.name} answers the chain again at ${entry.currentHp}/${entry.maxHp} VIT.`
    ], { player: "idle", enemy: "idle" });
  }

  entry.fainted = false;
  entry.revived = true;
  entry.currentHp = Math.max(1, Math.round(entry.maxHp * 0.5));
  next.inventory.tetherCores -= 1;
  next.lastOutcome = `Tether Core rethreads ${entry.name} at ${entry.currentHp}/${entry.maxHp} VIT.`;
  pushStateLog(next, [
    `Tether Core rethreads ${entry.name}.`,
    `${entry.name} answers the chain again at half vitality.`
  ]);
  return next;
}

function buyShopItem(currentState, shopId, itemKey) {
  const shop = shopById(shopId);
  const item = supplyItemDefinition(itemKey);
  if (!shop || !item || !shopStock(shopId).includes(itemKey)) {
    return currentState;
  }

  const next = clone(currentState);
  const availability = shopItemAvailability(next, itemKey);
  if (!availability.available) {
    next.lastOutcome = `${shop.name}: ${availability.reason}`;
    return next;
  }
  const currentScrip = Math.max(0, Number(next.inventory.routeScrip ?? 0));
  if (currentScrip < item.price) {
    next.lastOutcome = `${shop.name}: need ${item.price - currentScrip} more Scrip for ${item.label}.`;
    return next;
  }

  next.inventory.routeScrip = currentScrip - item.price;
  next.inventory[itemKey] = Math.max(0, Number(next.inventory[itemKey] ?? 0)) + 1;
  next.lastOutcome = `${shop.name}: purchased ${item.label} for ${item.price} Scrip.`;
  pushStateLog(next, [
    `${shop.shopkeeper} sells ${item.label} for ${item.price} Route Scrip.`,
    `${item.label} added to the manifest. ${next.inventory.routeScrip} Scrip remain.`
  ]);
  return next;
}

function collectPickupReward(currentState, pickup) {
  const next = clone(currentState);
  const pickupId = String(pickup.id);
  if (next.collectedPickups.includes(pickupId)) {
    return next;
  }

  next.collectedPickups = [...next.collectedPickups, pickupId];
  const reward = pickup.reward ?? {};
  const logLines = [];

  if (reward.routeScrip) {
    next.inventory.routeScrip = Math.max(0, Number(next.inventory.routeScrip ?? 0)) + Number(reward.routeScrip);
    logLines.push(`${pickup.label} recovered. Route Scrip +${reward.routeScrip}.`);
  }
  SUPPLY_ITEM_KEYS.forEach((itemKey) => {
    if (!reward[itemKey]) {
      return;
    }
    next.inventory[itemKey] = Math.max(0, Number(next.inventory[itemKey] ?? 0)) + Number(reward[itemKey]);
    logLines.push(`${pickup.label} recovered. ${supplyItemLabel(itemKey, Number(reward[itemKey]))} +${reward[itemKey]}.`);
  });
  if (reward.dataSlate && !next.inventory.dataSlates.some((entry) => entry.id === reward.dataSlate.id)) {
    next.inventory.dataSlates = [...next.inventory.dataSlates, reward.dataSlate];
    logLines.push(`Data Slate archived: ${reward.dataSlate.title}.`);
  }

  next.lastOutcome = pickup.summary ?? `${pickup.label} secured.`;
  if (logLines.length) {
    pushStateLog(next, logLines);
  }
  return next;
}

function currentObjectiveTextForState(currentState) {
  if (!currentState.onboarding?.introComplete) {
    if (!currentState.onboarding?.starterChoice) {
      return "Listen to M, understand the fracture, and choose the first Vestigen in Rain's chain.";
    }
    if (!currentState.onboarding?.tutorialCleared) {
      return "Clear M's harbor drill and learn the command deck before Aldenmere opens.";
    }
  }
  return getObjectiveText(currentState.completedChapters);
}

function isRoutineFieldSignal(line) {
  return /^Moved into /.test(line)
    || / gained \d+ XP\./.test(line)
    || /drops out of the fight\./.test(line)
    || / is sent out\./.test(line);
}

function curatedFieldSignals(log, priorityLines = []) {
  const significant = [];
  for (const line of priorityLines) {
    if (!line || significant.includes(line)) {
      continue;
    }
    significant.push(line);
    if (significant.length === 4) {
      return significant;
    }
  }
  for (const line of log) {
    if (isRoutineFieldSignal(line)) {
      continue;
    }
    if (!significant.includes(line)) {
      significant.push(line);
    }
    if (significant.length === 4) {
      return significant;
    }
  }

  const fallback = [...significant];
  for (const line of log) {
    if (!fallback.includes(line)) {
      fallback.push(line);
    }
    if (fallback.length === 4) {
      break;
    }
  }
  return fallback;
}

function setOnboardingBriefingStep(currentState, step) {
  const next = clone(currentState);
  next.onboarding = createOnboardingState(next.onboarding);
  next.onboarding.briefingStep = clamp(Number(step ?? 0), 0, INTRO_BRIEFING.length);
  return next;
}

function chooseStarter(currentState, starterChoice) {
  if (!STARTER_ORDER.includes(starterChoice)) {
    return currentState;
  }
  const next = clone(currentState);
  next.onboarding = createOnboardingState(next.onboarding);
  next.onboarding.starterChoice = starterChoice;
  next.onboarding.briefingStep = INTRO_BRIEFING.length;
  next.onboarding.introComplete = false;
  next.onboarding.tutorialCleared = false;
  const starter = syncStarterSelection(next, starterChoice, { prune: true });
  next.lastOutcome = `${starter?.name ?? "First Vestigen"} answers the chain. M prepares the harbor drill.`;
  pushStateLog(next, [
    `M threads the first live tether through ${starter?.name ?? "the chosen Vestigen"}.`,
    `${starter?.name ?? "The chosen Vestigen"} will carry the opening route alone until the chain widens.`
  ]);
  return next;
}

function startTutorialBattle(currentState) {
  const next = clone(currentState);
  next.onboarding = createOnboardingState(next.onboarding);
  const starter = syncStarterSelection(next, next.onboarding.starterChoice, { prune: true });
  if (!starter) {
    next.lastOutcome = "Choose a first Vestigen before the harbor drill starts.";
    return next;
  }
  next.mode = "battle";
  next.menuContext = "overworld";
  next.currentChapterId = TUTORIAL_ENCOUNTER.id;
  next.battleReturnWorld = {
    ...JOURNEY_START,
    switches: { ...(next.world?.switches ?? {}) }
  };
  next.battle = createBattleFromScenario(
    {
      ...TUTORIAL_ENCOUNTER,
      playerTeam: [starter]
    },
    next.storyRoster,
    { tutorial: true }
  );
  next.lastOutcome = "M opens the harbor drill. Learn the chain and finish the first tether clean.";
  pushStateLog(next, [
    "Millhaven Harbor Drill goes live.",
    `${starter.name} takes point for the first live command-deck battle.`,
    TUTORIAL_ENCOUNTER.note
  ]);
  return next;
}

function finishOnboarding(currentState) {
  const next = clone(currentState);
  next.onboarding = createOnboardingState(next.onboarding);
  next.onboarding.introComplete = true;
  next.onboarding.tutorialCleared = true;
  next.onboarding.briefingStep = INTRO_BRIEFING.length;
  next.mode = "overworld";
  next.currentChapterId = null;
  next.world = {
    ...JOURNEY_START,
    switches: { ...(next.battleReturnWorld?.switches ?? next.world?.switches ?? {}) }
  };
  next.battleReturnWorld = null;
  next.battle = null;
  next.lastOutcome = "Millhaven is live. Step outside, head north, and meet Pamela in Vayne Cross.";
  pushStateLog(next, [
    "M clears Rain for field deployment.",
    "Pamela in Vayne Cross holds the first open district trial."
  ]);
  return next;
}

function returnToIntro(currentState) {
  const next = clone(currentState);
  next.mode = "overworld";
  next.currentChapterId = null;
  next.battle = null;
  next.battleReturnWorld = null;
  next.onboarding = createOnboardingState(next.onboarding);
  next.onboarding.briefingStep = INTRO_BRIEFING.length;
  next.onboarding.tutorialCleared = false;
  next.lastOutcome = "M resets the harbor drill. Choose your opening line and try again.";
  return next;
}

function startWildEncounter(currentState, wildVestigenBlueprint, worldSnapshot = currentState.world) {
  const next = clone(currentState);
  const wildParty = buildWildParty(next.storyRoster);
  
  if (!anyConscious(wildParty)) {
    next.lastOutcome = `A wild ${wildVestigenBlueprint.name} appeared, but your team was too exhausted to fight.`;
    return next;
  }
  next.mode = "battle";
  next.menuContext = "overworld";
  next.battleReturnWorld = worldSnapshot ? { ...worldSnapshot } : currentState.battleReturnWorld;
  
  const mapDesc = getOverworldMap(worldSnapshot.mapId);

  const scenario = {
    id: "wild_encounter",
    title: `Wild ${wildVestigenBlueprint.name}`,
    region: mapDesc?.name ?? "Aldenmere",
    summary: "A wild Vestigen appeared on the route.",
    note: "Use a Security Panel from the command deck to secure it. Or strike it down to clear the path.",
    outcome: "The wild Vestigen was cleared from the path.",
    enemyTeam: [wildVestigenBlueprint]
  };

  next.battle = createBattleFromScenario(
    scenario, 
    next.storyRoster, 
    { isWild: true }
  );

  next.lastOutcome = `Encountered a wild ${wildVestigenBlueprint.name}.`;
  pushStateLog(next, [
    `A wild ${wildVestigenBlueprint.name} appeared.`,
    scenario.note
  ]);
  
  return next;
}

function hasLowVitalityPromptTarget(currentState) {
  if ((currentState.inventory?.auraVials ?? 0) <= 0) {
    return false;
  }

  const rosterCritical = Object.values(currentState.storyRoster ?? {}).some((entry) => {
    if (entry?.fainted || rosterCurrentHp(entry) <= 0) {
      return false;
    }
    return rosterCurrentHp(entry) <= Math.ceil(rosterMaxHp(entry) * 0.3);
  });
  if (rosterCritical) {
    return true;
  }

  return Boolean(currentState.battle?.party?.some((fighter) => fighter.hp > 0 && fighter.hp <= Math.ceil(fighter.maxHp * 0.3)));
}

function queueContextualTutorialTips(currentState = state) {
  if (appView !== "game") {
    return;
  }

  if (currentState.mode === "battle" && currentState.battle?.tutorial && currentState.battle.turn <= 2) {
    scheduleTutorialTip("swap_intro", { delay: 320 });
  }

  if (currentState.mode === "overworld" && currentState.onboarding?.introComplete && currentState.completedChapters.length === 0) {
    scheduleTutorialTip("run_intro", { delay: 2400 });
    if (hasLowVitalityPromptTarget(currentState)) {
      scheduleTutorialTip("manifest_intro", {
        delay: currentState.seenTips?.includes("run_intro")
          ? (currentState.currentTip ? 5200 : 1100)
          : 6800
      });
    }
    return;
  }

  if (currentState.mode === "battle" && hasLowVitalityPromptTarget(currentState)) {
    scheduleTutorialTip("manifest_intro", {
      delay: currentState.currentTip ? 4800 : (currentState.battle?.tutorial ? 880 : 460)
    });
  }
}

function tutorialTickerMarkup(currentState = state) {
  const tip = currentState.currentTip;
  if (!tip?.text) {
    return "";
  }
  return `
    <div class="tutorial-ticker" role="status" aria-live="polite">
      <span class="tutorial-ticker__label">${tip.label ?? "Tutorial"}</span>
      <strong>${tip.text}</strong>
    </div>
  `;
}

function renderOverworld() {
  const nextChapterId = getNextChapterId(state.completedChapters);
  const nextChapter = nextChapterId ? chapterById(nextChapterId) : null;
  const currentMap = getOverworldMap(state.world.mapId);
  const faintedParty = faintedRosterEntries(state.storyRoster);
  const canUseM = currentMap?.id === "celadon_apartment" && state.revivesRemaining > 0 && faintedParty.length > 0;
  const currentZone = getZoneName(currentMap, state.world.x, state.world.y);
  const currentFlavor = getLocationFlavor(currentMap, state.world.x, state.world.y);
  const fieldBriefing = getFieldBriefing({
    completedChapters: state.completedChapters,
    onboarding: state.onboarding,
    map: currentMap,
    x: state.world.x,
    y: state.world.y
  });
  const fieldRoster = fieldRosterEntries(state, nextChapter).slice(0, 4);
  const readyFieldCount = fieldRoster.filter((fighter) => !(fighter.storyFainted ?? fighter.fainted)).length;
  const chapterProgress = chapters.length ? Math.round((state.completedChapters.length / chapters.length) * 100) : 0;
  const restorePercent = Math.round((state.revivesRemaining / 3) * 100);
  const cue = currentSoundtrackCue(state);
  const cueLabel = cue ? `${cue.title}${audioState.muted ? " (muted)" : ""}` : "Audio standby";
  const routeLeadSummary = nextChapter
    ? nextChapter.note
    : "All story battles are cleared. Aldenmere is open for free traversal.";
  const fieldTitle = fieldBriefing.title ?? (nextChapter ? nextChapter.title : "Route Clear");
  const fieldSummary = fieldBriefing.summary ?? currentFlavor;
  const fieldObjective = fieldBriefing.nextStep ?? currentObjectiveTextForState(state);
  const fieldPressure = fieldBriefing.pressure ?? routeLeadSummary;
  const districtReadoutDetail = [
    currentFlavor && currentFlavor !== fieldSummary ? currentFlavor : "",
    state.lastOutcome
  ].filter(Boolean).join(" ") || fieldPressure;
  const routeLeadDetail = fieldPressure !== routeLeadSummary ? fieldPressure : fieldObjective;
  const recentSignals = curatedFieldSignals(state.log, [fieldPressure]);
  const caretakerText = canUseM
    ? `${faintedParty.length} partner${faintedParty.length === 1 ? "" : "s"} can still be restored by ${CARETAKER_NAME}.`
    : state.revivesRemaining <= 0
      ? `${CARETAKER_NAME} has no restorations left.`
      : faintedParty.length
        ? `${faintedParty.length} partner${faintedParty.length === 1 ? "" : "s"} are marked ${COLLAPSED_LABEL}.`
        : `No partner is marked ${COLLAPSED_LABEL} right now.`;

  stage.innerHTML = `
    <div class="field-stage field-stage--deck">
      <aside class="field-panel field-panel--ops">
        <section class="field-panel__section field-hero">
          <p class="eyebrow">Aldenmere Field Route</p>
          <h2>${currentMap?.name ?? REGION_NAME}</h2>
          <p class="field-hero__zone">${currentZone}</p>
          <p class="field-hero__summary">${fieldSummary}</p>
          <p class="field-hero__objective">${fieldObjective}</p>
        </section>

        <section class="field-panel__section">
          <div class="field-section-head">
            <h3>Progress</h3>
            <span>${state.completedChapters.length}/${chapters.length}</span>
          </div>
          <div class="field-meter">
            <div class="field-meter__label">
              <span>Campaign Route</span>
              <strong>${chapterProgress}%</strong>
            </div>
            <div class="field-meter__bar"><span style="width:${chapterProgress}%"></span></div>
          </div>
          <div class="field-meter">
            <div class="field-meter__label">
              <span>Restoration Reserve</span>
              <strong>${state.revivesRemaining}/3</strong>
            </div>
            <div class="field-meter__bar field-meter__bar--reserve"><span style="width:${restorePercent}%"></span></div>
          </div>
          <div class="field-panel__stats">
            <div class="field-stat-chip">
              <span class="field-stage__label">Surveyed</span>
              <strong>${state.discoveries?.zones?.length ?? 0} zones</strong>
            </div>
            <div class="field-stat-chip">
              <span class="field-stage__label">Mapped</span>
              <strong>${state.discoveries?.maps?.length ?? 0} sectors</strong>
            </div>
            <div class="field-stat-chip">
              <span class="field-stage__label">Route Scrip</span>
              <strong>${state.inventory.routeScrip}</strong>
            </div>
            <div class="field-stat-chip">
              <span class="field-stage__label">Aura Vials</span>
              <strong>${state.inventory.auraVials}</strong>
            </div>
            <div class="field-stat-chip">
              <span class="field-stage__label">Tether Cores</span>
              <strong>${state.inventory.tetherCores}</strong>
            </div>
            <div class="field-stat-chip">
              <span class="field-stage__label">Security Panels</span>
              <strong>${totalSecurityPanels(state.inventory)}</strong>
            </div>
            <div class="field-stat-chip">
              <span class="field-stage__label">Tuning Vials</span>
              <strong>${state.inventory.staticVials + state.inventory.chloroVials + state.inventory.flameVials}</strong>
            </div>
          </div>
        </section>

        <section class="field-panel__section field-feed">
          <div class="field-section-head">
            <h3>Signal Feed</h3>
            <span>Live</span>
          </div>
          <ul class="field-feed__list">
            ${recentSignals.map((line) => `<li>${line}</li>`).join("")}
          </ul>
        </section>
      </aside>

      <section class="field-stage__center">
        ${tutorialTickerMarkup(state)}
        <div class="field-command-bar">
          <div class="field-command-bar__chips">
            <span class="field-command-chip">Lead: ${fieldTitle}</span>
            <span class="field-command-chip">Cue: ${cueLabel}</span>
            <span class="field-command-chip">Chain: ${readyFieldCount}/${fieldRoster.length || 0} ready</span>
          </div>
          <div class="field-command-bar__actions">
            <button class="ghost" type="button" data-field-action="save">Save</button>
            <button class="ghost" type="button" data-field-action="manifest">Manifest</button>
            <button class="ghost" type="button" data-field-action="mute">${audioState.muted ? "Unmute" : "Mute"}</button>
            <button class="ghost" type="button" data-field-action="menu">Title</button>
          </div>
        </div>

        <div id="overworldMount" class="overworld-mount overworld-mount--field"></div>
        ${mapOpen ? `
          <div class="map-overlay" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.85); z-index: 100; display: flex; align-items: center; justify-content: center; flex-direction: column;" data-field-action="closeMap">
            <div style="background: var(--panel-bg); border: 2px solid var(--panel-border); padding: 1rem; box-shadow: 0 8px 32px rgba(0,0,0,0.8); display: flex; flex-direction: column; max-width: 90vw; max-height: 90vh;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem; border-bottom: 1px solid var(--panel-border); padding-bottom: 0.5rem;">
                 <h3 style="margin: 0; color: var(--prompt-text);">Aldenmere Region Map</h3>
                 <button class="ghost" type="button" data-field-action="closeMap">Close (M)</button>
              </div>
              <img src="assets/img/world_map.png" style="display: block; width: 100%; height: auto; max-height: 70vh; object-fit: contain; image-rendering: pixelated; border: 2px solid var(--panel-bg-alt);" />
            </div>
          </div>
        ` : ""}

        <div class="field-stage__telemetry">
          <div class="summary-card summary-card--field">
            <h3>Traversal</h3>
            <p>\`WASD\` or arrows move.</p>
            <p>Hold \`Shift\` to run.</p>
            <p>\`Z\` interacts. \`X\` closes text.</p>
          </div>
          <div class="summary-card summary-card--field">
            <h3>Current Lead</h3>
            <p>${fieldObjective}</p>
            <p class="muted">${fieldPressure}</p>
          </div>
          <div class="summary-card summary-card--field">
            <h3>District Readout</h3>
            <p>${fieldSummary}</p>
            <p class="muted">${districtReadoutDetail}</p>
          </div>
        </div>
      </section>

      <aside class="field-panel field-panel--squad">
        <section class="field-panel__section">
          <div class="field-section-head">
            <h3>Chain Status</h3>
            <span>${fieldRoster.length ? `${readyFieldCount}/${fieldRoster.length} ready` : "No roster"}</span>
          </div>
          <div class="field-party-list">
            ${fieldRoster.length ? fieldRoster.map((fighter) => `
              <div class="party-chip field-party-chip ${(fighter.storyFainted ?? fighter.fainted) ? "is-fainted" : ""}">
                ${smallSpriteMarkup(fighter)}
                <div>
                  <strong>${fighter.name}</strong>
                  <span class="muted">${fighterRoleText(fighter)}</span>
                  <span class="muted">${formatFighterTypes(fighter)} - Lv. ${fighter.level}</span>
                  ${rosterVitalityMarkup(fighter, "field-vitality")}
                  <span class="field-party-chip__status">${fieldRosterStatus(fighter)}</span>
                </div>
              </div>
            `).join("") : `<p class="muted">The active squad will populate as soon as the route establishes its first encounter.</p>`}
          </div>
        </section>

        <section class="field-panel__section">
          <div class="field-section-head">
            <h3>Route Lead</h3>
            <span>${nextChapter ? nextChapter.region : "Survey"}</span>
          </div>
          ${nextChapter ? `
            <p>${nextChapter.summary}</p>
            <p class="muted">${routeLeadDetail}</p>
          ` : `
            <p>${fieldPressure}</p>
            <p class="muted">${fieldObjective}</p>
          `}
        </section>

        <section class="field-panel__section">
          <div class="field-section-head">
            <h3>${CARETAKER_NAME} Support</h3>
            <span>${state.revivesRemaining} left</span>
          </div>
          <p>${caretakerText}</p>
          ${currentMap?.id === "celadon_apartment" && canUseM
            ? `<div class="button-row"><button id="useReviveButton">Ask ${CARETAKER_NAME} To Restore</button></div>`
            : `<p class="muted">${currentMap?.id === "celadon_apartment" ? "Restoration is only available in the apartment when a partner is down." : `Return to ${CARETAKER_LOCATION} if the chain starts breaking.`}</p>`}
        </section>
      </aside>
    </div>
  `;

  rail.innerHTML = "";
}

async function handleSaveAction() {
  await persist();
  state.log = ["Campaign state written to disk.", ...state.log].slice(0, LOG_LIMIT);
  render();
}

async function handleReloadAction() {
  await loadState();
  state.log = ["Save state reloaded.", ...state.log].slice(0, LOG_LIMIT);
  render();
}

async function handleResetAction() {
  if (!window.confirm("Reset the stored Leafbound campaign and chapter progress?")) {
    return;
  }

  clearTutorialTipTimers();
  clearVoidrexView();
  await saveApi().resetSave();
  localStorage.removeItem(SAVE_KEY);
  localStorage.removeItem(LEGACY_SAVE_KEY);
  state = createInitialState();
  hasStoredCampaign = false;
  state.log = ["Stored campaign data cleared.", ...state.log].slice(0, LOG_LIMIT);
  await persist();
  appView = "title";
  render();
}

function handleReturnToTitle() {
  clearStartupTimer();
  clearTutorialTipTimers();
  state = clearTutorialTip(state);
  appView = "title";
  render();
}

function handleMenuKeydown(event) {
  if (appView !== "game") {
    return;
  }

  if (state.mode === "menu" && ["Escape", "KeyX", "KeyM"].includes(event.code)) {
    event.preventDefault();
    state = closeManifest(state);
    void playSfx("menu");
    render();
    return;
  }

  if (state.mode === "battle" && state.battle?.state === "active" && event.code === "KeyM") {
    event.preventDefault();
    state = openManifest(state, "battle");
    void playSfx("menu");
    render();
  }
}

async function handleFieldAction(action) {
  if (action === "save") {
    await handleSaveAction();
    return;
  }

  if (action === "reload") {
    await handleReloadAction();
    return;
  }

  if (action === "manifest") {
    state = openManifest(state, "overworld");
    void playSfx("menu");
    render();
    return;
  }

  if (action === "menu") {
    handleReturnToTitle();
    return;
  }

  if (action === "mute") {
    musicToggleButton.click();
    render();
  }
}

function renderHub() {
  const nextIndex = firstUnlockedIndex(state.completedChapters);
  const nextChapter = chapters[nextIndex] ?? chapters[chapters.length - 1];

  stage.innerHTML = `
    <div class="panel-stack">
      <div class="hero-card">
        <p class="eyebrow">Chapter Archive</p>
        <h2>Sigil-driven battles now run the full ${PROJECT_NAME} chapter ladder.</h2>
        <p>Every non-Voidrex encounter uses abstract vestigen sigils with shared enter, hit, switch, attack, and faint motion states. Only the final fracture battle keeps the custom renderer.</p>
        <div class="pill-row">
          <span class="pill">Abstract vestigen sigils</span>
          <span class="pill">Reusable battle motion</span>
          <span class="pill">Chapter-by-chapter progression</span>
          <span class="pill">Voidrex remains bespoke</span>
        </div>
      </div>
      <div class="action-grid">
        ${chapters.map((chapter, index) => {
          const unlocked = canAccessChapter(index);
          const complete = state.completedChapters.includes(chapter.id);
          const custom = chapter.customEnemy ? " chapter-card--custom" : "";
          const status = unlocked ? chapterStatus(index, chapter.id) : "Locked";
          const actionLabel = complete ? "Replay Chapter" : "Start Chapter";
          return `
            <article class="region-card chapter-card${unlocked ? "" : " chapter-card--locked"}${complete ? " chapter-card--complete" : ""}${status === "Current" ? " chapter-card--current" : ""}${custom}">
              <div class="chapter-meta">
                <div>
                  <p class="eyebrow">${chapter.region}</p>
                  <h3>${chapter.title}</h3>
                </div>
                <span class="pill">${status}</span>
              </div>
              <p>${chapter.summary}</p>
              <p class="muted">${chapter.note}</p>
              <div class="chapter-preview-row">
                ${chapter.enemyTeam.slice(0, 4).map((fighter) => `
                  <div class="party-chip party-chip--mini">
                    ${fighter.id === "voidrex" ? `<span class="mini-sprite mini-sprite--placeholder">VX</span>` : smallSpriteMarkup(fighter, "front")}
                    <div>
                      <strong>${fighter.name}</strong>
                      <span class="muted">${fighterRoleText(fighter)}</span>
                      <span class="muted">Lv. ${fighter.level}</span>
                    </div>
                  </div>
                `).join("")}
              </div>
              <footer>
                <span class="muted">${chapter.enemyTeam.length} enemy${chapter.enemyTeam.length === 1 ? "" : "s"}</span>
                <button data-start-chapter="${chapter.id}" ${unlocked ? "" : "disabled"}>${actionLabel}</button>
              </footer>
            </article>
          `;
        }).join("")}
      </div>
      <div class="summary-card">
        <h3>Next Route</h3>
        <p>${nextChapter.title} in ${nextChapter.region} is the current campaign path.</p>
        <div class="chapter-preview-row">
          ${previewStoryTeam(nextChapter.playerTeam, state.storyRoster).map((fighter) => `
            <div class="party-chip party-chip--mini">
              ${smallSpriteMarkup(fighter, "front")}
              <div>
                <strong>${fighter.name}</strong>
                <span class="muted">${fighterRoleText(fighter)}</span>
                <span class="muted">Lv. ${fighter.level}</span>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `;

  rail.innerHTML = `
    <div class="panel-stack">
      <div class="summary-card">
        <h3>Campaign Record</h3>
        <span class="value">${state.completedChapters.length} / ${chapters.length}</span>
        <p>${state.wins} cleared battle${state.wins === 1 ? "" : "s"} / ${state.losses} failed attempt${state.losses === 1 ? "" : "s"}</p>
        <p class="muted">${state.lastOutcome}</p>
      </div>
      <div class="summary-card">
        <h3>Chapter Order</h3>
        <div class="badge-grid">
          ${chapters.map((chapter, index) => `
            <div class="badge ${state.completedChapters.includes(chapter.id) ? "earned" : canAccessChapter(index) ? "badge--unlocked" : ""}">
              <span>${chapter.title.replace("Badge ", "B").replace("Champion - ", "").replace("Two Years Later - ", "")}</span>
            </div>
          `).join("")}
        </div>
      </div>
      <div class="summary-card">
        <h3>Presentation Rule</h3>
        <p>Standard vestigen use abstract sigils everywhere in the campaign. Voidrex is the only encounter that detours into a custom renderer.</p>
      </div>
      ${state.endingSeen ? `
        <div class="summary-card">
          <h3>Ending Unlocked</h3>
          <p>The Voidrex credits roll stays unlocked once the field route is cleared.</p>
        </div>
      ` : ""}
    </div>
  `;
}

function renderStartup() {
  stage.innerHTML = `
    <div class="startup-screen">
      <div class="startup-screen__core">
        <p class="eyebrow">Leafbound</p>
        <h2>Booting Aldenmere field telemetry.</h2>
        <p class="muted">Millhaven. Dunwall. Ironholt. Cresthaven. Fracture lock still unstable.</p>
        <div class="startup-screen__bar" aria-hidden="true"><span></span></div>
        <div class="startup-screen__meta">
          <span>Local campaign renderer online</span>
          <span>${hasStoredCampaign ? "Route archive detected" : "Fresh route pending"}</span>
        </div>
        <div class="button-row startup-screen__actions">
          <button id="skipStartupButton" class="ghost" type="button">Skip Boot</button>
        </div>
      </div>
    </div>
  `;

  rail.innerHTML = "";
}

function renderTitle() {
  const nextChapterId = getNextChapterId(state.completedChapters);
  const nextChapter = nextChapterId ? chapterById(nextChapterId) : null;
  const currentMap = getOverworldMap(state.world.mapId);
  const currentZone = currentZoneName(state);
  const clearedCount = state.completedChapters.length;
  const introIncomplete = !state.onboarding?.introComplete;
  const saveSummary = hasStoredCampaign
    ? introIncomplete
      ? (state.onboarding?.starterChoice
        ? "Prologue in progress. The first Vestigen is bound, but M still wants the harbor drill cleared before field deployment."
        : "Prologue in progress. M is waiting in Millhaven to explain the chain and issue the first Vestigen.")
      : `${clearedCount}/${chapters.length} route checkpoints cleared. ${nextChapter ? `Next pressure: ${nextChapter.title}.` : "Route fully cleared."}`
    : "No stored route detected. A new journey will begin at Millhaven and lead into the live overworld.";

  stage.innerHTML = `
    <div class="title-screen">
      <section class="title-screen__hero">
        <div class="title-screen__brand">
          <p class="eyebrow">Leafbound</p>
          <h2>Rain came home. The fracture came with him.</h2>
          <p>The route is exploration-first now. Start from the menu, step into Aldenmere, and walk the districts instead of dropping straight into a shell.</p>
        </div>
        <div class="pill-row">
          <span class="pill">Playable overworld</span>
          <span class="pill">District routing online</span>
          <span class="pill">Voidrex remains bespoke</span>
        </div>
      </section>
      <div class="title-screen__grid">
        <article class="title-menu">
          <p class="eyebrow">Field Menu</p>
          <h3>${hasStoredCampaign ? (introIncomplete ? "Resume prologue" : "Resume existing route") : "Begin a new journey"}</h3>
          <p>${saveSummary}</p>
          <div class="title-menu__actions">
            <button data-title-action="continue" ${hasStoredCampaign ? "" : "disabled"}>
              ${introIncomplete ? "Resume Prologue" : "Continue Journey"}
              <span class="muted">${hasStoredCampaign ? (introIncomplete ? "Return to Millhaven briefing and first tether selection." : `Resume in ${currentZone}`) : "No stored route online"}</span>
            </button>
            <button data-title-action="new" id="newRunButton">
              New Journey
              <span class="muted">Start from Millhaven, bind a first Vestigen, and enter the overworld clean.</span>
            </button>
          </div>
          <div class="button-row title-menu__utility">
            <button class="ghost" type="button" data-title-utility="mute">${audioState.muted ? "Unmute" : "Mute"}</button>
            ${hasStoredCampaign ? `<button class="ghost danger" type="button" data-title-utility="erase">Erase Save</button>` : ""}
          </div>
        </article>
        <article class="summary-card title-screen__panel">
          <p class="eyebrow">Route Snapshot</p>
          <h3>${hasStoredCampaign ? (introIncomplete ? "Millhaven // First Tether" : currentMap?.name ?? REGION_NAME) : "Millhaven // First Deployment"}</h3>
          <div class="title-save-grid">
            <div class="title-save-chip">
              <span class="field-stage__label">Current Zone</span>
              <strong>${hasStoredCampaign ? (introIncomplete ? "Millhaven Briefing" : currentZone) : "Millhaven"}</strong>
            </div>
            <div class="title-save-chip">
              <span class="field-stage__label">Next Objective</span>
              <strong>${introIncomplete ? "Choose First Vestigen" : nextChapter ? nextChapter.title : hasStoredCampaign ? "Route Cleared" : "Badge 1 - Pamela"}</strong>
            </div>
            <div class="title-save-chip">
              <span class="field-stage__label">Restorations</span>
              <strong>${state.revivesRemaining}</strong>
            </div>
            <div class="title-save-chip">
              <span class="field-stage__label">Surveyed</span>
              <strong>${state.discoveries?.zones?.length ?? 0} zones</strong>
            </div>
          </div>
          <p class="muted title-screen__note">${hasStoredCampaign ? state.lastOutcome : "The title screen is now the real entry point. Select a route here to enter the field."}</p>
        </article>
      </div>
    </div>
  `;

  rail.innerHTML = "";
}

function renderIntro() {
  const onboarding = createOnboardingState(state.onboarding);
  const briefingStep = clamp(Number(onboarding.briefingStep ?? 0), 0, INTRO_BRIEFING.length);
  const inBriefing = briefingStep < INTRO_BRIEFING.length;
  const slide = INTRO_BRIEFING[Math.min(briefingStep, INTRO_BRIEFING.length - 1)];
  const starter = starterBlueprintForChoice(onboarding.starterChoice);

  const mainPanel = inBriefing
    ? `
      <article class="title-menu intro-screen__panel">
        <p class="eyebrow">${slide.speaker}</p>
        <h3>${slide.title}</h3>
        <p>${slide.body}</p>
        <div class="intro-progress">Briefing ${briefingStep + 1} / ${INTRO_BRIEFING.length}</div>
        <div class="button-row intro-screen__actions">
          <button class="ghost" type="button" data-intro-nav="back" ${briefingStep === 0 ? "disabled" : ""}>Back</button>
          <button type="button" data-intro-nav="next">${briefingStep === INTRO_BRIEFING.length - 1 ? "Choose First Vestigen" : "Continue"}</button>
        </div>
      </article>
    `
    : !starter
      ? `
        <article class="title-menu intro-screen__panel">
          <p class="eyebrow">Starter Selection</p>
          <h3>Pick Rain's first tether.</h3>
          <p>The chain starts with one partner. The rest of the route opens after this first bond holds.</p>
          <div class="starter-grid">
            ${STARTER_ORDER.map((starterKey) => {
              const option = starterBlueprintForChoice(starterKey);
              return `
                <button class="starter-card" type="button" data-intro-starter="${starterKey}">
                  <span class="starter-card__icon">${option.vestigenIcon ?? "?"}</span>
                  <strong>${option.name}</strong>
                  <span class="muted">${option.vestigenClass}</span>
                  <span class="muted">${formatFighterTypes(option)} - Lv. ${option.level}</span>
                  <p>${option.vestigenDesc ?? "First-route Vestigen."}</p>
                </button>
              `;
            }).join("")}
          </div>
          <div class="button-row intro-screen__actions">
            <button class="ghost" type="button" data-intro-nav="back">Back</button>
            <button class="ghost" type="button" data-intro-action="title">Title Screen</button>
          </div>
        </article>
      `
      : !onboarding.tutorialCleared
        ? `
          <article class="title-menu intro-screen__panel">
            <p class="eyebrow">Harbor Drill</p>
            <h3>${starter.name} is on the line.</h3>
            <p>M wants one live drill before Aldenmere opens. This is where the command rail, vitality bar, and battle feed stop being theory.</p>
            <div class="intro-selected-card">
              <span class="starter-card__icon">${starter.vestigenIcon ?? "?"}</span>
              <div>
                <strong>${starter.name}</strong>
                <p class="muted">${starter.vestigenClass}</p>
                <p>${starter.vestigenDesc ?? "First-route Vestigen."}</p>
              </div>
            </div>
            <ul class="intro-checklist">
              <li>Use Strike options to learn move timing and damage flow.</li>
              <li>Watch the battle feed after each action; it is the main combat readout.</li>
              <li>Finish the drill clean, then step into Millhaven and head north to Pamela.</li>
            </ul>
            <div class="button-row intro-screen__actions">
              <button class="ghost" type="button" data-intro-action="title">Title Screen</button>
              <button type="button" data-intro-action="start-drill">Start Harbor Drill</button>
            </div>
          </article>
        `
        : `
          <article class="title-menu intro-screen__panel">
            <p class="eyebrow">Field Clearance</p>
            <h3>The first tether holds.</h3>
            <p>M opens the house and pushes Rain toward the route. Pamela at Vayne Cross is the first real trial; everything up to now was only the chain proving it could answer.</p>
            <ul class="intro-checklist">
              <li>Start in Millhaven, then step outside into Aldenmere.</li>
              <li>Follow the route beacon north and clear Pamela first.</li>
              <li>Use the Manifest in the field whenever you need the route or archive refreshed.</li>
            </ul>
            <div class="button-row intro-screen__actions">
              <button class="ghost" type="button" data-intro-action="title">Title Screen</button>
              <button type="button" data-intro-action="enter-field">Enter Millhaven</button>
            </div>
          </article>
        `;

  stage.innerHTML = `
    <div class="title-screen intro-screen">
      <section class="title-screen__hero intro-screen__hero">
        <div class="title-screen__brand">
          <p class="eyebrow">Leafbound // Opening Route</p>
          <h2>Rain does not begin with a full team. He begins with one clean tether and a city already slipping.</h2>
          <p>The prologue is now the real first step: understand the world, choose a starter Vestigen, clear M's drill, then walk into Aldenmere with context instead of spawning blind.</p>
        </div>
        <div class="pill-row">
          <span class="pill">World briefing</span>
          <span class="pill">Starter selection</span>
          <span class="pill">Live tutorial battle</span>
        </div>
      </section>
      <div class="title-screen__grid">
        ${mainPanel}
        <article class="summary-card title-screen__panel intro-screen__panel">
          <p class="eyebrow">Deployment Readout</p>
          <h3>${starter ? starter.name : "First Tether Pending"}</h3>
          <div class="title-save-grid">
            <div class="title-save-chip">
              <span class="field-stage__label">Current Phase</span>
              <strong>${inBriefing ? "Briefing" : !starter ? "Selection" : onboarding.tutorialCleared ? "Field Clearance" : "Harbor Drill"}</strong>
            </div>
            <div class="title-save-chip">
              <span class="field-stage__label">Next Objective</span>
              <strong>${!starter ? "Choose Starter" : onboarding.tutorialCleared ? "Enter Millhaven" : "Clear Harbor Drill"}</strong>
            </div>
            <div class="title-save-chip">
              <span class="field-stage__label">First Trial</span>
              <strong>Pamela // Vayne Cross</strong>
            </div>
            <div class="title-save-chip">
              <span class="field-stage__label">Route Pressure</span>
              <strong>${starter ? `${starter.name} online` : "Chain unbound"}</strong>
            </div>
          </div>
          <p class="muted title-screen__note">${starter ? `${starter.name} is Rain's first live tether. Everything else in the chain will be earned after the route starts moving.` : "M will not open the route until Rain binds a first Vestigen and proves the command deck works under pressure."}</p>
        </article>
      </div>
    </div>
  `;

  rail.innerHTML = "";
}

function renderMenu() {
  const rosterEntries = manifestRosterEntries(state);
  const nextChapterId = getNextChapterId(state.completedChapters);
  const nextChapter = nextChapterId ? chapterById(nextChapterId) : null;
  const currentMap = getOverworldMap(state.world.mapId);
  const contextLabel = state.menuContext === "battle" ? "Battle Manifest" : "Field Manifest";
  const closeLabel = state.menuContext === "battle" ? "Return To Battle" : "Return To Field";
  const currentTab = MANIFEST_TABS.includes(state.menuTab) ? state.menuTab : "chain";
  const supplyTargets = rosterEntries;
  const selectedSlate = state.inventory.dataSlates.find((entry) => entry.id === state.selectedSlateId) ?? null;

  const manifestContent = currentTab === "chain"
    ? `
      <article class="manifest-card manifest-panel">
        <div class="field-section-head">
          <h3>Chain Ledger</h3>
          <span>${rosterEntries.length} entries</span>
        </div>
        <p class="muted">Every partner currently threaded into Rain's route. This tab is for squad pressure, not item routing.</p>
        <div class="manifest-party-list">
          ${rosterEntries.length ? rosterEntries.map((entry) => `
            <div class="party-chip manifest-party-chip ${(entry.storyFainted ?? entry.fainted) ? "is-fainted" : ""}">
              ${smallSpriteMarkup(entry)}
              <div class="manifest-party-chip__body">
                <strong>${entry.name}</strong>
                <span class="muted">${fighterRoleText(entry)}</span>
                <span class="muted">${formatFighterTypes(entry)} - Lv. ${entry.level}</span>
                ${rosterVitalityMarkup(entry, "field-vitality")}
                <div class="manifest-party-chip__footer">
                  <span class="field-party-chip__status">${fieldRosterStatus(entry)}</span>
                  <span class="muted">${Number(entry.storyWins ?? entry.winsCarried ?? 0)} route clear${Number(entry.storyWins ?? entry.winsCarried ?? 0) === 1 ? "" : "s"}</span>
                </div>
              </div>
            </div>
          `).join("") : `<p class="muted">No route roster is registered yet.</p>`}
        </div>
      </article>
    `
    : currentTab === "supplies"
      ? `
        <article class="manifest-card manifest-panel">
          <div class="field-section-head">
            <h3>Field Supplies</h3>
            <span>${state.menuContext === "battle" ? "Battle live" : "Operational"}</span>
          </div>
          <div class="manifest-inventory-grid">
            <div class="manifest-item">
              <span class="field-stage__label">Route Scrip</span>
              <strong>${state.inventory.routeScrip}</strong>
              <p>Route currency used at district supply counters and kiosk vendors.</p>
            </div>
            <div class="manifest-item">
              <span class="field-stage__label">Aura Vials</span>
              <strong>${state.inventory.auraVials}</strong>
              <p>Restores vitality to a chain member. In battle, it costs the turn.</p>
            </div>
            <div class="manifest-item">
              <span class="field-stage__label">Tether Cores</span>
              <strong>${state.inventory.tetherCores}</strong>
              <p>Rethreads a collapsed partner back into the chain. Capture is now handled by Security Panels.</p>
            </div>
            <div class="manifest-item">
              <span class="field-stage__label">Basic Panels</span>
              <strong>${state.inventory.basicPanels}</strong>
              <p>Wild capture panel for targets through level 30.</p>
            </div>
            <div class="manifest-item">
              <span class="field-stage__label">Veteran Panels</span>
              <strong>${state.inventory.veteranPanels}</strong>
              <p>Wild capture panel for targets through level 40.</p>
            </div>
            <div class="manifest-item">
              <span class="field-stage__label">Executive Panels</span>
              <strong>${state.inventory.executivePanels}</strong>
              <p>Wild capture panel for targets through level 50.</p>
            </div>
            <div class="manifest-item">
              <span class="field-stage__label">Master Panels</span>
              <strong>${state.inventory.masterPanels}</strong>
              <p>Wild capture panel with no level cap. Only two exist as story rewards, and neither can secure Voidrex.</p>
            </div>
            <div class="manifest-item">
              <span class="field-stage__label">Static Vials</span>
              <strong>${state.inventory.staticVials}</strong>
              <p>Raises one Vestigen by a full level. Level growth now comes from XP or Static Vials only.</p>
            </div>
            <div class="manifest-item">
              <span class="field-stage__label">Chloro Vials</span>
              <strong>${state.inventory.chloroVials}</strong>
              <p>Permanently increases attack output. Stronger Attack means stronger outgoing damage.</p>
            </div>
            <div class="manifest-item">
              <span class="field-stage__label">Flame Vials</span>
              <strong>${state.inventory.flameVials}</strong>
              <p>Permanently increases defense profile. Stronger Defense means more damage survived.</p>
            </div>
            <div class="manifest-item">
              <span class="field-stage__label">Data Slates</span>
              <strong>${state.inventory.dataSlates.length}</strong>
              <p>Archived fragments from districts, manifests, and fracture sites.</p>
            </div>
          </div>
        </article>
        <article class="manifest-card manifest-panel">
          <div class="field-section-head">
            <h3>Supply Targets</h3>
            <span>${supplyTargets.length ? `${supplyTargets.length} available` : "No chain"}</span>
          </div>
          ${supplyTargets.length ? `
            <div class="manifest-party-list">
              ${supplyTargets.map((entry) => `
                <div class="party-chip manifest-party-chip ${(entry.storyFainted ?? entry.fainted) ? "is-fainted" : ""}">
                  ${smallSpriteMarkup(entry)}
                  <div class="manifest-party-chip__body">
                    <strong>${entry.name}</strong>
                    <span class="muted">${fighterRoleText(entry)}</span>
                    <span class="muted">${formatFighterTypes(entry)} - Lv. ${entry.level} // ATK ${Number(entry.stats?.attack ?? entry.attack ?? 1)} // DEF ${Number(entry.stats?.defense ?? entry.defense ?? 1)}</span>
                    ${rosterVitalityMarkup(entry, "field-vitality")}
                    <div class="manifest-party-chip__footer">
                      <span class="field-party-chip__status">${fieldRosterStatus(entry)}</span>
                      <div class="button-row">
                        <button class="ghost" type="button" data-use-aura="${entry.rosterKey}" ${state.inventory.auraVials <= 0 || (entry.storyFainted ?? entry.fainted) || rosterCurrentHp(entry) >= rosterMaxHp(entry) ? "disabled" : ""}>Use Aura Vial</button>
                        <button class="ghost" type="button" data-use-core="${entry.rosterKey}" ${state.inventory.tetherCores <= 0 || !(entry.storyFainted ?? entry.fainted) ? "disabled" : ""}>Use Tether Core</button>
                      </div>
                      <div class="button-row">
                        <button class="ghost" type="button" data-use-static="${entry.rosterKey}" ${state.inventory.staticVials <= 0 || (entry.storyFainted ?? entry.fainted) ? "disabled" : ""}>Use Static Vial</button>
                        <button class="ghost" type="button" data-use-chloro="${entry.rosterKey}" ${state.inventory.chloroVials <= 0 || (entry.storyFainted ?? entry.fainted) ? "disabled" : ""}>Use Chloro Vial</button>
                        <button class="ghost" type="button" data-use-flame="${entry.rosterKey}" ${state.inventory.flameVials <= 0 || (entry.storyFainted ?? entry.fainted) ? "disabled" : ""}>Use Flame Vial</button>
                      </div>
                    </div>
                  </div>
                </div>
              `).join("")}
            </div>
          ` : `
            <p class="muted">No route roster is registered yet. Choose a first tether and the supply board will fill in automatically.</p>
          `}
        </article>
      `
      : `
        <article class="manifest-card manifest-panel">
          <div class="field-section-head">
            <h3>Objective Log</h3>
            <span>${state.menuContext === "battle" ? "Live battle" : currentMap?.name ?? "Route"}</span>
          </div>
          <p>${currentObjectiveTextForState(state)}</p>
          <p class="muted">${nextChapter ? `${nextChapter.title} // ${nextChapter.region}` : "Main route cleared."}</p>
          <div class="manifest-log">
            ${state.log.slice(0, 6).map((line) => `<p>${line}</p>`).join("")}
          </div>
        </article>
        <article class="manifest-card manifest-panel">
          <div class="field-section-head">
            <h3>Data Slate Archive</h3>
            <span>${state.inventory.dataSlates.length} stored</span>
          </div>
          ${selectedSlate ? `
            <div class="slate-detail-view">
              <div class="slate-detail-view__header">
                <button class="ghost" type="button" data-close-slate="true">Back</button>
                <span class="slate-title">${selectedSlate.title}</span>
              </div>
              <div class="slate-body-text">${selectedSlate.text}</div>
              <div class="slate-footer">Sovereign Encryption: Active</div>
            </div>
          ` : state.inventory.dataSlates.length ? `
            <div class="manifest-slate-list">
              ${state.inventory.dataSlates.map((entry) => `
                <button class="lore-entry-row" type="button" data-select-slate="${entry.id}">
                  <span class="lore-icon">ID</span>
                  <span class="lore-id">${entry.id}</span>
                  <strong>${entry.title}</strong>
                </button>
              `).join("")}
            </div>
          ` : `
            <p class="muted">Recovered slates will archive here once you start searching the districts properly.</p>
          `}
        </article>
      `;

  stage.innerHTML = `
    <div class="manifest-screen">
      ${tutorialTickerMarkup(state)}
      <aside class="manifest-tabs-rail">
        <article class="manifest-card manifest-card--hero">
          <p class="eyebrow">${contextLabel}</p>
          <h2>Sovereign Manifest</h2>
          <p>${state.menuContext === "battle" ? "The chain stays visible mid-conflict. Supplies are live, but every use gives the opposition a full answer." : "Route inventory, squad integrity, and objective pressure all live here now."}</p>
          <div class="manifest-tabs">
            <button class="manifest-tab ${currentTab === "chain" ? "active" : ""}" type="button" data-menu-tab="chain">Squad</button>
            <button class="manifest-tab ${currentTab === "supplies" ? "active" : ""}" type="button" data-menu-tab="supplies">Gear</button>
            <button class="manifest-tab ${currentTab === "archive" ? "active" : ""}" type="button" data-menu-tab="archive">Archive</button>
          </div>
          <div class="manifest-route-card">
            <span class="field-stage__label">Current Route</span>
            <strong>${currentMap?.name ?? REGION_NAME}</strong>
            <p>${nextChapter ? `${nextChapter.title} // ${nextChapter.region}` : "Main route cleared."}</p>
          </div>
          <div class="button-row manifest-card__actions">
            <button type="button" data-menu-action="close">${closeLabel}</button>
            <button class="ghost" type="button" data-menu-action="title">Title Screen</button>
          </div>
        </article>
      </aside>

      <section class="manifest-screen__main">
        ${manifestContent}
      </section>
    </div>
  `;

  rail.innerHTML = "";
}

function renderShop() {
  const shop = shopById(state.activeShopId);
  const stockEntries = shop
    ? shopStock(shop.id)
      .map((itemKey) => {
        const item = supplyItemDefinition(itemKey);
        return item
          ? { itemKey, item, availability: shopItemAvailability(state, itemKey) }
          : null;
      })
      .filter(Boolean)
    : [];
  if (!shop) {
    stage.innerHTML = `
      <div class="manifest-screen">
        <aside class="manifest-tabs-rail">
          <article class="manifest-card manifest-card--hero">
            <p class="eyebrow">Supply Counter</p>
            <h2>Shop Offline</h2>
            <p>The current vendor could not be resolved. Return to the field and try again.</p>
            <div class="button-row manifest-card__actions">
              <button type="button" data-shop-action="close">Return To Field</button>
            </div>
          </article>
        </aside>
      </div>
    `;
    rail.innerHTML = "";
    return;
  }

  stage.innerHTML = `
    <div class="manifest-screen">
      ${tutorialTickerMarkup(state)}
      <aside class="manifest-tabs-rail">
        <article class="manifest-card manifest-card--hero">
          <p class="eyebrow">${shop.location}</p>
          <h2>${shop.name}</h2>
          <p>${shop.description}</p>
          <div class="manifest-route-card">
            <span class="field-stage__label">Route Scrip</span>
            <strong>${state.inventory.routeScrip}</strong>
            <p>${shop.shopkeeper} keeps the counter live.</p>
          </div>
          <div class="manifest-route-card">
            <span class="field-stage__label">Inventory On Hand</span>
            <strong>${state.inventory.auraVials} Aura // ${state.inventory.tetherCores} Cores</strong>
            <p>${securityPanelCountLabel(state.inventory) || "0 Security Panels"} // ${state.inventory.staticVials} Static // ${state.inventory.chloroVials} Chloro // ${state.inventory.flameVials} Flame</p>
          </div>
          <div class="button-row manifest-card__actions">
            <button type="button" data-shop-action="close">Return To Field</button>
          </div>
        </article>
      </aside>

      <section class="manifest-screen__main">
        <article class="manifest-card manifest-panel">
          <div class="field-section-head">
            <h3>${shop.shopkeeper}</h3>
            <span>${stockEntries.length} stocked</span>
          </div>
          <p>${shop.note}</p>
          <div class="shop-grid">
            ${stockEntries.map(({ itemKey, item, availability }) => {
              const currentCount = Math.max(0, Number(state.inventory[itemKey] ?? 0));
              const affordable = Number(state.inventory.routeScrip ?? 0) >= item.price;
              const buyDisabled = !availability.available || !affordable;
              const detailText = availability.available
                ? `${currentCount} on hand // ${item.price} Scrip`
                : `${currentCount} on hand // ${item.price} Scrip // ${availability.reason}`;
              return `
                <article class="shop-card">
                  <h3>${item.label}</h3>
                  <p>${item.description}</p>
                  <footer>
                    <span class="muted">${detailText}</span>
                    <button type="button" data-buy-item="${itemKey}" ${buyDisabled ? "disabled" : ""}>Buy 1</button>
                  </footer>
                </article>
              `;
            }).join("")}
          </div>
        </article>
      </section>
    </div>
  `;

  rail.innerHTML = "";
}

function renderBattle() {
  const battle = state.battle;
  const player = activePlayer(battle);
  const enemy = activeEnemy(battle);
  const battleScene = resolveBattleScene(state);
  const battleStageStyle = battleSceneStyle(battleScene.theme);
  const isTutorial = Boolean(battle.tutorial);
  const isTrainer = Boolean(battle.isTrainer);
  const tutorialOutcome = isTutorial && battle.assistedClear
    ? "M arrests the Harbor Drill before the tether snaps. Rain still clears the lesson, but the chain has already shown him what failure feels like."
    : battle.outcome;
  const isVoidrex = battle.customEnemy && enemy.id === "voidrex";
  const voidrexPhase = isVoidrex ? battle.specialPhase ?? (enemy.hp <= enemy.maxHp * 0.5 ? 2 : 1) : null;
  const battleSummary = isVoidrex && voidrexPhase === 2
    ? "The fracture is wide open now. Voidrex is feeding on the instability and the whole row is starting to move with it."
    : battle.summary;
  const phaseLabel = isVoidrex
    ? `Phase ${voidrexPhase} - ${voidrexPhase === 2 ? "Fracture Surge" : "Dormant Apex"}`
    : null;
  const battleTypeLabel = battle.customEnemy
    ? "Bespoke encounter"
    : isTutorial
      ? "Tutorial drill"
      : battle.isWild
        ? "Wild encounter"
        : isTrainer
          ? "Route trainer battle"
          : "Command deck battle";
  const rewardEntries = battle.rewardSummary?.fighters ?? [];
  const rewardByRosterKey = new Map(rewardEntries.map((entry) => [entry.rosterKey, entry]));
  const playerReward = player?.rosterKey ? rewardByRosterKey.get(player.rosterKey) ?? null : null;
  const defeatSummary = battle.state === "lost" && !isTutorial ? battleDefeatSummary(state) : null;
  const checkpointLabel = defeatSummary?.checkpointLabel ?? "the last stable checkpoint";
  const collapsedCount = defeatSummary?.collapsedCount ?? battle.party.filter((fighter) => fighter.storyFainted).length;
  const autoRecoverySeconds = Math.ceil(DEFEAT_RECOVERY_DELAY_MS / 1000);
  const panelInventory = SECURITY_PANEL_KEYS.map((key) => ({
    key,
    definition: securityPanelDefinition(key),
    count: Math.max(0, Number(state.inventory?.[key] ?? 0))
  })).filter((entry) => entry.definition);
  const noteText = battle.state === "won"
    ? tutorialOutcome
    : battle.state === "lost"
      ? isTutorial
        ? "The drill destabilizes, but M can rewind the lesson immediately."
        : `${collapsedCount} Vestigen collapsed. The fail-safe is already rethreading Rain back to ${checkpointLabel}.`
    : isVoidrex && voidrexPhase === 2
      ? "Phase two is active. Every movement in the chamber is feeding the fracture back into Voidrex."
      : isVoidrex
        ? "Nothing about the room is stable. Push through before the break stops pretending to be a street."
        : battle.note;
  const resultText = battle.state === "won"
    ? tutorialOutcome
    : battle.state === "lost"
      ? isTutorial
        ? "M resets the harbor drill and tells Rain to try again."
        : `Leaf is out of active Vestigen. Automatic recovery is routing the line back to ${checkpointLabel}.`
      : isVoidrex
        ? `Turn ${battle.turn}. ${voidrexPhase === 2 ? "The rupture is active. Keep pressure on Voidrex." : "The fracture is still finding its shape."}`
        : isTutorial
          ? `Turn ${battle.turn}. Learn the command rail, watch the battle feed, and finish the drill clean.`
          : `Turn ${battle.turn}. Choose a move or switch.`;
  const enemyVisual = battle.customEnemy && enemy.id === "voidrex"
    ? `
      <div class="battle-visual battle-visual--custom">
        <div class="battle-sprite-frame enemy custom fx-${battle.fx.enemy}" id="voidrexMount"></div>
      </div>
    `
    : fighterSpriteMarkup(enemy, "enemy", battle.fx.enemy);
  const recentFeed = battle.battleLog.slice(-2);
  const battleStateLabel = battle.state === "active"
    ? `Turn ${battle.turn}`
    : battle.state === "won"
      ? "Cleared"
      : "Failed";
  const feedLabel = battle.state === "active"
    ? `${player.name} awaiting command`
    : rewardEntries.length
      ? "Reward sync complete"
      : battle.state === "lost" && !isTutorial
        ? "Checkpoint recovery engaged"
        : "Route feed";
  const retryLabel = isTutorial ? "Retry Drill" : isTrainer ? "Retry Battle" : "Retry Chapter";
  const retryDescription = battle.state === "lost" && !isTutorial
    ? "Restart the encounter from the last stable checkpoint."
    : isTutorial
      ? "Run the first tether drill again."
      : isTrainer
        ? "Challenge the route trainer again."
        : "Re-enter the encounter immediately.";
  const continueLabel = battle.state === "lost" && !isTutorial
    ? "Restore Checkpoint"
    : isTutorial
      ? (battle.state === "won" ? "Enter Millhaven" : "Return To Briefing")
      : isTrainer
        ? "Back To Route"
        : "Continue Journey";
  const continueDescription = battle.state === "lost" && !isTutorial
    ? `Return Rain to ${checkpointLabel} with the squad restored.`
    : isTutorial
      ? (battle.state === "won" ? "Leave the drill and begin the real route." : "Go back to M's briefing and reset the opening.")
      : isTrainer
        ? "Return to the cleared route state."
        : "Return to the live overworld route.";
  const pressureTitle = battle.state === "lost" && !isTutorial ? "Field Collapse" : "Squad Pressure";
  const pressurePrimary = battle.state === "lost" && !isTutorial
    ? `All active Vestigen collapsed in ${battle.region}. ${CARETAKER_NAME}'s fail-safe can only rethread the line from ${checkpointLabel}.`
    : state.lastOutcome;
  const pressureSecondary = battle.state === "lost" && !isTutorial
    ? `${collapsedCount} roster entr${collapsedCount === 1 ? "y" : "ies"} marked ${COLLAPSED_LABEL}. Recovery auto-triggers in ${autoRecoverySeconds} second${autoRecoverySeconds === 1 ? "" : "s"}.`
    : `${CARETAKER_NAME} still holds ${state.revivesRemaining} restoration${state.revivesRemaining === 1 ? "" : "s"} in ${CARETAKER_LOCATION}.`;
  const stageFxClass = [
    "battle-stage__viewport",
    `battle-stage__viewport--${battleScene.key}`,
    battle.fx.player === "attack" ? "is-player-strike" : "",
    battle.fx.enemy === "attack" ? "is-enemy-strike" : "",
    battle.fx.player === "hit" || battle.fx.enemy === "hit" || battle.fx.player === "faint" || battle.fx.enemy === "faint"
      ? "is-impact"
      : ""
  ].filter(Boolean).join(" ");
  const enemyTargetClass = [
    "battle-target",
    "battle-target--enemy",
    battle.fx.enemy === "hit" ? "is-hit" : "",
    battle.fx.enemy === "faint" ? "is-faint" : "",
    battle.fx.enemy === "switch" ? "is-switch" : ""
  ].filter(Boolean).join(" ");
  const playerTargetClass = [
    "battle-target",
    "battle-target--player",
    battle.fx.player === "hit" ? "is-hit" : "",
    battle.fx.player === "faint" ? "is-faint" : "",
    battle.fx.player === "switch" ? "is-switch" : ""
  ].filter(Boolean).join(" ");

  stage.innerHTML = `
    <div class="battle-deck ${isVoidrex && voidrexPhase === 2 ? "is-phase-2" : ""}">
      <aside class="battle-rail battle-rail--status">
        <section class="battle-rail__section">
          <p class="eyebrow">Squad Status</p>
          <h3>Leaf Line</h3>
          <div class="battle-squad-list">
            ${battle.party.map((fighter, index) => `
              <div class="party-chip battle-squad-chip ${fighter.storyFainted ? "is-fainted" : ""} ${index === battle.activePlayerIndex ? "active" : ""} ${rewardByRosterKey.get(fighter.rosterKey)?.levelUps?.length ? "is-level-up" : ""}">
                ${smallSpriteMarkup(fighter)}
                <div class="battle-squad-chip__body">
                  <strong>${fighter.name}</strong>
                  <span class="muted">${fighterRoleText(fighter)}</span>
                  <span class="muted">${formatFighterTypes(fighter)} - Lv. ${fighter.level}</span>
                  ${battleVitalityMarkup(fighter, "battle-vitality", "battle-vitality--compact")}
                  <div class="battle-squad-chip__footer">
                    <span class="field-party-chip__status">${rewardByRosterKey.get(fighter.rosterKey)?.levelUps?.length ? `Level ${rewardByRosterKey.get(fighter.rosterKey).levelAfter}` : battleSquadStatus(fighter, battle.activePlayerIndex, index)}</span>
                    <button data-switch="${index}" ${battle.state !== "active" || index === battle.activePlayerIndex || fighter.hp <= 0 ? "disabled" : ""}>Switch In</button>
                  </div>
                </div>
              </div>
            `).join("")}
          </div>
        </section>
        <section class="battle-rail__section">
          <div class="field-section-head">
            <h3>Pressure</h3>
            <span>${battle.state === "active" ? `Turn ${battle.turn}` : battle.state === "won" ? "Cleared" : "Failed"}</span>
          </div>
          <p>${noteText}</p>
          <div class="tempo-summary-grid">
            <div>
              <span class="muted">Player Tempo</span>
              ${tempoMeterMarkup(battle.flow.player)}
            </div>
            <div>
              <span class="muted">Enemy Tempo</span>
              ${tempoMeterMarkup(battle.flow.enemy)}
            </div>
          </div>
        </section>
      </aside>

      <section class="battle-stage battle-stage--deck">
        ${tutorialTickerMarkup(state)}
        <header class="battle-stage__header">
          <div>
            <p class="eyebrow">${battle.region}</p>
            <h2>${battle.chapterTitle}</h2>
            <p>${battleSummary}</p>
            <p class="battle-stage__build">${battleTypeLabel} // ${battleStateLabel}</p>
          </div>
          <div class="pill-row">
            <span class="pill">${battleTypeLabel}</span>
            ${phaseLabel ? `<span class="pill">${phaseLabel}</span>` : ""}
            <span class="pill">${state.revivesRemaining} restorations left</span>
          </div>
        </header>

        <div class="${stageFxClass}" style="${battleStageStyle}">
          <div class="battle-stage__atmosphere" aria-hidden="true">
            <span class="battle-stage__lamp battle-stage__lamp--1"></span>
            <span class="battle-stage__lamp battle-stage__lamp--2"></span>
            <span class="battle-stage__lamp battle-stage__lamp--3"></span>
            <span class="battle-stage__lamp battle-stage__lamp--4"></span>
            <div class="battle-stage__skyline">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div class="battle-stage__horizon"></div>
          </div>
          <article class="${enemyTargetClass}">
            <div class="battle-stage__plate battle-stage__plate--enemy">
              ${battleStatusPlateMarkup(enemy, {
                slotLabel: `Enemy ${battle.activeEnemyIndex + 1}/${battle.enemyParty.length}`
              })}
            </div>
            ${enemyVisual}
          </article>

          <article class="${playerTargetClass}">
            <div class="battle-stage__plate battle-stage__plate--player">
              ${battleStatusPlateMarkup(player, {
                isPlayer: true,
                slotLabel: battle.party.length > 1 ? `Lead ${battle.activePlayerIndex + 1}/${battle.party.length}` : "Active Lead",
                rewardEntry: playerReward
              })}
            </div>
            ${fighterSpriteMarkup(player, "player", battle.fx.player)}
          </article>
        </div>

        <div class="battle-stage__support">
          <div class="battle-stage__telemetry-card">
            <div class="field-section-head">
              <h3>Opposition</h3>
              <span>${battle.enemyParty.filter((fighter) => fighter.hp > 0).length} standing</span>
            </div>
            <div class="chapter-preview-row battle-opposition-row">
              ${battle.enemyParty.map((fighter, index) => `
                <div class="party-chip party-chip--mini ${index === battle.activeEnemyIndex ? "active" : ""} ${fighter.hp <= 0 ? "down" : ""}">
                  ${fighter.id === "voidrex" ? `<span class="mini-sprite mini-sprite--placeholder">VX</span>` : smallSpriteMarkup(fighter)}
                  <div>
                    <strong>${fighter.name}</strong>
                    <span class="muted">${fighter.hp > 0 ? `${fighter.hp}/${fighter.maxHp} VIT` : COLLAPSED_LABEL}</span>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
          <div class="battle-stage__telemetry-card">
            <div class="field-section-head">
              <h3>Lead Readout</h3>
              <span>${formatFighterTypes(player)}</span>
            </div>
            <div class="battle-stat-strip">
              <div class="battle-stat-pill"><span>Speed</span><strong>${effectiveStat(player, "speed")}</strong></div>
              <div class="battle-stat-pill"><span>Sp. Atk</span><strong>${effectiveStat(player, "spAttack")}</strong></div>
              <div class="battle-stat-pill"><span>Sp. Def</span><strong>${effectiveStat(player, "spDefense")}</strong></div>
            </div>
          </div>
        </div>

        <div class="battle-feed-card">
          <div class="field-section-head">
            <h3>Battle Feed</h3>
            <span>${feedLabel}</span>
          </div>
          <p class="battle-feed-card__result">${resultText}</p>
          <div class="battle-log battle-log--deck">
            ${(recentFeed.length ? recentFeed : [resultText]).map((line) => `<p>${line}</p>`).join("")}
          </div>
        </div>
        ${battleRewardSummaryMarkup(battle.rewardSummary)}
      </section>

      <aside class="battle-rail battle-rail--command">
        <section class="battle-rail__section">
          <p class="eyebrow">Command Rail</p>
          <h3>${battle.state === "active" ? "Strike Options" : "Encounter Status"}</h3>
          ${battle.state === "active" ? `
            <div class="battle-command-grid">
              ${player.moves.map((moveKey) => {
                const move = moveData[moveKey];
                return `
                  <button class="battle-command-button" data-move="${moveKey}" ${moveAccentStyle(move)}>
                    <strong>${move.name}</strong>
                    <span class="muted">${moveMetaText(move)}</span>
                  </button>
                `;
              }).join("")}
            </div>
            <div class="battle-command-grid battle-command-grid--utility">
              <button class="battle-command-button battle-command-button--utility" data-battle-action="manifest">
                <strong>Manifest</strong>
                <span class="muted">Inspect inventory and objective log.</span>
              </button>
              ${battle.isWild ? `
                ${panelInventory.map((panelEntry) => `
                  <button
                    class="battle-command-button battle-command-button--utility"
                    data-throw-panel="${panelEntry.key}"
                    ${(panelEntry.count <= 0 || !panelCanSecureTarget(panelEntry.key, enemy)) ? "disabled" : ""}>
                    <strong>${panelEntry.definition.label}</strong>
                    <span class="muted">${Number.isFinite(panelEntry.definition.captureMaxLevel) ? `Lv. 1-${panelEntry.definition.captureMaxLevel}` : "Any level"} // ${panelEntry.count} remaining.</span>
                  </button>
                `).join("")}
                <button class="battle-command-button battle-command-button--utility danger" data-battle-action="flee">
                  <strong>Flee</strong>
                  <span class="muted">Escape the current route encounter.</span>
                </button>
              ` : `
                <button class="battle-command-button battle-command-button--utility" disabled>
                  <strong>Flee</strong>
                  <span class="muted">Sealed during authored route battles.</span>
                </button>
              `}
            </div>
          ` : battle.state === "lost" && !isTutorial ? `
            <div class="battle-feed-card">
              <div class="field-section-head">
                <h3>Recovery Fail-safe</h3>
                <span>${autoRecoverySeconds}s</span>
              </div>
              <p class="battle-feed-card__result">Checkpoint return is automatic after a full squad collapse.</p>
              <div class="battle-log battle-log--deck">
                <p>Stabilizing Rain back to ${checkpointLabel}.</p>
                <p>No overworld spawn occurs while the line is down.</p>
              </div>
            </div>
          ` : `
            <div class="battle-command-grid battle-command-grid--utility">
              <button class="battle-command-button" id="retryChapterButton" ${battle.isWild ? 'style="display:none;"' : ''}>
                <strong>${retryLabel}</strong>
                <span class="muted">${retryDescription}</span>
              </button>
              <button class="battle-command-button" id="returnHubButton">
                <strong>${continueLabel}</strong>
                <span class="muted">${continueDescription}</span>
              </button>
            </div>
          `}
        </section>
        <section class="battle-rail__section">
          <div class="field-section-head">
            <h3>${pressureTitle}</h3>
            <span>${collapsedCount} collapsed</span>
          </div>
          <p>${pressurePrimary}</p>
          <p class="muted">${pressureSecondary}</p>
        </section>
      </aside>
    </div>
  `;

  rail.innerHTML = "";
}

function renderCredits() {
  const battle = state.battle;
  const chapter = battle ? chapters[battle.chapterIndex] : chapters[chapters.length - 1];

  stage.innerHTML = `
    <div class="panel-stack">
      <div class="hero-card hero-card--credits">
        <p class="eyebrow">Ending</p>
        <h2>${chapter.outcome}</h2>
        <p>Rain holds Ironholt, Harlan holds the summit, and Voidrex stays down long enough for the fracture to quiet. The game rolls straight into credits instead of dropping you back into the field.</p>
        <div class="pill-row">
          <span class="pill">Voidrex cleared</span>
          <span class="pill">Ending unlocked</span>
          <span class="pill">Credits roll ${state.creditsRoll}</span>
        </div>
      </div>
      <div class="credits-screen">
        <div class="credits-fade"></div>
        <div class="credits-roll" data-credits-run="${state.creditsRoll}">
          <div class="credits-block credits-block--title">
            <p class="eyebrow">Leafbound</p>
            <h2>Fracture Closed</h2>
            <p class="credits-subtitle">A Sovereign Chain Odyssey</p>
            <p>${battle?.outcome ?? "The city holds."}</p>
          </div>
          ${creditsSections.map((section) => `
            <section class="credits-block">
              <p class="eyebrow">${section.heading}</p>
              ${section.entries.map((entry) => `<p>${entry}</p>`).join("")}
            </section>
          `).join("")}
          <section class="credits-block credits-final-stamp">
            <p>March 2026</p>
            <p>Miami, FL</p>
          </section>
          <section class="credits-block credits-final-note">
            <p>The chain is broken. The sovereign remains.</p>
          </section>
        </div>
      </div>
    </div>
  `;

  rail.innerHTML = `
    <div class="panel-stack">
      <div class="summary-card">
        <h3>Roll Status</h3>
        <span class="value">Ending Clear</span>
        <p>${state.lastOutcome}</p>
      </div>
      <div class="summary-card">
        <h3>Next Action</h3>
        <div class="button-row">
          <button id="replayCreditsButton">Replay Credits</button>
          <button id="replayVoidrexButton">Replay Voidrex</button>
          <button id="returnHubButton">Return to Aldenmere</button>
        </div>
      </div>
      <div class="summary-card">
        <h3>Final Team</h3>
        <div class="chapter-preview-row">
          ${battle?.party.map((fighter) => `
            <div class="party-chip party-chip--mini">
              ${smallSpriteMarkup(fighter, "front")}
              <div>
                <strong>${fighter.name}</strong>
                <span class="muted">${fighterRoleText(fighter)}</span>
                <span class="muted">${fighter.hp > 0 ? `${fighter.hp}/${fighter.maxHp} VIT` : "Spent"}</span>
              </div>
            </div>
          `).join("") ?? ""}
        </div>
      </div>
    </div>
  `;
}

function clearOverworldView() {
  if (overworldView) {
    overworldView.destroy();
    overworldView = null;
  }
}

function clearVoidrexView() {
  if (voidrexView) {
    voidrexView.destroy();
    voidrexView = null;
  }
}

async function enterGameplay(nextState = state, { persistState = false } = {}) {
  clearStartupTimer();
  appView = "game";
  state = nextState;
  if (persistState) {
    await persist();
  }
  render();
  queueContextualTutorialTips(state);
}

function startStartupSequence() {
  clearStartupTimer();
  clearTutorialTipTimers();
  state = clearTutorialTip(state);
  appView = "startup";
  render();
  startupTimer = window.setTimeout(() => {
    startupTimer = 0;
    appView = "title";
    render();
  }, 1650);
}

function mountOverworldIfNeeded() {
  clearOverworldView();
  const mount = stage.querySelector("#overworldMount");
  if (!mount) {
    return;
  }

  overworldView = createOverworldView({
    initialWorld: state.world,
    completedChapters: state.completedChapters,
    discoveries: state.discoveries,
    interactionState: {
      revivesRemaining: state.revivesRemaining,
      storyRoster: state.storyRoster,
      collectedPickups: state.collectedPickups,
      defeatedTrainers: state.defeatedTrainers,
      inventory: state.inventory,
      worldSwitches: state.world?.switches ?? {}
    },
    getGameState: () => state,
    onWorldChange: (snapshot) => {
      const previousMapId = state.world?.mapId;
      state.world = {
        ...snapshot,
        switches: snapshot.switches && typeof snapshot.switches === "object"
          ? { ...snapshot.switches }
          : { ...(state.world?.switches ?? {}) }
      };
      schedulePersist();
      if (snapshot.mapId !== previousMapId && state.mode === "overworld") {
        render();
      }
    },
    onBattleStart: async (chapterId, snapshot) => {
      const worldSnapshot = {
        ...snapshot,
        switches: snapshot.switches && typeof snapshot.switches === "object"
          ? { ...snapshot.switches }
          : { ...(state.world?.switches ?? {}) }
      };
      state.world = worldSnapshot;
      state.checkpointState = buildCheckpointState(state);
      void playSfx("battle");
      state = startChapter(state, chapterId, worldSnapshot);
      await persist();
      render();
      queueContextualTutorialTips(state);
    },
    onTrainerBattleStart: async (trainerId, snapshot) => {
      const worldSnapshot = {
        ...snapshot,
        switches: snapshot.switches && typeof snapshot.switches === "object"
          ? { ...snapshot.switches }
          : { ...(state.world?.switches ?? {}) }
      };
      state.world = worldSnapshot;
      state.checkpointState = buildCheckpointState(state);
      void playSfx("battle");
      state = startOverworldTrainerBattle(state, trainerId, worldSnapshot);
      await persist();
      render();
      queueContextualTutorialTips(state);
    },
    onGrottoBattleStart: async (guardianId, snapshot) => {
      const worldSnapshot = {
        ...snapshot,
        switches: snapshot.switches && typeof snapshot.switches === "object"
          ? { ...snapshot.switches }
          : { ...(state.world?.switches ?? {}) }
      };
      state.world = worldSnapshot;
      state.checkpointState = buildCheckpointState(state);
      void playSfx("battle");
      state = startGrottoBattle(state, guardianId, worldSnapshot);
      await persist();
      render();
      queueContextualTutorialTips(state);
    },
    onWildEncounter: async (wildEntry, snapshot) => {
      const worldSnapshot = {
        ...snapshot,
        switches: snapshot.switches && typeof snapshot.switches === "object"
          ? { ...snapshot.switches }
          : { ...(state.world?.switches ?? {}) }
      };
      state.world = worldSnapshot;
      state.checkpointState = buildCheckpointState(state);
      void playSfx("battle");
      const minLevel = Math.max(1, Number(wildEntry.minLevel ?? wildEntry.level?.[0] ?? wildEntry.level ?? 1));
      const maxLevel = Math.max(minLevel, Number(wildEntry.maxLevel ?? wildEntry.level?.[1] ?? wildEntry.level ?? minLevel));
      const level = minLevel + Math.floor(Math.random() * (maxLevel - minLevel + 1));
      const blueprint = buildWildEncounterBlueprint(wildEntry, level);
      state = startWildEncounter(state, blueprint, worldSnapshot);
      await persist();
      render();
      queueContextualTutorialTips(state);
    },
    onMapOpen: () => {
      mapOpen = !mapOpen;
      void playSfx("menu");
      render();
    },
    onMenuOpen: () => {
      state = openManifest(state, "overworld");
      void playSfx("menu");
      render();
    },
    onShopOpen: async (shopId) => {
      state = openShop(state, shopId);
      void playSfx("menu");
      await persist();
      render();
    },
    onFieldEvent: (kind) => {
      void playSfx(kind);
    },
    onCollectPickup: (pickup) => {
      state = collectPickupReward(state, pickup);
      void playSfx(pickup.reward?.dataSlate ? "discover" : "pickup");
      logOutput.innerHTML = state.log.map((entry) => `<p>${entry}</p>`).join("");
      schedulePersist();
    },
    onLog: (line) => {
      state.log = [line, ...state.log].slice(0, LOG_LIMIT);
      logOutput.innerHTML = state.log.map((entry) => `<p>${entry}</p>`).join("");
    },
    onDiscover: ({ type, id, logLine }) => {
      const bucket = type === "map" ? "maps" : "zones";
      if (!state.discoveries[bucket].includes(id)) {
        state.discoveries = {
          ...state.discoveries,
          [bucket]: [...state.discoveries[bucket], id]
        };
        void playSfx("discover");
        if (logLine) {
          state.log = [logLine, ...state.log].slice(0, LOG_LIMIT);
          logOutput.innerHTML = state.log.map((entry) => `<p>${entry}</p>`).join("");
        }
        schedulePersist();
      }
    }
  });

  mount.append(overworldView.element);
}

function mountVoidrexIfNeeded() {
  clearVoidrexView();
  const mount = stage.querySelector("#voidrexMount");
  if (!mount) {
    return;
  }
  voidrexView = createVoidrexPanel({ battle: state.battle });
  mount.append(voidrexView.element);
  voidrexView.update?.(state.battle);
}

function bindEvents() {
  const skipStartupButton = stage.querySelector("#skipStartupButton");
  if (skipStartupButton) {
    skipStartupButton.addEventListener("click", () => {
      clearStartupTimer();
      appView = "title";
      render();
    });
  }

  stage.querySelectorAll("[data-title-action]").forEach((button) => {
    button.addEventListener("click", async () => {
      const action = button.dataset.titleAction;
      if (action === "continue") {
        if (!state.onboarding?.introComplete) {
          appView = "intro";
          render();
          return;
        }
        await enterGameplay(state);
        return;
      }

      if (action === "new") {
        if (hasStoredCampaign && !window.confirm("Start a new journey and overwrite the current stored route?")) {
          return;
        }
        clearVoidrexView();
        await saveApi().resetSave();
        localStorage.removeItem(SAVE_KEY);
        localStorage.removeItem(LEGACY_SAVE_KEY);
        state = createInitialState();
        state.log = ["New journey initialized from the title screen.", ...state.log].slice(0, LOG_LIMIT);
        state.lastOutcome = "Fresh deployment. M is waiting in Millhaven to explain the chain.";
        hasStoredCampaign = true;
        await persist();
        appView = "intro";
        render();
      }
    });
  });

  stage.querySelectorAll("[data-intro-nav]").forEach((button) => {
    button.addEventListener("click", () => {
      const step = state.onboarding?.briefingStep ?? 0;
      state = setOnboardingBriefingStep(state, button.dataset.introNav === "next" ? step + 1 : step - 1);
      void playSfx("menu");
      render();
    });
  });

  stage.querySelectorAll("[data-intro-starter]").forEach((button) => {
    button.addEventListener("click", async () => {
      state = chooseStarter(state, button.dataset.introStarter);
      void playSfx("discover");
      await persist();
      render();
    });
  });

  stage.querySelectorAll("[data-intro-action]").forEach((button) => {
    button.addEventListener("click", async () => {
      const action = button.dataset.introAction;
      if (action === "title") {
        appView = "title";
        render();
        return;
      }
      if (action === "start-drill") {
        state = startTutorialBattle(state);
        await enterGameplay(state, { persistState: true });
        return;
      }
      if (action === "enter-field") {
        state = finishOnboarding(state);
        await enterGameplay(state, { persistState: true });
      }
    });
  });

  stage.querySelectorAll("[data-title-utility]").forEach((button) => {
    button.addEventListener("click", async () => {
      const action = button.dataset.titleUtility;
      if (action === "mute") {
        musicToggleButton.click();
        render();
        return;
      }
      if (action === "erase") {
        await handleResetAction();
      }
    });
  });

  stage.querySelectorAll("[data-field-action]").forEach((button) => {
    button.addEventListener("click", async (e) => {
      e.stopPropagation();
      const action = button.dataset.fieldAction;
      if (action === "closeMap") {
        mapOpen = false;
        void playSfx("menu");
        render();
        return;
      }
      if (action === "cheatMaxOut") {
        state.completedChapters = ["pamela", "johnson", "pike", "koga", "erick", "blue", "giovanni", "rain", "lance"];
        state.progressIndex = 9;
        state.inventory.routeScrip = 999;
        state.inventory.auraVials = 99;
        state.inventory.tetherCores = 99;
        state.inventory.basicPanels = 99;
        state.inventory.veteranPanels = 99;
        state.inventory.executivePanels = 99;
        state.inventory.masterPanels = 99;
        state.inventory.staticVials = 99;
        state.inventory.chloroVials = 99;
        state.inventory.flameVials = 99;
        state.inventory.dataSlates = [
          { id: "slate1", title: "Site Delta", text: "..." },
          { id: "slate2", title: "Fracture Note", text: "..." },
          { id: "slate3", title: "Caldren Shift", text: "..." },
          { id: "slate4", title: "Tether Anomaly", text: "..." },
          { id: "slate5", title: "Resonance Burn", text: "..." },
          { id: "slate6", title: "Witness Dossier", text: "..." }
        ];
        
        // Grant Mirium
        const miriumEntry = {
          id: "mew",
          name: "Mirium",
          level: 70,
          types: ["Psychic", "Dragon"], // Canonical types get injected by Bridge
          stats: { maxHp: 300, attack: 150, defense: 150, spAttack: 150, spDefense: 150, speed: 150 },
          moves: ["fractureTruth", "witnessRecord", "psychic", "recover"]
        };
        const activeCount = Object.keys(state.storyRoster).length;
        if (activeCount < 6) {
          state.storyRoster[`slot_${Date.now()}`] = { ...miriumEntry, currentHp: miriumEntry.stats.maxHp, maxHp: miriumEntry.stats.maxHp };
        }
        
        Object.values(state.storyRoster).forEach(f => {
           f.level = 75;
           f.maxHp = 300;
           f.currentHp = 300;
           f.stats.attack = 200;
           f.stats.spAttack = 200;
           f.stats.speed = 200;
           f.stats.defense = 200;
           f.stats.spDefense = 200;
        });

        alert("Dev Cheat Activated: All badges granted. Roster maxed. Slates gathered. Mirium added. Go face Voidrex in Cresthaven Ruins.");
        render();
        return;
      }
      if (typeof handleFieldAction === "function" && action !== "closeMap") {
         await handleFieldAction(action);
      }
    });
  });

  stage.querySelectorAll("[data-start-chapter]").forEach((button) => {
    button.addEventListener("click", async () => {
      if (!state.onboarding?.introComplete) {
        appView = "intro";
        render();
        return;
      }
      state = startChapter(state, button.dataset.startChapter);
      await persist();
      render();
    });
  });

  stage.querySelectorAll("[data-move]").forEach((button) => {
    button.addEventListener("click", async () => {
      state = executeTurn(state, button.dataset.move);
      await persist();
      render();
      queueContextualTutorialTips(state);
    });
  });

  stage.querySelectorAll("[data-switch]").forEach((button) => {
    button.addEventListener("click", async () => {
      state = switchActive(state, Number(button.dataset.switch));
      await persist();
      render();
      queueContextualTutorialTips(state);
    });
  });

  stage.querySelectorAll("[data-battle-action]").forEach((button) => {
    button.addEventListener("click", async () => {
      const action = button.dataset.battleAction;
      if (action === "manifest") {
        state = openManifest(state, "battle");
        void playSfx("menu");
        render();
      } else if (action === "flee") {
        state = attemptFlee(state);
        await persist();
        render();
        queueContextualTutorialTips(state);
      }
    });
  });

  stage.querySelectorAll("[data-throw-panel]").forEach((button) => {
    button.addEventListener("click", async () => {
      state = deploySecurityPanel(state, button.dataset.throwPanel);
      await persist();
      render();
      queueContextualTutorialTips(state);
    });
  });

  stage.querySelectorAll("[data-menu-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.menuAction;
      if (action === "close") {
        state = closeManifest(state);
        void playSfx("menu");
        render();
        return;
      }
      if (action === "title") {
        state = closeManifest(state);
        handleReturnToTitle();
      }
    });
  });

  stage.querySelectorAll("[data-menu-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      state = setManifestTab(state, button.dataset.menuTab);
      void playSfx("menu");
      render();
    });
  });

  stage.querySelectorAll("[data-select-slate]").forEach((button) => {
    button.addEventListener("click", () => {
      state = selectSlate(state, button.dataset.selectSlate);
      void playSfx("menu");
      render();
    });
  });

  stage.querySelectorAll("[data-close-slate]").forEach((button) => {
    button.addEventListener("click", () => {
      state = clearSelectedSlate(state);
      void playSfx("menu");
      render();
    });
  });

  stage.querySelectorAll("[data-use-aura]").forEach((button) => {
    button.addEventListener("click", async () => {
      state = useAuraVial(state, button.dataset.useAura);
      if (state.lastOutcome.startsWith("Aura Vial restores")) {
        void playSfx("heal");
      }
      await persist();
      render();
      queueContextualTutorialTips(state);
    });
  });

  stage.querySelectorAll("[data-use-core]").forEach((button) => {
    button.addEventListener("click", async () => {
      state = useTetherCore(state, button.dataset.useCore);
      if (state.lastOutcome.startsWith("Tether Core rethreads")) {
        void playSfx("heal");
      }
      await persist();
      render();
      queueContextualTutorialTips(state);
    });
  });

  stage.querySelectorAll("[data-use-static]").forEach((button) => {
    button.addEventListener("click", async () => {
      state = useStaticVial(state, button.dataset.useStatic);
      if (state.lastOutcome.startsWith("Static Vial raises")) {
        void playSfx("heal");
      }
      await persist();
      render();
      queueContextualTutorialTips(state);
    });
  });

  stage.querySelectorAll("[data-use-chloro]").forEach((button) => {
    button.addEventListener("click", async () => {
      state = useChloroVial(state, button.dataset.useChloro);
      if (state.lastOutcome.startsWith("Chloro Vial sharpens")) {
        void playSfx("heal");
      }
      await persist();
      render();
      queueContextualTutorialTips(state);
    });
  });

  stage.querySelectorAll("[data-use-flame]").forEach((button) => {
    button.addEventListener("click", async () => {
      state = useFlameVial(state, button.dataset.useFlame);
      if (state.lastOutcome.startsWith("Flame Vial reinforces")) {
        void playSfx("heal");
      }
      await persist();
      render();
      queueContextualTutorialTips(state);
    });
  });

  stage.querySelectorAll("[data-shop-action]").forEach((button) => {
    button.addEventListener("click", async () => {
      const action = button.dataset.shopAction;
      if (action === "close") {
        state = closeShop(state);
        void playSfx("menu");
        await persist();
        render();
      }
    });
  });

  stage.querySelectorAll("[data-buy-item]").forEach((button) => {
    button.addEventListener("click", async () => {
      state = buyShopItem(state, state.activeShopId, button.dataset.buyItem);
      if (state.lastOutcome.includes("purchased")) {
        void playSfx("pickup");
      } else {
        void playSfx("menu");
      }
      await persist();
      render();
    });
  });

  const retryButton = stage.querySelector("#retryChapterButton");
  if (retryButton) {
    retryButton.addEventListener("click", async () => {
      state = retryCurrentBattle(state);
      await persist();
      render();
    });
  }

  const returnHubButton = stage.querySelector("#returnHubButton") ?? rail.querySelector("#returnHubButton");
  if (returnHubButton) {
    returnHubButton.addEventListener("click", async () => {
      if (state.battle?.tutorial) {
        if (state.battle.state === "won") {
          state = finishOnboarding(state);
          await enterGameplay(state, { persistState: true });
          return;
        }
        state = returnToIntro(state);
        await persist();
        appView = "intro";
        render();
        return;
      }
      if (shouldReloadOnDefeat(state)) {
        const checkpointLabel = checkpointLocationLabel(state);
        state = restoreLastCheckpoint(state, {
          outcome: `All usable Vestigen collapsed. Rain stabilizes back at ${checkpointLabel}.`,
          logLine: `Field recovery engaged. Returned to ${checkpointLabel}.`
        });
        await persist();
        render();
        queueContextualTutorialTips(state);
        return;
      }
      state = returnToOverworld(state);
      await persist();
      render();
      queueContextualTutorialTips(state);
    });
  }

  const replayCreditsButton = rail.querySelector("#replayCreditsButton");
  if (replayCreditsButton) {
    replayCreditsButton.addEventListener("click", async () => {
      state = { ...state, creditsRoll: state.creditsRoll + 1 };
      await persist();
      render();
    });
  }

  const replayVoidrexButton = rail.querySelector("#replayVoidrexButton");
  if (replayVoidrexButton) {
    replayVoidrexButton.addEventListener("click", async () => {
      state = startChapter({ ...state, mode: "overworld" }, "voidrex");
      await persist();
      render();
    });
  }

  const useReviveButton = stage.querySelector("#useReviveButton") ?? rail.querySelector("#useReviveButton");
  if (useReviveButton) {
    useReviveButton.addEventListener("click", async () => {
      state = reviveNextRosterEntry(state);
      await persist();
      render();
    });
  }
}

function render() {
  clearOverworldView();
  clearVoidrexView();
  const mode = viewMode();
  document.body.dataset.mode = mode;

  if (mode === "startup") {
    renderStartup();
  } else if (mode === "title") {
    renderTitle();
  } else if (mode === "intro") {
    renderIntro();
  } else if (state.mode === "menu") {
    renderMenu();
  } else if (state.mode === "shop") {
    renderShop();
  } else if (state.mode === "battle" && state.battle) {
    renderBattle();
  } else if (state.mode === "credits" && state.battle) {
    renderCredits();
  } else {
    renderOverworld();
  }

  logOutput.innerHTML = state.log.map((line) => `<p>${line}</p>`).join("");
  if (appView === "game" && state.mode === "overworld") {
    mountOverworldIfNeeded();
  } else {
    clearOverworldView();
  }
  if (appView === "game" && state.mode === "battle" && state.battle) {
    mountVoidrexIfNeeded();
  } else {
    clearVoidrexView();
  }
  bindEvents();
  scheduleDefeatRecoveryIfNeeded();
  updateAudioUi();
  void syncSoundtrack();
}

function saveApi() {
  return window.leafboundApi ?? {
    loadSave: async () => ({ save: null, path: "localStorage fallback" }),
    saveGame: async (payload) => {
      localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
      return { ok: true, path: "localStorage fallback" };
    },
    resetSave: async () => {
      localStorage.removeItem(SAVE_KEY);
      localStorage.removeItem(LEGACY_SAVE_KEY);
      return { ok: true };
    },
    getSavePath: async () => ({ path: "localStorage fallback" })
  };
}

async function persist() {
  if (persistTimer) {
    window.clearTimeout(persistTimer);
    persistTimer = 0;
  }
  if (state.mode === "overworld" && overworldView) {
    state.world = overworldView.getSnapshot();
  }
  if (canRefreshCheckpoint(state) || !state.checkpointState) {
    state.checkpointState = buildCheckpointState(state);
  } else {
    state.checkpointState = normalizeCheckpointState(state.checkpointState) ?? buildCheckpointState(state);
  }
  const payload = stripStateForSave(state);
  payload.checkpointState = normalizeCheckpointState(state.checkpointState) ?? buildCheckpointState(state);
  localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
  localStorage.removeItem(LEGACY_SAVE_KEY);
  await saveApi().saveGame(payload);
}

async function loadState({ renderAfter = true } = {}) {
  const api = saveApi();
  const payload = await api.loadSave();
  savePathEl.textContent = payload.path;

  let localFallback = null;
  try {
    localFallback = JSON.parse(localStorage.getItem(SAVE_KEY) ?? localStorage.getItem(LEGACY_SAVE_KEY) ?? "null");
  } catch {
    localFallback = null;
  }

  hasStoredCampaign = Boolean(payload.save ?? localFallback);
  state = normalizeState(payload.save ?? localFallback);
  if (shouldReloadOnDefeat(state)) {
    state = restoreLastCheckpoint(state);
  }
  if (state.mode !== "overworld") {
    state = returnToOverworld(state);
    state.lastOutcome = "Returned to live overworld exploration.";
    state.log = ["Loaded directly into the field view.", ...state.log].slice(0, LOG_LIMIT);
  }
  if (renderAfter) {
    render();
  }
  return state;
}

saveButton.addEventListener("click", handleSaveAction);

loadButton.addEventListener("click", handleReloadAction);

resetButton.addEventListener("click", handleResetAction);

bindAudioControls();
updateAudioUi();
window.addEventListener("keydown", handleMenuKeydown);

async function initializeApp() {
  await loadState({ renderAfter: false });
  startStartupSequence();
}

void initializeApp();
