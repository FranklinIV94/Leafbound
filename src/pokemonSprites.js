const localSpecies = new Set([
  "aerodactyl",
  "alakazam",
  "arcanine",
  "bulbasaur",
  "charizard",
  "charmeleon",
  "dragonair",
  "dragonite",
  "exeggutor",
  "gengar",
  "gloom",
  "golem",
  "grimer",
  "gyarados",
  "ivysaur",
  "kangaskhan",
  "koffing",
  "lapras",
  "mew",
  "mewtwo",
  "muk",
  "nidoking",
  "nidoqueen",
  "nidorina",
  "onix",
  "parasect",
  "persian",
  "pikachu",
  "poliwag",
  "primeape",
  "raichu",
  "rhydon",
  "sandslash",
  "tangela",
  "venusaur",
  "wartortle",
  "weepinbell",
  "weezing"
]);

const hrefCache = new Map();

function buildHref(speciesId, side) {
  const key = `${side}:${speciesId}`;
  if (!hrefCache.has(key)) {
    hrefCache.set(
      key,
      new URL(`../assets/sprites/gen1/red-blue/${side}/${speciesId}.png`, import.meta.url).href
    );
  }
  return hrefCache.get(key);
}

export function hasPokemonSprite(speciesId) {
  return localSpecies.has(speciesId);
}

export function getPokemonSpriteHref(speciesId, side = "front") {
  if (!localSpecies.has(speciesId)) {
    return "";
  }
  return buildHref(speciesId, side === "back" ? "back" : "front");
}
