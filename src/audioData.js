const soundtrack = Object.freeze({
  overture: {
    id: "ironclad-overture",
    title: "Ironclad Overture",
    href: new URL("../assets/audio/ironclad-overture.mp3", import.meta.url).href
  },
  compliance: {
    id: "automated-compliance-protocol",
    title: "Automated Compliance Protocol",
    href: new URL("../assets/audio/automated-compliance-protocol.mp3", import.meta.url).href
  },
  battle: {
    id: "battle-theme",
    title: "Battle Theme",
    href: new URL("../assets/audio/battle-theme.mp3", import.meta.url).href
  },
  syndicateBattle: {
    id: "syndicate-encounters-and-battles",
    title: "Syndicate Encounters and Battles",
    href: new URL("../assets/audio/syndicate-encounters-and-battles.mp3", import.meta.url).href
  },
  citadel: {
    id: "the-citadels-gaze",
    title: "The Citadel's Gaze",
    href: new URL("../assets/audio/the-citadels-gaze.mp3", import.meta.url).href
  },
  millhaven: {
    id: "millhaven-mist",
    title: "Millhaven Mist",
    href: new URL("../assets/audio/millhaven-mist.mp3", import.meta.url).href
  },
  ashfen: {
    id: "the-ascent-of-ashfen-pass",
    title: "The Ascent of Ashfen Pass",
    href: new URL("../assets/audio/the-ascent-of-ashfen-pass.mp3", import.meta.url).href
  },
  summit: {
    id: "the-summits-oath",
    title: "The Summit's Oath",
    href: new URL("../assets/audio/the-summits-oath.mp3", import.meta.url).href
  },
  obsidian: {
    id: "the-obsidian-drop",
    title: "The Obsidian Drop",
    href: new URL("../assets/audio/the-obsidian-drop.mp3", import.meta.url).href
  },
  voidrex: {
    id: "voidrex-theme",
    title: "Voidrex Theme",
    href: new URL("../assets/audio/voidrex-theme.mp3", import.meta.url).href
  }
});

const complianceZones = new Set(["Ironholt", "Dunwall", "Saltreach"]);
const ashfenRegions = new Set(["Dunwall Cliffs", "Embermoor Island"]);
const syndicateBattleChapters = new Set(["giovanni", "rain"]);

export function resolveSoundtrackCue({ mode, chapterId = "", region = "", mapId = "", zoneName = "" }) {
  if (mode === "credits") {
    return soundtrack.summit;
  }

  if (chapterId === "voidrex") {
    return soundtrack.voidrex;
  }

  if (mapId === "fracture_row") {
    return soundtrack.obsidian;
  }

  if (chapterId === "lance") {
    return soundtrack.summit;
  }

  if (mode === "battle" && syndicateBattleChapters.has(chapterId)) {
    return soundtrack.syndicateBattle;
  }

  if (mode === "battle" && (chapterId === "pike" || chapterId === "blue" || ashfenRegions.has(region))) {
    return soundtrack.ashfen;
  }

  if (mode === "battle") {
    return soundtrack.battle;
  }

  if (mapId === "saffron_home" || zoneName === "Millhaven") {
    return soundtrack.millhaven;
  }

  if (region === "Cresthaven" || zoneName === "Cresthaven") {
    return soundtrack.citadel;
  }

  if (chapterId === "pike" || chapterId === "blue" || ashfenRegions.has(region)) {
    return soundtrack.ashfen;
  }

  if (chapterId === "rain" || chapterId === "giovanni" || complianceZones.has(zoneName)) {
    return soundtrack.compliance;
  }

  return soundtrack.overture;
}
