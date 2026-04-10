const SCALE = 5;
const GRID_WIDTH = 56;
const GRID_HEIGHT = 68;

const palette = {
  BG: "#030008",
  OUT: "#08010F",
  D1: "#0F0120",
  D2: "#1A0335",
  D3: "#2E0660",
  D4: "#4A0888",
  D5: "#6515B0",
  WI: "#0C0122",
  WM: "#160330",
  WO: "#210450",
  N1: "#7020C0",
  N2: "#A848E8",
  N3: "#CE80FF",
  N4: "#F0DCFF",
  BO: "#BEB0D4",
  JW: "#D8CCEC",
  SK: "#5A0A98"
};

function plotLine(ctx, x0, y0, x1, y1, color, alpha = 1) {
  if (!color) {
    return;
  }
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  let dx = Math.abs(x1 - x0);
  let dy = Math.abs(y1 - y0);
  let sx = x0 < x1 ? 1 : -1;
  let sy = y0 < y1 ? 1 : -1;
  let err = dx - dy;
  let cx = x0;
  let cy = y0;

  while (true) {
    if (cx >= 0 && cx < GRID_WIDTH && cy >= 0 && cy < GRID_HEIGHT) {
      ctx.fillRect(cx * SCALE, cy * SCALE, SCALE, SCALE);
    }
    if (cx === x1 && cy === y1) {
      break;
    }
    const e2 = 2 * err;
    if (e2 > -dy) {
      err -= dy;
      cx += sx;
    }
    if (e2 < dx) {
      err += dx;
      cy += sy;
    }
  }
  ctx.globalAlpha = 1;
}

function pixel(ctx, x, y, color, alpha = 1) {
  if (!color || x < 0 || x >= GRID_WIDTH || y < 0 || y >= GRID_HEIGHT) {
    return;
  }
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.fillRect(x * SCALE, y * SCALE, SCALE, SCALE);
  ctx.globalAlpha = 1;
}

function fillEllipse(ctx, cx, cy, rx, ry, color, alpha = 1) {
  if (!color) {
    return;
  }
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  for (let y = Math.ceil(cy - ry); y <= Math.floor(cy + ry); y += 1) {
    const dy = y - cy;
    const xw = Math.round(rx * Math.sqrt(Math.max(0, 1 - (dy * dy) / (ry * ry))));
    for (let x = cx - xw; x <= cx + xw; x += 1) {
      if (x >= 0 && x < GRID_WIDTH && y >= 0 && y < GRID_HEIGHT) {
        ctx.fillRect(x * SCALE, y * SCALE, SCALE, SCALE);
      }
    }
  }
  ctx.globalAlpha = 1;
}

function outlineEllipse(ctx, cx, cy, rx, ry, color, alpha = 1) {
  if (!color) {
    return;
  }
  for (let degree = 0; degree < 360; degree += 1) {
    const radians = (degree * Math.PI) / 180;
    const x = Math.round(cx + rx * Math.cos(radians));
    const y = Math.round(cy + ry * Math.sin(radians));
    pixel(ctx, x, y, color, alpha);
  }
}

function fillPoly(ctx, points, color, alpha = 1) {
  if (!color || points.length < 3) {
    return;
  }
  const minY = Math.min(...points.map((point) => point[1]));
  const maxY = Math.max(...points.map((point) => point[1]));
  const minX = Math.min(...points.map((point) => point[0]));
  const maxX = Math.max(...points.map((point) => point[0]));
  const contains = (x, y) => {
    let inside = false;
    for (let i = 0, j = points.length - 1; i < points.length; j = i, i += 1) {
      const [xi, yi] = points[i];
      const [xj, yj] = points[j];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
        inside = !inside;
      }
    }
    return inside;
  };

  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  for (let y = minY; y <= maxY; y += 1) {
    for (let x = minX; x <= maxX; x += 1) {
      if (x >= 0 && x < GRID_WIDTH && y >= 0 && y < GRID_HEIGHT && contains(x + 0.5, y + 0.5)) {
        ctx.fillRect(x * SCALE, y * SCALE, SCALE, SCALE);
      }
    }
  }
  ctx.globalAlpha = 1;
}

function drawNode(ctx, cx, cy, frame, offset, size = 2) {
  const t = ((frame + offset) % 120) / 120;
  const pulse = 0.5 + 0.5 * Math.sin(t * 2 * Math.PI);
  const glowRadius = size + 2 + pulse * 3;

  for (let dy = -Math.ceil(glowRadius); dy <= Math.ceil(glowRadius); dy += 1) {
    for (let dx = -Math.ceil(glowRadius); dx <= Math.ceil(glowRadius); dx += 1) {
      const distance = Math.sqrt(dx * dx + dy * dy);
      if (distance <= glowRadius) {
        const alpha = ((1 - distance / glowRadius) ** 2) * 0.55 * pulse;
        pixel(ctx, cx + dx, cy + dy, palette.N1, alpha);
      }
    }
  }

  const innerRadius = size + pulse;
  for (let dy = -Math.ceil(innerRadius); dy <= Math.ceil(innerRadius); dy += 1) {
    for (let dx = -Math.ceil(innerRadius); dx <= Math.ceil(innerRadius); dx += 1) {
      const distance = Math.sqrt(dx * dx + dy * dy);
      if (distance <= innerRadius) {
        const alpha = ((1 - distance / innerRadius) ** 1.5) * (0.65 + 0.35 * pulse);
        pixel(ctx, cx + dx, cy + dy, palette.N2, alpha);
      }
    }
  }

  fillEllipse(ctx, cx, cy, size, size, palette.N2, 0.9 + 0.1 * pulse);
  fillEllipse(ctx, cx, cy, size - 1, size - 1, palette.N3, 1);
  if (size >= 2) {
    pixel(ctx, cx, cy, palette.N4, 0.85 + 0.15 * pulse);
  }
}

function drawVoidrex(ctx, frame, encounterState = {}) {
  const hpRatio = Math.max(0, Math.min(1, Number(encounterState.hpRatio ?? 1)));
  const phase = Number(encounterState.phase ?? (hpRatio <= 0.5 ? 2 : 1));
  const intro = Math.max(0, Number(encounterState.intro ?? 0));
  ctx.fillStyle = palette.BG;
  ctx.fillRect(0, 0, GRID_WIDTH * SCALE, GRID_HEIGHT * SCALE);

  if (phase >= 2) {
    for (let index = 0; index < 7; index += 1) {
      const alpha = 0.08 + ((index % 3) * 0.02);
      fillPoly(ctx, [[0, index * 10], [12, index * 8 + 4], [0, index * 10 + 16]], palette.D3, alpha);
      fillPoly(ctx, [[GRID_WIDTH, index * 9], [GRID_WIDTH - 12, index * 8 + 6], [GRID_WIDTH, index * 9 + 16]], palette.D4, alpha);
    }
  }

  const instability = phase >= 2 ? Math.sin(frame * 0.35) * 1.8 : 0;
  ctx.save();
  ctx.translate(instability * SCALE, 0);

  fillPoly(ctx, [[33, 40], [55, 7], [55, 14]], palette.WI, 0.75);
  fillPoly(ctx, [[33, 40], [55, 14], [54, 22]], palette.WI, 0.65);
  fillPoly(ctx, [[33, 40], [54, 22], [52, 30]], palette.WM, 0.55);
  fillPoly(ctx, [[33, 40], [52, 30], [49, 36]], palette.WM, 0.4);
  plotLine(ctx, 33, 40, 55, 7, palette.D3, 0.9);
  plotLine(ctx, 34, 41, 55, 14, palette.D2, 0.85);
  plotLine(ctx, 34, 42, 54, 22, palette.D2, 0.75);
  plotLine(ctx, 33, 43, 52, 30, palette.D1, 0.6);
  plotLine(ctx, 33, 44, 49, 36, palette.D1, 0.45);
  plotLine(ctx, 55, 7, 55, 14, palette.WO, 0.7);
  plotLine(ctx, 55, 14, 54, 22, palette.WO, 0.55);
  plotLine(ctx, 54, 22, 52, 30, palette.WO, 0.4);
  plotLine(ctx, 52, 30, 49, 36, palette.WO, 0.3);
  pixel(ctx, 55, 7, palette.D4, 0.8);
  pixel(ctx, 55, 14, palette.D3, 0.7);
  pixel(ctx, 54, 22, palette.D3, 0.6);
  pixel(ctx, 52, 30, palette.D2, 0.5);

  fillPoly(ctx, [[22, 40], [3, 14], [4, 24]], palette.WI, 0.7);
  fillPoly(ctx, [[22, 40], [4, 24], [8, 34]], palette.WM, 0.5);
  plotLine(ctx, 22, 40, 3, 14, palette.D2, 0.85);
  plotLine(ctx, 22, 41, 4, 24, palette.D2, 0.7);
  plotLine(ctx, 22, 42, 8, 34, palette.D1, 0.5);
  plotLine(ctx, 3, 14, 4, 24, palette.WO, 0.65);
  plotLine(ctx, 4, 24, 8, 34, palette.WO, 0.45);
  pixel(ctx, 3, 14, palette.D4, 0.8);
  pixel(ctx, 4, 24, palette.D3, 0.65);

  plotLine(ctx, 31, 58, 37, 60, palette.D3);
  plotLine(ctx, 31, 59, 37, 61, palette.D2);
  plotLine(ctx, 37, 60, 43, 62, palette.D3);
  plotLine(ctx, 37, 61, 43, 63, palette.D2);
  plotLine(ctx, 43, 62, 49, 63, palette.D2);
  plotLine(ctx, 43, 63, 49, 64, palette.D1);
  plotLine(ctx, 49, 63, 54, 64, palette.D2);
  plotLine(ctx, 49, 64, 54, 65, palette.D1);
  plotLine(ctx, 54, 64, 55, 65, palette.D3);
  plotLine(ctx, 31, 57, 37, 59, palette.D4);
  plotLine(ctx, 37, 59, 43, 61, palette.D4);
  plotLine(ctx, 43, 61, 49, 62, palette.D3);
  plotLine(ctx, 49, 62, 55, 63, palette.D3);
  pixel(ctx, 55, 64, palette.D4);
  pixel(ctx, 55, 65, palette.D3);
  [[34, 60], [40, 62], [46, 63], [51, 64]].forEach(([x, y]) => pixel(ctx, x, y - 1, palette.D4, 0.6));

  fillEllipse(ctx, 27, 48, 11, 13, palette.D2);
  fillEllipse(ctx, 27, 47, 10, 12, palette.D3);
  fillEllipse(ctx, 27, 46, 9, 11, palette.D3);

  [[38, 36, 36], [42, 38, 39], [46, 39, 44], [50, 38, 48], [54, 36, 52]].forEach(([y, x1, y1], index) => {
    plotLine(ctx, 27, y, x1, y1, index < 4 ? palette.D5 : palette.D4);
  });
  plotLine(ctx, 36, 36, 38, 40, palette.D4);
  plotLine(ctx, 38, 39, 40, 43, palette.D4);
  plotLine(ctx, 39, 44, 40, 48, palette.D4);
  plotLine(ctx, 38, 48, 39, 52, palette.D4);
  plotLine(ctx, 36, 52, 36, 55, palette.D3);
  plotLine(ctx, 27, 38, 18, 36, palette.D5);
  plotLine(ctx, 27, 42, 16, 39, palette.D5);
  plotLine(ctx, 27, 46, 15, 44, palette.D5);
  plotLine(ctx, 27, 50, 16, 48, palette.D5);
  plotLine(ctx, 27, 54, 18, 52, palette.D4);
  plotLine(ctx, 18, 36, 16, 40, palette.D4);
  plotLine(ctx, 16, 39, 14, 43, palette.D4);
  plotLine(ctx, 15, 44, 14, 48, palette.D4);
  plotLine(ctx, 16, 48, 15, 52, palette.D4);
  plotLine(ctx, 18, 52, 18, 55, palette.D3);
  outlineEllipse(ctx, 27, 48, 11, 14, palette.D5);
  outlineEllipse(ctx, 27, 48, 12, 15, palette.OUT, 0.7);
  plotLine(ctx, 27, 37, 27, 57, palette.D4, 0.6);

  plotLine(ctx, 18, 32, 23, 36, palette.D3);
  plotLine(ctx, 19, 31, 24, 35, palette.D4);
  plotLine(ctx, 20, 31, 25, 35, palette.D3);
  plotLine(ctx, 17, 32, 22, 36, palette.D2);
  [[19, 33], [21, 34], [23, 35]].forEach(([x, y]) => pixel(ctx, x, y - 1, palette.D5, 0.7));

  fillEllipse(ctx, 14, 22, 9, 6, palette.D2);
  fillEllipse(ctx, 13, 21, 8, 5, palette.D3);
  fillPoly(ctx, [[5, 24], [14, 18], [14, 28], [5, 30]], palette.D2);
  fillPoly(ctx, [[5, 24], [13, 19], [13, 27], [5, 29]], palette.D3);
  plotLine(ctx, 5, 23, 14, 17, palette.D5);
  plotLine(ctx, 14, 17, 22, 18, palette.D5);
  plotLine(ctx, 22, 18, 23, 24, palette.D5);
  plotLine(ctx, 23, 24, 22, 29, palette.D4);
  plotLine(ctx, 7, 22, 14, 19, palette.D5, 0.7);
  plotLine(ctx, 14, 19, 20, 20, palette.SK, 0.6);
  plotLine(ctx, 8, 21, 14, 18, palette.SK, 0.5);
  fillPoly(ctx, [[4, 30], [14, 28], [22, 29], [22, 33], [4, 35]], palette.D2);
  fillPoly(ctx, [[5, 30], [14, 29], [21, 30], [21, 33], [5, 34]], palette.D1);
  plotLine(ctx, 4, 30, 14, 28, palette.D4);
  plotLine(ctx, 14, 28, 22, 29, palette.D4);
  plotLine(ctx, 4, 35, 22, 34, palette.D3);
  plotLine(ctx, 4, 36, 22, 35, palette.OUT, 0.6);
  plotLine(ctx, 22, 18, 23, 35, palette.D4, 0.8);
  plotLine(ctx, 23, 18, 24, 35, palette.OUT, 0.5);
  [[6, 27], [9, 26], [12, 26], [15, 26], [18, 26]].forEach(([x, y]) => {
    pixel(ctx, x, y + 1, palette.JW);
    pixel(ctx, x, y + 2, palette.JW);
    pixel(ctx, x, y + 3, palette.BO, 0.7);
  });
  [[7, 30], [10, 30], [13, 29], [16, 29], [19, 30], [22, 30]].forEach(([x, y]) => {
    pixel(ctx, x, y - 1, palette.JW);
    pixel(ctx, x, y - 2, palette.BO, 0.8);
  });
  pixel(ctx, 20, 22, palette.D1);
  pixel(ctx, 21, 22, palette.D1);
  pixel(ctx, 20, 23, palette.D1);
  pixel(ctx, 21, 23, palette.D1);
  pixel(ctx, 5, 26, palette.D1);
  pixel(ctx, 5, 27, palette.D1);
  pixel(ctx, 6, 26, palette.D1);
  plotLine(ctx, 4, 23, 14, 17, palette.OUT, 0.8);
  plotLine(ctx, 4, 36, 22, 35, palette.OUT, 0.7);

  [
    { cx: 27, cy: 38, off: 0 },
    { cx: 27, cy: 42, off: 20 },
    { cx: 27, cy: 46, off: 40 },
    { cx: 27, cy: 50, off: 60 },
    { cx: 27, cy: 54, off: 80 },
    { cx: 22, cy: 35, off: 30 }
  ].forEach(({ cx, cy, off }) => drawNode(ctx, cx, cy, frame, off, 2));

  [[37, 40], [39, 44], [40, 48], [38, 52], [17, 40], [15, 44], [14, 48], [16, 52]].forEach(([cx, cy], index) => {
    drawNode(ctx, cx, cy, frame, index * 14, 1);
  });
  if (phase >= 2) {
    [
      [27, 32, 0],
      [27, 59, 18],
      [10, 20, 34],
      [44, 20, 46]
    ].forEach(([cx, cy, off]) => drawNode(ctx, cx, cy, frame, off, 2));
    plotLine(ctx, 8, 10, 20, 28, palette.N2, 0.55);
    plotLine(ctx, 46, 12, 34, 30, palette.N2, 0.55);
    plotLine(ctx, 10, 58, 24, 44, palette.N3, 0.45);
    plotLine(ctx, 45, 56, 31, 42, palette.N3, 0.45);
  }
  ctx.restore();

  if (phase >= 2) {
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    ctx.globalAlpha = 0.12;
    ctx.drawImage(ctx.canvas, 2, 0);
    ctx.globalAlpha = 0.08;
    ctx.drawImage(ctx.canvas, -2, 1);
    ctx.fillStyle = "rgba(192,96,255,0.08)";
    ctx.fillRect(0, 0, GRID_WIDTH * SCALE, GRID_HEIGHT * SCALE);
    ctx.restore();
  }

  if (intro > 0) {
    const flash = Math.min(0.9, intro / 36);
    ctx.fillStyle = `rgba(255,255,255,${flash * 0.18})`;
    ctx.fillRect(0, 0, GRID_WIDTH * SCALE, GRID_HEIGHT * SCALE);
    ctx.fillStyle = `rgba(192,96,255,${flash * 0.12})`;
    ctx.fillRect(0, 0, GRID_WIDTH * SCALE, GRID_HEIGHT * SCALE);
  }
}

function createStatRow(label, value, max) {
  const row = document.createElement("div");
  row.style.display = "flex";
  row.style.alignItems = "center";
  row.style.gap = "8px";
  row.style.marginBottom = "4px";

  const labelEl = document.createElement("div");
  labelEl.textContent = label;
  labelEl.style.color = "#3A0870";
  labelEl.style.fontSize = "8px";
  labelEl.style.letterSpacing = "1px";
  labelEl.style.width = "38px";
  labelEl.style.textAlign = "right";

  const bar = document.createElement("div");
  bar.style.flex = "1";
  bar.style.height = "4px";
  bar.style.background = "#0E0128";
  bar.style.position = "relative";

  const fill = document.createElement("div");
  fill.style.position = "absolute";
  fill.style.top = "0";
  fill.style.left = "0";
  fill.style.height = "100%";
  fill.style.width = `${(value / max) * 100}%`;
  fill.style.background = value > 180
    ? "linear-gradient(90deg,#5010A0,#A040E0)"
    : value > 140
      ? "linear-gradient(90deg,#3A0870,#7020C0)"
      : "linear-gradient(90deg,#280550,#5010A0)";
  if (value > 180) {
    fill.style.boxShadow = "0 0 6px #7020C0";
  }
  bar.append(fill);

  const valueEl = document.createElement("div");
  valueEl.textContent = String(value);
  valueEl.style.color = "#5010A0";
  valueEl.style.fontSize = "8px";
  valueEl.style.width = "24px";
  valueEl.style.textAlign = "right";

  row.append(labelEl, bar, valueEl);
  return {
    element: row,
    fill,
    valueEl,
    max
  };
}

function setStatRow(statRow, value, max = statRow.max) {
  const safeMax = Math.max(1, Number(max ?? statRow.max ?? 1));
  const safeValue = Math.max(0, Math.min(safeMax, Number(value ?? 0)));
  statRow.valueEl.textContent = String(Math.round(safeValue));
  statRow.fill.style.width = `${(safeValue / safeMax) * 100}%`;
  statRow.fill.style.background = safeValue > 180
    ? "linear-gradient(90deg,#5010A0,#A040E0)"
    : safeValue > 140
      ? "linear-gradient(90deg,#3A0870,#7020C0)"
      : "linear-gradient(90deg,#280550,#5010A0)";
  statRow.fill.style.boxShadow = safeValue > 180 ? "0 0 6px #7020C0" : "none";
}

function deriveEncounterState(battle) {
  const enemy = battle?.enemyParty?.[battle.activeEnemyIndex ?? 0] ?? null;
  const hpRatio = enemy ? Math.max(0, Math.min(1, enemy.hp / Math.max(1, enemy.maxHp))) : 1;
  const phase = Number(battle?.specialPhase ?? (hpRatio <= 0.5 ? 2 : 1)) === 2 ? 2 : 1;
  return {
    enemy,
    hpRatio,
    phase,
    intro: battle?.turn === 1 && enemy && enemy.hp === enemy.maxHp ? 36 : 0
  };
}

export function createVoidrexPanel(options = {}) {
  const frame = document.createElement("div");
  frame.style.display = "flex";
  frame.style.flexDirection = "column";
  frame.style.alignItems = "center";
  frame.style.gap = "0";
  frame.style.width = `${GRID_WIDTH * SCALE + 36}px`;
  frame.style.fontFamily = "'Courier New', Courier, monospace";

  const header = document.createElement("div");
  header.style.border = "2px solid #2A0550";
  header.style.borderBottom = "none";
  header.style.background = "linear-gradient(180deg, #0A0120 0%, #060015 100%)";
  header.style.padding = "10px 18px 6px";
  header.style.display = "flex";
  header.style.justifyContent = "space-between";
  header.style.alignItems = "center";
  header.style.width = "100%";
  header.style.boxSizing = "border-box";
  const headerItems = ["NO.152", "CLASSIFIED", "LV.85"].map((text, index) => {
    const item = document.createElement("span");
    item.textContent = text;
    item.style.color = index === 1 ? "#5A0A98" : "#3A0870";
    item.style.fontSize = "10px";
    item.style.letterSpacing = index === 1 ? "1px" : "2px";
    header.append(item);
    return item;
  });

  const spriteWindow = document.createElement("div");
  spriteWindow.style.border = "2px solid #2A0550";
  spriteWindow.style.borderTop = "1px solid #1A0338";
  spriteWindow.style.background = "#030008";
  spriteWindow.style.padding = "12px 18px";
  spriteWindow.style.position = "relative";
  spriteWindow.style.boxShadow = "inset 0 0 40px #0E0228, 0 0 30px #200440";

  const canvas = document.createElement("canvas");
  canvas.width = GRID_WIDTH * SCALE;
  canvas.height = GRID_HEIGHT * SCALE;
  canvas.style.display = "block";
  canvas.style.imageRendering = "pixelated";
  canvas.style.imageRendering = "crisp-edges";
  spriteWindow.append(canvas);

  const nameBar = document.createElement("div");
  nameBar.style.border = "2px solid #2A0550";
  nameBar.style.borderTop = "none";
  nameBar.style.background = "linear-gradient(180deg, #060015 0%, #0A0120 100%)";
  nameBar.style.padding = "6px 18px 8px";
  nameBar.style.width = "100%";
  nameBar.style.boxSizing = "border-box";
  nameBar.style.display = "flex";
  nameBar.style.justifyContent = "space-between";
  nameBar.style.alignItems = "center";

  const leftName = document.createElement("div");
  const title = document.createElement("div");
  title.textContent = "VOIDREX";
  title.style.color = "#C070FF";
  title.style.fontSize = "16px";
  title.style.letterSpacing = "4px";
  title.style.fontWeight = "bold";
  const sub = document.createElement("div");
  sub.textContent = "DRAGON / PSYCHIC";
  sub.style.color = "#6020A0";
  sub.style.fontSize = "9px";
  sub.style.letterSpacing = "2px";
  sub.style.marginTop = "2px";
  leftName.append(title, sub);

  const rightName = document.createElement("div");
  rightName.style.textAlign = "right";
  const rightNameLines = ["HT 9.4m", "WT ???"].map((text, index) => {
    const line = document.createElement("div");
    line.textContent = text;
    line.style.color = index === 0 ? "#4A0888" : "#3A0870";
    line.style.fontSize = "8px";
    line.style.letterSpacing = "1px";
    if (index === 1) {
      line.style.marginTop = "2px";
    }
    rightName.append(line);
    return line;
  });
  nameBar.append(leftName, rightName);

  const dataStrip = document.createElement("div");
  dataStrip.style.marginTop = "16px";
  dataStrip.style.padding = "10px 20px";
  dataStrip.style.border = "1px solid #1A0335";
  dataStrip.style.background = "#050010";
  dataStrip.style.width = "100%";
  dataStrip.style.boxSizing = "border-box";
  dataStrip.style.textAlign = "center";
  const baselineDexLines = [
    "DATA INSUFFICIENT.",
    "NO CLASSIFICATION POSSIBLE.",
    "BEHAVIORAL ANALYSIS: PREDATORY.",
    "ORIGIN: PRE-KANTO GEOLOGICAL STRATA.",
    "ESTIMATED DORMANCY: 11,000 YEARS.",
    "CATCH RATE: ZERO"
  ];
  const fractureLines = [
    "PHASE SHIFT CONFIRMED.",
    "FRACTURE OUTPUT ESCALATING.",
    "VOIDREX IS FEEDING ON THE BREACH.",
    "HALL STABILITY: FAILED.",
    "PSYCHIC PRESSURE: UNSAFE.",
    "RECOMMENDED ACTION: END IT QUICKLY."
  ];

  const dataHeader = document.createElement("div");
  dataHeader.textContent = "POKEDEX ENTRY";
  dataHeader.style.color = "#280555";
  dataHeader.style.fontSize = "9px";
  dataHeader.style.letterSpacing = "3px";
  dataHeader.style.marginBottom = "6px";

  const dataBody = document.createElement("div");
  dataBody.innerHTML = baselineDexLines.join("<br />");
  dataBody.style.color = "#3A0870";
  dataBody.style.fontSize = "9px";
  dataBody.style.lineHeight = "1.7";
  dataBody.style.letterSpacing = "0.5px";
  dataStrip.append(dataHeader, dataBody);

  const stats = document.createElement("div");
  stats.style.marginTop = "8px";
  stats.style.padding = "10px 18px";
  stats.style.border = "1px solid #1A0335";
  stats.style.borderTop = "none";
  stats.style.background = "#040010";
  stats.style.width = "100%";
  stats.style.boxSizing = "border-box";
  const statRows = new Map();
  [["HP", 430, 500], ["ATK", 162, 200], ["DEF", 122, 200], ["S.ATK", 198, 200], ["S.DEF", 150, 200], ["SPD", 135, 200]].forEach(([label, value, max]) => {
    const statRow = createStatRow(label, value, max);
    statRows.set(label, statRow);
    stats.append(statRow.element);
  });

  frame.append(header, spriteWindow, nameBar, dataStrip, stats);

  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  let animationFrame = 0;
  let raf = 0;
  const panelState = {
    hpRatio: 1,
    phase: 1,
    introFrames: 0
  };

  function applyEncounterState(battle) {
    const encounter = deriveEncounterState(battle);
    const enemy = encounter.enemy ?? {
      hp: 430,
      maxHp: 430,
      attack: 162,
      defense: 122,
      spAttack: 198,
      spDefense: 150,
      speed: 135
    };
    panelState.hpRatio = encounter.hpRatio;
    panelState.phase = encounter.phase;
    panelState.introFrames = encounter.intro ? Math.max(panelState.introFrames, encounter.intro) : panelState.introFrames;

    headerItems[1].textContent = encounter.phase === 2 ? "UNSTABLE" : "CLASSIFIED";
    headerItems[2].textContent = encounter.phase === 2 ? "PHASE 2" : "PHASE 1";
    title.textContent = encounter.phase === 2 ? "VOIDREX // PHASE II" : "VOIDREX";
    sub.textContent = encounter.phase === 2 ? "DRAGON / PSYCHIC / FRACTURE" : "DRAGON / PSYCHIC";
    rightNameLines[1].textContent = encounter.phase === 2 ? "RUPTURE LIVE" : "WT ???";
    dataHeader.textContent = encounter.phase === 2 ? "FRACTURE TELEMETRY" : "POKEDEX ENTRY";
    dataBody.innerHTML = (encounter.phase === 2 ? fractureLines : baselineDexLines).join("<br />");
    dataBody.style.color = encounter.phase === 2 ? "#A848E8" : "#3A0870";

    setStatRow(statRows.get("HP"), enemy.hp, enemy.maxHp);
    setStatRow(statRows.get("ATK"), enemy.attack, 220);
    setStatRow(statRows.get("DEF"), enemy.defense, 220);
    setStatRow(statRows.get("S.ATK"), enemy.spAttack, 240);
    setStatRow(statRows.get("S.DEF"), enemy.spDefense, 220);
    setStatRow(statRows.get("SPD"), enemy.speed, 220);
  }

  const loop = () => {
    animationFrame = (animationFrame + 1) % 120;
    drawVoidrex(ctx, animationFrame, {
      hpRatio: panelState.hpRatio,
      phase: panelState.phase,
      intro: panelState.introFrames
    });
    panelState.introFrames = Math.max(0, panelState.introFrames - 1);
    raf = requestAnimationFrame(loop);
  };
  applyEncounterState(options.battle);
  loop();

  return {
    element: frame,
    update(battle) {
      applyEncounterState(battle);
    },
    destroy() {
      cancelAnimationFrame(raf);
    }
  };
}
