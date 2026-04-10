import {
  getEnvironmentProfile,
  getFieldBriefing,
  findChapterAnchor,
  getLocationFlavor,
  getNextChapterId,
  getObjectiveText,
  getOverworldMap,
  getZoneForTile,
  getZoneName,
  isChapterUnlocked
} from "./overworldData.js";
import {
  drawActorReflection,
  drawAtmosphere,
  drawBackdrop,
  drawBaseTile,
  drawContextPrompt,
  drawOverheadTile,
  drawFieldHUD,
  drawWarpMarker,
  getFieldShellStyle,
  getStepDuration
} from "./environmentRenderer.js";
import { getActivePassiveBuff } from "./app.js";

const TILE_SIZE = 16;
const VIEW_WIDTH = 160;
const VIEW_HEIGHT = 144;
const VIEW_TILES_X = VIEW_WIDTH / TILE_SIZE;
const VIEW_TILES_Y = VIEW_HEIGHT / TILE_SIZE;
const STEP_DURATION = 120;

const walkableTiles = new Set(["g", "p", "s", "d", "f", "c"]);
const structureTiles = new Set(["b", "d", "h", "y", "z"]);
const spriteSources = {
  player: new URL("../assets/sprites/overworld-custom/player.png", import.meta.url).href,
  girl: new URL("../assets/sprites/overworld-custom/margaux.png", import.meta.url).href,
  beauty: new URL("../assets/sprites/overworld-custom/oleander.png", import.meta.url).href,
  clerk: new URL("../assets/sprites/overworld-custom/merchant.png", import.meta.url).href,
  balding_guy: new URL("../assets/sprites/overworld-custom/dock_worker.png", import.meta.url).href,
  cooltrainer_m: new URL("../assets/sprites/overworld-custom/corvin.png", import.meta.url).href,
  cooltrainer_f: new URL("../assets/sprites/overworld-custom/margaux.png", import.meta.url).href,
  blue: new URL("../assets/sprites/overworld-custom/corvin.png", import.meta.url).href,
  giovanni: new URL("../assets/sprites/overworld-custom/vale.png", import.meta.url).href,
  little_boy: new URL("../assets/sprites/overworld-custom/citizen.png", import.meta.url).href,
  youngster: new URL("../assets/sprites/overworld-custom/citizen.png", import.meta.url).href,
  citizen: new URL("../assets/sprites/overworld-custom/citizen.png", import.meta.url).href,
  corvin: new URL("../assets/sprites/overworld-custom/corvin.png", import.meta.url).href,
  oleander: new URL("../assets/sprites/overworld-custom/oleander.png", import.meta.url).href,
  vale: new URL("../assets/sprites/overworld-custom/vale.png", import.meta.url).href,
  harlan: new URL("../assets/sprites/overworld-custom/harlan.png", import.meta.url).href,
  erick: new URL("../assets/sprites/overworld-custom/erick.png", import.meta.url).href,
  margaux: new URL("../assets/sprites/overworld-custom/margaux.png", import.meta.url).href,
  merchant: new URL("../assets/sprites/overworld-custom/merchant.png", import.meta.url).href,
  dock_worker: new URL("../assets/sprites/overworld-custom/dock_worker.png", import.meta.url).href,
  syndicate_agent: new URL("../assets/sprites/overworld-custom/syndicate_agent.png", import.meta.url).href,
  researcher: new URL("../assets/sprites/overworld-custom/researcher.png", import.meta.url).href,
  rain: new URL("../assets/sprites/overworld-custom/rain.png", import.meta.url).href
};

const imageCache = new Map();

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function loadImage(url) {
  if (!imageCache.has(url)) {
    imageCache.set(url, new Promise((resolve, reject) => {
      const image = new Image();
      image.src = url;
      image.addEventListener("load", () => resolve(image));
      image.addEventListener("error", reject);
    }));
  }
  return imageCache.get(url);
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

function getDirectionVector(direction) {
  switch (direction) {
    case "up":
      return { x: 0, y: -1 };
    case "down":
      return { x: 0, y: 1 };
    case "left":
      return { x: -1, y: 0 };
    case "right":
      return { x: 1, y: 0 };
    default:
      return { x: 0, y: 0 };
  }
}

function createElement(tag, className, textContent = "") {
  const element = document.createElement(tag);
  if (className) {
    element.className = className;
  }
  if (textContent) {
    element.textContent = textContent;
  }
  return element;
}

function directionFromVector(dx, dy) {
  if (Math.abs(dx) > Math.abs(dy)) {
    return dx > 0 ? "right" : "left";
  }
  if (dy !== 0) {
    return dy > 0 ? "down" : "up";
  }
  return "down";
}

function formatRouteVector(dx, dy) {
  const parts = [];
  if (dy < 0) {
    parts.push(`${Math.abs(dy)}N`);
  } else if (dy > 0) {
    parts.push(`${dy}S`);
  }
  if (dx > 0) {
    parts.push(`${dx}E`);
  } else if (dx < 0) {
    parts.push(`${Math.abs(dx)}W`);
  }
  return parts.join(" ") || "HERE";
}

function getCurrentObjective(completedChapters) {
  const chapterId = getNextChapterId(completedChapters);
  return {
    chapterId,
    text: getObjectiveText(completedChapters)
  };
}

function normalizeDialogLines(lines, fallback = "Nothing is posted here.") {
  if (Array.isArray(lines) && lines.length > 0) {
    return lines;
  }
  if (typeof lines === "string" && lines.trim()) {
    return [lines];
  }
  return [fallback];
}

function resolveNpcDialog(npc, completedChapters, interactionState) {
  const defeatedTrainers = new Set(interactionState?.defeatedTrainers ?? []);

  if (npc.trainerId) {
    if (defeatedTrainers.has(String(npc.trainerId))) {
      return {
        speaker: npc.name,
        lines: npc.after ?? ["Route is clear."],
        action: null
      };
    }
    return {
      speaker: npc.name,
      lines: npc.before ?? ["Let's battle."],
      action: { type: "trainer-battle", trainerId: npc.trainerId }
    };
  }

  const npcText = typeof npc.text === "function"
    ? npc.text({ completedChapters, interactionState })
    : npc.text;

  if (npcText || npc.shopId) {
    return {
      speaker: npc.name,
      lines: normalizeDialogLines(npcText, `${npc.name}: Supplies are live if you need them.`),
      action: npc.shopId ? { type: "shop", shopId: npc.shopId } : null
    };
  }

  if (!npc.chapterId) {
    return {
      speaker: npc.name,
      lines: ["They don't have anything to say right now."],
      action: null
    };
  }

  if (completedChapters.includes(npc.chapterId)) {
    return {
      speaker: npc.name,
      lines: npc.after ?? ["The battle is already over."],
      action: null
    };
  }

  if (!isChapterUnlocked(npc.chapterId, completedChapters)) {
    return {
      speaker: npc.name,
      lines: npc.locked ?? ["You are not ready for this fight yet."],
      action: null
    };
  }

  return {
    speaker: npc.name,
    lines: npc.before ?? ["Let's battle."],
    action: { type: "battle", chapterId: npc.chapterId }
  };
}

function resolveSignDialog(sign, { completedChapters, getGameState, defaultSpeaker }) {
  const state = getGameState ? getGameState() : null;
  const signText = typeof sign.text === "function"
    ? sign.text({ completedChapters, state })
    : sign.text;
  return {
    speaker: sign.speaker ?? defaultSpeaker,
    lines: normalizeDialogLines(signText)
  };
}

export function createOverworldView({
  initialWorld,
  completedChapters,
  discoveries,
  interactionState,
  onWorldChange,
  onBattleStart,
  onTrainerBattleStart,
  onGrottoBattleStart,
  onWarpRequest,
  onMapOpen,
  onMenuOpen,
  onFieldEvent,
  onCollectPickup,
  onLog,
  onDiscover,
  onWildEncounter,
  onShopOpen,
  getGameState
}) {
  const root = createElement("div", "overworld-shell");
  const frame = createElement("div", "gameboy-shell");
  const zoneBadge = createElement("div", "zone-badge");
  const objectiveBadge = createElement("div", "objective-badge");
  const paceBadge = createElement("div", "pace-badge", "Walk");
  const canvas = createElement("canvas", "overworld-canvas");
  const dialog = createElement("div", "dialog-box");
  const speaker = createElement("div", "dialog-speaker");
  const text = createElement("p", "dialog-text");
  const hint = createElement("p", "dialog-hint", "Arrows or WASD move. Z or Enter talks. Esc opens the Manifest.");
  const prompt = createElement("div", "dialog-prompt", "Press Z");

  canvas.width = VIEW_WIDTH;
  canvas.height = VIEW_HEIGHT;
  frame.append(zoneBadge, objectiveBadge, paceBadge, canvas);
  dialog.append(speaker, text, hint, prompt);
  root.append(frame, dialog);

  const context = canvas.getContext("2d");
  context.imageSmoothingEnabled = false;

  const keys = [];
  let active = true;
  let frameHandle = 0;
  let lastTime = performance.now();
  let walkFrame = 0;
  let currentZone = "";
  let currentZoneKey = "";
  let currentFlavor = "";
  let currentBriefing = null;
  let transitionState = null;
  let currentTheme = getEnvironmentProfile(getOverworldMap(initialWorld.mapId), initialWorld.x, initialWorld.y);
  let dialogState = null;
  let move = null;
  let sceneTransition = null;
  let runHeld = false;
  const discoveredMaps = new Set(discoveries?.maps ?? []);
  const discoveredZones = new Set(discoveries?.zones ?? []);
  const collectedPickups = new Set(interactionState?.collectedPickups ?? []);
  const archivedSlateIds = new Set((interactionState?.inventory?.dataSlates ?? []).map((entry) => String(entry.id)));
  const npcStateByMap = new Map();
  let world = {
    mapId: initialWorld.mapId,
    x: initialWorld.x,
    y: initialWorld.y,
    direction: initialWorld.direction ?? "down",
    switches: {
      ...(interactionState?.worldSwitches ?? {}),
      ...(initialWorld.switches ?? {})
    }
  };

  const loadedSprites = {};

  async function prepareSprites() {
    const entries = await Promise.all(
      Object.entries(spriteSources).map(async ([key, url]) => [key, await loadImage(url)])
    );
    entries.forEach(([key, image]) => {
      loadedSprites[key] = image;
    });
  }

  function getMap() {
    return getOverworldMap(world.mapId);
  }

  function buildFieldBriefing(map = getMap(), x = world.x, y = world.y) {
    const state = getGameState ? getGameState() : null;
    return getFieldBriefing({
      completedChapters,
      onboarding: state?.onboarding,
      map,
      x,
      y
    });
  }

  currentBriefing = buildFieldBriefing(getOverworldMap(initialWorld.mapId), initialWorld.x, initialWorld.y);

  function getTile(map, x, y) {
    if (!map || y < 0 || y >= map.height || x < 0 || x >= map.width) {
      return "m";
    }
    const rawTile = map.tiles[y][x];
    const dynamicTile = map.dynamicTiles?.[rawTile];
    if (!dynamicTile) {
      return rawTile;
    }
    return world.switches?.[dynamicTile.switchId] ? dynamicTile.on : dynamicTile.off;
  }

  function isInsideRect(x, y, rect) {
    if (!rect) {
      return false;
    }
    const left = Number(rect.x ?? 0);
    const top = Number(rect.y ?? 0);
    const width = Math.max(1, Number(rect.width ?? 1));
    const height = Math.max(1, Number(rect.height ?? 1));
    return x >= left && x < left + width && y >= top && y < top + height;
  }

  function isInsideAnyRect(x, y, rects = []) {
    return Array.isArray(rects) && rects.some((rect) => isInsideRect(x, y, rect));
  }

  function isEncounterSuppressed(map, x, y) {
    const zone = getZoneForTile(map, x, y);
    return isInsideAnyRect(x, y, map.safeZones) || isInsideAnyRect(x, y, zone?.safeZones);
  }

  function encounterConfigMatchesPosition(encounterConfig, x, y) {
    if (Array.isArray(encounterConfig.areas) && encounterConfig.areas.length > 0 && !isInsideAnyRect(x, y, encounterConfig.areas)) {
      return false;
    }
    return !isInsideAnyRect(x, y, encounterConfig.excludeAreas);
  }

  function getPuzzleAt(map, x, y) {
    return map.puzzles?.find((entry) => entry.x === x && entry.y === y) ?? null;
  }

  function getNpcStates(map) {
    if (!npcStateByMap.has(map.id)) {
      npcStateByMap.set(map.id, map.npcs.map((npc) => ({
        ...npc,
        direction: npc.direction ?? "down",
        patrolIndex: npc.patrol?.length > 1 ? 1 : 0,
        wait: npc.patrol?.[0]?.wait ?? 0,
        scan: Boolean(npc.scan),
        scanClock: 0,
        move: null
      })));
    }
    return npcStateByMap.get(map.id);
  }

  function getNpcAt(map, x, y, ignoreId = null) {
    return getNpcStates(map).find((npc) => npc.id !== ignoreId && npc.x === x && npc.y === y);
  }

  function getPickupAt(map, x, y) {
    const pickup = map.pickups?.find((entry) => entry.x === x && entry.y === y);
    if (!pickup) {
      return null;
    }
    return collectedPickups.has(String(pickup.id)) ? null : pickup;
  }

  function getNearbyPickupPrompt(map) {
    const pickup = (map.pickups ?? [])
      .filter((entry) => !collectedPickups.has(String(entry.id)))
      .map((entry) => ({
        ...entry,
        distance: Math.abs(entry.x - world.x) + Math.abs(entry.y - world.y)
      }))
      .filter((entry) => entry.distance <= 2)
      .sort((left, right) => left.distance - right.distance)[0];

    if (!pickup) {
      return null;
    }

    return {
      type: "pickup",
      x: pickup.x,
      y: pickup.y,
      label: pickup.label ?? "Pickup",
      pickup
    };
  }

  function getNpcDisplayPosition(npc) {
    if (!npc.move) {
      return { x: npc.x, y: npc.y };
    }
    const progress = clamp(npc.move.elapsed / npc.move.duration, 0, 1);
    return {
      x: npc.move.fromX + (npc.move.toX - npc.move.fromX) * progress,
      y: npc.move.fromY + (npc.move.toY - npc.move.fromY) * progress
    };
  }

  function registerDiscovery(type, id, logLine) {
    const bucket = type === "map" ? discoveredMaps : discoveredZones;
    if (bucket.has(id)) {
      return false;
    }
    bucket.add(id);
    onDiscover?.({ type, id, logLine });
    return true;
  }

  function showTransition(title, subtitle) {
    transitionState = {
      title,
      subtitle,
      ttl: 2200,
      max: 2200
    };
  }

  function queueSceneTransition({ type, duration = 520, color = currentTheme.prompt, callback }) {
    if (sceneTransition) {
      return true;
    }
    sceneTransition = {
      type,
      duration,
      elapsed: 0,
      committed: false,
      color,
      callback
    };
    return true;
  }

  function updateSceneTransition(delta) {
    if (!sceneTransition) {
      return;
    }

    sceneTransition.elapsed += delta;
    if (!sceneTransition.committed && sceneTransition.elapsed >= sceneTransition.duration * 0.5) {
      sceneTransition.committed = true;
      sceneTransition.callback?.();
    }

    if (sceneTransition.elapsed >= sceneTransition.duration) {
      sceneTransition = null;
    }
  }

  function getZoneKey(map, x, y) {
    const zone = getZoneForTile(map, x, y);
    return zone ? `${map.id}:${zone.id}` : `${map.id}:default`;
  }

  function getObjectiveAnchor() {
    const chapterId = getNextChapterId(completedChapters);
    if (!chapterId) {
      return null;
    }

    const anchor = findChapterAnchor(chapterId);
    if (!anchor) {
      return null;
    }

    if (anchor.mapId === world.mapId) {
      return {
        ...anchor,
        label: anchor.name,
        kind: "chapter"
      };
    }

    const map = getMap();
    const directWarp = map.warps?.find((warp) => warp.target.mapId === anchor.mapId);
    const fallbackWarp = map.warps?.[0];
    const warp = directWarp ?? fallbackWarp;
    if (!warp) {
      return null;
    }

    return {
      mapId: world.mapId,
      x: warp.x,
      y: warp.y,
      label: warp.label ?? `Route to ${anchor.name}`,
      kind: "warp"
    };
  }

  function getRouteLine(anchor) {
    if (!anchor) {
      return "";
    }
    const dx = anchor.x - world.x;
    const dy = anchor.y - world.y;
    const distance = Math.abs(dx) + Math.abs(dy);
    return `${anchor.label.toUpperCase()}  ${formatRouteVector(dx, dy)}  ${distance} TILES`;
  }

  function updatePaceIndicator() {
    paceBadge.textContent = runHeld ? "Run" : "Walk";
    paceBadge.dataset.pace = runHeld ? "run" : "walk";
    syncAmbientPrompt();
  }

  function setDialog(payload) {
    dialogState = {
      speaker: payload.speaker,
      lines: payload.lines,
      index: 0,
      action: payload.action ?? null
    };
    renderDialog();
  }

  function clearDialog() {
    dialogState = null;
    renderDialog();
    syncAmbientPrompt();
  }

  function syncAmbientPrompt() {
    if (dialogState) {
      return;
    }
    const anchor = getObjectiveAnchor();
    const routeLine = getRouteLine(anchor);
    const ambientLead = currentBriefing?.nextStep ?? getCurrentObjective(completedChapters).text;
    hint.textContent = `${ambientLead} Move with WASD or arrows, hold Shift to run, Z talks, and Esc opens the Manifest.`;
    prompt.textContent = routeLine ? `${runHeld ? "RUN" : "WALK"} - ${routeLine}` : `PACE ${runHeld ? "RUN" : "WALK"}`;
  }

  function renderDialog() {
    if (!dialogState) {
      const objective = getCurrentObjective(completedChapters);
      const anchor = getObjectiveAnchor();
      const routeLine = getRouteLine(anchor);
      const briefingLead = currentBriefing?.nextStep ?? objective.text;
      speaker.textContent = currentBriefing?.title ?? currentZone;
      text.textContent = (currentBriefing?.summary ?? currentFlavor) || objective.text;
      hint.textContent = `${briefingLead} Move with WASD or arrows, hold Shift to run, Z talks, and Esc opens the Manifest.`;
      prompt.textContent = routeLine ? `${runHeld ? "RUN" : "WALK"} - ${routeLine}` : `PACE ${runHeld ? "RUN" : "WALK"}`;
      return;
    }

    speaker.textContent = dialogState.speaker;
    text.textContent = dialogState.lines[dialogState.index];
    hint.textContent = dialogState.action && dialogState.index === dialogState.lines.length - 1
      ? "Press Z to begin the battle."
      : "Press Z to continue.";
    const isLast = dialogState.index === dialogState.lines.length - 1;
    const advanceLabel = isLast ? "Confirm" : "Next";
    prompt.textContent = dialogState.lines.length > 1
      ? `${dialogState.index + 1}/${dialogState.lines.length} - ${advanceLabel}`
      : advanceLabel;
  }

  function updateZoneAndObjective() {
    const map = getMap();
    const previousZoneKey = currentZoneKey;
    const previousMapId = root.dataset.mapId ?? "";
    const zone = getZoneForTile(map, world.x, world.y);
    currentZone = getZoneName(map, world.x, world.y);
    currentZoneKey = getZoneKey(map, world.x, world.y);
    currentFlavor = getLocationFlavor(map, world.x, world.y);
    currentBriefing = buildFieldBriefing(map, world.x, world.y);
    currentTheme = getEnvironmentProfile(map, world.x, world.y);
    const shellStyles = getFieldShellStyle(currentTheme);
    Object.entries(shellStyles).forEach(([key, value]) => {
      frame.style.setProperty(key, value);
    });
    root.dataset.environment = currentTheme.id;
    root.dataset.mapId = map.id;
    zoneBadge.textContent = currentZone;
    const anchor = getObjectiveAnchor();
    objectiveBadge.textContent = anchor
      ? `Route: ${anchor.label.toUpperCase()}`
      : currentBriefing?.title
        ? `Lead: ${currentBriefing.title.toUpperCase()}`
        : getCurrentObjective(completedChapters).chapterId
          ? `Objective: ${getCurrentObjective(completedChapters).chapterId.toUpperCase()}`
          : "Objective: ENDGAME";

    if (previousMapId !== map.id || previousZoneKey !== currentZoneKey) {
      showTransition(currentZone, currentBriefing?.pressure ?? currentBriefing?.summary ?? currentFlavor);
      registerDiscovery("map", map.id, `Mapped ${map.name}.`);
      registerDiscovery("zone", currentZoneKey, zone?.arrival ? `Surveyed ${currentZone}. ${zone.arrival}` : `Surveyed ${currentZone}.`);
    }

    renderDialog();
    syncAmbientPrompt();
  }

  function emitWorldChange(logLine) {
    const snapshot = {
      mapId: world.mapId,
      x: world.x,
      y: world.y,
      direction: world.direction,
      switches: { ...(world.switches ?? {}) }
    };
    onWorldChange?.(snapshot);
    if (logLine) {
      onLog?.(logLine);
    }
  }

  function triggerWarp(warp) {
    if (!warp) {
      return false;
    }
    if (warp.requires && !completedChapters.includes(warp.requires)) {
      const lockedLines = Array.isArray(warp.lockedText)
        ? warp.lockedText
        : [warp.lockedText ?? "The way is quiet, but not open yet."];
      setDialog({
        speaker: currentZone,
        lines: lockedLines
      });
      return false;
    }
    
    if (warp.requiresSwitch && !world.switches?.[warp.requiresSwitch]) {
      // Secret warp, do not even acknowledge it exists
      return false;
    }

    const commitWarp = () => {
      world = {
        mapId: warp.target.mapId,
        x: warp.target.x,
        y: warp.target.y,
        direction: warp.target.direction ?? world.direction,
        switches: { ...(world.switches ?? {}) }
      };
      updateZoneAndObjective();
      emitWorldChange(`Moved into ${getMap().name}.`);
    };

    if (onWarpRequest) {
      return onWarpRequest(warp, commitWarp);
    }

    onFieldEvent?.("warp");
    return queueSceneTransition({
      type: "warp",
      duration: 440,
      color: currentTheme.prompt,
      callback: commitWarp
    });
  }

  function handleWarp() {
    const map = getMap();
    const warp = map.warps?.find((entry) => entry.x === world.x && entry.y === world.y);
    if (!warp) {
      return;
    }
    triggerWarp(warp);
  }

  function getDoorWarpNearTile(map, x, y) {
    if (!map?.warps?.length) {
      return null;
    }

    return map.warps.find((entry) => {
      if (entry.x === x && entry.y === y) {
        return false;
      }
      if (Math.abs(entry.x - x) + Math.abs(entry.y - y) !== 1) {
        return false;
      }
      return getTile(map, entry.x, entry.y) === "d";
    }) ?? null;
  }

  function getFacingTarget() {
    const map = getMap();
    const vector = getDirectionVector(world.direction);
    const targetX = world.x + vector.x;
    const targetY = world.y + vector.y;

    const puzzle = getPuzzleAt(map, targetX, targetY);
    if (puzzle) {
      return {
        type: "switch",
        x: targetX,
        y: targetY,
        label: puzzle.label ?? "Control",
        puzzle
      };
    }

    const npc = getNpcAt(map, targetX, targetY);
    if (npc) {
      return {
        type: npc.scan ? "sentinel" : "npc",
        x: targetX,
        y: targetY,
        label: npc.label ?? npc.name,
        payload: resolveNpcDialog(npc, completedChapters, interactionState)
      };
    }

    const tile = getTile(map, targetX, targetY);
    if (tile === 'V' && !world.switches?.['verdant_vines_cleared']) {
       return {
         type: "obstacle",
         x: targetX,
         y: targetY,
         label: "Vines",
         char: 'V',
         switchKey: "verdant_vines_cleared"
       };
    }
    if (tile === 'R' && !world.switches?.['rocks_smashed']) {
       return {
         type: "obstacle",
         x: targetX,
         y: targetY,
         label: "Rocks",
         char: 'R',
         switchKey: "rocks_smashed"
       };
    }
    if (tile === 'S') {
       return {
         type: "shrine",
         x: targetX,
         y: targetY,
         label: "Investigate"
       };
    }

    const sign = map.signs?.find((entry) => entry.x === targetX && entry.y === targetY);
    if (sign) {
      return {
        type: "sign",
        x: targetX,
        y: targetY,
        label: sign.label ?? "Read",
        payload: resolveSignDialog(sign, {
          completedChapters,
          getGameState,
          defaultSpeaker: currentZone
        })
      };
    }

    const warp = map.warps?.find((entry) => entry.x === targetX && entry.y === targetY);
    if (warp) {
      return {
        type: "warp",
        x: targetX,
        y: targetY,
        label: warp.label ?? "Enter",
        warp
      };
    }

    if (structureTiles.has(tile)) {
      const nearbyDoorWarp = getDoorWarpNearTile(map, targetX, targetY);
      if (nearbyDoorWarp) {
        return {
          type: "warp",
          x: targetX,
          y: targetY,
          label: nearbyDoorWarp.label ?? "Enter",
          warp: nearbyDoorWarp
        };
      }
    }

    const pickup = getPickupAt(map, targetX, targetY);
    if (pickup) {
      return {
        type: "pickup",
        x: targetX,
        y: targetY,
        label: pickup.label ?? "Pickup",
        pickup
      };
    }

    return null;
  }

  function tryInteraction() {
    const map = getMap();
    const currentPickup = getPickupAt(map, world.x, world.y);
    if (currentPickup) {
      collectedPickups.add(String(currentPickup.id));
      if (currentPickup.reward?.dataSlate?.id) {
        archivedSlateIds.add(String(currentPickup.reward.dataSlate.id));
      }
      onCollectPickup?.(currentPickup);
      showTransition(
        currentPickup.reward?.dataSlate ? "Archive Retrieved" : (currentPickup.label ?? "Pickup secured"),
        currentPickup.reward?.dataSlate?.title ?? currentPickup.summary ?? "Recovered from the route."
      );
      setDialog({
        speaker: currentZone,
        lines: [currentPickup.summary ?? `${currentPickup.label ?? "Pickup"} secured.`]
      });
      return true;
    }

    const target = getFacingTarget();
    if (target?.type === "obstacle") {
      const state = getGameState ? getGameState() : null;
      const buff = state ? getActivePassiveBuff(state) : { type: 'none', value: 1 };
      
      if (target.char === 'V' && buff.id === "GHILLIE") { // Grass type power
        world.switches = { ...(world.switches ?? {}), [target.switchKey]: true };
        onFieldEvent?.("discover");
        showTransition("Obstacle Cleared", "The Verdant Vines recede.");
        emitWorldChange("Verdant Vines cleared with GHILLIE Bond.");
      } else if (target.char === 'R' && buff.id === "INTIMIDATE") { // Dragon type power
        world.switches = { ...(world.switches ?? {}), [target.switchKey]: true };
        onFieldEvent?.("discover");
        showTransition("Obstacle Cleared", "The Cracked Rocks are smashed.");
        emitWorldChange("Cracked rocks smashed with INTIMIDATE Bond.");
      } else {
        setDialog({
          speaker: currentZone,
          lines: ["The path is blocked. You need a specific Bond to pass."]
        });
      }
      return true;
    }
    
    if (target?.type === "shrine") {
      const grottoId = world.mapId.replace("grotto_", "");
      const guardianId = `${grottoId}_guardian`; // e.g., "v1_guardian"
      
      if (world.switches?.[`${guardianId}_cleared`]) {
        setDialog({
            speaker: "Shrine",
            lines: ["The resonant frequency here has been stilled. The tether is severed."]
        });
        return true;
      }
      
      setDialog({
        speaker: "Shrine",
        lines: ["The air is thick with a defensive resonance. Something approaches."],
        action: { type: "battle", chapterId: guardianId, isGrotto: true }
      });
      return true;
    }
    
    if (target?.type === "warp" && target.warp) {
      return triggerWarp(target.warp);
    }
    if (target?.type === "switch" && target.puzzle) {
      const { puzzle } = target;
      if (world.switches?.[puzzle.switchId]) {
        setDialog({
          speaker: currentZone,
          lines: puzzle.activeLines ?? [`${puzzle.label ?? "Control"} is already engaged.`]
        });
        return true;
      }
      if (puzzle.requiredSlateId && !archivedSlateIds.has(String(puzzle.requiredSlateId))) {
        setDialog({
          speaker: currentZone,
          lines: puzzle.lockedLines ?? [`${puzzle.label ?? "Control"} will not answer yet.`]
        });
        return true;
      }

      world.switches = {
        ...(world.switches ?? {}),
        [puzzle.switchId]: true
      };
      onFieldEvent?.("discover");
      showTransition(
        puzzle.transitionTitle ?? "Route Shift",
        puzzle.transitionSubtitle ?? `${puzzle.label ?? "Control"} answers the archived slate.`
      );
      setDialog({
        speaker: currentZone,
        lines: puzzle.solvedLines ?? [`${puzzle.label ?? "Control"} engages with a heavy mechanical hum.`]
      });
      emitWorldChange(`${puzzle.label ?? "Control"} engages in ${map.name}.`);
      return true;
    }
    if (target?.type === "pickup" && target.pickup) {
      collectedPickups.add(String(target.pickup.id));
      if (target.pickup.reward?.dataSlate?.id) {
        archivedSlateIds.add(String(target.pickup.reward.dataSlate.id));
      }
      onCollectPickup?.(target.pickup);
      showTransition(
        target.pickup.reward?.dataSlate ? "Archive Retrieved" : (target.pickup.label ?? "Pickup secured"),
        target.pickup.reward?.dataSlate?.title ?? target.pickup.summary ?? "Recovered from the route."
      );
      setDialog({
        speaker: currentZone,
        lines: [target.pickup.summary ?? `${target.pickup.label ?? "Pickup"} secured.`]
      });
      return true;
    }
    if (target?.payload) {
      setDialog(target.payload);
      return true;
    }
    return false;
  }

  function advanceDialog() {
    if (!dialogState) {
      return;
    }

    if (dialogState.index < dialogState.lines.length - 1) {
      dialogState.index += 1;
      renderDialog();
      return;
    }

    const action = dialogState.action;
    clearDialog();
    if (action?.type === "battle") {
      const snapshot = {
        mapId: world.mapId,
        x: world.x,
        y: world.y,
        direction: world.direction,
        switches: { ...(world.switches ?? {}) }
      };
      
      const isVoidrex = action.chapterId === "voidrex";
      const isGrotto = action.isGrotto === true;
      
      queueSceneTransition({
        type: "battle",
        duration: isGrotto ? 800 : 620,
        color: isVoidrex ? "#C060FF" : isGrotto ? "#4CAF50" : currentTheme.prompt,
        callback: () => {
             if (isGrotto) {
                 onGrottoBattleStart?.(action.chapterId, snapshot);
             } else {
                 onBattleStart?.(action.chapterId, snapshot);
             }
        }
      });
    } else if (action?.type === "trainer-battle") {
      const snapshot = {
        mapId: world.mapId,
        x: world.x,
        y: world.y,
        direction: world.direction,
        switches: { ...(world.switches ?? {}) }
      };
      queueSceneTransition({
        type: "battle",
        duration: 620,
        color: currentTheme.prompt,
        callback: () => {
          onTrainerBattleStart?.(action.trainerId, snapshot);
        }
      });
    } else if (action?.type === "shop") {
      onShopOpen?.(action.shopId);
    }
  }

  function closeDialog() {
    if (dialogState) {
      clearDialog();
    }
  }

  function updateNpcPatrols(delta) {
    if (dialogState || sceneTransition) {
      return;
    }

    const map = getMap();
    const npcs = getNpcStates(map);

    npcs.forEach((npc) => {
      if (npc.move) {
        npc.move.elapsed += delta;
        if (npc.move.elapsed >= npc.move.duration) {
          npc.x = npc.move.toX;
          npc.y = npc.move.toY;
          npc.move = null;
          npc.wait = npc.patrol?.[npc.patrolIndex]?.wait ?? 180;
          npc.patrolIndex = npc.patrol?.length ? (npc.patrolIndex + 1) % npc.patrol.length : 0;
        }
        return;
      }

      if (!npc.patrol?.length) {
        return;
      }

      if (npc.wait > 0) {
        if (npc.scan) {
          npc.scanClock += delta;
          if (npc.scanClock >= 220) {
            npc.scanClock = 0;
            const directionOrder = ["up", "right", "down", "left"];
            const currentIndex = directionOrder.indexOf(npc.direction);
            npc.direction = directionOrder[(currentIndex + 1 + directionOrder.length) % directionOrder.length];
          }
        }
        npc.wait -= delta;
        return;
      }

      const target = npc.patrol[npc.patrolIndex];
      if (!target) {
        return;
      }

      if (npc.x === target.x && npc.y === target.y) {
        npc.wait = target.wait ?? 260;
        npc.patrolIndex = (npc.patrolIndex + 1) % npc.patrol.length;
        return;
      }

      const dx = target.x - npc.x;
      const dy = target.y - npc.y;
      const stepX = Math.abs(dx) >= Math.abs(dy) && dx !== 0 ? Math.sign(dx) : 0;
      const stepY = stepX === 0 && dy !== 0 ? Math.sign(dy) : 0;
      const nextX = npc.x + stepX;
      const nextY = npc.y + stepY;
      if (!walkableTiles.has(getTile(map, nextX, nextY)) || getNpcAt(map, nextX, nextY, npc.id) || (world.x === nextX && world.y === nextY) || (move && move.toX === nextX && move.toY === nextY)) {
        npc.wait = 240;
        return;
      }

      npc.direction = directionFromVector(stepX, stepY);
      npc.scanClock = 0;
      npc.move = {
        fromX: npc.x,
        fromY: npc.y,
        toX: nextX,
        toY: nextY,
        elapsed: 0,
        duration: 220
      };
    });
  }

  function drawSentinelPulses(map, cameraX, cameraY, timestamp) {
    const cycle = (timestamp % 900) / 900;
    getNpcStates(map).forEach((npc) => {
      if (!npc.scan) {
        return;
      }
      const position = getNpcDisplayPosition(npc);
      const screenX = Math.round((position.x - cameraX) * TILE_SIZE + TILE_SIZE / 2);
      const screenY = Math.round((position.y - cameraY) * TILE_SIZE + TILE_SIZE / 2);
      if (screenX < -10 || screenX > VIEW_WIDTH + 10 || screenY < -10 || screenY > VIEW_HEIGHT + 10) {
        return;
      }

      const pulse = 4 + cycle * 10;
      const alpha = 0.28 * (1 - cycle);
      context.save();
      context.strokeStyle = `rgba(255, 114, 114, ${alpha})`;
      context.lineWidth = 1;
      context.beginPath();
      context.arc(screenX, screenY + 2, pulse, 0, Math.PI * 2);
      context.stroke();
      context.strokeStyle = `rgba(255, 204, 204, ${alpha * 0.75})`;
      context.beginPath();
      context.arc(screenX, screenY + 2, pulse * 0.55, 0, Math.PI * 2);
      context.stroke();
      context.restore();
    });
  }

  function drawObjectiveBeacon(anchor, cameraX, cameraY, timestamp) {
    if (!anchor || anchor.mapId !== world.mapId) {
      return;
    }

    const pulse = 0.55 + Math.sin(timestamp * 0.01) * 0.2;
    const rawX = Math.round((anchor.x - cameraX) * TILE_SIZE + TILE_SIZE / 2);
    const rawY = Math.round((anchor.y - cameraY) * TILE_SIZE + TILE_SIZE / 2);
    const onScreen = rawX >= 10 && rawX <= VIEW_WIDTH - 10 && rawY >= 10 && rawY <= VIEW_HEIGHT - 10;
    const beaconX = clamp(rawX, 12, VIEW_WIDTH - 12);
    const beaconY = clamp(rawY, 12, VIEW_HEIGHT - 12);
    const label = anchor.kind === "chapter" ? "TARGET" : "ROUTE";

    context.save();
    context.strokeStyle = currentTheme.prompt;
    context.fillStyle = `rgba(0, 0, 0, ${0.3 + pulse * 0.18})`;
    context.lineWidth = 1;

    if (onScreen) {
      context.beginPath();
      context.arc(beaconX, beaconY - 6, 5 + pulse * 3, 0, Math.PI * 2);
      context.stroke();
      context.beginPath();
      context.moveTo(beaconX, beaconY - 12);
      context.lineTo(beaconX, beaconY - 24);
      context.stroke();
    } else {
      context.beginPath();
      context.moveTo(beaconX, beaconY - 8);
      context.lineTo(beaconX - 6, beaconY + 4);
      context.lineTo(beaconX + 6, beaconY + 4);
      context.closePath();
      context.fill();
      context.stroke();
    }

    if (!onScreen) {
      const boxWidth = Math.max(40, 12 + label.length * 5.2);
      context.fillStyle = "rgba(8, 12, 10, 0.8)";
      context.strokeStyle = `rgba(255, 255, 255, ${0.24 + pulse * 0.15})`;
      context.beginPath();
      context.roundRect(beaconX - boxWidth / 2, beaconY + 7, boxWidth, 12, 5);
      context.fill();
      context.stroke();
      context.fillStyle = currentTheme.prompt;
      context.font = '7px "Courier New", monospace';
      context.textAlign = "center";
      context.fillText(label, beaconX, beaconY + 16);
    }
    context.restore();
  }

  function drawTransitionBanner() {
    if (!transitionState || transitionState.ttl <= 0) {
      return;
    }

    const fade = Math.min(1, transitionState.ttl / transitionState.max);
    const alpha = fade > 0.75 ? 1 : fade / 0.75;
    const boxX = 14;
    const boxY = 10;
    const boxWidth = VIEW_WIDTH - boxX * 2;
    const textX = boxX + 8;
    const maxTextWidth = boxWidth - 16;
    const title = String(transitionState.title ?? "").toUpperCase();
    const subtitle = String(transitionState.subtitle ?? "");
    const titleFont = '8px "Courier New", monospace';
    const subtitleFont = '7px "Courier New", monospace';
    const titleLineHeight = 8;
    const subtitleLineHeight = 7;
    const topPadding = 6;
    const bottomPadding = 6;
    const sectionGap = subtitle ? 2 : 0;

    context.save();
    context.globalAlpha = alpha;
    context.textAlign = "left";
    context.textBaseline = "top";
    context.font = titleFont;
    const titleLines = wrapCanvasText(context, title, maxTextWidth, 2);
    context.font = subtitleFont;
    const subtitleLines = wrapCanvasText(context, subtitle, maxTextWidth, 3);
    const contentHeight = titleLines.length * titleLineHeight
      + (subtitleLines.length > 0 ? sectionGap + subtitleLines.length * subtitleLineHeight : 0);
    const boxHeight = Math.max(28, topPadding + contentHeight + bottomPadding);

    context.fillStyle = "rgba(7, 12, 9, 0.86)";
    context.strokeStyle = `rgba(255, 255, 255, ${0.18 + alpha * 0.18})`;
    context.lineWidth = 1;
    context.beginPath();
    context.roundRect(boxX, boxY, boxWidth, boxHeight, 9);
    context.fill();
    context.stroke();

    let textY = boxY + topPadding;
    context.fillStyle = currentTheme.prompt;
    context.font = titleFont;
    for (const line of titleLines) {
      context.fillText(line, textX, textY);
      textY += titleLineHeight;
    }

    context.fillStyle = "rgba(232, 238, 224, 0.92)";
    context.font = subtitleFont;
    if (subtitleLines.length > 0) {
      textY += sectionGap;
      for (const line of subtitleLines) {
        context.fillText(line, textX, textY);
        textY += subtitleLineHeight;
      }
    }
    context.restore();
  }

  function isBlocked(map, x, y) {
    const tile = getTile(map, x, y);
    
    // Dynamic Obstacles (Walkable if cleared)
    if (tile === 'V' && world.switches?.['verdant_vines_cleared']) {
        return Boolean(getNpcAt(map, x, y));
    }
    if (tile === 'R' && world.switches?.['rocks_smashed']) {
        return Boolean(getNpcAt(map, x, y));
    }

    if (!walkableTiles.has(tile)) {
      return true;
    }
    return Boolean(getNpcAt(map, x, y));
  }

  function startMove(direction) {
    const map = getMap();
    const vector = getDirectionVector(direction);
    const targetX = world.x + vector.x;
    const targetY = world.y + vector.y;
    world.direction = direction;

    if (isBlocked(map, targetX, targetY)) {
      return;
    }

    const state = getGameState ? getGameState() : null;
    const buff = state ? getActivePassiveBuff(state) : { type: 'none', value: 1 };
    
    let speedMod = runHeld ? 0.68 : 1.0;
    if (buff.id === "OVERCLOCK" && runHeld) {
      speedMod *= (1 / buff.mod); // Mod is 1.3, so duration is divided by 1.3 (faster)
    }

    move = {
        fromX: world.x,
        fromY: world.y,
        toX: targetX,
        toY: targetY,
        direction,
        elapsed: 0,
        duration: Math.max(
          48,
          getStepDuration(STEP_DURATION, getEnvironmentProfile(map, targetX, targetY), getTile(map, targetX, targetY)) * speedMod
        )
      };
    }

  function currentDirection() {
    return keys[keys.length - 1] ?? null;
  }

  function onKeyDown(event) {
    if (!active || sceneTransition) {
      return;
    }

    const keyMap = {
      ArrowUp: "up",
      KeyW: "up",
      ArrowDown: "down",
      KeyS: "down",
      ArrowLeft: "left",
      KeyA: "left",
      ArrowRight: "right",
      KeyD: "right"
    };

    if (keyMap[event.code]) {
      event.preventDefault();
      if (!keys.includes(keyMap[event.code])) {
        keys.push(keyMap[event.code]);
      }
      return;
    }

    if (["ShiftLeft", "ShiftRight"].includes(event.code)) {
      event.preventDefault();
      if (!runHeld) {
        runHeld = true;
        updatePaceIndicator();
        if (!dialogState) {
          renderDialog();
        }
      }
      return;
    }

    if (["Enter", "Space", "KeyZ"].includes(event.code)) {
      event.preventDefault();
      if (dialogState) {
        advanceDialog();
      } else if (!move) {
        tryInteraction();
      }
      return;
    }

    if (event.code === "KeyX") {
      event.preventDefault();
      closeDialog();
      return;
    }

    if (event.code === "Escape") {
      event.preventDefault();
      if (dialogState) {
        closeDialog();
      } else if (!move) {
        onMenuOpen?.();
      }
      return;
    }

    if (event.code === "KeyM") {
      event.preventDefault();
      if (!dialogState && !move) {
        onMapOpen?.();
      }
      return;
    }
  }

  function onKeyUp(event) {
    const keyMap = {
      ArrowUp: "up",
      KeyW: "up",
      ArrowDown: "down",
      KeyS: "down",
      ArrowLeft: "left",
      KeyA: "left",
      ArrowRight: "right",
      KeyD: "right"
    };
    const direction = keyMap[event.code];
    if (!direction) {
      if (["ShiftLeft", "ShiftRight"].includes(event.code) && runHeld) {
        runHeld = false;
        updatePaceIndicator();
        if (!dialogState) {
          renderDialog();
        }
      }
      return;
    }
    const index = keys.indexOf(direction);
    if (index >= 0) {
      keys.splice(index, 1);
    }
  }

  function drawSpriteFrame(image, direction, walking, x, y, walkVariant = 0) {
    if (!image) {
      context.fillStyle = currentTheme.groundDark;
      context.fillRect(x, y, TILE_SIZE, TILE_SIZE);
      return;
    }

    const isDirectionalSheet = image.naturalWidth >= 128 && image.naturalHeight >= 192;
    if (isDirectionalSheet) {
      const frameWidth = Math.floor(image.naturalWidth / 4);
      const frameHeight = Math.floor(image.naturalHeight / 4);
      const rowIndex = direction === "down" ? 0 : direction === "left" ? 1 : direction === "right" ? 2 : 3;
      const columnIndex = walking ? (walkVariant % 2 === 0 ? 1 : 3) : 0;
      const drawHeight = Math.round(TILE_SIZE * 1.5);
      const drawY = y - (drawHeight - TILE_SIZE);
      context.drawImage(
        image,
        columnIndex * frameWidth,
        rowIndex * frameHeight,
        frameWidth,
        frameHeight,
        x,
        drawY,
        TILE_SIZE,
        drawHeight
      );
      return;
    }

    const standingFrame = direction === "down" ? 0 : direction === "up" ? 1 : 2;
    const walkingFrame = direction === "down" ? 3 : direction === "up" ? 4 : 5;
    const frameIndex = walking ? walkingFrame : standingFrame;

    if (direction === "right") {
      context.save();
      context.translate(x + TILE_SIZE, y);
      context.scale(-1, 1);
      context.drawImage(image, 0, frameIndex * TILE_SIZE, TILE_SIZE, TILE_SIZE, 0, 0, TILE_SIZE, TILE_SIZE);
      context.restore();
      return;
    }

    context.drawImage(image, 0, frameIndex * TILE_SIZE, TILE_SIZE, TILE_SIZE, x, y, TILE_SIZE, TILE_SIZE);
  }

  function drawWorld(timestamp) {
    const map = getMap();
    const tick = Math.floor(timestamp / 180) % 4;
    const progress = move ? clamp(move.elapsed / move.duration, 0, 1) : 0;
    const displayX = move ? move.fromX + (move.toX - move.fromX) * progress : world.x;
    const displayY = move ? move.fromY + (move.toY - move.fromY) * progress : world.y;
    const objectiveAnchor = getObjectiveAnchor();
    const cameraX = clamp(displayX - VIEW_TILES_X / 2 + 0.5, 0, Math.max(0, map.width - VIEW_TILES_X));
    const cameraY = clamp(displayY - VIEW_TILES_Y / 2 + 0.5, 0, Math.max(0, map.height - VIEW_TILES_Y));
    const startColumn = Math.floor(cameraX);
    const startRow = Math.floor(cameraY);
    const offsetX = Math.round((cameraX - startColumn) * TILE_SIZE);
    const offsetY = Math.round((cameraY - startRow) * TILE_SIZE);
    const displayTheme = getEnvironmentProfile(map, Math.round(displayX), Math.round(displayY));
    const shouldShake = world.mapId === "fracture_row" && completedChapters.includes("lance");
    const shakeX = shouldShake ? (Math.random() - 0.5) * 1.4 : 0;
    const shakeY = shouldShake ? (Math.random() - 0.5) * 1.4 : 0;

    context.save();
    if (shouldShake) {
      context.translate(shakeX, shakeY);
    }

    drawBackdrop({
      context,
      width: VIEW_WIDTH,
      height: VIEW_HEIGHT,
      theme: displayTheme,
      tick
    });

    for (let row = 0; row <= VIEW_TILES_Y; row += 1) {
      for (let column = 0; column <= VIEW_TILES_X; column += 1) {
        const mapX = startColumn + column;
        const mapY = startRow + row;
        const tileTheme = getEnvironmentProfile(map, mapX, mapY);
        drawBaseTile({
          context,
          tile: getTile(map, mapX, mapY),
          x: (column * TILE_SIZE) - offsetX,
          y: (row * TILE_SIZE) - offsetY,
          size: TILE_SIZE,
          tick: timestamp * 0.02,
          mapX,
          mapY,
          theme: tileTheme,
          state: getGameState ? getGameState() : null
        });
      }
    }

    const actors = [
      ...getNpcStates(map).map((npc) => {
        const position = getNpcDisplayPosition(npc);
        return {
          x: position.x,
          y: position.y,
          draw: () => {
            const screenX = Math.round((position.x - cameraX) * TILE_SIZE);
            const screenY = Math.round((position.y - cameraY) * TILE_SIZE);
            const tileTheme = getEnvironmentProfile(map, npc.x, npc.y);
            drawActorReflection({ context, x: screenX, y: screenY, size: TILE_SIZE, theme: tileTheme });
            drawSpriteFrame(loadedSprites[npc.sprite], npc.direction ?? "down", false, screenX, screenY);
          }
        };
      }),
      {
        x: displayX,
        y: displayY,
        draw: () => {
          const screenX = Math.round((displayX - cameraX) * TILE_SIZE);
          const screenY = Math.round((displayY - cameraY) * TILE_SIZE);
          drawActorReflection({ context, x: screenX, y: screenY, size: TILE_SIZE, theme: displayTheme });
          drawSpriteFrame(
            loadedSprites.player,
            move?.direction ?? world.direction,
            move ? walkFrame === 1 : false,
            screenX,
            screenY,
            walkFrame
          );
        }
      }
    ].sort((left, right) => left.y - right.y);

    actors.forEach((actor) => actor.draw());

    drawSentinelPulses(map, cameraX, cameraY, timestamp);

    for (let row = 0; row <= VIEW_TILES_Y; row += 1) {
      for (let column = 0; column <= VIEW_TILES_X; column += 1) {
        const mapX = startColumn + column;
        const mapY = startRow + row;
        drawOverheadTile({
          context,
          tile: getTile(map, mapX, mapY),
          x: (column * TILE_SIZE) - offsetX,
          y: (row * TILE_SIZE) - offsetY,
          size: TILE_SIZE,
          tick: timestamp * 0.02,
          mapX,
          mapY,
          theme: getEnvironmentProfile(map, mapX, mapY)
        });
      }
    }

    for (const warp of map.warps ?? []) {
      const screenX = Math.round((warp.x - cameraX) * TILE_SIZE);
      const screenY = Math.round((warp.y - cameraY) * TILE_SIZE);
      if (screenX < -TILE_SIZE || screenX > VIEW_WIDTH || screenY < -TILE_SIZE || screenY > VIEW_HEIGHT) {
        continue;
      }
      drawWarpMarker({
        context,
        x: screenX,
        y: screenY,
        size: TILE_SIZE,
        theme: getEnvironmentProfile(map, warp.x, warp.y),
        timestamp,
        warp,
        tile: getTile(map, warp.x, warp.y),
        mapWidth: map.width,
        mapHeight: map.height
      });
    }

    drawAtmosphere({
      context,
      width: VIEW_WIDTH,
      height: VIEW_HEIGHT,
      theme: displayTheme,
      timestamp
    });

    if (!dialogState) {
      const promptTarget = getFacingTarget() ?? getNearbyPickupPrompt(map);
      drawContextPrompt({
        context,
        prompt: promptTarget,
        cameraX,
        cameraY,
        tileSize: TILE_SIZE,
        theme: displayTheme,
        timestamp
      });
    }

    drawObjectiveBeacon(objectiveAnchor, cameraX, cameraY, timestamp);
    
    if (getGameState) {
        drawFieldHUD({ context, state: getGameState(), width: VIEW_WIDTH });
    }
    
    drawTransitionBanner();

    if (sceneTransition) {
      const progress = clamp(sceneTransition.elapsed / sceneTransition.duration, 0, 1);
      context.save();
      if (sceneTransition.type === "warp") {
        const shutterX = progress < 0.5
          ? -VIEW_WIDTH + (progress * 2 * VIEW_WIDTH)
          : (progress - 0.5) * 2 * VIEW_WIDTH;
        context.fillStyle = "rgba(4, 8, 6, 0.96)";
        context.fillRect(shutterX, 0, VIEW_WIDTH, VIEW_HEIGHT);
        context.fillStyle = "rgba(201, 162, 39, 0.2)";
        context.fillRect(shutterX + 6, 0, 3, VIEW_HEIGHT);
      } else if (sceneTransition.type === "battle") {
        const centerX = VIEW_WIDTH / 2;
        const centerY = VIEW_HEIGHT / 2;
        const flashAlpha = progress < 0.5 ? progress * 1.5 : (1 - progress) * 1.2;
        context.translate(centerX, centerY);
        context.rotate(progress * Math.PI * 3);
        for (let ring = 0; ring < 4; ring += 1) {
          const radius = 18 + ring * 16 + progress * 48;
          context.strokeStyle = `${sceneTransition.color}${ring === 0 ? "aa" : ring === 1 ? "77" : "44"}`;
          context.lineWidth = 4 - ring * 0.7;
          context.beginPath();
          context.arc(0, 0, radius, 0, Math.PI * 1.45);
          context.stroke();
        }
        context.fillStyle = `rgba(4, 8, 6, ${0.15 + flashAlpha * 0.7})`;
        context.fillRect(-centerX, -centerY, VIEW_WIDTH, VIEW_HEIGHT);
      }
      context.restore();
    }
    context.restore();
  }

  function updateSceneTransition(delta) {
    sceneTransition.elapsed += delta;
    if (sceneTransition.elapsed >= sceneTransition.duration) {
      sceneTransition.callback?.();
      sceneTransition = null;
    }
  }

  function tick(timestamp) {
    if (!active) {
      return;
    }

    const delta = timestamp - lastTime;
    lastTime = timestamp;

    if (sceneTransition) {
      updateSceneTransition(delta);
    } else if (move) {
      move.elapsed += delta;
      if (move.elapsed >= move.duration) {
        world.x = move.toX;
        world.y = move.toY;
        world.direction = move.direction;
        move = null;
        walkFrame = (walkFrame + 1) % 2;
        updateZoneAndObjective();
        emitWorldChange();

        const map = getMap();
        const currentTile = getTile(map, world.x, world.y);
        const mapEncounters = map.wildEncounters || [];
        const suppressEncounters = isEncounterSuppressed(map, world.x, world.y);
        
        let encountered = null;
        
        const state = getGameState ? getGameState() : null;
        const buff = state ? getActivePassiveBuff(state) : { type: 'none', value: 1 };
        
        let encounterMod = 1.0;
        if (buff.id === "GHILLIE") {
          encounterMod = buff.mod; // Mod is 0.5 (half encounters)
        }
        
        // Example logic for "Fracture Jitter" increasing rate
        if (world.mapId === 'fracture_row') {
            encounterMod *= 1.5; // Fracture Row increases danger
        }

        if (!suppressEncounters) {
          for (const encounterConfig of mapEncounters) {
            if (
              encounterConfig.types.includes(currentTile)
              && encounterConfigMatchesPosition(encounterConfig, world.x, world.y)
              && Math.random() < (encounterConfig.chance * encounterMod)
            ) {
              encountered = encounterConfig;
              break;
            }
          }
        }

        if (encountered) {
          const snapshot = {
            mapId: world.mapId,
            x: world.x,
            y: world.y,
            direction: world.direction,
            switches: { ...(world.switches ?? {}) }
          };
          const totalWeight = encountered.pool.reduce((sum, entry) => sum + entry.weight, 0);
          let roll = Math.random() * totalWeight;
          let selectedEntry = encountered.pool[0];
          for (const entry of encountered.pool) {
            roll -= entry.weight;
            if (roll <= 0) {
              selectedEntry = entry;
              break;
            }
          }
          
          keys.length = 0; // Clear input buffer
          runHeld = false;
          queueSceneTransition({
            type: "battle",
            duration: 620,
            color: currentTheme.prompt,
            callback: () => onWildEncounter?.(selectedEntry, snapshot)
          });
        } else {
          handleWarp();
        }
      }
    } else if (!dialogState) {
      const direction = currentDirection();
      if (direction) {
        startMove(direction);
      }
    }

    updateNpcPatrols(delta);
    if (transitionState?.ttl > 0) {
      transitionState.ttl = Math.max(0, transitionState.ttl - delta);
    }

    drawWorld(timestamp);
    frameHandle = requestAnimationFrame(tick);
  }

  function destroy() {
    active = false;
    cancelAnimationFrame(frameHandle);
    window.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("keyup", onKeyUp);
  }

  function getSnapshot() {
    return {
      mapId: world.mapId,
      x: world.x,
      y: world.y,
      direction: world.direction,
      switches: { ...(world.switches ?? {}) }
    };
  }

  prepareSprites().then(() => {
    updateZoneAndObjective();
    updatePaceIndicator();
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    frameHandle = requestAnimationFrame(tick);
  });

  return {
    element: root,
    destroy,
    getSnapshot
  };
}
