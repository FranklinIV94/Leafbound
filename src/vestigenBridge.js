import { getVestigenById } from "./vestigenData.js";

const fallbackDisplayNames = Object.freeze({
  aerodactyl: "Skyrake",
  alakazam: "Mindglass",
  arcanine: "Pyrehound",
  bulbasaur: "Mossbud",
  blastoise: "Abysswake",
  charmander: "Cinderling",
  charizard: "Cinderscale",
  charmeleon: "Embercoil",
  dragonair: "Deepcoil",
  dragonite: "Stormwyrm",
  exeggutor: "Sunpod",
  gengar: "Gloamgrin",
  gloom: "Mirebloom",
  golem: "Cairnback",
  grimer: "Sludgetide",
  gyarados: "Tiderend",
  ivysaur: "Thornbud",
  kangaskhan: "Ironpouch",
  koffing: "Gaspore",
  lapras: "Tideglass",
  mew: "Lumen",
  mewtwo: "Axiom",
  muk: "Miremass",
  nidoking: "Briarking",
  nidoqueen: "Briarqueen",
  nidorina: "Briarlash",
  onix: "Faultspine",
  parasect: "Sporemaw",
  persian: "Knifetail",
  pikachu: "Voltkit",
  poliwag: "Ripplet",
  primeape: "Breakjaw",
  raichu: "Stormvolt",
  rhydon: "Quarryhorn",
  sandslash: "Flintlash",
  squirtle: "Rippling",
  tangela: "Rootsnarl",
  venusaur: "Verdelord",
  wartortle: "Shellwake",
  weepinbell: "Huskbell",
  weezing: "Rotfume",
  voidrex: "Voidrex"
});

// This bridge lets the current battle roster read from the canonical ledger
// without forcing a full rebalance of combat types and move tables yet.
const speciesLedgerBridge = Object.freeze({
  aerodactyl: 99,
  alakazam: 87,
  arcanine: 124,
  blastoise: 9,
  bulbasaur: 1,
  charmander: 4,
  charizard: 6,
  charmeleon: 5,
  dragonair: 121,
  dragonite: 111,
  exeggutor: 128,
  gengar: 66,
  gloom: 54,
  golem: 68,
  grimer: 48,
  gyarados: 113,
  ivysaur: 2,
  kangaskhan: 102,
  koffing: 50,
  lapras: 123,
  mew: 131,
  mewtwo: 141,
  muk: 49,
  nidoking: 24,
  nidoqueen: 53,
  nidorina: 52,
  onix: 29,
  parasect: 26,
  persian: 120,
  pikachu: 43,
  poliwag: 30,
  primeape: 28,
  raichu: 44,
  rhydon: 42,
  sandslash: 23,
  squirtle: 7,
  tangela: 18,
  venusaur: 3,
  voidrex: 152,
  wartortle: 8,
  weepinbell: 55,
  weezing: 51,
  thornback: 153,
  ashveil: 154,
  corrodent: 155,
  nullform: 156,
  wardenecho: 157,
  riftshard: 158,
  auralith: 159,
  gridwraith: 160,
  pressurling: 161,
  bleachsnout: 162,
  lockjaw: 163,
  creepline: 164,
  coldreign: 165,
  mirium: 166
});

function fallbackVestigenName(id, defaultName) {
  return fallbackDisplayNames[id] ?? defaultName;
}

export function resolveVestigenEntry(id) {
  const ledgerId = speciesLedgerBridge[id];
  return ledgerId ? getVestigenById(ledgerId) : null;
}

export function decorateFighterBlueprint(blueprint) {
  const vestigen = resolveVestigenEntry(blueprint.id);
  return {
    ...blueprint,
    name: vestigen?.name ?? fallbackVestigenName(blueprint.id, blueprint.name),
    sigilTypes: vestigen?.types ? [...vestigen.types] : [...blueprint.types],
    vestigenId: vestigen?.id ?? null,
    vestigenClass: vestigen?.class ?? null,
    vestigenCategory: vestigen?.category ?? null,
    vestigenRarity: vestigen?.rarity ?? null,
    vestigenIcon: vestigen?.icon ?? null,
    vestigenInspired: vestigen?.inspired ?? null,
    vestigenDesc: vestigen?.desc ?? null,
    vestigenPrompt: vestigen?.prompt ?? null
  };
}

export { speciesLedgerBridge };
