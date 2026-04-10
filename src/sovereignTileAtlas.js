const animatedTiles = new Map([
  ["grass", 4],
  ["water", 4],
  ["window", 4],
  ["vine", 4],
  ["sand", 4]
]);

const atlasStyles = {
  default: {
    ground: "floor",
    road: "road",
    soft: "gravel",
    water: "water",
    wall: "wall",
    wallAlt: "brick_alt",
    window: "window",
    accent: "roof",
    rubble: "rubble",
    cliff: "cliff",
    carpet: "carpet",
    counter: "counter",
    gate: "gate"
  },
  wilds: {
    ground: "grass",
    road: "gravel",
    soft: "sand",
    water: "water",
    wall: "wall",
    wallAlt: "brick_alt",
    window: "window",
    accent: "roof",
    rubble: "rubble",
    cliff: "cliff",
    carpet: "carpet",
    counter: "counter",
    gate: "gate"
  },
  town: {
    ground: "floor",
    road: "road",
    soft: "gravel",
    water: "water",
    wall: "wall",
    wallAlt: "brick_alt",
    window: "window",
    accent: "roof",
    rubble: "rubble",
    cliff: "cliff",
    carpet: "carpet",
    counter: "counter",
    gate: "gate"
  },
  harbor: {
    ground: "floor",
    road: "bridge",
    soft: "sand",
    water: "water",
    wall: "wall",
    wallAlt: "roof",
    window: "window",
    accent: "brick_alt",
    rubble: "rubble",
    cliff: "cliff",
    carpet: "carpet",
    counter: "counter",
    gate: "gate"
  },
  industrial: {
    ground: "floor",
    road: "road",
    soft: "gravel",
    water: "water",
    wall: "brick_alt",
    wallAlt: "wall",
    window: "window",
    accent: "grate",
    rubble: "rubble",
    cliff: "cliff",
    carpet: "carpet",
    counter: "counter",
    gate: "gate"
  },
  watch: {
    ground: "floor",
    road: "road",
    soft: "mud",
    water: "water",
    wall: "wall",
    wallAlt: "brick_alt",
    window: "window",
    accent: "roof",
    rubble: "rubble",
    cliff: "cliff",
    carpet: "carpet",
    counter: "counter",
    gate: "gate"
  },
  interior: {
    ground: "floor",
    road: "floor",
    soft: "carpet",
    water: "water",
    wall: "wall",
    wallAlt: "brick_alt",
    window: "window",
    accent: "gate",
    rubble: "rubble",
    cliff: "cliff",
    carpet: "carpet",
    counter: "counter",
    gate: "gate"
  }
};

const themeStyleMap = {
  // Leave empty until a town gets a bespoke atlas pass.
  // The previous broad mapping flattened towns into one shared look,
  // so atlas art is now explicit opt-in instead of a global replacement layer.
};

const imageCache = new Map();

function resolveThemeStyle(themeId) {
  const styleId = themeStyleMap[themeId];
  if (!styleId) {
    return null;
  }
  return atlasStyles[styleId] ?? null;
}

function resolveFrame(tileKey, tick, mapX, mapY) {
  const frames = animatedTiles.get(tileKey);
  if (!frames) {
    return tileKey;
  }
  const phase = Math.abs(mapX * 3 + mapY);
  return `${tileKey}_f${(Math.floor(tick / 12) + phase) % frames}`;
}

function getImage(tileKey) {
  if (!imageCache.has(tileKey)) {
    const image = new Image();
    image.src = new URL(`../assets/tiles/sovereign-chain/${tileKey}.png`, import.meta.url).href;
    imageCache.set(tileKey, image);
  }
  return imageCache.get(tileKey);
}

function resolveTileKey({ tile, theme, state }) {
  const style = resolveThemeStyle(theme.id);
  if (!style) {
    return null;
  }
  switch (tile) {
    case "g":
      return style.ground;
    case "p":
      return style.road;
    case "s":
      return style.soft;
    case "w":
      return style.water;
    case "V":
      return state?.world?.switches?.verdant_vines_cleared ? style.road : "vine";
    case "R":
      return state?.world?.switches?.rocks_smashed ? style.road : style.rubble;
    case "b":
      return style.wall;
    case "d":
      return "door";
    case "h":
      return style.wallAlt;
    case "y":
      return style.window;
    case "z":
      return style.accent;
    case "m":
      return style.cliff;
    case "q":
      return style.carpet;
    case "u":
    case "c":
      return style.counter;
    case "f":
      return style.ground;
    case "v":
      return style.gate;
    default:
      return null;
  }
}

export function drawSovereignAtlasTile({ context, tile, x, y, size, tick, mapX, mapY, theme, state }) {
  const tileKey = resolveTileKey({ tile, theme, state });
  if (!tileKey) {
    return false;
  }

  const frameKey = resolveFrame(tileKey, tick, mapX, mapY);
  const image = getImage(frameKey);
  if (!image.complete || image.naturalWidth === 0) {
    return false;
  }

  context.save();
  context.imageSmoothingEnabled = false;
  context.drawImage(image, x, y, size, size);
  context.restore();
  return true;
}
