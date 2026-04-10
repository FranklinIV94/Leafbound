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

const TYPE_COLORS = Object.freeze({
  SHROUD: "#7050A0",
  EMBER: "#D05828",
  TIDE: "#2878B8",
  VERDANT: "#488038",
  VENOM: "#804898",
  FERAL: "#706860",
  VOLT: "#B89818",
  HOLLOW: "#504878",
  FRACTURE: "#A85030",
  PSYCHE: "#C05890",
  DEEP: "#206878",
  STONE: "#786050",
  GALE: "#5898B8",
  GLACIAL: "#90C0D8",
  IRON: "#8890A0",
  CRAWL: "#508030"
});

const SVG_BATTLE_ASSET_MAP = Object.freeze({
  thornback: "thornback",
  gridwraith: "gridwraith",
  corrodent: "corrodent",
  pressurling: "pressurling",
  ashveil: "ashveil",
  bleachsnout: "bleachsnout",
  lockjaw: "lockjaw",
  riftshard: "riftshard",
  cinderling: "cinderling",
  coldreign: "coldreign",
  creepline: "creepline",
  auralith: "auralith",
  nullform: "nullform",
  mirium: "mirium",
  voidrex: "voidrex",
  weezing: "moorfyre",
  muk: "bogtangle",
  parasect: "shroomancer",
  charmeleon: "ashcoil",
  arcanine: "brimhound",
  dragonair: "coilvault",
  rhydon: "cliffgorath",
  alakazam: "cogmind",
  gengar: "glimspect",
  aerodactyl: "dawntalon"
});

const SPRITE_CACHE = new Map();

function displayType(type) {
  return TYPE_DISPLAY_NAMES[type] ?? String(type ?? "FERAL").toUpperCase();
}

function spriteTypeForFighter(fighter) {
  const rawTypes = Array.isArray(fighter?.sigilTypes) && fighter.sigilTypes.length
    ? fighter.sigilTypes
    : Array.isArray(fighter?.types) && fighter.types.length
      ? fighter.types
      : ["Normal"];
  const candidate = TYPE_COLORS[rawTypes[0]] ? rawTypes[0] : displayType(rawTypes[0]);
  return TYPE_COLORS[candidate] ? candidate : "FERAL";
}

function spriteSeed(value) {
  let hash = 0;
  const text = String(value ?? "");
  for (let index = 0; index < text.length; index += 1) {
    hash = ((hash << 5) - hash + text.charCodeAt(index)) | 0;
  }
  return Math.abs(hash) % 360;
}

function ellipse(ctx, x, y, radiusX, radiusY, rotation = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, radiusX, radiusY, rotation, 0, Math.PI * 2);
}

function glowEyes(ctx, color, x, y, radiusX = 5, radiusY = 6) {
  ctx.shadowColor = color;
  ctx.shadowBlur = 10;
  ctx.fillStyle = color;
  ellipse(ctx, x, y, radiusX, radiusY);
  ctx.fill();
  ctx.shadowBlur = 0;
}

function drawAura(ctx, color, isBack, isMini) {
  const gradient = ctx.createRadialGradient(
    0,
    0,
    isBack ? 14 : 8,
    0,
    isBack ? 10 : 24,
    isBack ? 68 : isMini ? 72 : 96
  );
  gradient.addColorStop(0, `${color}28`);
  gradient.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(isBack ? -70 : -100, isBack ? -70 : -100, isBack ? 140 : 200, isBack ? 140 : 200);
}

function drawBackSprite(ctx, type, color, tick) {
  ctx.fillStyle = "#1A1A28";
  ellipse(ctx, 0, 5, 44, 32, -0.1);
  ctx.fill();
  ctx.fillStyle = "#141420";
  ellipse(ctx, -26, 26, 13, 8, 0.3);
  ctx.fill();
  ellipse(ctx, 26, 26, 13, 8, -0.3);
  ctx.fill();
  const spine = ctx.createLinearGradient(0, -32, 0, 28);
  spine.addColorStop(0, `${color}70`);
  spine.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = spine;
  ctx.fillRect(-5, -32, 10, 60);
  ctx.fillStyle = "#16161E";
  ellipse(ctx, 0, -32, 20, 18);
  ctx.fill();

  if (type === "VERDANT") {
    ctx.fillStyle = color;
    for (let index = 0; index < 4; index += 1) {
      const baseX = -18 + index * 12;
      ctx.beginPath();
      ctx.moveTo(baseX, -12);
      ctx.lineTo(baseX + 4, -32);
      ctx.lineTo(baseX + 2, -12);
      ctx.fill();
    }
  } else if (type === "EMBER") {
    ctx.fillStyle = "#C84E28";
    ctx.globalAlpha = 0.5;
    for (let index = 0; index < 3; index += 1) {
      const flameX = -12 + index * 12;
      const flameHeight = 8 + Math.sin(tick * 0.1 + index) * 4;
      ctx.beginPath();
      ctx.moveTo(flameX, -30);
      ctx.lineTo(flameX + 3, -30 - flameHeight);
      ctx.lineTo(flameX + 6, -30);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  } else if (type === "VOLT") {
    ctx.strokeStyle = `${color}80`;
    ctx.lineWidth = 1;
    for (let index = 0; index < 3; index += 1) {
      const angle = tick * 0.12 + index * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * 16, Math.sin(angle) * 10 - 10);
      ctx.lineTo(Math.cos(angle) * 34, Math.sin(angle) * 20 - 10);
      ctx.stroke();
    }
  } else if (type === "GALE") {
    ctx.strokeStyle = `${color}50`;
    ctx.lineWidth = 1;
    for (let index = 0; index < 3; index += 1) {
      const y = -20 + index * 14;
      ctx.beginPath();
      ctx.moveTo(-36, y + Math.sin(tick * 0.07 + index) * 3);
      ctx.lineTo(36, y);
      ctx.stroke();
    }
  } else if (type === "CRAWL") {
    ctx.fillStyle = "#162008";
    for (let index = 0; index < 4; index += 1) {
      ctx.fillRect(-22 + index * 14, 26, 3, 10 + Math.sin(tick * 0.07 + index) * 3);
    }
  }
}

function drawFrontSprite(ctx, type, color, tick) {
  switch (type) {
    case "SHROUD": {
      ctx.fillStyle = "#100A18";
      ctx.beginPath();
      ctx.moveTo(0, -52);
      ctx.bezierCurveTo(32, -42, 48, -8, 42, 28);
      ctx.bezierCurveTo(36, 54, 14, 64, 0, 64);
      ctx.bezierCurveTo(-14, 64, -36, 54, -42, 28);
      ctx.bezierCurveTo(-48, -8, -32, -42, 0, -52);
      ctx.fill();
      ctx.fillStyle = "#0C0814";
      for (let index = 0; index < 4; index += 1) {
        const dx = -28 + index * 18;
        ctx.beginPath();
        ctx.moveTo(dx, 48);
        ctx.bezierCurveTo(dx - 9, 68, dx + 4, 82, dx - 4, 88);
        ctx.bezierCurveTo(dx - 14, 82, dx - 4, 62, dx, 48);
        ctx.fill();
      }
      glowEyes(ctx, color, -15, -14, 8, 6);
      glowEyes(ctx, color, 15, -14, 8, 6);
      break;
    }
    case "EMBER": {
      const lift = Math.sin(tick * 0.12) * 5;
      ctx.fillStyle = "#C84E28";
      ctx.beginPath();
      ctx.moveTo(0, -52 + lift);
      ctx.bezierCurveTo(28, -38, 44, -16, 38, 14);
      ctx.bezierCurveTo(28, 38, 14, 52, 0, 56);
      ctx.bezierCurveTo(-14, 52, -28, 38, -38, 14);
      ctx.bezierCurveTo(-44, -16, -28, -38, 0, -52 + lift);
      ctx.fill();
      ctx.fillStyle = "#E89020";
      ellipse(ctx, 0, 4, 14, 22);
      ctx.fill();
      ctx.fillStyle = "#FFF080";
      ellipse(ctx, 0, 2, 6, 10);
      ctx.fill();
      break;
    }
    case "VERDANT": {
      ctx.fillStyle = "#1E3810";
      ellipse(ctx, 0, 8, 42, 30);
      ctx.fill();
      ctx.fillStyle = "#162C0A";
      ellipse(ctx, -26, 24, 10, 7, 0.3);
      ctx.fill();
      ellipse(ctx, 26, 24, 10, 7, -0.3);
      ctx.fill();
      ctx.fillStyle = color;
      for (let index = 0; index < 6; index += 1) {
        const baseX = -26 + index * 11;
        ctx.beginPath();
        ctx.moveTo(baseX, -8);
        ctx.lineTo(baseX + 5, -30);
        ctx.lineTo(baseX + 2, -8);
        ctx.fill();
      }
      break;
    }
    case "VENOM": {
      ctx.fillStyle = "#2A1038";
      ellipse(ctx, 0, 8, 40, 34);
      ctx.fill();
      ctx.fillStyle = "#4A1860";
      ellipse(ctx, 0, -20, 22, 18);
      ctx.fill();
      ctx.fillStyle = "#6A3000";
      for (let index = 0; index < 3; index += 1) {
        ellipse(ctx, -14 + index * 14, 38 + index * 4, 4, 9);
        ctx.fill();
      }
      glowEyes(ctx, color, -10, -22);
      glowEyes(ctx, color, 10, -22);
      break;
    }
    case "TIDE": {
      const wave = Math.sin(tick * 0.08) * 6;
      ctx.fillStyle = "#0C1828";
      ctx.beginPath();
      ctx.moveTo(-8, -54);
      ctx.bezierCurveTo(-30, -34 + wave, -40, -4, -36, 22);
      ctx.bezierCurveTo(-32, 48, -10, 62, 4, 66);
      ctx.bezierCurveTo(18, 62, 36, 44, 32, 18);
      ctx.bezierCurveTo(28, -6, 14, -36 + wave, 8, -54);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.globalAlpha = 0.6;
      ctx.beginPath();
      ctx.moveTo(-2, -48);
      ctx.bezierCurveTo(-18, -28 + wave, -24, 2, -20, 28);
      ctx.bezierCurveTo(-16, 48, -2, 58, 4, 60);
      ctx.stroke();
      ctx.globalAlpha = 1;
      glowEyes(ctx, color, -12, -38, 5, 7);
      break;
    }
    case "FERAL": {
      ctx.fillStyle = "#28201A";
      ellipse(ctx, 0, 10, 44, 30, 0.1);
      ctx.fill();
      ctx.fillStyle = "#1E1810";
      ellipse(ctx, -18, -16, 22, 20, -0.3);
      ctx.fill();
      ctx.fillStyle = "#322818";
      ctx.beginPath();
      ctx.moveTo(-20, -28);
      ctx.lineTo(-28, -16);
      ctx.lineTo(-24, 2);
      ctx.lineTo(0, 6);
      ctx.lineTo(18, -2);
      ctx.lineTo(14, -22);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case "VOLT": {
      const pulse = 0.85 + Math.sin(tick * 0.1) * 0.15;
      ctx.fillStyle = "#181408";
      ellipse(ctx, 0, 0, 34 * pulse, 36 * pulse);
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      for (let index = 0; index < 5; index += 1) {
        const angle = index * 1.26 + tick * 0.02;
        ctx.beginPath();
        ctx.moveTo(Math.cos(angle) * 14, Math.sin(angle) * 14);
        ctx.lineTo(Math.cos(angle + 0.3) * 32 * pulse, Math.sin(angle + 0.3) * 32 * pulse);
        ctx.stroke();
      }
      glowEyes(ctx, color, 0, -2, 4, 14);
      break;
    }
    case "HOLLOW": {
      ctx.fillStyle = "#0A0810";
      ctx.beginPath();
      ctx.moveTo(-22, -40);
      ctx.bezierCurveTo(-36, -10, -38, 30, -28, 60);
      ctx.lineTo(28, 60);
      ctx.bezierCurveTo(38, 30, 36, -10, 22, -40);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#08060E";
      ellipse(ctx, 0, -36, 26, 22);
      ctx.fill();
      glowEyes(ctx, color, 0, -30, 10, 8);
      break;
    }
    case "FRACTURE": {
      ctx.fillStyle = "#3A2018";
      ellipse(ctx, 0, 4, 38, 40);
      ctx.fill();
      ctx.fillStyle = "#0A0404";
      ctx.beginPath();
      ctx.moveTo(-4, -38);
      ctx.lineTo(-8, -14);
      ctx.lineTo(-2, 6);
      ctx.lineTo(-6, 28);
      ctx.lineTo(0, 42);
      ctx.lineTo(6, 28);
      ctx.lineTo(2, 6);
      ctx.lineTo(8, -14);
      ctx.lineTo(4, -38);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = `${color}70`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-10, 12);
      ctx.lineTo(10, -8);
      ctx.lineTo(14, 18);
      ctx.stroke();
      break;
    }
    case "PSYCHE": {
      const drift = Math.sin(tick * 0.04) * 3;
      ctx.fillStyle = `${color}40`;
      for (let index = 0; index < 6; index += 1) {
        ctx.fillRect(-20 + index * 8, 18 + drift, 2, 24 + Math.sin(tick * 0.05 + index) * 8);
      }
      ctx.fillStyle = "#2A1028";
      ellipse(ctx, 0, -6 + drift, 34, 28);
      ctx.fill();
      glowEyes(ctx, color, 0, -8 + drift, 8, 10);
      break;
    }
    case "DEEP": {
      ctx.fillStyle = "#081018";
      ellipse(ctx, 0, 6, 42, 38);
      ctx.fill();
      ctx.fillStyle = "#061014";
      for (let index = 0; index < 6; index += 1) {
        const tentacleX = -28 + index * 11;
        const phase = tick * 0.05 + index * 1.1;
        ctx.beginPath();
        ctx.moveTo(tentacleX, 30);
        ctx.bezierCurveTo(tentacleX + Math.sin(phase) * 10, 50, tentacleX - Math.sin(phase) * 6, 66, tentacleX + Math.sin(phase) * 8, 78);
        ctx.bezierCurveTo(tentacleX + 4, 78, tentacleX + 6, 66, tentacleX + 4, 30);
        ctx.fill();
      }
      glowEyes(ctx, color, 4, -64, 6, 6);
      break;
    }
    case "STONE": {
      ctx.fillStyle = "#2E2418";
      ctx.beginPath();
      ctx.moveTo(-36, 38);
      ctx.lineTo(-40, 8);
      ctx.lineTo(-28, -18);
      ctx.lineTo(-10, -40);
      ctx.lineTo(14, -44);
      ctx.lineTo(32, -22);
      ctx.lineTo(38, 4);
      ctx.lineTo(34, 38);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case "GALE": {
      const gust = Math.sin(tick * 0.09) * 4;
      ctx.fillStyle = "#1A2838";
      ellipse(ctx, 0, 0, 16, 38);
      ctx.fill();
      ctx.fillStyle = `${color}40`;
      ctx.beginPath();
      ctx.moveTo(-12, -20);
      ctx.bezierCurveTo(-44, -38 + gust, -58, -10, -50, 18 + gust);
      ctx.bezierCurveTo(-42, 34, -22, 28, -14, 14);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(12, -20);
      ctx.bezierCurveTo(44, -38 - gust, 58, -10, 50, 18 - gust);
      ctx.bezierCurveTo(42, 34, 22, 28, 14, 14);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case "GLACIAL": {
      ctx.fillStyle = "#1A2C38";
      ctx.beginPath();
      ctx.moveTo(0, -58);
      ctx.lineTo(18, -30);
      ctx.lineTo(28, -8);
      ctx.lineTo(22, 24);
      ctx.lineTo(8, 48);
      ctx.lineTo(-8, 48);
      ctx.lineTo(-22, 24);
      ctx.lineTo(-28, -8);
      ctx.lineTo(-18, -30);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = `${color}60`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, -52);
      ctx.lineTo(-6, -20);
      ctx.lineTo(4, 10);
      ctx.lineTo(-2, 42);
      ctx.stroke();
      break;
    }
    case "IRON": {
      ctx.fillStyle = "#383840";
      ctx.beginPath();
      ctx.moveTo(-34, -32);
      ctx.lineTo(-38, 28);
      ctx.lineTo(-8, 34);
      ctx.lineTo(-4, -38);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#30303A";
      ctx.beginPath();
      ctx.moveTo(-8, -40);
      ctx.lineTo(-12, 36);
      ctx.lineTo(16, 38);
      ctx.lineTo(20, -42);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#2A2A34";
      ctx.beginPath();
      ctx.moveTo(16, -36);
      ctx.lineTo(12, 32);
      ctx.lineTo(38, 26);
      ctx.lineTo(34, -30);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case "CRAWL": {
      ctx.fillStyle = "#1E2810";
      for (let index = 0; index < 5; index += 1) {
        const segmentX = -18 + index * 9;
        const segmentY = -10 + Math.sin(tick * 0.06 + index * 0.8) * 3;
        ellipse(ctx, segmentX, segmentY, 14, 18 + Math.sin(tick * 0.04 + index) * 2, index * 0.2);
        ctx.fill();
      }
      ctx.fillStyle = "#2A3818";
      ellipse(ctx, 0, -4, 36, 26);
      ctx.fill();
      break;
    }
    default: {
      ctx.fillStyle = "#182024";
      ellipse(ctx, 0, 4, 34, 36);
      ctx.fill();
      glowEyes(ctx, color, -8, -12, 5, 5);
      glowEyes(ctx, color, 8, -12, 5, 5);
      break;
    }
  }
}

function buildGeneratedSpriteDataUri(fighter, { side = "enemy", size = 256, mini = false } = {}) {
  if (typeof document === "undefined") {
    return "";
  }

  const type = spriteTypeForFighter(fighter);
  const name = String(fighter?.name ?? fighter?.id ?? "Vestigen");
  const cacheKey = [type, name, side, size, mini ? "mini" : "battle"].join(":");
  if (SPRITE_CACHE.has(cacheKey)) {
    return SPRITE_CACHE.get(cacheKey);
  }

  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return "";
  }

  const isBack = side === "player";
  const tick = spriteSeed(cacheKey);
  const color = TYPE_COLORS[type] ?? "#606060";
  const baseScale = size / 240;
  const scale = mini ? baseScale * 0.9 : baseScale;

  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.translate(size / 2, size * (isBack ? 0.58 : mini ? 0.56 : 0.54));
  ctx.scale(scale, scale);
  ctx.translate(0, Math.sin(tick * 0.045) * (isBack ? 3 : 4));
  drawAura(ctx, color, isBack, mini);
  if (isBack) {
    drawBackSprite(ctx, type, color, tick);
  } else {
    drawFrontSprite(ctx, type, color, tick);
  }
  ctx.restore();

  const dataUri = canvas.toDataURL("image/png");
  SPRITE_CACHE.set(cacheKey, dataUri);
  return dataUri;
}

export function battleSpriteAssetPath(fighterId, side = "enemy") {
  const assetDir = side === "player" ? "back" : "front";
  const runtimeId = String(fighterId);
  const svgAssetId = SVG_BATTLE_ASSET_MAP[runtimeId] ?? null;
  return svgAssetId
    ? `assets/sprites/vestigen/${assetDir}/${svgAssetId}.svg`
    : `assets/sprites/vestigen/${assetDir}/${runtimeId}.png`;
}

export function miniSpriteAssetPath(fighterId) {
  return `assets/sprites/vestigen/mini/${fighterId}.png`;
}

export function battleSpriteFallbackDataUri(fighter, side = "enemy", size = 256) {
  return buildGeneratedSpriteDataUri(fighter, { side, size });
}

export function miniSpriteFallbackDataUri(fighter, size = 96) {
  return buildGeneratedSpriteDataUri(fighter, { side: "enemy", size, mini: true });
}
