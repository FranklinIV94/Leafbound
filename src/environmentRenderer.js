function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function hexToRgb(hex) {
  const normalized = String(hex).replace("#", "");
  const full = normalized.length === 3
    ? normalized.split("").map((char) => char + char).join("")
    : normalized;
  const value = Number.parseInt(full, 16);
  return {
    r: (value >> 16) & 255,
    g: (value >> 8) & 255,
    b: value & 255
  };
}

function withAlpha(hex, alpha) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

import { getActivePassiveBuff } from "./app.js";
import { drawSovereignAtlasTile } from "./sovereignTileAtlas.js";

function tint(hex, amount) {
  const { r, g, b } = hexToRgb(hex);
  return `rgb(${clamp(r + amount, 0, 255)}, ${clamp(g + amount, 0, 255)}, ${clamp(b + amount, 0, 255)})`;
}

function mix(hexA, hexB, ratio = 0.5) {
  const left = hexToRgb(hexA);
  const right = hexToRgb(hexB);
  const weight = clamp(ratio, 0, 1);
  const inverse = 1 - weight;
  return `rgb(${Math.round(left.r * inverse + right.r * weight)}, ${Math.round(left.g * inverse + right.g * weight)}, ${Math.round(left.b * inverse + right.b * weight)})`;
}

function fitCanvasText(context, text, maxWidth) {
  const value = String(text ?? "").trim();
  if (!value) {
    return "";
  }
  if (context.measureText(value).width <= maxWidth) {
    return value;
  }

  const ellipsis = "...";
  let trimmed = value;
  while (trimmed.length > 0 && context.measureText(`${trimmed}${ellipsis}`).width > maxWidth) {
    trimmed = trimmed.slice(0, -1).trimEnd();
  }
  return trimmed ? `${trimmed}${ellipsis}` : ellipsis;
}

function wrapCanvasText(context, text, maxWidth, maxLines = Infinity) {
  const value = String(text ?? "").trim();
  if (!value) {
    return [];
  }

  const lineLimit = Number.isFinite(maxLines) ? Math.max(1, maxLines) : Number.MAX_SAFE_INTEGER;
  const words = value.split(/\s+/);
  const lines = [];
  let current = "";

  while (words.length > 0) {
    const word = words.shift();
    const candidate = current ? `${current} ${word}` : word;

    if (!current && context.measureText(word).width > maxWidth) {
      lines.push(fitCanvasText(context, word, maxWidth));
      if (lines.length >= lineLimit) {
        return lines;
      }
      continue;
    }

    if (!current || context.measureText(candidate).width <= maxWidth) {
      current = candidate;
      continue;
    }

    lines.push(current);
    if (lines.length >= lineLimit) {
      return lines;
    }

    if (lines.length === lineLimit - 1) {
      const remainder = [word, ...words].join(" ");
      if (remainder) {
        lines.push(fitCanvasText(context, remainder, maxWidth));
      }
      return lines;
    }

    current = word;
  }

  if (current) {
    lines.push(lines.length === lineLimit - 1 ? fitCanvasText(context, current, maxWidth) : current);
  }
  return lines;
}

function drawTileBevel(context, x, y, size, light, dark, alpha = 1) {
  context.save();
  context.globalAlpha = alpha;
  context.fillStyle = light;
  context.fillRect(x, y, size, 1);
  context.fillRect(x, y, 1, size);
  context.fillStyle = dark;
  context.fillRect(x, y + size - 1, size, 1);
  context.fillRect(x + size - 1, y, 1, size);
  context.restore();
}

function drawPanelSurface(context, x, y, size, base, light, dark) {
  context.fillStyle = base;
  context.fillRect(x, y, size, size);
  context.fillStyle = light;
  context.fillRect(x + 1, y + 1, size - 2, 2);
  context.fillStyle = dark;
  context.fillRect(x + 1, y + size - 3, size - 2, 2);
  drawTileBevel(context, x, y, size, withAlpha(light, 0.65), withAlpha(dark, 0.8), 1);
}

function drawDiamondPlate(context, x, y, size, base, line, tick, offset = 0) {
  context.fillStyle = base;
  context.fillRect(x, y, size, size);
  context.strokeStyle = withAlpha(line, 0.28);
  context.lineWidth = 1;
  for (let row = -size; row < size * 2; row += 8) {
    const drift = ((tick + offset) % 8) - 4;
    context.beginPath();
    context.moveTo(x, y + row + drift);
    context.lineTo(x + size, y + row + size / 2 + drift);
    context.stroke();
  }
}

function drawRoad(context, x, y, size, theme, tick, mapX, mapY) {
  const roadBase = theme.id === "vayne_cross"
    ? mix(theme.road, theme.floorAlt, 0.35)
    : theme.id === "service_strand"
      ? mix(theme.road, theme.sand, 0.18)
      : theme.id === "millhaven"
        ? mix(theme.road, theme.floorAlt, 0.2)
    : theme.road;
  drawPanelSurface(
    context,
    x,
    y,
    size,
    roadBase,
    tint(roadBase, 16),
    mix(roadBase, theme.shadow, 0.5)
  );

  if (theme.id === "ironholt") {
    drawDiamondPlate(context, x, y, size, theme.road, theme.roadLine, tick, mapX + mapY);
    context.fillStyle = withAlpha(theme.window, 0.14);
    context.fillRect(x + 1, y + 6, size - 2, 1);
    context.fillRect(x + 1, y + size - 7, size - 2, 1);
    context.fillStyle = withAlpha(theme.shadow, 0.7);
    context.fillRect(x + size / 2 - 1, y, 2, size);
    return;
  }

  if (theme.id === "saltreach") {
    const plankTone = mix(theme.roadLine, theme.sand, 0.28);
    context.fillStyle = withAlpha(plankTone, 0.52);
    for (let line = 2; line < size; line += 4) {
      context.fillRect(x + 1, y + line, size - 2, 1);
    }
    context.fillStyle = withAlpha(theme.window, 0.14);
    context.fillRect(x + 2, y + 2, size - 4, 2);
    context.fillStyle = withAlpha(theme.accent, mapY % 2 === 0 ? 0.2 : 0.12);
    context.fillRect(x + 1, y + size - 4, size - 2, 1);
    if ((mapX + mapY) % 3 === 0) {
      context.fillStyle = withAlpha(theme.shadow, 0.22);
      context.fillRect(x + size / 2 - 1, y + 2, 1, size - 4);
    }
    context.fillStyle = withAlpha(theme.prompt, 0.16);
    context.fillRect(x + 2, y + 5, size - 4, 1);
    context.fillStyle = withAlpha(theme.shadow, 0.35);
    context.fillRect(x + 2, y + 2, 1, size - 4);
    context.fillRect(x + size - 3, y + 2, 1, size - 4);
    return;
  }

  if (theme.id === "service_strand") {
    context.fillStyle = withAlpha(theme.roadLine, 0.44);
    for (let line = 2; line < size; line += 4) {
      context.fillRect(x + 1, y + line, size - 2, 1);
    }
    context.fillStyle = withAlpha(theme.prompt, 0.18);
    context.fillRect(x + 2, y + 3, size - 4, 1);
    context.fillStyle = withAlpha(theme.shadow, 0.3);
    if ((mapX + mapY) % 2 === 0) {
      context.fillRect(x + size / 2 - 1, y + 2, 2, size - 4);
    }
    context.fillStyle = withAlpha(theme.accent, 0.26);
    context.fillRect(x + 2, y + size - 4, size - 4, 1);
    return;
  }

  if (theme.id === "millhaven") {
    context.fillStyle = withAlpha(theme.roadLine, 0.24);
    for (let line = 3; line < size; line += 5) {
      context.fillRect(x + 1, y + line, size - 2, 1);
    }
    context.fillStyle = withAlpha(theme.window, 0.08);
    context.fillRect(x + 2, y + 2, size - 4, size - 4);
    context.fillStyle = withAlpha(theme.accent, 0.18);
    context.fillRect(x + 1, y + size - 4, size - 2, 1);
    if ((mapX + mapY) % 3 === 0) {
      context.fillStyle = withAlpha(theme.shadow, 0.18);
      context.fillRect(x + 3, y + 2, 1, size - 4);
      context.fillRect(x + size - 4, y + 2, 1, size - 4);
    }
    return;
  }

  if (theme.id === "dunwall") {
    context.fillStyle = withAlpha(theme.roadLine, 0.24);
    context.fillRect(x + 1, y + 3, size - 2, 1);
    context.fillRect(x + 1, y + size - 4, size - 2, 1);
    context.fillStyle = withAlpha(theme.prompt, 0.26);
    context.fillRect(x + size / 2 - 1, y + 2, 2, size - 4);
    if ((mapX + mapY) % 2 === 0) {
      context.fillStyle = withAlpha(theme.window, 0.08);
      context.fillRect(x + 2, y + 2, size - 4, size - 4);
    }
    context.fillStyle = withAlpha(theme.waterHi, 0.14);
    context.fillRect(x + 3 + ((mapX + tick) % 5), y + 6, 3, 1);
    context.fillStyle = withAlpha(theme.shadow, 0.45);
    context.fillRect(x + 2, y + size - 3, size - 4, 1);
    return;
  }

  if (theme.id === "vayne_cross") {
    context.fillStyle = withAlpha(theme.window, 0.08);
    context.fillRect(x + 2, y + 2, size - 4, size - 4);
    context.strokeStyle = withAlpha(theme.prompt, 0.16);
    context.strokeRect(x + 1.5, y + 1.5, size - 3, size - 3);
    context.strokeStyle = withAlpha(theme.roadLine, 0.38);
    context.beginPath();
    context.moveTo(x + 1, y + size / 2);
    context.lineTo(x + size - 1, y + size / 2);
    context.moveTo(x + size / 2, y + 1);
    context.lineTo(x + size / 2, y + size - 1);
    context.stroke();
    context.strokeStyle = withAlpha(theme.prompt, 0.22);
    context.beginPath();
    if ((mapX + mapY) % 2 === 0) {
      context.moveTo(x + 2, y + size - 3);
      context.lineTo(x + size - 3, y + 2);
    } else {
      context.moveTo(x + 2, y + 2);
      context.lineTo(x + size - 3, y + size - 3);
    }
    context.stroke();
    context.fillStyle = withAlpha(theme.accent, 0.45);
    context.fillRect(x + 2, y + size - 3, size - 4, 1);
    return;
  }

  context.fillStyle = withAlpha(theme.roadLine, 0.32);
  context.fillRect(x + ((mapX + tick) % 4), y, 1, size);
  context.fillRect(x, y + ((mapY + tick) % 4), size, 1);
}

function drawGround(context, x, y, size, theme, tick, mapX, mapY) {
  const base = theme.id === "vayne_cross"
    ? mix(theme.floor, theme.groundDark, 0.35)
    : theme.floor;
  context.fillStyle = base;
  context.fillRect(x, y, size, size);
  drawTileBevel(
    context,
    x,
    y,
    size,
    withAlpha(tint(base, 10), 0.25),
    withAlpha(tint(base, -14), 0.4)
  );

  if (theme.id === "vayne_cross") {
    context.fillStyle = withAlpha(theme.treeHi, 0.18);
    context.fillRect(x + 3, y + 3 + ((mapX + mapY) % 3), 2, 5);
    context.fillRect(x + 8, y + 5 + (mapY % 2), 2, 4);
    context.fillRect(x + 12, y + 2 + (mapX % 3), 1, 4);
    context.fillStyle = withAlpha(theme.shadow, 0.16);
    context.fillRect(x + 1, y + size - 4, size - 2, 2);
    return;
  }

  if (theme.id === "saltreach") {
    context.fillStyle = withAlpha(theme.treeHi, 0.16);
    context.fillRect(x + 3, y + 3 + ((mapX + mapY) % 2), 3, 5);
    context.fillRect(x + 9, y + 5 + (mapY % 3), 2, 4);
    context.fillStyle = withAlpha(theme.prompt, 0.12);
    context.fillRect(x + 2, y + size - 4, size - 4, 1);
    context.fillStyle = withAlpha(theme.shadow, 0.16);
    context.fillRect(x + 1, y + size - 3, size - 2, 1);
    return;
  }

  if (theme.id === "service_strand") {
    context.fillStyle = withAlpha(theme.treeHi, 0.12);
    context.fillRect(x + 3, y + 3 + ((mapX + mapY) % 2), 2, 4);
    context.fillRect(x + 10, y + 6 + (mapY % 2), 2, 3);
    context.fillStyle = withAlpha(theme.shadow, 0.18);
    context.fillRect(x + 1, y + size - 3, size - 2, 1);
    context.fillStyle = withAlpha(theme.prompt, 0.1);
    context.fillRect(x + 2, y + 2, size - 4, 1);
    return;
  }

  if (theme.id === "millhaven") {
    // ground contact line — grass grows from something
    context.fillStyle = withAlpha(theme.floorAlt, 0.42);
    context.fillRect(x, y + size - 3, size, 3);

    // 6 deterministic blade clusters, swaying with tick
    const seedX = mapX * 11 + mapY * 7;
    const blades = [
      { bx: 3,  bh: 7, tone: 0.95 },
      { bx: 7,  bh: 5, tone: 0.7  },
      { bx: 12, bh: 8, tone: 1.0  },
      { bx: 17, bh: 6, tone: 0.85 },
      { bx: 22, bh: 5, tone: 0.7  },
      { bx: 27, bh: 7, tone: 0.95 }
    ];
    for (let index = 0; index < blades.length; index += 1) {
      const blade = blades[index];
      const sway = Math.sin(tick * 1.6 + seedX * 0.13 + index * 1.1) * 1.4;
      const bx = x + blade.bx + ((seedX + index * 5) % 3);
      const topY = y + size - 4 - blade.bh;
      context.fillStyle = withAlpha(theme.treeHi, 0.55 * blade.tone);
      context.fillRect(bx + sway, topY, 1, blade.bh);
      context.fillRect(bx + sway + 1, topY + 1, 1, blade.bh - 1);
    }

    // a few darker accents for variation
    context.fillStyle = withAlpha(theme.tree, 0.45);
    context.fillRect(x + 5 + (seedX % 3), y + size - 7, 1, 3);
    context.fillRect(x + 19 + (seedX % 2), y + size - 6, 1, 2);

    context.fillStyle = withAlpha(theme.shadow, 0.18);
    context.fillRect(x + 1, y + size - 1, size - 2, 1);
    return;
  }

  if (theme.id === "dunwall") {
    context.fillStyle = withAlpha(theme.shadow, 0.58);
    const slickX = x + ((mapX * 5 + mapY * 3 + tick) % (size - 5));
    context.fillRect(slickX, y + size - 4, 5, 2);
    context.fillRect(x + 2, y + 4 + ((mapY + tick) % 3), 4, 1);
    context.fillStyle = withAlpha(theme.window, 0.08);
    context.fillRect(x + 8, y + 9, 4, 1);
    context.fillStyle = withAlpha(theme.prompt, 0.08);
    context.fillRect(x + 1, y + 2, size - 2, 1);
    return;
  }

  if (["ironholt", "graymere"].includes(theme.id)) {
    context.fillStyle = withAlpha(theme.shadow, 0.55);
    const slickX = x + ((mapX * 5 + mapY * 3 + tick) % (size - 5));
    context.fillRect(slickX, y + size - 4, 5, 2);
    context.fillRect(x + 2, y + 3 + ((mapY + tick) % 4), 3, 1);
    return;
  }

  context.fillStyle = withAlpha(theme.floorAlt, 0.52);
  for (let px = 2; px < size; px += 5) {
    context.fillRect(x + px, y + ((mapX + mapY + px + tick) % 5), 1, 2);
  }
  context.fillStyle = withAlpha(theme.shadow, 0.12);
  if ((mapX + mapY) % 2 === 0) {
    context.fillRect(x + 1, y + size - 3, size - 2, 1);
  }
}

function drawStructure(context, tile, x, y, size, theme, tick, mapX, mapY) {
  if (theme.id === "ironholt" && tile === "t") {
    context.fillStyle = "#1A0C06";
    context.fillRect(x, y, size, size);

    const pulse = 0.6 + Math.sin(tick * 0.1 + mapX * 0.3 + mapY * 0.2) * 0.4;
    const gradient = context.createRadialGradient(x + size / 2, y + size / 2, 0, x + size / 2, y + size / 2, size * 1.5);
    gradient.addColorStop(0, `rgba(255, 60, 0, ${pulse * 0.4})`);
    gradient.addColorStop(1, "rgba(0,0,0,0)");
    context.fillStyle = gradient;
    context.fillRect(x - size, y - size, size * 3, size * 3);

    context.fillStyle = pulse > 0.8 ? "#FFCC44" : "#FF6600";
    context.fillRect(x + 3, y + 6, size - 6, 5);
    context.fillStyle = withAlpha(theme.wall, 0.9);
    context.fillRect(x + 2, y + 2, size - 4, 2);
    context.fillRect(x + 2, y + size - 4, size - 4, 2);
    return;
  }

  if (theme.id === "saltreach" && tile === "t") {
    context.fillStyle = mix(theme.tree, theme.floorAlt, 0.15);
    context.fillRect(x + 1, y + 3, size - 2, size - 4);
    context.fillStyle = theme.treeHi;
    context.fillRect(x + 2, y + 4, size - 4, size - 7);
    context.fillStyle = withAlpha(theme.window, 0.18);
    context.fillRect(x + 3, y + 4, size - 8, 2);
    context.fillStyle = withAlpha(theme.shadow, 0.42);
    context.fillRect(x + 1, y + size - 4, size - 2, 1);
    return;
  }

  if (tile === "t") {
    context.fillStyle = theme.tree;
    context.fillRect(x + 1, y + 2, size - 2, size - 3);
    context.fillStyle = theme.treeHi;
    context.fillRect(x + 2, y + 3, size - 4, size - 7);
    context.fillStyle = withAlpha(theme.shadow, 0.7);
    context.fillRect(x + size / 2 - 1, y + 4, 2, size - 7);
    context.fillStyle = withAlpha(theme.window, 0.16);
    context.fillRect(x + 3, y + 4, size - 9, 2);
    return;
  }

  if (tile === "m") {
    drawPanelSurface(context, x, y, size, theme.groundDark, tint(theme.groundDark, 12), tint(theme.groundDark, -18));
    context.fillStyle = withAlpha(theme.haze, 0.18);
    context.beginPath();
    context.moveTo(x + 1, y + size - 1);
    context.lineTo(x + size / 2, y + 2);
    context.lineTo(x + size - 1, y + size - 1);
    context.closePath();
    context.fill();
    context.strokeStyle = withAlpha(theme.shadow, 0.35);
    context.beginPath();
    context.moveTo(x + size / 2 - 1, y + 4);
    context.lineTo(x + size / 2 + 2, y + size - 3);
    context.stroke();
    return;
  }

  if (["b", "d", "h", "y", "z"].includes(tile)) {
    if (theme.id === "millhaven") {
      let roof = theme.roof;
      if (tile === "h") roof = mix(theme.waterHi, theme.wall, 0.2);
      if (tile === "y") roof = mix(theme.window, theme.roof, 0.22);
      if (tile === "z") roof = mix(theme.accent, theme.roof, 0.2);

      const wallBase = mix(theme.wall, theme.haze, 0.16);
      context.fillStyle = wallBase;
      context.fillRect(x, y + 4, size, size - 4);
      // brick coursing — staggered mortar lines for concrete texture
      context.fillStyle = withAlpha(theme.shadow, 0.22);
      const courseOffset = (mapY % 2) * 6;
      context.fillRect(x, y + 11, size, 1);
      context.fillRect(x, y + 21, size, 1);
      context.fillRect(x + 6 + courseOffset, y + 6, 1, 5);
      context.fillRect(x + 18 - courseOffset, y + 12, 1, 9);
      context.fillRect(x + 4 + ((mapX * 5) % 12), y + 22, 1, 6);
      context.fillStyle = roof;
      context.fillRect(x, y, size, 5);
      context.fillStyle = withAlpha(theme.window, 0.16);
      context.fillRect(x + 1, y + 1, size - 2, 1);
      context.fillStyle = withAlpha(theme.shadow, 0.28);
      context.fillRect(x, y + 5, size, 1);
      // soft top-left bevel only — no harsh right/bottom grid lines
      context.fillStyle = withAlpha(theme.window, 0.18);
      context.fillRect(x, y, size, 1);
      context.fillRect(x, y, 1, size);

      if (tile === "d") {
        context.fillStyle = theme.door;
        context.fillRect(x + 4, y + 7, size - 8, size - 7);
        context.fillStyle = withAlpha(theme.window, 0.35);
        context.fillRect(x + 3, y + 6, size - 6, 1);
        context.fillStyle = withAlpha(theme.prompt, 0.2);
        context.fillRect(x + 6, y + 9, size - 12, 2);
      } else {
        context.fillStyle = withAlpha(theme.window, 0.42);
        context.fillRect(x + 3, y + 7, 3, 3);
        context.fillRect(x + size - 6, y + 7, 3, 3);
        context.fillStyle = withAlpha(theme.accent, 0.18);
        context.fillRect(x + 2, y + 6, size - 4, 1);
        if (tile === "y" || tile === "z") {
          context.fillStyle = withAlpha(tile === "y" ? theme.window : theme.accent, 0.28);
          context.fillRect(x + 2, y + 10, size - 4, 1);
        }
      }
      // south-face cast shadow — gives the wall perceptible depth
      context.fillStyle = "rgba(0, 0, 0, 0.32)";
      context.fillRect(x, y + size - 3, size, 3);
      context.fillStyle = "rgba(0, 0, 0, 0.18)";
      context.fillRect(x, y + size - 4, size, 1);
      return;
    }

    if (theme.id === "service_strand") {
      let roof = mix(theme.roof, theme.shadow, 0.08);
      if (tile === "h") roof = mix(theme.window, theme.roof, 0.18);
      if (tile === "y") roof = mix(theme.accent, theme.roof, 0.26);
      if (tile === "z") roof = mix(theme.waterHi, theme.roof, 0.2);

      context.fillStyle = mix(theme.wall, theme.sand, 0.14);
      context.fillRect(x, y + 4, size, size - 4);
      context.fillStyle = roof;
      context.fillRect(x, y, size, 5);
      context.fillStyle = withAlpha(theme.shadow, 0.36);
      context.fillRect(x, y + 5, size, 1);
      context.fillStyle = withAlpha(theme.window, 0.18);
      context.fillRect(x + 1, y + 1, size - 2, 1);
      drawTileBevel(context, x, y, size, withAlpha(theme.window, 0.18), withAlpha(theme.shadow, 0.34), 1);

      context.fillStyle = withAlpha(theme.roadLine, 0.36);
      context.fillRect(x + 2, y + 6, size - 4, 1);
      context.fillRect(x + 2, y + 9, size - 4, 1);

      if (tile === "d") {
        context.fillStyle = theme.door;
        context.fillRect(x + 4, y + 7, size - 8, size - 7);
        context.fillStyle = withAlpha(theme.prompt, 0.24);
        context.fillRect(x + 3, y + 6, size - 6, 1);
        context.fillStyle = withAlpha(theme.window, 0.18);
        context.fillRect(x + 5, y + 8, size - 10, 2);
      } else {
        context.fillStyle = withAlpha(theme.window, 0.3);
        context.fillRect(x + 3, y + 7, size - 6, 2);
        if (tile === "y" || tile === "z") {
          context.fillStyle = withAlpha(tile === "y" ? theme.accent : theme.waterHi, 0.34);
          context.fillRect(x + 2, y + 11, size - 4, 1);
        }
      }
      return;
    }

    if (theme.id === "ironholt") {
      let roof = theme.wall;
      if (tile === "y") roof = mix(theme.accent, theme.wall, 0.32);
      if (tile === "z") roof = mix(theme.window, theme.wall, 0.18);
      if (tile === "h") roof = mix(theme.floorAlt, theme.wall, 0.22);

      context.fillStyle = mix(theme.floorAlt, theme.wall, 0.08);
      context.fillRect(x, y + 4, size, size - 4);
      context.fillStyle = roof;
      context.fillRect(x, y, size, 5);
      context.fillStyle = withAlpha(theme.shadow, 0.6);
      context.fillRect(x, y + 5, size, 1);
      context.fillStyle = withAlpha(theme.window, 0.14);
      context.fillRect(x + 1, y + 1, size - 2, 1);
      context.fillStyle = withAlpha(theme.shadow, 0.44);
      context.fillRect(x + 2, y + 6, 1, size - 7);
      context.fillRect(x + size - 3, y + 6, 1, size - 7);
      drawTileBevel(context, x, y, size, withAlpha(theme.window, 0.14), withAlpha(theme.shadow, 0.42), 1);

      if (tile === "d") {
        context.fillStyle = theme.door;
        context.fillRect(x + 4, y + 7, size - 8, size - 7);
        context.fillStyle = withAlpha(theme.window, 0.34);
        context.fillRect(x + 3, y + 6, size - 6, 2);
        context.fillStyle = withAlpha(theme.accent, 0.32);
        context.fillRect(x + 2, y + size - 4, size - 4, 1);
      } else {
        context.fillStyle = withAlpha(theme.window, 0.3);
        context.fillRect(x + 4, y + 7, 3, 2);
        context.fillRect(x + size - 7, y + 7, 3, 2);
        context.fillStyle = withAlpha(theme.shadow, 0.46);
        context.fillRect(x + 2, y + 10, size - 4, 1);
        if (tile === "y" || tile === "z") {
          context.fillStyle = withAlpha(tile === "y" ? theme.accent : theme.window, 0.24);
          context.fillRect(x + 3, y + 11, size - 6, 2);
        }
      }
      return;
    }

    const wall = theme.id === "ironholt"
      ? theme.floorAlt
      : theme.id === "dunwall"
        ? mix(theme.wall, theme.floorAlt, 0.38)
        : theme.id === "saltreach"
          ? mix(theme.wall, theme.haze, 0.18)
          : theme.wall;
    let roof = theme.id === "ironholt" ? theme.wall : theme.roof;

    if (theme.id !== "ironholt") {
      if (tile === "h") roof = theme.id === "dunwall" ? mix(theme.waterHi, theme.shadow, 0.35) : mix(theme.waterHi, theme.window, 0.18);
      if (tile === "y") roof = theme.id === "dunwall" ? mix(theme.accent, theme.roof, 0.28) : mix(theme.accent, theme.roof, 0.16);
      if (tile === "z") roof = theme.id === "dunwall" ? mix(theme.water, theme.roof, 0.35) : mix(theme.water, theme.shadow, 0.2);
    }

    context.fillStyle = wall;
    context.fillRect(x, y + 4, size, size - 4);
    // theme-specific brick / plank coursing for surface texture
    if (theme.id === "saltreach") {
      context.fillStyle = withAlpha(theme.shadow, 0.32);
      context.fillRect(x, y + 13, size, 1);
      context.fillRect(x, y + 23, size, 1);
      context.fillStyle = withAlpha("#3a1c0c", 0.22);
      context.fillRect(x + 4 + ((mapX * 7) % 18), y + 7, 1, 6);
      context.fillRect(x + 14 - ((mapY * 5) % 8), y + 14, 1, 9);
      context.fillRect(x + 22 + ((mapX + mapY) % 6), y + 24, 1, 5);
    } else if (theme.id === "dunwall") {
      context.fillStyle = withAlpha(theme.shadow, 0.4);
      context.fillRect(x, y + 12, size, 1);
      context.fillRect(x, y + 22, size, 1);
    }
    context.fillStyle = roof;
    context.fillRect(x, y, size, 5);
    context.fillStyle = withAlpha(theme.shadow, 0.55);
    context.fillRect(x, y + 5, size, 1);
    context.fillStyle = withAlpha(theme.window, 0.14);
    context.fillRect(x + 1, y + 1, size - 2, 1);
    // soft top-left highlight only — no harsh grid lines
    context.fillStyle = withAlpha(theme.window, 0.16);
    context.fillRect(x, y, size, 1);
    context.fillRect(x, y, 1, size);
    if (tile === "d") {
      context.fillStyle = theme.id === "ironholt" ? theme.door : withAlpha(theme.door, 0.95);
      context.fillRect(x + 4, y + 7, size - 8, size - 7);
      context.fillStyle = withAlpha(theme.lamp, 0.85);
      context.fillRect(x + 6, y + 8, size - 12, 2);
    } else {
      if ((mapX + mapY) % 2 === 0 && !["y", "z"].includes(tile)) {
        context.fillStyle = withAlpha(theme.window, 0.4);
        context.fillRect(x + 4, y + 7, 3, 3);
        context.fillRect(x + size - 7, y + 7, 3, 3);
      }
      if (tile === "y") {
        context.fillStyle = theme.prompt;
        context.fillRect(x + size / 2 - 1, y + 8, 2, 6);
        context.fillRect(x + size / 2 - 3, y + 10, 6, 2);
      }
      if (tile === "z") {
        context.fillStyle = theme.accent;
        context.fillRect(x + 2, y + 6, size - 4, 4);
        context.fillStyle = theme.door;
        context.fillRect(x + 2, y + 10, size - 4, 1);
      }
    }
    if (theme.id === "saltreach") {
      context.fillStyle = withAlpha(theme.window, tile === "d" ? 0.3 : 0.22);
      context.fillRect(x + 2, y + 6, size - 4, 1);
      context.fillStyle = withAlpha(theme.prompt, tile === "y" ? 0.32 : 0.16);
      context.fillRect(x + 2, y + 8, size - 4, 1);
    }
    if (theme.id === "dunwall") {
      context.fillStyle = withAlpha(theme.shadow, 0.46);
      context.fillRect(x + 2, y + 6, size - 4, 1);
      context.fillStyle = withAlpha(theme.window, 0.18);
      context.fillRect(x + 3, y + 8, size - 6, 2);
      if (tile === "y" || tile === "z") {
        context.fillStyle = withAlpha(tile === "y" ? theme.accent : theme.waterHi, 0.35);
        context.fillRect(x + 2, y + 11, size - 4, 1);
      }
    }
    // south-face cast shadow — gives the wall perceptible depth
    context.fillStyle = "rgba(0, 0, 0, 0.34)";
    context.fillRect(x, y + size - 3, size, 3);
    context.fillStyle = "rgba(0, 0, 0, 0.18)";
    context.fillRect(x, y + size - 4, size, 1);
    return;
  }

  if (tile === "q" || tile === "u" || tile === "c" || tile === "f" || tile === "v") {
    const interiorBase = tile === "q" ? theme.groundDark : tile === "v" ? theme.accent : theme.floor;
    context.fillStyle = interiorBase;
    context.fillRect(x, y, size, size);
    if (tile === "u" || tile === "c") {
      context.fillStyle = withAlpha(theme.wall, 0.8);
      context.fillRect(x + 2, y + 2, size - 4, size - 4);
    }
    if (tile === "f") {
      context.fillStyle = withAlpha(theme.roadLine, 0.25);
      for (let line = 0; line < size; line += 4) {
        context.fillRect(x, y + line, size, 1);
      }
    }
    if (tile === "v") {
      context.fillStyle = withAlpha(theme.prompt, 0.35);
      context.fillRect(x + 3, y + 2, 2, size - 4);
      context.fillRect(x + size - 5, y + 2, 2, size - 4);
    }
  }
}

function drawObstacle(context, tile, x, y, size, theme, tick, mapX, mapY, state) {
  // Always draw the road base first since obstacles sit on the path
  drawRoad(context, x, y, size, theme, tick, mapX, mapY);
  
  if (tile === 'V' && !state?.world?.switches?.['verdant_vines_cleared']) {
     // Verdant Vines appearance
     context.fillStyle = "#2D5A27"; // Dark thick green
     context.fillRect(x, y + 4, size, size - 4);
     context.fillStyle = "#4CAF50"; // Bright vine highlight
     context.fillRect(x, y, size, 5);
     // Swirling pattern
     context.fillStyle = withAlpha("#1B3B18", 0.6);
     context.fillRect(x + 2, y + 6, size - 4, 2);
     context.fillRect(x + 4, y + 10, size - 8, 2);
  }
  
  if (tile === 'R' && !state?.world?.switches?.['rocks_smashed']) {
     // Cracked Rock appearance
     context.fillStyle = "#5A524A"; // Dark brown/gray rock base
     context.fillRect(x + 1, y + 2, size - 2, size - 2);
     context.fillStyle = "#8D8276"; // Rock face highlight
     context.fillRect(x + 2, y + 3, size - 4, size - 6);
     // Distinct jagged crack down the middle
     context.fillStyle = "#332D28";
     context.fillRect(x + size / 2 - 1, y + 3, 2, 4);
     context.fillRect(x + size / 2, y + 7, 2, size - 10);
     context.fillRect(x + size / 2 - 2, y + size - 5, 2, 3);
  }
}

function drawWater(context, x, y, size, theme, tick, mapX, mapY) {
  const gradient = context.createLinearGradient(x, y, x, y + size);
  gradient.addColorStop(0, tint(theme.waterHi, 8));
  gradient.addColorStop(0.45, theme.water);
  gradient.addColorStop(1, tint(theme.water, -16));
  context.fillStyle = gradient;
  context.fillRect(x, y, size, size);

  // Three sine wave bands sliding horizontally with per-band parallax
  const bandSpec = [
    { yBase: 6, speed: 1.4, amp: 1.6, alpha: 0.5 },
    { yBase: 14, speed: 1.0, amp: 2.0, alpha: 0.42 },
    { yBase: 22, speed: 1.7, amp: 1.4, alpha: 0.34 }
  ];
  for (let band = 0; band < bandSpec.length; band += 1) {
    const spec = bandSpec[band];
    const phase = tick * spec.speed + mapX * 0.6 + mapY * 0.4 + band * 1.7;
    const offsetY = Math.sin(phase) * spec.amp;
    context.fillStyle = withAlpha(theme.waterHi, spec.alpha);
    context.fillRect(x + 1, y + spec.yBase + offsetY, size - 2, 1);
  }

  // Foam crest on top band
  const crestPhase = tick * 1.4 + mapX * 0.6;
  context.fillStyle = withAlpha(tint(theme.waterHi, 36), 0.55);
  context.fillRect(x + 1, y + 5 + Math.sin(crestPhase) * 1.6, size - 2, 1);

  // Specular glints — two wandering pixels
  const glintAlpha = 0.4 + Math.sin(tick * 2 + mapX) * 0.2;
  context.fillStyle = `rgba(255, 255, 255, ${glintAlpha * 0.55})`;
  context.fillRect(x + 4 + ((mapX * 3 + Math.floor(tick)) % (size - 6)), y + 9, 1, 1);
  context.fillRect(x + 8 + ((mapY * 5 + Math.floor(tick * 0.7)) % (size - 10)), y + 18, 1, 1);

  // Depth darken near south edge
  context.fillStyle = withAlpha(theme.shadow, 0.22);
  context.fillRect(x, y + size - 2, size, 2);
}

function drawLightOverlay(context, tile, x, y, size, theme, tick) {
  if (!["d", "t"].includes(tile)) {
    return;
  }

  const pulse = theme.id === "ironholt"
    ? 0.55 + Math.sin(tick * 0.08 + x * 0.01) * 0.2
    : 0.45 + Math.sin(tick * 0.04 + x * 0.02) * 0.08;
  const radius = theme.id === "ironholt" ? size * 2.2 : size * 1.6;
  const gradient = context.createRadialGradient(x + size / 2, y + size / 2, 0, x + size / 2, y + size / 2, radius);
  gradient.addColorStop(0, withAlpha(theme.window, pulse * 0.35));
  gradient.addColorStop(1, withAlpha(theme.window, 0));
  context.fillStyle = gradient;
  context.fillRect(x - radius / 2, y - radius / 2, radius * 1.5, radius * 1.5);
}

export function getFieldShellStyle(theme) {
  return {
    "--field-shell-top": theme.skyTop,
    "--field-shell-bottom": theme.groundLight,
    "--field-shell-gloss": withAlpha(theme.haze, 0.22),
    "--field-shell-shadow": withAlpha(theme.shadow, 0.85),
    "--field-frame": withAlpha(theme.groundDark, 0.9),
    "--field-screen": theme.groundDark,
    "--field-badge-bg": withAlpha(theme.floorAlt, 0.84),
    "--field-badge-border": withAlpha(theme.prompt, 0.28),
    "--field-badge-text": theme.prompt,
    "--field-chassis-label": `"${theme.name.toUpperCase()}"`
  };
}

export function getStepDuration(baseDuration, theme, tile) {
  if (theme.id === "saltreach" && tile === "p") {
    return baseDuration * 0.9;
  }
  if (theme.id === "ironholt" && tile === "p") {
    return baseDuration * 1.05;
  }
  if (theme.id === "dunwall" && tile === "g") {
    return baseDuration * 1.12;
  }
  return baseDuration;
}

export function drawBackdrop({ context, width, height, theme, tick }) {
  const gradient = context.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, theme.skyTop);
  gradient.addColorStop(0.52, theme.skyBottom);
  gradient.addColorStop(1, theme.groundDark);
  context.fillStyle = gradient;
  context.fillRect(0, 0, width, height);

  context.fillStyle = withAlpha(theme.haze, 0.12);
  context.fillRect(0, height * 0.12, width, height * 0.18);
  context.fillRect(0, height * 0.48, width, 2);

  if (theme.id === "vayne_cross") {
    context.fillStyle = withAlpha(theme.prompt, 0.1);
    for (let row = 0; row < 4; row += 1) {
      context.fillRect(0, 18 + row * 22 + (tick % 5), width, 1);
    }
    context.fillStyle = withAlpha(theme.shadow, 0.18);
    context.fillRect(0, height * 0.6, width, height * 0.16);
    context.fillStyle = withAlpha(theme.window, 0.08);
    for (let panel = 0; panel < width; panel += 28) {
      context.fillRect(panel, height * 0.22, 1, height * 0.36);
    }
  } else if (theme.id === "saltreach") {
    context.fillStyle = withAlpha(theme.accent, 0.14);
    context.fillRect(0, height * 0.36, width, height * 0.08);
    context.fillStyle = withAlpha(theme.waterHi, 0.06);
    context.fillRect(0, height * 0.66, width, height * 0.16);
    context.fillStyle = withAlpha(theme.window, 0.08);
    for (let light = 0; light < width; light += 36) {
      context.fillRect(light + 8, height * 0.3, 4, 10);
      context.fillRect(light + 16, height * 0.28, 3, 8);
    }
  } else if (theme.id === "dunwall") {
    context.fillStyle = withAlpha(theme.window, 0.08);
    for (let tower = 0; tower < width; tower += 26) {
      context.fillRect(tower + 4, height * 0.22, 3, height * 0.18);
      context.fillRect(tower + 10, height * 0.26, 2, height * 0.12);
    }
    context.fillStyle = withAlpha(theme.accent, 0.1);
    context.fillRect(0, height * 0.56, width, height * 0.05);
    context.fillStyle = withAlpha(theme.waterHi, 0.05);
    context.fillRect(0, height * 0.72, width, height * 0.1);
  } else if (theme.id === "service_strand") {
    context.fillStyle = withAlpha(theme.accent, 0.18);
    context.fillRect(0, height * 0.34, width, height * 0.1);
    context.fillStyle = withAlpha(theme.window, 0.08);
    for (let mast = 0; mast < width; mast += 32) {
      context.fillRect(mast + 10, height * 0.22, 2, height * 0.2);
      context.fillRect(mast + 6, height * 0.24, 10, 2);
    }
    context.fillStyle = withAlpha(theme.waterHi, 0.1);
    context.fillRect(0, height * 0.72, width, height * 0.12);
  } else if (theme.id === "millhaven") {
    context.fillStyle = withAlpha(theme.haze, 0.16);
    context.fillRect(0, height * 0.24, width, height * 0.12);
    context.fillStyle = withAlpha(theme.treeHi, 0.12);
    context.fillRect(0, height * 0.62, width, height * 0.08);
    context.fillStyle = withAlpha(theme.window, 0.08);
    for (let home = 0; home < width; home += 26) {
      context.fillRect(home + 4, height * 0.34, 12, 8);
      context.fillRect(home + 18, height * 0.32, 10, 10);
    }
  } else if (theme.id === "ironholt") {
    context.fillStyle = withAlpha(theme.window, 0.08);
    for (let stack = 0; stack < width; stack += 34) {
      context.fillRect(stack + 5, height * 0.18, 6, height * 0.26);
      context.fillRect(stack + 16, height * 0.26, 18, height * 0.12);
    }
    context.fillStyle = withAlpha(theme.accent, 0.12);
    context.fillRect(0, height * 0.58, width, height * 0.06);
  }
}

export function drawBaseTile({ context, tile, x, y, size, tick, mapX, mapY, theme, state }) {
  if (!drawSovereignAtlasTile({ context, tile, x, y, size, tick, mapX, mapY, theme, state })) {
    switch (tile) {
      case "g":
        drawGround(context, x, y, size, theme, tick, mapX, mapY);
        break;
      case "p":
        drawRoad(context, x, y, size, theme, tick, mapX, mapY);
        break;
      case "V":
      case "R":
        drawObstacle(context, tile, x, y, size, theme, tick, mapX, mapY, state);
        break;
      case "s":
        drawPanelSurface(context, x, y, size, theme.sand, tint(theme.sand, 12), tint(theme.sand, -16));
        context.fillStyle = withAlpha(theme.roadLine, 0.22);
        for (let px = 1; px < size; px += 5) {
          context.fillRect(x + px, y + 3, 1, 1);
          context.fillRect(x + ((px + 2) % size), y + 10, 1, 1);
        }
        break;
      case "w":
        drawWater(context, x, y, size, theme, tick, mapX, mapY);
        break;
      default:
        drawStructure(context, tile, x, y, size, theme, tick, mapX, mapY);
    }
  }

  drawLightOverlay(context, tile, x, y, size, theme, tick);
}

export function drawOverheadTile({ context, tile, x, y, size, tick, mapX, mapY, theme }) {
  if (["dunwall", "ironholt", "vayne_cross", "saltreach", "service_strand", "millhaven"].includes(theme.id) && ["p", "b", "d", "g", "h", "y", "z"].includes(tile)) {
    const shadowAlpha = theme.id === "ironholt" ? 0.24 : theme.id === "vayne_cross" ? 0.14 : 0.18;
    if ((mapX + mapY) % 4 === 0) {
      context.fillStyle = withAlpha("#000000", shadowAlpha);
      context.fillRect(x, y, size, 4);
    }
  }

  switch (theme.overhead) {
    case "wires":
      if (mapY % 3 === 0) {
        context.strokeStyle = withAlpha(theme.shadow, 0.35);
        context.beginPath();
        context.moveTo(x, y + 2 + Math.sin((tick + mapX) * 0.08));
        context.lineTo(x + size, y + 1 + Math.sin((tick + mapY) * 0.08));
        context.stroke();
      }
      break;
    case "bridge":
    case "bridges":
      if (mapX % 5 === 0) {
        context.fillStyle = withAlpha(theme.shadow, 0.18);
        context.fillRect(x, y, size, size / 3);
      }
      break;
    case "heat":
      if ((mapX + mapY) % 3 === 0) {
        context.fillStyle = withAlpha(theme.window, 0.08);
        context.fillRect(x + ((tick + mapX) % 4), y, 1, size);
      }
      break;
    case "rigging":
      if (mapY % 4 === 0) {
        context.strokeStyle = withAlpha(theme.prompt, 0.12);
        context.beginPath();
        context.moveTo(x, y + 2);
        context.lineTo(x + size, y + 5);
        context.stroke();
      }
      break;
    case "watchlines":
      if ((mapX + mapY) % 6 === 0) {
        context.fillStyle = withAlpha(theme.accent, 0.18);
        context.fillRect(x + size - 2, y, 1, size);
      }
      break;
    case "mist":
    case "veil":
      context.fillStyle = withAlpha(theme.haze, 0.06);
      context.fillRect(x, y, size, size / 3);
      break;
    case "snow":
      if ((mapX * 3 + mapY + tick) % 11 === 0) {
        context.fillStyle = withAlpha("#ffffff", 0.25);
        context.fillRect(x + 3, y + 1, 2, 2);
      }
      break;
    case "fracture":
      if ((mapX + mapY) % 5 === 0) {
        context.strokeStyle = withAlpha(theme.prompt, 0.2);
        context.beginPath();
        context.moveTo(x + size / 2, y);
        context.lineTo(x + size / 2 + Math.sin(tick * 0.05 + mapX) * 2, y + size);
        context.stroke();
      }
      break;
    default:
      break;
  }
}

export function drawAtmosphere({ context, width, height, theme, timestamp }) {
  const time = timestamp * 0.00022;
  const density = theme.id === "ironholt" ? 5 : theme.id === "dunwall" ? 4 : theme.id === "graymere" ? 4 : 3;
  const cloudColor = withAlpha(theme.smog, theme.id === "ironholt" ? 0.2 : 0.12);

  // Per-location vignette fog — soft edge darkening with theme-tinted color
  const vignetteSpec = {
    millhaven:      { color: "rgba(20, 30, 40, 0.32)",   strength: 0.8 },
    saltreach:      { color: "rgba(14, 24, 32, 0.42)",   strength: 0.95 },
    service_strand: { color: "rgba(30, 18, 12, 0.32)",   strength: 0.8 },
    graymere:       { color: "rgba(18, 14, 26, 0.5)",    strength: 1.05 },
    embermoor:      { color: "rgba(28, 12, 6, 0.36)",    strength: 0.85 },
    dunwall:        { color: "rgba(8, 10, 14, 0.4)",     strength: 0.9 },
    ironholt:       { color: "rgba(10, 6, 4, 0.42)",     strength: 0.9 },
    vayne_cross:    { color: "rgba(14, 22, 26, 0.26)",   strength: 0.75 },
    cresthaven:     { color: "rgba(220, 230, 240, 0.18)", strength: 0.7 }
  }[theme.id];

  if (vignetteSpec) {
    const cx = width / 2;
    const cy = height / 2;
    const inner = Math.min(width, height) * 0.32;
    const outer = Math.max(width, height) * 0.78 * vignetteSpec.strength;
    const vignette = context.createRadialGradient(cx, cy, inner, cx, cy, outer);
    vignette.addColorStop(0, "rgba(0, 0, 0, 0)");
    vignette.addColorStop(1, vignetteSpec.color);
    context.save();
    context.fillStyle = vignette;
    context.fillRect(0, 0, width, height);
    context.restore();
  }

  context.save();
  context.fillStyle = cloudColor;
  for (let index = 0; index < density; index += 1) {
    const drift = (time * 70 + index * 90) % (width + 140);
    const cloudX = drift - 120;
    const cloudY = 16 + index * 28 + Math.sin(time * 4 + index) * 10;
    context.globalAlpha = 0.12 + (index % 2) * 0.03;
    context.beginPath();
    context.ellipse(cloudX, cloudY, 90, 24, 0, 0, Math.PI * 2);
    context.fill();
  }

  if (theme.id === "ironholt") {
    const pulse = 0.08 + Math.sin(timestamp * 0.006) * 0.02;
    context.globalAlpha = 1;
    context.fillStyle = withAlpha(theme.window, pulse);
    context.fillRect(0, 0, width, height);
    const cranePos = ((time * 95) % (width + 140)) - 110;
    context.fillStyle = "rgba(8, 10, 14, 0.42)";
    context.fillRect(cranePos, 10, 76, 4);
    context.fillRect(cranePos + 44, 10, 3, 34);
    context.fillRect(cranePos + 39, 38, 12, 4);
    context.fillStyle = withAlpha(theme.accent, 0.1);
    for (let stripe = 0; stripe < 5; stripe += 1) {
      const y = 18 + stripe * 22 + Math.sin(time * 18 + stripe) * 3;
      context.fillRect(0, y, width, 1);
    }
  } else if (theme.id === "saltreach") {
    context.fillStyle = withAlpha(theme.waterHi, 0.08);
    for (let band = 0; band < 4; band += 1) {
      const offset = (time * 90 + band * 42) % (width + 80);
      context.beginPath();
      context.ellipse(offset - 40, height - 22 - band * 8, 54, 12, 0, 0, Math.PI * 2);
      context.fill();
    }
    context.fillStyle = withAlpha(theme.accent, 0.12);
    for (let lamp = 0; lamp < 4; lamp += 1) {
      const lampX = 18 + lamp * 34 + Math.sin(time * 5 + lamp) * 3;
      const lampY = 28 + (lamp % 2) * 6;
      context.fillRect(lampX, lampY, 2, 9);
      context.fillRect(lampX - 3, lampY, 8, 2);
    }
  } else if (theme.id === "dunwall") {
    context.fillStyle = withAlpha(theme.window, 0.07);
    for (let lamp = 0; lamp < 5; lamp += 1) {
      const lampX = 20 + lamp * 30 + Math.sin(time * 4 + lamp) * 2;
      const lampY = 24 + (lamp % 2) * 7;
      context.fillRect(lampX, lampY, 2, 8);
      context.fillRect(lampX, lampY + 10, 2, 10);
    }
    context.fillStyle = withAlpha(theme.waterHi, 0.05);
    for (let slick = 0; slick < 4; slick += 1) {
      const slickX = ((time * 70) + slick * 58) % (width + 60) - 30;
      context.fillRect(slickX, height - 18 - slick * 4, 22, 2);
    }
  } else if (theme.id === "service_strand") {
    context.fillStyle = withAlpha(theme.waterHi, 0.12);
    for (let band = 0; band < 4; band += 1) {
      const offset = (time * 92 + band * 36) % (width + 70);
      context.fillRect(offset - 30, height - 16 - band * 6, 28, 2);
    }
    context.fillStyle = withAlpha(theme.prompt, 0.14);
    for (let lamp = 0; lamp < 4; lamp += 1) {
      const lampX = 16 + lamp * 34 + Math.sin(time * 4 + lamp) * 2;
      context.fillRect(lampX, 22 + (lamp % 2) * 5, 2, 8);
      context.fillRect(lampX - 3, 22 + (lamp % 2) * 5, 8, 1);
    }
  } else if (theme.id === "millhaven") {
    context.fillStyle = withAlpha(theme.haze, 0.08);
    for (let drift = 0; drift < 4; drift += 1) {
      const offset = (time * 54 + drift * 62) % (width + 80);
      context.beginPath();
      context.ellipse(offset - 40, 24 + drift * 18, 52, 11, 0, 0, Math.PI * 2);
      context.fill();
    }
    context.fillStyle = withAlpha(theme.window, 0.1);
    for (let pane = 0; pane < 6; pane += 1) {
      const paneX = 10 + pane * 24 + Math.sin(time * 3 + pane) * 2;
      context.fillRect(paneX, 28 + (pane % 2) * 10, 2, 2);
    }
  } else if (theme.id === "cresthaven") {
    context.strokeStyle = withAlpha("#ffffff", 0.16);
    context.lineWidth = 1;
    for (let gust = 0; gust < 8; gust += 1) {
      const x = ((time * 180) + gust * 38) % (width + 50) - 25;
      const y = 14 + gust * 10 + Math.sin(time * 12 + gust) * 4;
      context.beginPath();
      context.moveTo(x, y);
      context.lineTo(x + 18, y + 2);
      context.stroke();
    }
  } else if (theme.id === "millhaven_break") {
    const pulse = 0.08 + Math.sin(timestamp * 0.008) * 0.04;
    context.fillStyle = withAlpha(theme.accent, pulse);
    context.fillRect(0, 0, width, height);
    context.fillStyle = withAlpha(theme.prompt, 0.28);
    for (let ember = 0; ember < 6; ember += 1) {
      const x = ((ember * 34) + Math.sin(time * 7 + ember) * 20 + width) % width;
      const y = ((time * 28 * (1 + ember * 0.08)) + ember * 16) % height;
      context.fillRect(x, y, 2, 2);
    }
    context.strokeStyle = withAlpha(theme.prompt, 0.2);
    for (let index = 0; index < 5; index += 1) {
      const x = 18 + index * 28 + Math.sin(time * 16 + index) * 6;
      context.beginPath();
      context.moveTo(x, 0);
      context.lineTo(x + Math.sin(time * 12 + index) * 6, height);
      context.stroke();
    }
  }
  context.restore();
}

export function drawActorReflection({ context, x, y, size, theme }) {
  if (theme.id !== "vayne_cross") {
    return;
  }

  context.save();
  context.globalAlpha = 0.15;
  context.fillStyle = withAlpha(theme.prompt, 0.4);
  context.fillRect(x + 4, y + size - 2, size - 8, 4);
  context.restore();
}

export function drawContextPrompt({ context, prompt, cameraX, cameraY, tileSize, theme, timestamp }) {
  if (!prompt) {
    return;
  }

  const pulse = 0.6 + Math.sin(timestamp * 0.01) * 0.15;
  const px = Math.round((prompt.x - cameraX) * tileSize + tileSize / 2);
  const py = Math.round((prompt.y - cameraY) * tileSize - 6);
  const label = String(prompt.label ?? prompt.type ?? "").toUpperCase();
  const header = prompt.type === "warp"
    ? "ENTER"
    : prompt.type === "sign"
      ? "READ"
      : prompt.type === "pickup"
        ? "TAKE"
      : prompt.type === "switch"
        ? "CHECK"
      : prompt.type === "sentinel"
        ? "SCAN"
        : "PROMPT";
  const borderColor = prompt.type === "sentinel"
    ? "rgba(255, 122, 122, 0.72)"
    : prompt.type === "pickup"
      ? withAlpha(theme.window, 0.82)
    : prompt.type === "switch"
      ? withAlpha(theme.accent, 0.82)
    : prompt.type === "warp"
      ? withAlpha(theme.accent, 0.72)
      : withAlpha(theme.prompt, 0.6);
  const labelColor = prompt.type === "warp"
    ? withAlpha(theme.window, 0.98)
    : prompt.type === "pickup"
      ? withAlpha(theme.window, 0.95)
    : prompt.type === "sentinel"
      ? "rgba(255, 214, 214, 0.96)"
      : withAlpha(theme.haze, 0.95);
  const headerFont = '7px "Courier New", monospace';
  const labelFont = '7px "Courier New", monospace';
  const maxLabelWidth = 58;

  context.save();
  context.font = labelFont;
  const labelLines = wrapCanvasText(context, label, maxLabelWidth, 2);
  const widestLabel = labelLines.reduce((width, line) => Math.max(width, context.measureText(line).width), 0);
  context.font = headerFont;
  const widestText = Math.max(context.measureText(header).width, widestLabel);
  const boxWidth = clamp(Math.ceil(widestText + 16), 44, 78);
  const boxHeight = 7 + labelLines.length * 7 + 6;
  const originX = clamp(px - boxWidth / 2, 2, context.canvas.width - boxWidth - 2);
  const originY = clamp(py - boxHeight - 4, 4, context.canvas.height - boxHeight - 2);

  context.translate(originX, originY);
  context.fillStyle = withAlpha(theme.groundDark, 0.88);
  context.strokeStyle = borderColor;
  context.lineWidth = 1;
  context.beginPath();
  context.roundRect(0, 0, boxWidth, boxHeight, 6);
  context.fill();
  context.stroke();
  context.fillStyle = prompt.type === "sentinel"
    ? `rgba(255, 160, 160, ${pulse})`
    : prompt.type === "pickup"
      ? withAlpha(theme.window, pulse)
      : withAlpha(theme.prompt, pulse);
  context.font = headerFont;
  context.textAlign = "center";
  context.textBaseline = "top";
  context.fillText(header, boxWidth / 2, 3);
  context.fillStyle = labelColor;
  context.font = labelFont;
  let lineY = 10;
  for (const line of labelLines) {
    context.fillText(line, boxWidth / 2, lineY);
    lineY += 7;
  }
  context.restore();
}

export function drawWarpMarker({ context, x, y, size, theme, timestamp, warp, tile, mapWidth, mapHeight }) {
  if (!context || !warp) {
    return;
  }

  const pulse = 0.5 + Math.sin(timestamp * 0.008 + warp.x * 0.7 + warp.y * 0.45) * 0.18;
  const atLeft = warp.x === 0;
  const atRight = warp.x === mapWidth - 1;
  const atTop = warp.y === 0;
  const atBottom = warp.y === mapHeight - 1;
  const edgeWarp = atLeft || atRight || atTop || atBottom;
  const frameColor = withAlpha(theme.accent, 0.55 + pulse * 0.2);
  const panelColor = withAlpha(theme.groundDark, 0.55);
  const glowColor = theme.id === "ironholt"
    ? withAlpha(theme.prompt, 0.38 + pulse * 0.12)
    : withAlpha(theme.window, 0.28 + pulse * 0.14);
  const doorWarp = !edgeWarp && tile === "d";

  context.save();

  if (edgeWarp) {
    context.fillStyle = panelColor;
    context.fillRect(x + 1, y + 1, size - 2, size - 2);
    context.strokeStyle = frameColor;
    context.lineWidth = 1;
    context.strokeRect(x + 1.5, y + 1.5, size - 3, size - 3);
    context.fillStyle = glowColor;
    if (atLeft || atRight) {
      context.fillRect(x, y + size - 3, size, 2);
      const edgeX = atLeft ? x + 2 : x + size - 4;
      context.fillRect(edgeX, y + 2, 2, size - 5);
    } else {
      context.fillRect(x + 1, y + size - 3, size - 2, 2);
      const edgeY = atTop ? y + 2 : y + size - 4;
      context.fillRect(x + 2, edgeY, size - 4, 2);
    }

    const centerX = x + size / 2;
    const centerY = y + size / 2;
    context.fillStyle = frameColor;
    for (let step = 0; step < 2; step += 1) {
      const offset = step * 4;
      context.beginPath();
      if (atLeft) {
        context.moveTo(x + 4 + offset, centerY);
        context.lineTo(x + 8 + offset, centerY - 3);
        context.lineTo(x + 8 + offset, centerY + 3);
      } else if (atRight) {
        context.moveTo(x + size - 4 - offset, centerY);
        context.lineTo(x + size - 8 - offset, centerY - 3);
        context.lineTo(x + size - 8 - offset, centerY + 3);
      } else if (atTop) {
        context.moveTo(centerX, y + 4 + offset);
        context.lineTo(centerX - 3, y + 8 + offset);
        context.lineTo(centerX + 3, y + 8 + offset);
      } else {
        context.moveTo(centerX, y + size - 4 - offset);
        context.lineTo(centerX - 3, y + size - 8 - offset);
        context.lineTo(centerX + 3, y + size - 8 - offset);
      }
      context.closePath();
      context.fill();
    }
  } else if (doorWarp) {
    context.fillStyle = withAlpha(theme.window, 0.16 + pulse * 0.08);
    context.fillRect(x + 4, y + 4, size - 8, size - 7);
    context.strokeStyle = withAlpha(theme.window, 0.22 + pulse * 0.1);
    context.strokeRect(x + 4.5, y + 4.5, size - 9, size - 8);
    context.fillStyle = withAlpha(theme.accent, 0.5 + pulse * 0.1);
    context.fillRect(x + 3, y + size - 3, size - 6, 2);
    context.fillStyle = withAlpha(theme.prompt, 0.28 + pulse * 0.08);
    context.fillRect(x + 5, y + 6, size - 10, 1);
  } else {
    context.fillStyle = glowColor;
    context.fillRect(x + 4, y + 3, size - 8, 2);
    context.fillRect(x + 4, y + 6, size - 8, size - 8);
    context.strokeStyle = withAlpha(theme.window, 0.28 + pulse * 0.12);
    context.strokeRect(x + 4.5, y + 5.5, size - 9, size - 9);
    context.fillStyle = withAlpha(theme.accent, 0.42 + pulse * 0.12);
    context.fillRect(x + 3, y + size - 3, size - 6, 2);
  }

  context.restore();
}

export function drawSovereignLink(context, rx, ry, vx, vy, typeColor, frame) {
  const segments = 8;
  const time = frame * 0.05;

  context.save();
  context.beginPath();
  context.moveTo(rx, ry);
  for (let index = 1; index <= segments; index += 1) {
    const t = index / segments;
    const currX = rx + (vx - rx) * t;
    const currY = ry + (vy - ry) * t + Math.sin(time + index) * 3;
    context.lineTo(currX, currY);
  }
  context.strokeStyle = withAlpha(typeColor, 0.45);
  context.lineWidth = 2;
  context.setLineDash([4, 4]);
  context.lineDashOffset = -frame;
  context.stroke();
  context.setLineDash([]);
  context.restore();
}

export function drawFieldHUD({ ctx, context, state, width }) {
  const currentCtx = ctx || context;
  if (!currentCtx || !state) return;

  const buff = getActivePassiveBuff(state);
  if (!buff || buff.type === 'none') return;

  currentCtx.save();
  currentCtx.fillStyle = "rgba(0, 0, 0, 0.6)";
  currentCtx.fillRect(width - 110, 10, 100, 20);
  
  currentCtx.fillStyle = "#C9A227"; // P.gold
  currentCtx.font = "bold 9px 'Courier New', monospace";
  currentCtx.fillText(`BOND: ${buff.id}`, width - 105, 23);
  currentCtx.restore();
}
