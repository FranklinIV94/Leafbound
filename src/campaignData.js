import { decorateFighterBlueprint } from "./vestigenBridge.js";

const fighter = (id, name, level, types, stats, moves) => ({
  ...decorateFighterBlueprint({
    id,
    name,
    level,
    types,
    stats,
    moves
  })
});

export const chapters = [
  {
    id: "pamela",
    title: "Badge 1 - Pamela",
    region: "Vayne Cross",
    summary: "Pamela watches the north floodline at Vayne Cross. Her trial is the first clean route out of Ironholt and into the migration anomalies.",
    note: "Pamela keeps filing marine anomaly reports. Nobody official answers.",
    playerTeam: [
      fighter("thornback", "Thornback", 14, ["Grass", "Poison"], { maxHp: 92, attack: 60, defense: 60, spAttack: 78, spDefense: 78, speed: 54 }, ["barbedSlam", "tackle", "growl", "vineWhip"]),
      fighter("gridwraith", "Gridwraith", 13, ["Electric"], { maxHp: 78, attack: 58, defense: 42, spAttack: 54, spDefense: 54, speed: 94 }, ["gridPulse", "discharge", "thunderShock", "quickAttack"]),
      fighter("corrodent", "Corrodent", 14, ["Poison"], { maxHp: 104, attack: 72, defense: 70, spAttack: 58, spDefense: 58, speed: 60 }, ["acidSeep", "toxicLace", "scratch", "bite"])
    ],
    enemyTeam: [
      fighter("pressurling", "Pressurling", 11, ["Water"], { maxHp: 70, attack: 50, defense: 42, spAttack: 46, spDefense: 46, speed: 80 }, ["tidalCrush", "depthCharge", "bubble", "hypnosis"]),
      fighter("pressurling", "Pressurling", 14, ["Water"], { maxHp: 102, attack: 66, defense: 82, spAttack: 70, spDefense: 82, speed: 60 }, ["tidalCrush", "depthCharge", "waterGun", "bite"])
    ],
    outcome: "First badge secured. Pamela flags the north floodline as one of the first places Aldenmere started behaving incorrectly."
  },
  {
    id: "johnson",
    title: "Badge 2 - Johnson",
    region: "Saltreach",
    summary: "Saltreach runs on cranes, manifests, and quiet tolls. Johnson's battle is where Caldren cargo records start sounding dangerous.",
    note: "The line RES-CAPSULE-1 (PARTIAL) turns up in a manifest from two years earlier.",
    playerTeam: [
      fighter("thornback", "Thornback", 21, ["Grass", "Poison"], { maxHp: 132, attack: 78, defense: 80, spAttack: 98, spDefense: 98, speed: 72 }, ["barbedSlam", "razorLeaf", "growl", "vineWhip"]),
      fighter("gridwraith", "Gridwraith", 21, ["Electric"], { maxHp: 112, attack: 72, defense: 52, spAttack: 68, spDefense: 68, speed: 118 }, ["gridPulse", "discharge", "thunderShock", "quickAttack"]),
      fighter("pressurling", "Pressurling", 20, ["Water"], { maxHp: 140, attack: 78, defense: 98, spAttack: 82, spDefense: 98, speed: 72 }, ["tidalCrush", "depthCharge", "waterGun", "bite"])
    ],
    enemyTeam: [
      fighter("gridwraith", "Gridwraith", 18, ["Electric"], { maxHp: 100, attack: 66, defense: 48, spAttack: 62, spDefense: 62, speed: 108 }, ["gridPulse", "discharge", "thunderShock", "quickAttack"]),
      fighter("gridwraith", "Gridwraith", 21, ["Electric"], { maxHp: 138, attack: 110, defense: 74, spAttack: 110, spDefense: 96, speed: 134 }, ["gridPulse", "discharge", "thunderbolt", "bodySlam"])
    ],
    outcome: "Second badge secured. The cargo trail points back toward Ironholt."
  },
  {
    id: "pike",
    title: "Badge 3 - Pike",
    region: "Dunwall Cliffs",
    summary: "The western climb stays sealed in stages, so Pike turns the road itself into an attrition wall.",
    note: "Pike still talks about the old wardens like they only just disappeared.",
    playerTeam: [
      fighter("pressurling", "Pressurling", 27, ["Water"], { maxHp: 170, attack: 92, defense: 118, spAttack: 96, spDefense: 118, speed: 86 }, ["tidalCrush", "depthCharge", "waterGun", "bite"]),
      fighter("thornback", "Thornback", 27, ["Grass", "Poison"], { maxHp: 158, attack: 92, defense: 94, spAttack: 118, spDefense: 118, speed: 86 }, ["barbedSlam", "razorLeaf", "growl", "vineWhip"]),
      fighter("bleachsnout", "Bleachsnout", 28, ["Fighting"], { maxHp: 162, attack: 136, defense: 82, spAttack: 74, spDefense: 82, speed: 126 }, ["frenzyBite", "venomRake", "karateChop", "screech"])
    ],
    enemyTeam: [
      fighter("lockjaw", "Lockjaw", 23, ["Rock", "Ground"], { maxHp: 108, attack: 58, defense: 186, spAttack: 34, spDefense: 50, speed: 82 }, ["lockdown", "entrenched", "rockTomb", "bodySlam"]),
      fighter("riftshard", "Riftshard", 25, ["Ground"], { maxHp: 154, attack: 118, defense: 126, spAttack: 54, spDefense: 64, speed: 78 }, ["temporalEdge", "slash", "sandAttack", "bodySlam"]),
      fighter("lockjaw", "Lockjaw", 28, ["Rock", "Ground"], { maxHp: 172, attack: 144, defense: 156, spAttack: 66, spDefense: 76, speed: 58 }, ["lockdown", "entrenched", "earthquake", "rollout"])
    ],
    outcome: "Third badge secured. The old cliff route opens toward Graymere."
  },
  {
    id: "koga",
    title: "Badge 4 - Marrow",
    region: "Graymere",
    summary: "Ironholt locks down and reroutes everything. Graymere is where the first dossier page confirms the vanished witness was inside Caldren's work.",
    note: "Marrow cannot tell you whether the witness was there willingly. He can only hand over the redacted page.",
    playerTeam: [
      fighter("cinderling", "Cinderling", 40, ["Fire"], { maxHp: 186, attack: 110, defense: 84, spAttack: 126, spDefense: 92, speed: 120 }, ["cinderScreen", "flameChip", "flamethrower", "slash"]),
      fighter("pressurling", "Pressurling", 39, ["Water"], { maxHp: 206, attack: 110, defense: 138, spAttack: 110, spDefense: 138, speed: 100 }, ["tidalCrush", "depthCharge", "waterGun", "bite"]),
      fighter("gridwraith", "Gridwraith", 40, ["Electric"], { maxHp: 194, attack: 130, defense: 86, spAttack: 132, spDefense: 110, speed: 156 }, ["gridPulse", "discharge", "thunderbolt", "bodySlam"])
    ],
    enemyTeam: [
      fighter("ashveil", "Ashveil", 35, ["Poison"], { maxHp: 146, attack: 84, defense: 126, spAttack: 88, spDefense: 66, speed: 48 }, ["nightfall", "smokescreen", "smog", "tackle"]),
      fighter("corrodent", "Corrodent", 37, ["Poison"], { maxHp: 192, attack: 106, defense: 78, spAttack: 68, spDefense: 78, speed: 46 }, ["acidSeep", "toxicLace", "sludge", "tackle"]),
      fighter("corrodent", "Corrodent", 39, ["Poison"], { maxHp: 232, attack: 142, defense: 108, spAttack: 94, spDefense: 132, speed: 76 }, ["acidSeep", "toxicLace", "sludge", "screech"]),
      fighter("ashveil", "Ashveil", 41, ["Poison"], { maxHp: 184, attack: 118, defense: 152, spAttack: 122, spDefense: 98, speed: 88 }, ["nightfall", "smokescreen", "sludge", "explosion"])
    ],
    outcome: "Fourth badge secured. Tide passage now pivots the route toward Dunwall or Embermoor."
  },
  {
    id: "erick",
    title: "Badge 5 - Erick",
    region: "Dunwall",
    summary: "Dunwall is Syndicate money, Erick's compromise, and the clearest proof that Aldenmere's institutions have been hollowed out from the inside.",
    note: "Erick does not confess. He hands over three years of anomaly data and says someone should know.",
    playerTeam: [
      fighter("cinderling", "Cinderling", 44, ["Fire", "Flying"], { maxHp: 208, attack: 122, defense: 110, spAttack: 156, spDefense: 122, speed: 144 }, ["cinderScreen", "flameChip", "fireBlast", "fly"]),
      fighter("coldreign", "Coldreign", 43, ["Water", "Ice"], { maxHp: 258, attack: 108, defense: 104, spAttack: 108, spDefense: 120, speed: 86 }, ["hoarfrost", "cryoShell", "iceBeam", "surf"]),
      fighter("gridwraith", "Gridwraith", 44, ["Electric"], { maxHp: 206, attack: 138, defense: 92, spAttack: 140, spDefense: 118, speed: 164 }, ["gridPulse", "discharge", "thunderbolt", "bodySlam"])
    ],
    enemyTeam: [
      fighter("thornback", "Thornback", 37, ["Grass", "Poison"], { maxHp: 178, attack: 88, defense: 94, spAttack: 118, spDefense: 108, speed: 62 }, ["barbedSlam", "absorb", "sweetScent", "acid"]),
      fighter("corrodent", "Corrodent", 39, ["Grass", "Poison"], { maxHp: 182, attack: 126, defense: 74, spAttack: 118, spDefense: 66, speed: 80 }, ["acidSeep", "toxicLace", "wrap", "sleepPowder"]),
      fighter("creepline", "Creepline", 40, ["Bug", "Grass"], { maxHp: 186, attack: 138, defense: 122, spAttack: 86, spDefense: 122, speed: 60 }, ["tunnel", "clog", "slash", "spore"]),
      fighter("creepline", "Creepline", 41, ["Grass"], { maxHp: 190, attack: 82, defense: 152, spAttack: 138, spDefense: 74, speed: 82 }, ["tunnel", "clog", "constrict", "absorb"]),
      fighter("auralith", "Auralith", 42, ["Grass", "Psychic"], { maxHp: 242, attack: 118, defense: 108, spAttack: 154, spDefense: 98, speed: 78 }, ["memoryBleed", "solarBeam", "psychic", "hypnosis"]),
      fighter("thornback", "Thornback", 44, ["Grass", "Poison"], { maxHp: 218, attack: 118, defense: 120, spAttack: 142, spDefense: 142, speed: 116 }, ["barbedSlam", "razorLeaf", "leechSeed", "solarBeam"])
    ],
    outcome: "Fifth badge secured. Dunwall's anomaly ledgers point straight at the resort operation."
  },
  {
    id: "blue",
    title: "Badge 6 - Kova",
    region: "Embermoor Island",
    summary: "Kova runs the resort trial like an intervention: mixed coverage, polished cruelty, and no patience for Warden Oleander's silence.",
    note: "He wants the truth controlled. He just refuses to say that plainly.",
    playerTeam: [
      fighter("corrodent", "Corrodent", 48, ["Poison", "Ground"], { maxHp: 248, attack: 142, defense: 134, spAttack: 116, spDefense: 128, speed: 106 }, ["acidSeep", "toxicLace", "bodySlam", "earthquake"]),
      fighter("coldreign", "Coldreign", 49, ["Water", "Ice"], { maxHp: 284, attack: 118, defense: 114, spAttack: 118, spDefense: 130, speed: 92 }, ["hoarfrost", "cryoShell", "iceBeam", "surf"]),
      fighter("gridwraith", "Gridwraith", 48, ["Electric"], { maxHp: 222, attack: 148, defense: 100, spAttack: 150, spDefense: 126, speed: 174 }, ["gridPulse", "discharge", "thunderbolt", "bodySlam"])
    ],
    enemyTeam: [
      fighter("pressurling", "Pressurling", 45, ["Water", "Flying"], { maxHp: 234, attack: 156, defense: 110, spAttack: 84, spDefense: 122, speed: 112 }, ["tidalCrush", "depthCharge", "bite", "hydroPump"]),
      fighter("auralith", "Auralith", 46, ["Psychic"], { maxHp: 166, attack: 72, defense: 66, spAttack: 174, spDefense: 134, speed: 162 }, ["memoryBleed", "psychic", "barrier", "recover"]),
      fighter("lockjaw", "Lockjaw", 47, ["Ground", "Rock"], { maxHp: 260, attack: 168, defense: 156, spAttack: 62, spDefense: 62, speed: 58 }, ["lockdown", "entrenched", "hornDrill", "earthquake"]),
      fighter("auralith", "Auralith", 48, ["Grass", "Psychic"], { maxHp: 256, attack: 124, defense: 114, spAttack: 162, spDefense: 104, speed: 82 }, ["memoryBleed", "solarBeam", "psychic", "hypnosis"]),
      fighter("cinderling", "Cinderling", 49, ["Fire"], { maxHp: 240, attack: 154, defense: 116, spAttack: 146, spDefense: 116, speed: 140 }, ["cinderScreen", "flameChip", "flamethrower", "bite"]),
      fighter("cinderling", "Cinderling", 50, ["Fire", "Flying"], { maxHp: 230, attack: 132, defense: 118, spAttack: 166, spDefense: 130, speed: 152 }, ["cinderScreen", "flameChip", "fireBlast", "fly"])
    ],
    outcome: "Sixth badge secured. Kova finally names the buried sub-basement and the money under it."
  },
  {
    id: "giovanni",
    title: "Badge 7 - Director Vale",
    region: "Saltreach",
    summary: "Director Vale already knows the Syndicate failed to bury the trail. Saltreach is just the room where he says it out loud and walks away from Aldenmere.",
    note: "The keycard and the last clean route into Caldren both come out of this fight.",
    playerTeam: [
      fighter("corrodent", "Corrodent", 56, ["Poison", "Ground"], { maxHp: 280, attack: 160, defense: 148, spAttack: 132, spDefense: 142, speed: 120 }, ["acidSeep", "toxicLace", "bodySlam", "earthquake"]),
      fighter("cinderling", "Cinderling", 56, ["Fire", "Flying"], { maxHp: 252, attack: 144, defense: 126, spAttack: 182, spDefense: 138, speed: 166 }, ["cinderScreen", "flameChip", "fireBlast", "fly"]),
      fighter("coldreign", "Coldreign", 55, ["Water", "Ice"], { maxHp: 306, attack: 126, defense: 122, spAttack: 128, spDefense: 140, speed: 98 }, ["hoarfrost", "cryoShell", "iceBeam", "surf"])
    ],
    enemyTeam: [
      fighter("bleachsnout", "Bleachsnout", 52, ["Normal"], { maxHp: 278, attack: 142, defense: 118, spAttack: 76, spDefense: 118, speed: 126 }, ["frenzyBite", "venomRake", "bite", "stomp"]),
      fighter("corrodent", "Corrodent", 54, ["Poison", "Ground"], { maxHp: 272, attack: 156, defense: 146, spAttack: 128, spDefense: 138, speed: 116 }, ["acidSeep", "toxicLace", "bodySlam", "earthquake"]),
      fighter("corrodent", "Corrodent", 56, ["Poison", "Ground"], { maxHp: 264, attack: 164, defense: 128, spAttack: 136, spDefense: 126, speed: 128 }, ["acidSeep", "toxicLace", "earthquake", "hornDrill"]),
      fighter("bleachsnout", "Bleachsnout", 57, ["Normal"], { maxHp: 222, attack: 116, defense: 98, spAttack: 108, spDefense: 108, speed: 162 }, ["frenzyBite", "venomRake", "slash", "payDay"])
    ],
    outcome: "Seventh badge secured. Director Vale leaves the mainland to rot; you leave with the last direct line into Caldren."
  },
  {
    id: "rain",
    title: "Badge 8 - Rain",
    region: "Ironholt",
    summary: "Rain is the hardest leader fight in the route and the one badge trial that already feels like the epilogue is looking over its shoulder.",
    note: "Cindergrasp waits at the back of the team and changes the whole tone of the room.",
    playerTeam: [
      fighter("corrodent", "Corrodent", 64, ["Poison", "Ground"], { maxHp: 310, attack: 176, defense: 162, spAttack: 144, spDefense: 154, speed: 132 }, ["acidSeep", "toxicLace", "bodySlam", "earthquake"]),
      fighter("pressurling", "Pressurling", 65, ["Dragon", "Flying"], { maxHp: 320, attack: 186, defense: 148, spAttack: 148, spDefense: 148, speed: 130 }, ["tidalCrush", "depthCharge", "outrage", "hyperBeam"]),
      fighter("coldreign", "Coldreign", 63, ["Water", "Ice"], { maxHp: 334, attack: 134, defense: 130, spAttack: 136, spDefense: 150, speed: 104 }, ["hoarfrost", "cryoShell", "iceBeam", "surf"])
    ],
    enemyTeam: [
      fighter("nullform", "Nullform", 63, ["Ghost", "Poison"], { maxHp: 196, attack: 96, defense: 92, spAttack: 176, spDefense: 112, speed: 154 }, ["signalVoid", "erasureField", "nightShade", "confuseRay"]),
      fighter("auralith", "Auralith", 64, ["Psychic"], { maxHp: 190, attack: 84, defense: 78, spAttack: 194, spDefense: 154, speed: 180 }, ["memoryBleed", "psychic", "barrier", "recover"]),
      fighter("pressurling", "Pressurling", 65, ["Dragon"], { maxHp: 220, attack: 134, defense: 108, spAttack: 94, spDefense: 94, speed: 94 }, ["tidalCrush", "depthCharge", "dragonRage", "wrap"]),
      fighter("pressurling", "Pressurling", 66, ["Dragon", "Flying"], { maxHp: 324, attack: 188, defense: 150, spAttack: 150, spDefense: 150, speed: 132 }, ["tidalCrush", "depthCharge", "outrage", "hyperBeam"]),
      fighter("mirium", "Mirium", 68, ["Psychic"], { maxHp: 282, attack: 146, defense: 146, spAttack: 146, spDefense: 146, speed: 146 }, ["fractureTruth", "witnessRecord", "psychic", "recover"])
    ],
    outcome: "Eighth badge secured. Cresthaven and the two-years-later fracture are the only things left."
  },
  {
    id: "lance",
    title: "Champion - Harlan",
    region: "Cresthaven",
    summary: "Cresthaven is cold and institutional. Harlan knows exactly how much has been buried and how little time is left before it stops staying buried.",
    note: "He does not say it was always going to be you as comfort. He says it as fact.",
    playerTeam: [
      fighter("corrodent", "Corrodent", 67, ["Poison", "Ground"], { maxHp: 322, attack: 182, defense: 168, spAttack: 148, spDefense: 158, speed: 136 }, ["acidSeep", "toxicLace", "bodySlam", "earthquake"]),
      fighter("cinderling", "Cinderling", 68, ["Fire", "Flying"], { maxHp: 278, attack: 154, defense: 136, spAttack: 196, spDefense: 148, speed: 178 }, ["cinderScreen", "flameChip", "fireBlast", "fly"]),
      fighter("pressurling", "Pressurling", 68, ["Dragon", "Flying"], { maxHp: 332, attack: 192, defense: 154, spAttack: 154, spDefense: 154, speed: 136 }, ["tidalCrush", "depthCharge", "outrage", "hyperBeam"])
    ],
    enemyTeam: [
      fighter("pressurling", "Pressurling", 65, ["Water", "Flying"], { maxHp: 260, attack: 176, defense: 122, spAttack: 96, spDefense: 136, speed: 118 }, ["tidalCrush", "depthCharge", "bite", "hydroPump"]),
      fighter("riftshard", "Riftshard", 66, ["Rock", "Flying"], { maxHp: 230, attack: 158, defense: 112, spAttack: 96, spDefense: 108, speed: 174 }, ["temporalEdge", "fly", "bite", "hyperBeam"]),
      fighter("pressurling", "Pressurling", 67, ["Dragon"], { maxHp: 228, attack: 138, defense: 112, spAttack: 98, spDefense: 98, speed: 98 }, ["tidalCrush", "depthCharge", "dragonRage", "wrap"]),
      fighter("pressurling", "Pressurling", 67, ["Dragon"], { maxHp: 228, attack: 138, defense: 112, spAttack: 98, spDefense: 98, speed: 98 }, ["tidalCrush", "depthCharge", "dragonRage", "wrap"]),
      fighter("pressurling", "Pressurling", 68, ["Dragon", "Flying"], { maxHp: 336, attack: 194, defense: 156, spAttack: 156, spDefense: 156, speed: 138 }, ["tidalCrush", "depthCharge", "outrage", "hyperBeam"]),
      fighter("pressurling", "Pressurling", 70, ["Dragon", "Flying"], { maxHp: 346, attack: 200, defense: 160, spAttack: 160, spDefense: 160, speed: 142 }, ["tidalCrush", "depthCharge", "outrage", "hyperBeam"])
    ],
    outcome: "Champion cleared. Rain meets you at the crest and says it is time to go home. Two years later the ground opens anyway."
  },
  {
    id: "voidrex",
    title: "Two Years Later - Voidrex",
    region: "Millhaven Break",
    summary: "Pyretheon leaves the cave in silence. A witness says one word. Millhaven splits open in front of the old row houses.",
    note: "Everything normal in the renderer stops here. Voidrex is the only battle that stays bespoke.",
    playerTeam: [
      fighter("mirium", "Mirium", 70, ["Psychic"], { maxHp: 300, hp: 300, attack: 190, defense: 160, spAttack: 248, spDefense: 190, speed: 220 }, ["fractureTruth", "witnessRecord", "psychicCollapse", "barrier"]),
      fighter("pressurling", "Pressurling", 68, ["Dragon", "Flying"], { maxHp: 285, hp: 285, attack: 220, defense: 175, spAttack: 175, spDefense: 185, speed: 165 }, ["tidalCrush", "depthCharge", "outrage", "hyperBeam"]),
      fighter("coldreign", "Coldreign", 66, ["Water", "Ice"], { maxHp: 330, hp: 330, attack: 165, defense: 175, spAttack: 178, spDefense: 205, speed: 120 }, ["hoarfrost", "cryoShell", "iceBeam", "surf"])
    ],
    enemyTeam: [
      fighter("voidrex", "Voidrex", 85, ["Dragon", "Psychic"], { maxHp: 430, hp: 430, attack: 162, defense: 122, spAttack: 198, spDefense: 150, speed: 135 }, ["voidFracture", "psychicCollapse", "resonanceDrain", "ancientPressure"])
    ],
    outcome: "Voidrex recoils instead of collapsing. The witness returns with the fracture release and the whole story folds shut around that impossible return.",
    customEnemy: true
  }
];

export const grottoGuardians = {
  v1_guardian: {
    id: "v1_guardian",
    title: "Grotto Guardian",
    region: "Verdant Sanctum",
    summary: "A high-resonance Vestigen guarding an archived slate.",
    note: "Defeat it to sever the tether to the shrine.",
    playerTeam: [
      fighter("thornback", "Thornback", 15, ["Grass", "Poison"], { maxHp: 110, attack: 70, defense: 75, spAttack: 85, spDefense: 85, speed: 65 }, ["barbedSlam", "razorLeaf", "growl", "vineWhip"]),
      fighter("gridwraith", "Gridwraith", 16, ["Electric"], { maxHp: 95, attack: 65, defense: 50, spAttack: 60, spDefense: 60, speed: 110 }, ["gridPulse", "discharge", "thunderShock", "quickAttack"])
    ],
    enemyTeam: [
      fighter("tangela", "Ancient Thistle", 18, ["Grass"], { maxHp: 180, hp: 180, attack: 85, defense: 140, spAttack: 130, spDefense: 70, speed: 75 }, ["vineWhip", "stunSpore", "absorb", "constrict"])
    ],
    outcome: "The guardian's resonance drops. The tether to the shrine shatters.",
    reward: "TETHER_CORE_02"
  }
};

export const BOSS_QUOTES = [
  {
    "id": "pamela",
    "name": "PAMELA",
    "badge": "Badge 1 — Vayne Cross Clearance",
    "theme": "Wilful Ignorance",
    "preBattle": "I have filed thirty-one anomaly reports since the floodline started shifting. Thirty-one. Do you know how many responses I've received? Three, and they all said the same thing: 'Under review.' I stopped expecting answers. I just keep filing. Don't mistake that for weakness. The work is still the work, even when no one is listening.",
    "postWin": "...You're not here to file a report, are you. Take the clearance. And if you find whoever is supposed to be reading my reports — tell them the north floodline is at critical deviation.",
    "postLoss": "Filing a loss report. Standard procedure. Under review indefinitely."
  },
  {
    "id": "johnson",
    "name": "JOHNSON",
    "badge": "Badge 2 — Saltreach Port Authority",
    "theme": "Complicity in Logistics",
    "preBattle": "You want to talk about the manifests. They all want to talk about the manifests. Here's what I know: the cargo moves, the port stays funded, the workers stay employed. You want me to start asking what's in crate seven-seven? Fine. And when the Syndicate pulls the port contract and four hundred people lose their jobs, I'll make sure they know whose questions did it. Some compromises keep the lights on. I don't expect you to understand that yet.",
    "postWin": "The manifests for the last fourteen Ironholt shipments are in the secondary office. Unlocked. I stopped locking it three weeks ago. I don't know if that makes me better or worse.",
    "postLoss": "The port is open. The cargo moves. That's the job."
  },
  {
    "id": "pike",
    "name": "PIKE",
    "badge": "Badge 3 — Dunwall Cliffs Passage",
    "theme": "Clinging to the Past",
    "preBattle": "I trained under Warden Callesford. Did you know that name? No. Nobody does anymore. He held this cliff road for thirty years — counted every traveler, knew every family, filed every irregularity by hand. The Syndicate came in and called that 'inefficient.' So I kept doing it exactly the same way. They stopped paying me four years ago. I'm still here. Whatever you think that says about me, at least I know what I'm guarding and why.",
    "postWin": "Callesford used to say the road remembers who walked it. I don't know if that's true. I know the road past this point gets darker. Take care of yourself.",
    "postLoss": "The cliff road is held. As it has been. As it will be."
  },
  {
    "id": "marrow",
    "name": "MARROW",
    "badge": "Badge 4 — Graymere Security Clearance",
    "theme": "The Cover-Up Begins to Crack",
    "preBattle": "I'm going to be very clear with you because I think clarity is the one honest thing left in this region. I know what's in the dossier. I know what's been redacted and why. I am not the one who made those calls. But I am the one standing between you and the contents, and the people who made those calls are counting on me to stay standing. For reasons I am no longer entirely comfortable with. Defeat me if you can. I have not decided yet whether I want you to.",
    "postWin": "The redacted dossier is on the left desk. Unredacted copy is underneath it. The name in section four — the vanished witness — his name was Bryant. Find out what happened to him.",
    "postLoss": "The dossier remains sealed. This is the correct outcome. I am certain of this."
  },
  {
    "id": "erick",
    "name": "ERICK",
    "badge": "Badge 5 — Dunwall District Authority",
    "theme": "Institutional Rot",
    "preBattle": "I want you to understand something about how this works. I didn't build this system. I inherited it. The anomaly data, the suppression protocols, the Caldren arrangement — all of that predates me by four years. What I did was function within it. Professionally. Effectively. Because the alternative was to become a person who files thirty-one reports that nobody reads. Now you're going to beat me and use my records as evidence of something, and I'm going to let you, because at least then someone else is holding the weight of it.",
    "postWin": "Three years of anomaly data. All of it. Unfiltered. You'll find a line item in month nineteen marked 'subject relocation — Bryant, F.J.' I signed that order. I didn't know what it meant. I'm aware that's not an excuse.",
    "postLoss": "The district operates within acceptable parameters. This outcome is logged."
  },
  {
    "id": "kova",
    "name": "KOVA",
    "badge": "Badge 6 — Embermoor Research Permit",
    "theme": "Corporate Sanitization",
    "preBattle": "I appreciate directness, so I'll offer you some. The resort exists to fund the research. The research exists to contain the narrative. The guests pay for a beautiful view and the comfortable feeling that everything unusual has been studied, classified, and safely put away. And for most of them, that is genuinely enough. What's under Sub-Level B doesn't change their experience one way or another. You want to see it? Fine. Earn it. Because once you know what's down there, you will understand why I have spent two years making sure nobody else does.",
    "postWin": "Sub-Level B. The access panel is behind the eastern service corridor. What you find there is... it was alive once. I'm not certain it stopped.",
    "postLoss": "The resort remains operational. The data remains controlled. This is the correct outcome."
  },
  {
    "id": "vale",
    "name": "DIRECTOR VALE",
    "badge": "Badge 7 — Caldren Master Keycard",
    "theme": "Rats Fleeing the Ship",
    "preBattle": "I'm going to tell you something none of the others would. The Syndicate failed. Not because of you — you're the last chapter of a story that was already ending. We failed because we looked at something we could not control and decided the correct response was more control. More data. More suppression. More Bryant-shaped mistakes buried in more sub-basements. I've been running exit protocols for six weeks. My bags are packed. My clearance codes are archived. But I made myself wait for you. Because someone should be here when the last lock opens. It shouldn't be done quietly.",
    "postWin": "The Caldren master keycard. Everything inside belongs to whoever's left standing after it. I'm sorry it got this far. I know that's insufficient. I'm saying it anyway.",
    "postLoss": "...Then I suppose I wait a little longer. The bags can stay packed."
  },
  {
    "id": "rain_badge8",
    "name": "RAIN",
    "badge": "Badge 8 — Ironholt Core Access",
    "theme": "The Mirror Match / Proving Resolve",
    "preBattle": "I've read every file. Every redacted line, every erased name, every manifest that didn't match. I've been in the sub-basement. I've seen what Bryant saw — what was left of it. I know what's waiting at Millhaven. And I know what kind of person needs to be standing at that Break when it opens again. Not an angry one. Not a righteous one. Someone who has seen all of this and can still make a clear decision in the dark. So show me that. Because I'm not letting you past this door on faith alone.",
    "postWin": "Good. The core access is yours. Two years from now, the Break opens again. You'll know it when you feel the ground. Don't hesitate when it does.",
    "postLoss": "Come back when you're ready. I'll be here. I've been here."
  },
  {
    "id": "harlan_champion",
    "name": "HARLAN",
    "badge": "Champion — Cresthaven",
    "theme": "Inevitability",
    "preBattle": "I'm not going to tell you that you can win this. I'm not going to tell you that you can't. What I'm going to tell you is what I know for certain: the Fracture at Millhaven is not a wound. It's a door. It opened two years ago and we pushed it shut with willpower and good timing and sheer stubborn refusal to understand what we were looking at. In two years it opens again, wider, and something comes through. All of this — the badges, the trails, the Syndicate, Bryant, all of it — was to ensure that whoever stands at that door when it opens is not afraid of it. Are you afraid of it? Show me.",
    "postWin": "The snowline holds. Cresthaven has always been the last clear place before the end of the map. You're ready. Two years. Don't waste them.",
    "postLoss": "Come up the mountain again when the answer is no. It will be. I'm patient."
  }
];

export const WITNESS_DOSSIER = {
  "id": "bryant_franklin_j_iv",
  "name": "Franklin J. Bryant IV",
  "designation": "Independent Field Researcher — Class 2 Anomaly Certification",
  "status": "RELOCATED (internal) — see directive 7R-MORROW — current status UNKNOWN",
  "employer": "Contracted through Caldren Research Division, Year 3 Post-Incorporation",
  "biography": [
    "Bryant was contracted by Caldren's Research Division in the third year of Syndicate incorporation in Aldenmere.",
    "His original mandate was routine: baseline survey of geological irregularities in the Vayne Cross northern approach.",
    "He was selected because he was meticulous, inexpensive, and had no prior relationship with any Warden officer.",
    "He was not selected to find anything. He found things anyway."
  ],
  "whatHeSaw": [
    "In the Caldren sub-basement, Level 3 (unlisted in all public schematics), Bryant observed what his field notes describe as 'the third fissure — primary node.'",
    "Unlike the surface fissures at Sites A and B, the sub-basement node was not a crack in the earth.",
    "Bryant's description: 'It occupies space the way a held breath occupies a room. You don't see it until you exhale.'",
    "The fissure had been active for an estimated 14 months before Bryant's access.",
    "Syndicate engineers had surrounded it with measurement equipment, vibration dampeners, and a cage of monitoring sensors.",
    "None of the monitoring equipment was pointed outward, toward containment.",
    "All of it was pointed inward, toward study.",
    "Bryant's key observation, buried in Field Memo 031: 'They are not containing it. They are measuring it. There is a significant difference. I believe only one of us understands this.'",
    "He also documented what he called 'correspondence artifacts' — objects that had passed into the fissure and returned altered.",
    "Not destroyed. Not consumed. Returned, with subtle wrongness: same mass, different configuration. Same material, different temperature.",
    "He theorized that the fissure was not a void but a threshold — and that something on the other side was, at minimum, aware of the objects being passed through.",
    "His final documented observation before relocation: the fissure had begun to respond to acoustic stimulus.",
    "When spoken to, it would narrow slightly — 'the way a pupil contracts in light,' Bryant wrote.",
    "'The Syndicate engineers noticed this three months ago,' he added. 'They have not spoken near it since.'"
  ],
  "disappearance": [
    "Bryant's relocation was authorized under Directive 7R-MORROW, signed by Executive Erick.",
    "The directive classifies Bryant as a 'resource with elevated disclosure risk.'",
    "His field notes — Memos 001 through 031 — were classified and distributed across three secure archives.",
    "A redacted copy of Memo 031 was retained in the Graymere dossier (recovered by player at Badge 4).",
    "His colleague, a researcher named Reyes, was relocated separately and earlier.",
    "Her current status is not recorded in any recovered file.",
    "Bryant himself was transferred to a 'secondary observation post' listed only as 'Site Null.'",
    "Site Null does not appear on any Syndicate facility map.",
    "There is one further reference to Bryant in the Caldren records:",
    "A catering manifest from Month 22, Site Null, lists 'dietary provisions for 1 (one) long-term resident.'",
    "The manifest is dated four months after the Break.",
    "Bryant may still be there."
  ],
  "narrativeRole": [
    "Bryant is the moral center of the Syndicate's crime — not the largest victim, but the most specific one.",
    "He is the person who saw the thing clearly, said so clearly, and was removed for the clarity.",
    "He should never appear in-person during the main game.",
    "He exists only as text, as residue, as a voice getting quieter across six data slates.",
    "His possible survival — the catering manifest — is the one thread the player can pull after the Voidrex epilogue.",
    "Site Null is intended as post-game content, if the story continues.",
    "His full name — Franklin J. Bryant IV — is important. The IV is doing work.",
    "Three previous Bryants, presumably, who kept their heads down and did not find the fissures.",
    "He is the one who looked."
  ]
};


BOSS_QUOTES.forEach((quote) => {
  const chapter = chapters.find((c) => c.id === quote.id);
  if (chapter) {
    chapter.preBattleQuote = quote.preBattle;
    chapter.postWinQuote = quote.postWin;
    chapter.postLossQuote = quote.postLoss;
  }
});
