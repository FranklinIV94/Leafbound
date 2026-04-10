import { decorateFighterBlueprint } from "./vestigenBridge.js";

const fighter = (id, name, level, types, stats, moves) => ({
  ...decorateFighterBlueprint({ id, name, level, types, stats, moves })
});

export const TRAINER_REGISTRY = {
  op_brand: {
    display_name: "OPERATIVE BRAND",
    label: "Syndicate Operative",
    is_credential_holder: false,
    credential_number: null,
    quote_before: "Stand down. This sector is restricted under Directive 4.",
    quote_after: "Restriction... failing. Falling back.",
    team: [
      fighter("ashveil", "Ashveil", 18, ["Shroud"], { maxHp: 100, attack: 60, defense: 80, spAttack: 65, spDefense: 50, speed: 45 }, ["shadowLash", "shroudPulse"]),
      fighter("cinderling", "Cinderling", 16, ["Ember"], { maxHp: 90, attack: 70, defense: 50, spAttack: 80, spDefense: 60, speed: 90 }, ["flameChip", "cinderScreen"])
    ]
  },
  op_mira: {
    display_name: "OPERATIVE MIRA",
    label: "Syndicate Operative",
    is_credential_holder: false,
    credential_number: null,
    quote_before: "You're walking into a containment zone. Turn around.",
    quote_after: "Containment breach confirmed.",
    team: [
      fighter("corrodent", "Corrodent", 20, ["Venom"], { maxHp: 120, attack: 85, defense: 75, spAttack: 65, spDefense: 65, speed: 60 }, ["acidSeep", "toxicLace"])
    ]
  }
};

export const CREDENTIAL_HOLDERS = {
  1: { trainer_id: "pamela", credential_name: "Vayne Cross Clearance", location: "Vayne Cross" },
  2: { trainer_id: "johnson", credential_name: "Saltreach Port Authority", location: "Saltreach" },
  3: { trainer_id: "pike", credential_name: "Dunwall Cliffs Passage", location: "Dunwall Cliffs" },
  4: { trainer_id: "marrow", credential_name: "Graymere Security Clearance", location: "Graymere" },
  5: { trainer_id: "erick", credential_name: "Dunwall District Authority", location: "Dunwall" },
  6: { trainer_id: "kova", credential_name: "Embermoor Research Permit", location: "Embermoor Island" },
  7: { trainer_id: "vale", credential_name: "Caldren Master Keycard", location: "Saltreach" },
  8: { trainer_id: "rain", credential_name: "Ironholt Core Access", location: "Ironholt" }
};

export const BOSS_REGISTRY = {
  pamela: {
    display_name: "PAMELA",
    battle_type: "BOSS_SILVER3",
    quote_before: "I have filed thirty-one anomaly reports since the floodline started shifting. Stop wasting my time.",
    quote_after: "Take the clearance. The north floodline is at critical deviation.",
    team: [
      fighter("thornback", "Thornback", 14, ["Verdant", "Venom"], { maxHp: 92, attack: 60, defense: 60, spAttack: 78, spDefense: 78, speed: 54 }, ["barbedSlam", "vineWhip"]),
      fighter("gridwraith", "Gridwraith", 13, ["Volt"], { maxHp: 78, attack: 58, defense: 42, spAttack: 54, spDefense: 54, speed: 94 }, ["gridPulse", "discharge"]),
      fighter("corrodent", "Corrodent", 14, ["Venom"], { maxHp: 104, attack: 72, defense: 70, spAttack: 58, spDefense: 58, speed: 60 }, ["acidSeep", "bite"])
    ]
  },
  johnson: {
    display_name: "JOHNSON",
    battle_type: "BOSS_SILVER3",
    quote_before: "Some compromises keep the lights on. I don't expect you to understand that yet.",
    quote_after: "The manifests for the last fourteen shipments are in the secondary office.",
    team: [
      fighter("gridwraith", "Gridwraith", 18, ["Volt"], { maxHp: 100, attack: 66, defense: 48, spAttack: 62, spDefense: 62, speed: 108 }, ["gridPulse", "quickAttack"]),
      fighter("gridwraith", "Gridwraith", 21, ["Volt"], { maxHp: 138, attack: 110, defense: 74, spAttack: 110, spDefense: 96, speed: 134 }, ["gridPulse", "thunderbolt"])
    ]
  },
  pike: {
    display_name: "PIKE",
    battle_type: "BOSS_SILVER3",
    quote_before: "Warden Callesford held this cliff road for thirty years. I am still here doing the work.",
    quote_after: "The road past this point gets darker. Take care of yourself.",
    team: [
      fighter("lockjaw", "Lockjaw", 23, ["Stone", "Ground"], { maxHp: 108, attack: 58, defense: 186, spAttack: 34, spDefense: 50, speed: 82 }, ["lockdown", "entrenched"]),
      fighter("riftshard", "Riftshard", 25, ["Stone"], { maxHp: 154, attack: 118, defense: 126, spAttack: 54, spDefense: 64, speed: 78 }, ["temporalEdge", "slash"]),
      fighter("lockjaw", "Lockjaw", 28, ["Stone", "Ground"], { maxHp: 172, attack: 144, defense: 156, spAttack: 66, spDefense: 76, speed: 58 }, ["lockdown", "earthquake"])
    ]
  },
  marrow: {
    display_name: "MARROW",
    battle_type: "BOSS_SILVER3",
    quote_before: "I know what's been redacted and why. I am the one standing between you and the contents.",
    quote_after: "The name in section four is Bryant. Find out what happened to him.",
    team: [
      fighter("ashveil", "Ashveil", 35, ["Shroud"], { maxHp: 146, attack: 84, defense: 126, spAttack: 88, spDefense: 66, speed: 48 }, ["nightfall", "smokescreen"]),
      fighter("corrodent", "Corrodent", 37, ["Venom"], { maxHp: 192, attack: 106, defense: 78, spAttack: 68, spDefense: 78, speed: 46 }, ["acidSeep", "toxicLace"]),
      fighter("ashveil", "Ashveil", 41, ["Shroud"], { maxHp: 184, attack: 118, defense: 152, spAttack: 122, spDefense: 98, speed: 88 }, ["nightfall", "sludge"])
    ]
  },
  erick: {
    display_name: "ERICK",
    battle_type: "BOSS_SILVER3",
    quote_before: "Because the alternative was to become a person who files thirty-one reports that nobody reads.",
    quote_after: "You'll find a line item marked 'subject relocation — Bryant, F.J.' I signed that order.",
    team: [
      fighter("thornback", "Thornback", 37, ["Verdant", "Venom"], { maxHp: 178, attack: 88, defense: 94, spAttack: 118, spDefense: 108, speed: 62 }, ["barbedSlam", "acid"]),
      fighter("creepline", "Creepline", 40, ["Bug", "Verdant"], { maxHp: 186, attack: 138, defense: 122, spAttack: 86, spDefense: 122, speed: 60 }, ["tunnel", "clog"]),
      fighter("auralith", "Auralith", 42, ["Verdant", "Psyche"], { maxHp: 242, attack: 118, defense: 108, spAttack: 154, spDefense: 98, speed: 78 }, ["memoryBleed", "solarBeam"])
    ]
  },
  kova: {
    display_name: "KOVA",
    battle_type: "BOSS_SILVER3",
    quote_before: "The resort exists to fund the research. The research exists to contain the narrative.",
    quote_after: "Sub-Level B. What you find there is... it was alive once. I'm not certain it stopped.",
    team: [
      fighter("auralith", "Auralith", 46, ["Psyche"], { maxHp: 166, attack: 72, defense: 66, spAttack: 174, spDefense: 134, speed: 162 }, ["memoryBleed", "psychic"]),
      fighter("lockjaw", "Lockjaw", 47, ["Ground", "Stone"], { maxHp: 260, attack: 168, defense: 156, spAttack: 62, spDefense: 62, speed: 58 }, ["lockdown", "hornDrill"]),
      fighter("cinderling", "Cinderling", 50, ["Ember", "Flying"], { maxHp: 230, attack: 132, defense: 118, spAttack: 166, spDefense: 130, speed: 152 }, ["cinderScreen", "fireBlast"])
    ]
  },
  vale: {
    display_name: "DIRECTOR VALE",
    battle_type: "BOSS_SILVER3",
    quote_before: "The Syndicate failed. We looked at something we could not control and decided the correct response was more control.",
    quote_after: "Everything inside belongs to whoever's left standing after it.",
    team: [
      fighter("bleachsnout", "Bleachsnout", 52, ["Normal"], { maxHp: 278, attack: 142, defense: 118, spAttack: 76, spDefense: 118, speed: 126 }, ["frenzyBite", "venomRake"]),
      fighter("corrodent", "Corrodent", 56, ["Venom", "Ground"], { maxHp: 264, attack: 164, defense: 128, spAttack: 136, spDefense: 126, speed: 128 }, ["acidSeep", "earthquake"])
    ]
  },
  rain: {
    display_name: "RAIN",
    battle_type: "BOSS_SILVER3",
    quote_before: "I've been in the sub-basement. I know what kind of person needs to be standing at that Break when it opens.",
    quote_after: "Good. Two years from now, the Break opens again. Don't hesitate.",
    team: [
      fighter("nullform", "Nullform", 63, ["Hollow", "Venom"], { maxHp: 196, attack: 96, defense: 92, spAttack: 176, spDefense: 112, speed: 154 }, ["signalVoid", "erasureField"]),
      fighter("mirium", "Mirium", 68, ["Psyche"], { maxHp: 282, attack: 146, defense: 146, spAttack: 146, spDefense: 146, speed: 146 }, ["fractureTruth", "witnessRecord"])
    ]
  },
  harlan: {
    display_name: "HARLAN",
    battle_type: "BOSS_SILVER3",
    quote_before: "The Fracture at Millhaven is a door. Are you afraid of it? Show me.",
    quote_after: "The snowline holds. Two years. Don't waste them.",
    team: [
      fighter("pressurling", "Pressurling", 70, ["Dragon", "Flying"], { maxHp: 346, attack: 200, defense: 160, spAttack: 160, spDefense: 160, speed: 142 }, ["tidalCrush", "depthCharge", "outrage", "hyperBeam"])
    ]
  }
};
