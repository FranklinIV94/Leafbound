export const chapterOrder = [
  "pamela",
  "johnson",
  "pike",
  "koga",
  "erick",
  "blue",
  "giovanni",
  "rain",
  "lance",
  "voidrex"
];

export const initialWorldState = {
  mapId: "aldenmere_map",
  x: 8,
  y: 3,
  direction: "down"
};

export const TRAIL_DATA = {
  trail_01_vayne: {
    id: "trail_01_vayne", name: "Trail 01: Vayne Passage",
    biome: "Coastal brush", types: ["TIDE", "VERDANT", "GALE"],
    npc_dialogue: [
      "The Syndicate's been running maintenance on the trail markers. That means someone's counting footprints.",
      "Check your compass. The magnetic fields twist near the waterline."
    ],
    slates: [
      { id: "bryant_01", text: "Resonance signature anomaly at grid ref 44-N. Logging for follow-up." },
      { id: "bryant_02", text: "Tide pools are retaining temperature independent of sunlight. Biologicals avoiding the area." }
    ]
  },
  trail_02_ironholt: {
    id: "trail_02_ironholt", name: "Trail 02: Ironholt Approach",
    biome: "Scrap yard / industrial", types: ["IRON", "VENOM", "VERDANT"],
    npc_dialogue: [
      "I found twenty empty resonance cores in the scrap. They're churning through them in the facility.",
      "Don't drink the water runoff. It tastes like copper and battery acid."
    ],
    slates: [
      { id: "bryant_03", text: "Scrap vibration patterns do not match standard seismic activity. They are rhythmic." },
      { id: "bryant_04", text: "Requested clearance to the foundry sub-level. Denied. The reason given was 'structural instability'." }
    ]
  },
  trail_03_verge: {
    id: "trail_03_verge", name: "Trail 03: The Verge",
    biome: "High grass / cliff edge", types: ["GALE", "STONE", "VERDANT"],
    npc_dialogue: [
      "You didn't hear the sirens last night? Three people didn't make it through Fog Marsh.",
      "The wind always blows inland here. It never changes."
    ],
    slates: [
      { id: "bryant_05", text: "Avian migration paths have shifted three miles east. They are avoiding the air column above Caldren." },
      { id: "bryant_06", text: "Sent 44-N report to Director Vale's office. Received automated archiving response." }
    ]
  },
  trail_04_shatter: {
    id: "trail_04_shatter", name: "Trail 04: Shatter Coast",
    biome: "Rocky beach", types: ["TIDE", "STONE", "DEEP"],
    npc_dialogue: [
      "More dead fish on the rocks today. No bite marks. Just dead.",
      "The lighthouse beam flickers when you hold a charged core near it."
    ],
    slates: [
      { id: "bryant_07", text: "Tidal erosion does not explain the geometric fractures in the coastal shelf." },
      { id: "bryant_08", text: "The Syndicate's containment timeline doesn't match the data. The fractures predate their arrival." }
    ]
  },
  trail_05_dredge: {
    id: "trail_05_dredge", name: "Trail 05: Dredge Works",
    biome: "Swamp / excavation", types: ["VENOM", "DEEP", "VERDANT"],
    npc_dialogue: [
      "Erick put up new gates at the checkpoint. Toll doubled since the Fracture report got suppressed.",
      "The dredging machines pull up mud that burns to the touch."
    ],
    slates: [
      { id: "bryant_09", text: "Water toxicity levels at 400% baseline. The source is not industrial runoff. It is geothermic." },
      { id: "bryant_10", text: "Querying Director Vale's office regarding the budget for 'acoustic dampeners' at Site B." }
    ]
  },
  trail_06_dredge: {
    id: "trail_06_dredge", name: "Trail 06: Dredge Deep",
    biome: "Toxic marsh", types: ["VENOM", "SHROUD", "DEEP"],
    npc_dialogue: [
      "Don't lose the path. The mud here swallowed a whole transport last month.",
      "I swear the bubbles are whispering."
    ],
    slates: [
      { id: "bryant_11", text: "They are digging deeper. Not to clear the channel, but to uncover the fissure." },
      { id: "bryant_12", text: "I saw the manifest. They are bringing in stasis equipment. You don't need stasis for a geological event." },
      { id: "bryant_13", text: "My access to the central server was revoked at 0400 hours." }
    ]
  },
  trail_07_gray: {
    id: "trail_07_gray", name: "Trail 07: Graywood",
    biome: "Dead forest", types: ["SHROUD", "VERDANT", "HOLLOW"],
    npc_dialogue: [
      "The trees don't rot here. They just turn white.",
      "Keep quiet. The wardens patrol this sector heavy, and they don't answer questions."
    ],
    slates: [
      { id: "bryant_14", text: "Chlorophyll decay is absolute. The soil is sterile, yet the roots continue to grow." },
      { id: "bryant_15", text: "I am being followed. Standard two-man rotation. They think I am just compiling soil samples." }
    ]
  },
  trail_08_gray: {
    id: "trail_08_gray", name: "Trail 08: Graywood Depths",
    biome: "Dense dead forest", types: ["SHROUD", "PSYCHE", "HOLLOW"],
    npc_dialogue: [
      "I found a researcher's badge in the ash. No name on it. Just a bloody thumbprint.",
      "They say the shadows detach when the sun sets."
    ],
    slates: [
      { id: "bryant_16", text: "The trees are acting as a dampening field. They planted this forest to hide the frequency." },
      { id: "bryant_17", text: "They know I saw the sub-basement. I shouldn't have submitted the clearance request." }
    ]
  },
  trail_09_spindle: {
    id: "trail_09_spindle", name: "Trail 09: The Spindle",
    biome: "Crystal caves", types: ["STONE", "PSYCHE", "FRACTURE"],
    npc_dialogue: [
      "The crystals resonate when you speak. Be careful what you say.",
      "Syndicate locked the lower caves. Said it was gas. But gas doesn't leave claw marks on the steel doors."
    ],
    slates: [
      { id: "bryant_18", text: "Crystal lattice structures display impossible symmetry. They are growing in response to observation." },
      { id: "bryant_19", text: "They have relocated Reyes. They told her it was a promotion. Her desk was cleared in ten minutes." },
      { id: "bryant_20", text: "I am hiding the backup drives in the grottos. The primary server is already wiped." }
    ]
  },
  trail_10_spindle: {
    id: "trail_10_spindle", name: "Trail 10: Spindle Core",
    biome: "Deep crystal caves", types: ["PSYCHE", "FRACTURE", "HOLLOW"],
    npc_dialogue: [
      "Don't look too long at the reflections.",
      "The hum... it gets louder the further down you go. I can't sleep anymore."
    ],
    slates: [
      { id: "bryant_21", text: "The fissure in the sub-basement... it occupies space like a held breath. It's aware." },
      { id: "bryant_22", text: "Executive Erick signed the directive. 7R-MORROW. That's my designation now." }
    ]
  },
  trail_11_crest: {
    id: "trail_11_crest", name: "Trail 11: Crest Ascent",
    biome: "Snowy peak", types: ["GLACIAL", "GALE", "STONE"],
    npc_dialogue: [
      "Only Harlan gets clearance to the summit. He's up there waiting for the end of the world.",
      "The snow doesn't melt, even over the heated vents."
    ],
    slates: [
      { id: "bryant_23", text: "They are coming. The transport is outside." },
      { id: "bryant_24", text: "I left the master key in the east cache. If anyone finds this, don't let them open the door. They don't understand what" }
    ]
  },
  trail_12_break: {
    id: "trail_12_break", name: "Trail 12: The Break",
    biome: "Anomaly zone", types: ["FRACTURE", "PSYCHE", "HOLLOW"],
    npc_dialogue: [
      "There's nothing past this point.",
      "Just static."
    ],
    slates: [
      { id: "bryant_25", text: "Site Null." }
    ]
  }
};

const chapterDialog = {
  pamela: {
    before: [
      "Pamela: Vayne Cross has been wrong for weeks.",
      "Pamela: Beat me clean and I hand over everything I know."
    ],
    after: [
      "Pamela: Take the first badge and keep moving.",
      "Pamela: Vayne Cross is where the first anomaly reports started."
    ],
    locked: [
      "Pamela studies the waterline.",
      "Pamela: If you came for a badge, come back ready."
    ]
  },
  johnson: {
    before: [
      "Johnson: Port records do not lie, even when Caldren does.",
      "Johnson: Show me you can survive Saltreach."
    ],
    after: [
      "Johnson: Second badge is yours.",
      "Johnson: Check the manifests. Something was moved years early."
    ],
    locked: [
      "Johnson: Vayne Cross first. I do not battle out of sequence."
    ]
  },
  pike: {
    before: [
      "Pike: The old wardens left a stone shell behind.",
      "Pike: If you want the road through the cliffs, earn it."
    ],
    after: [
      "Pike: Third badge.",
      "Pike: Graymere is your next clean way through the lockdown."
    ],
    locked: [
      "Pike folds his arms.",
      "Pike: Saltreach is not behind you yet."
    ]
  },
  koga: {
    before: [
      "Marrow: Ironholt is under containment.",
      "Marrow: I cannot answer everything, but I can test whether you continue."
    ],
    after: [
      "Marrow: Fourth badge secured.",
      "Marrow: Take the dossier page. The vanished witness was inside the work."
    ],
    locked: [
      "Marrow vanishes into the smoke.",
      "Marrow: Finish the cliffs before you reach for Graymere."
    ]
  },
  erick: {
    before: [
      "Erick: Dunwall was supposed to stay profitable, not haunted.",
      "Erick: If you beat me, you get the anomaly records."
    ],
    after: [
      "Erick: Fifth badge.",
      "Erick: Someone had to keep the data. Now it's yours."
    ],
    locked: [
      "Erick watches the arcade lights flicker.",
      "Erick: Graymere has not released you yet."
    ]
  },
  blue: {
    before: [
      "Kova: Warden Oleander still will not say it, so I will.",
      "Kova: Beat me and I will stop making this easy on him."
    ],
    after: [
      "Kova: Sixth badge.",
      "Kova: Check the sub-basement. That is where the silence starts."
    ],
    locked: [
      "Kova laughs once.",
      "Kova: Dunwall first. Then we talk."
    ]
  },
  giovanni: {
    before: [
      "Director Vale: Saltreach is the room where bad plans go to harden.",
      "Director Vale: If you win, you leave with the route into Caldren."
    ],
    after: [
      "Director Vale: Seventh badge.",
      "Director Vale: I'm done with Aldenmere. You still aren't."
    ],
    locked: [
      "Director Vale doesn't look up.",
      "Director Vale: Embermoor is unfinished business."
    ]
  },
  rain: {
    before: [
      "Rain: This badge was always going to hurt.",
      "Rain: Cindergrasp is at the back. Do not mistake that for mercy."
    ],
    after: [
      "Rain: Eighth badge.",
      "Rain: Cresthaven is waiting. So is the fracture."
    ],
    locked: [
      "Rain stands inside the silence of Ironholt.",
      "Rain: Saltreach isn't behind you yet."
    ]
  },
  lance: {
    before: [
      "Harlan: Cresthaven only looks cold from a distance.",
      "Harlan: Beat me and there is nothing left between you and the break."
    ],
    after: [
      "Harlan: Champion.",
      "Harlan: Go home. Two years later is already circling."
    ],
    locked: [
      "Harlan waits at the edge of the hall.",
      "Harlan: Ironholt decides whether you make it here."
    ]
  },
  voidrex: {
    before: [
      "Pyretheon leaves the cave without a sound.",
      "A witness says one word. The street opens."
    ],
    after: [
      "The fracture recoils, but it does not forget.",
      "Voidrex is waiting."
    ],
    locked: [
      "The row is still quiet.",
      "Nothing is ready to break yet."
    ]
  }
};

function rainFoundryGuide({ completedChapters }) {
  if (completedChapters.includes("rain")) {
    return [
      "Rain: The foundry did its part. Yours still has to hold.",
      "Rain: Cresthaven's summit lift is live now. Harlan is waiting above the snowline."
    ];
  }
  if (completedChapters.includes("giovanni")) {
    return [
      "Rain: Director Vale finally let the route collapse in the right direction.",
      "Rain: The foundry floor is open. If you want the eighth badge, take the furnace door."
    ];
  }
  return [
    "Rain studies the furnace door without touching it.",
    "Rain: Saltreach still owns the route. Finish Director Vale before Ironholt opens all the way."
  ];
}

function harlanSummitGuide({ completedChapters }) {
  if (completedChapters.includes("lance")) {
    return [
      "Harlan: The summit is finished. Millhaven is not.",
      "Harlan: Go home and see what the harbor has been saving for you."
    ];
  }
  if (completedChapters.includes("rain")) {
    return [
      "Harlan: Rain cleared you through Ironholt. That means the summit lift is yours now.",
      "Harlan: Take it and stop pretending the fracture is still hypothetical."
    ];
  }
  return [
    "Harlan waits at the lift without stepping inside.",
    "Harlan: Ironholt decides whether you make it here. Rain first."
  ];
}

function fractureWitnessText({ completedChapters }) {
  if (completedChapters.includes("voidrex")) {
    return [
      "Witness: The street still shakes when the weather changes.",
      "Witness: It stayed shut. That's the only miracle we got."
    ];
  }
  return [
    "Witness: Rain said the city could hold. Harlan said it would only hold long enough.",
    "Witness: If you keep walking, pick which one you believe after you see what's inside."
  ];
}

const environmentProfiles = Object.freeze({
  aldenmere: {
    id: "aldenmere",
    name: "Millhaven",
    shell: "floral",
    skyTop: "#4bb7d6",
    skyBottom: "#81d3e8",
    haze: "#e6f5da",
    smog: "#a5d6a7",
    groundDark: "#a08c73",
    groundLight: "#bba88d",
    floor: "#e8dcc3",
    floorAlt: "#d6c8b0",
    road: "#d9d0b8",
    roadLine: "#b2ab91",
    sand: "#ebd6a2",
    water: "#4b9fc9",
    waterHi: "#8ed4f0",
    tree: "#3ab046",
    treeHi: "#6dd677",
    roof: "#b8705a",
    wall: "#f2ebd9",
    window: "#ffd1dc",
    door: "#6e4a42",
    shadow: "rgba(35, 75, 45, 0.22)",
    lamp: "rgba(255, 230, 160, 0.18)",
    prompt: "#ffd1dc",
    accent: "#ffb7c5",
    overhead: "clouds"
  },
  millhaven: {
    id: "millhaven",
    name: "Millhaven",
    shell: "harbor",
    skyTop: "#1a2b3c",
    skyBottom: "#6c8088",
    haze: "#b8b8ac",
    smog: "#6b7e83",
    groundDark: "#363d3d",
    groundLight: "#5b6c69",
    floor: "#5a6664",
    floorAlt: "#6e7b78",
    road: "#7a786a",
    roadLine: "#56625e",
    sand: "#9c9482",
    water: "#274b5c",
    waterHi: "#7eaeba",
    tree: "#4a5744",
    treeHi: "#869575",
    roof: "#5e463a",
    wall: "#8a8474",
    window: "#e6c98a",
    door: "#4a3624",
    shadow: "rgba(8, 12, 14, 0.34)",
    lamp: "rgba(230, 201, 138, 0.16)",
    prompt: "#e6c98a",
    accent: "#a89060",
    overhead: "mist"
  },
  vayne_cross: {
    id: "vayne_cross",
    name: "Vayne Cross",
    shell: "watchline",
    skyTop: "#13253b",
    skyBottom: "#6b7f8d",
    haze: "#ced3c8",
    smog: "#5f7575",
    groundDark: "#4b5845",
    groundLight: "#758867",
    floor: "#697d61",
    floorAlt: "#849875",
    road: "#c5c094",
    roadLine: "#8fa39a",
    sand: "#d0c59a",
    water: "#3f687c",
    waterHi: "#aad4dd",
    tree: "#526447",
    treeHi: "#abc087",
    roof: "#7d6352",
    wall: "#ddd5be",
    window: "#f2e4b5",
    door: "#675139",
    shadow: "rgba(10, 15, 16, 0.22)",
    lamp: "rgba(216, 232, 195, 0.1)",
    prompt: "#e9ebbc",
    accent: "#b5ca9f",
    overhead: "watchlines"
  },
  vayne_watch_office: {
    id: "vayne_watch_office",
    name: "Watch Office",
    shell: "interior",
    skyTop: "#101922",
    skyBottom: "#31424d",
    haze: "#c7cbc0",
    smog: "#39474b",
    groundDark: "#27312b",
    groundLight: "#465548",
    floor: "#746e61",
    floorAlt: "#8b8474",
    road: "#7f7865",
    roadLine: "#a8a18d",
    sand: "#b9ad85",
    water: "#274758",
    waterHi: "#7bb7bf",
    tree: "#556149",
    treeHi: "#97ac77",
    roof: "#5e5148",
    wall: "#d7d1c0",
    window: "#dfe7b4",
    door: "#5a4534",
    shadow: "rgba(8, 10, 12, 0.3)",
    lamp: "rgba(223, 231, 180, 0.14)",
    prompt: "#e8ebb8",
    accent: "#a7ba87",
    overhead: "mist"
  },
  dunwall_cliffs: {
    id: "dunwall_cliffs",
    name: "Dunwall Cliffs",
    shell: "cliffs",
    skyTop: "#1d2731",
    skyBottom: "#78828a",
    haze: "#cbc8bd",
    smog: "#70706a",
    groundDark: "#514b43",
    groundLight: "#7f786a",
    floor: "#6f685f",
    floorAlt: "#908879",
    road: "#b4ac8b",
    roadLine: "#695f52",
    sand: "#bdaa85",
    water: "#50616d",
    waterHi: "#b4c2c8",
    tree: "#58574d",
    treeHi: "#9f9c89",
    roof: "#74604f",
    wall: "#cfc4ad",
    window: "#ebd6a2",
    door: "#5b4633",
    shadow: "rgba(14, 11, 10, 0.26)",
    lamp: "rgba(235, 210, 140, 0.08)",
    prompt: "#f0dba1",
    accent: "#b8996b",
    overhead: "bridge"
  },
  dunwall: {
    id: "dunwall",
    name: "Dunwall",
    shell: "industrial",
    skyTop: "#0e131b",
    skyBottom: "#433f3c",
    haze: "#9b8a76",
    smog: "#232932",
    groundDark: "#1b2026",
    groundLight: "#373d45",
    floor: "#313842",
    floorAlt: "#4b535b",
    road: "#3a4047",
    roadLine: "#81725d",
    sand: "#726755",
    water: "#213b47",
    waterHi: "#6e9aa1",
    tree: "#394139",
    treeHi: "#66705b",
    roof: "#6a4336",
    wall: "#8c7e72",
    window: "#e0bb74",
    door: "#2f2119",
    shadow: "rgba(4, 7, 10, 0.36)",
    lamp: "rgba(224, 187, 116, 0.2)",
    prompt: "#e0c48b",
    accent: "#c48760",
    overhead: "wires"
  },
  ironholt: {
    id: "ironholt",
    name: "Ironholt",
    shell: "industrial",
    skyTop: "#1c1411",
    skyBottom: "#473b37",
    haze: "#8c827c",
    smog: "#2d2421",
    groundDark: "#1f1d1c",
    groundLight: "#3b3836",
    floor: "#333130",
    floorAlt: "#454240",
    road: "#262423",
    roadLine: "#4a4542",
    sand: "#5c5754",
    water: "#2b4021",
    waterHi: "#688c52",
    tree: "#402720",
    treeHi: "#6b453a",
    roof: "#382925",
    wall: "#6e615e",
    window: "#bfa35a",
    door: "#241b18",
    shadow: "rgba(15, 10, 8, 0.45)",
    lamp: "rgba(191, 163, 90, 0.18)",
    prompt: "#e3d1a4",
    accent: "#bfa35a",
    overhead: "smokestacks"
  },
  ironholt_interior: {
    id: "ironholt_interior",
    name: "Ironholt Interior",
    shell: "interior",
    skyTop: "#141110",
    skyBottom: "#2f2825",
    haze: "#a99a8b",
    smog: "#1f1a19",
    groundDark: "#241f1d",
    groundLight: "#3e3632",
    floor: "#5e544d",
    floorAlt: "#776a61",
    road: "#6a5c52",
    roadLine: "#9f8e7e",
    sand: "#8d7b69",
    water: "#273f46",
    waterHi: "#6f9488",
    tree: "#5a4840",
    treeHi: "#7e695d",
    roof: "#5b453f",
    wall: "#d1c2b5",
    window: "#d8be7a",
    door: "#3d2d26",
    shadow: "rgba(8, 5, 4, 0.34)",
    lamp: "rgba(216, 190, 122, 0.16)",
    prompt: "#e3d1a4",
    accent: "#bb8a59",
    overhead: "mist"
  },
  saltreach: {
    id: "saltreach",
    name: "Saltreach",
    shell: "port",
    skyTop: "#0d1c2a",
    skyBottom: "#4d7684",
    haze: "#c7bda8",
    smog: "#4f6b73",
    groundDark: "#1f2c30",
    groundLight: "#4f6668",
    floor: "#5f7270",
    floorAlt: "#788c87",
    road: "#5e483a",
    roadLine: "#8d6f54",
    sand: "#b59f7a",
    water: "#103747",
    waterHi: "#3f8a90",
    tree: "#3e4c3a",
    treeHi: "#7a8f5e",
    roof: "#6c4a44",
    wall: "#b8a98e",
    window: "#f1c98a",
    door: "#5b3a25",
    shadow: "rgba(6, 10, 14, 0.34)",
    lamp: "rgba(241, 201, 138, 0.18)",
    prompt: "#f1c98a",
    accent: "#c97a4a",
    overhead: "rigging"
  },
  service_strand: {
    id: "service_strand",
    name: "Resort Service Strand",
    shell: "port",
    skyTop: "#3a2628",
    skyBottom: "#9a6c5a",
    haze: "#efd4ae",
    smog: "#7a6258",
    groundDark: "#36241f",
    groundLight: "#6d4a3f",
    floor: "#8d664f",
    floorAlt: "#a57d61",
    road: "#c9ae85",
    roadLine: "#8c6748",
    sand: "#d9bc8f",
    water: "#2c6381",
    waterHi: "#87cedd",
    tree: "#63523f",
    treeHi: "#b9a06f",
    roof: "#825346",
    wall: "#dcc3a9",
    window: "#f3c489",
    door: "#5f3a2a",
    shadow: "rgba(15, 10, 8, 0.28)",
    lamp: "rgba(243, 196, 137, 0.18)",
    prompt: "#f4cf99",
    accent: "#de9169",
    overhead: "rigging"
  },
  saltreach_resort: {
    id: "saltreach_resort",
    name: "Meridian Lobby",
    shell: "interior",
    skyTop: "#11151b",
    skyBottom: "#2f2c35",
    haze: "#aba79b",
    smog: "#1d1a20",
    groundDark: "#251d21",
    groundLight: "#43373b",
    floor: "#746156",
    floorAlt: "#8f7868",
    road: "#6f5a48",
    roadLine: "#a38b72",
    sand: "#bea27b",
    water: "#203944",
    waterHi: "#61ac9f",
    tree: "#5a4d40",
    treeHi: "#887362",
    roof: "#614145",
    wall: "#d9c9bb",
    window: "#6ac7b6",
    door: "#5b3824",
    shadow: "rgba(6, 4, 6, 0.32)",
    lamp: "rgba(106, 199, 182, 0.14)",
    prompt: "#72c6b7",
    accent: "#c98567",
    overhead: "mist"
  },
  saltreach_registry: {
    id: "saltreach_registry",
    name: "Manifest Annex",
    shell: "interior",
    skyTop: "#0d1217",
    skyBottom: "#2b3438",
    haze: "#b7b1a5",
    smog: "#243138",
    groundDark: "#1d2427",
    groundLight: "#384448",
    floor: "#6f6559",
    floorAlt: "#867968",
    road: "#6f614f",
    roadLine: "#a29178",
    sand: "#b49573",
    water: "#183844",
    waterHi: "#5faaa0",
    tree: "#4b4f40",
    treeHi: "#778063",
    roof: "#5d4441",
    wall: "#d5c7b7",
    window: "#6bc1b4",
    door: "#583826",
    shadow: "rgba(7, 8, 10, 0.34)",
    lamp: "rgba(107, 193, 180, 0.14)",
    prompt: "#76c5b8",
    accent: "#cb7e5f",
    overhead: "mist"
  },
  graymere: {
    id: "graymere",
    name: "Graymere",
    shell: "memorial",
    skyTop: "#10161d",
    skyBottom: "#505762",
    haze: "#bdb8bf",
    smog: "#444754",
    groundDark: "#302c36",
    groundLight: "#5a5660",
    floor: "#615d68",
    floorAlt: "#746f7a",
    road: "#7a767b",
    roadLine: "#a89fa7",
    sand: "#8f888b",
    water: "#2a4053",
    waterHi: "#6d95a8",
    tree: "#49454f",
    treeHi: "#7c7686",
    roof: "#64555d",
    wall: "#cfc8cf",
    window: "#d6c0ef",
    door: "#564856",
    shadow: "rgba(6, 7, 10, 0.3)",
    lamp: "rgba(205, 183, 235, 0.12)",
    prompt: "#d6c0ef",
    accent: "#aa95c4",
    overhead: "veil"
  },
  embermoor: {
    id: "embermoor",
    name: "Embermoor Island",
    shell: "volcanic",
    skyTop: "#211112",
    skyBottom: "#6d352a",
    haze: "#d3b194",
    smog: "#57291e",
    groundDark: "#341d1a",
    groundLight: "#6f4935",
    floor: "#704634",
    floorAlt: "#875642",
    road: "#8f6d56",
    roadLine: "#c99266",
    sand: "#c8a277",
    water: "#29465a",
    waterHi: "#78a0b4",
    tree: "#4f3b2f",
    treeHi: "#9d694b",
    roof: "#6a3426",
    wall: "#d4baa2",
    window: "#ffbf74",
    door: "#5b3122",
    shadow: "rgba(15, 6, 5, 0.28)",
    lamp: "rgba(255, 155, 82, 0.14)",
    prompt: "#ffbf74",
    accent: "#f08e56",
    overhead: "heat"
  },
  cresthaven: {
    id: "cresthaven",
    name: "Cresthaven",
    shell: "summit",
    skyTop: "#15263d",
    skyBottom: "#9bb4c7",
    haze: "#eff5f8",
    smog: "#cfdce5",
    groundDark: "#5c6975",
    groundLight: "#8a9aa8",
    floor: "#b5c0ca",
    floorAlt: "#d3dbe1",
    road: "#e5ebef",
    roadLine: "#8a9aa8",
    sand: "#ccd5de",
    water: "#7994ab",
    waterHi: "#f4fbff",
    tree: "#7c8b97",
    treeHi: "#d4e4ef",
    roof: "#6f7988",
    wall: "#eff3f6",
    window: "#fff6d0",
    door: "#677487",
    shadow: "rgba(12, 20, 29, 0.16)",
    lamp: "rgba(255, 246, 208, 0.14)",
    prompt: "#fff6d0",
    accent: "#bdd8ea",
    overhead: "snow"
  },
  millhaven_break: {
    id: "millhaven_break",
    name: "Millhaven Break",
    shell: "fracture",
    skyTop: "#08040C",
    skyBottom: "#1A1020",
    haze: "#120A16",
    smog: "#0A050F",
    groundDark: "#0E0A14",
    groundLight: "#080610",
    floor: "#0E0A14",
    floorAlt: "#080610",
    road: "#1A1620",
    roadLine: "#100E16",
    sand: "#1A1020",
    water: "#0C0A18",
    waterHi: "#140E22",
    tree: "#1A1020",
    treeHi: "#241828",
    roof: "#1A1020",
    wall: "#160E1E",
    window: "#8040C0",
    door: "#0E0A14",
    shadow: "rgba(5, 5, 10, 0.5)",
    lamp: "rgba(128, 64, 192, 0.3)",
    prompt: "#8040c0",
    accent: "#6020a0",
    overhead: "fracture"
  },
  dunwall_apartment: {
    id: "dunwall_apartment",
    name: "Dunwall Apartments",
    shell: "interior",
    skyTop: "#131316",
    skyBottom: "#262329",
    haze: "#7d715d",
    smog: "#1c1c1f",
    groundDark: "#2a2320",
    groundLight: "#43372f",
    floor: "#4d3f34",
    floorAlt: "#655447",
    road: "#6e5e52",
    roadLine: "#89786b",
    sand: "#836f60",
    water: "#313947",
    waterHi: "#6f869a",
    tree: "#403528",
    treeHi: "#73604a",
    roof: "#53372c",
    wall: "#cfc1a9",
    window: "#ddbf82",
    door: "#3d281c",
    shadow: "rgba(8, 5, 3, 0.32)",
    lamp: "rgba(221, 191, 130, 0.14)",
    prompt: "#ddbf82",
    accent: "#9f7b53",
    overhead: "apartment"
  },
  millhaven_fringe: {
    id: "millhaven_fringe",
    name: "Millhaven Outskirts",
    shell: "harbor",
    skyTop: "#21384e",
    skyBottom: "#70808a",
    haze: "#c8c5ba",
    smog: "#8ca1aa",
    groundDark: "#49534f",
    groundLight: "#6a7a73",
    floor: "#687a69",
    floorAlt: "#7a8a81",
    road: "#c5ba92",
    roadLine: "#7b8e8c",
    sand: "#c7bf97",
    water: "#385d70",
    waterHi: "#9ec7d3",
    tree: "#506048",
    treeHi: "#3A3A22",
    roof: "#846250",
    wall: "#d8cfb2",
    window: "#efe0af",
    door: "#674d36",
    shadow: "rgba(10, 14, 16, 0.24)",
    lamp: "rgba(247, 226, 160, 0.14)",
    prompt: "#f2e3b1",
    accent: "#d7bf76",
    overhead: "mist"
  },
  caldren_works: {
    id: "caldren_works",
    name: "Caldren",
    shell: "foundry",
    skyTop: "#402010",
    skyBottom: "#804020",
    haze: "#603010",
    smog: "#301808",
    groundDark: "#2A1A0A",
    groundLight: "#402810",
    floor: "#2A1A0A",
    floorAlt: "#302012",
    road: "#2A1A0A",
    roadLine: "#1A0A04",
    sand: "#c7bf97",
    water: "#602010",
    waterHi: "#803015",
    tree: "#302010",
    treeHi: "#503018",
    roof: "#402010",
    wall: "#302010",
    window: "#804020",
    door: "#201008",
    shadow: "rgba(20, 10, 5, 0.4)",
    lamp: "rgba(208, 120, 32, 0.3)",
    prompt: "#d07820",
    accent: "#a05010",
    overhead: "smog"
  },
  caldren_fringe: {
    id: "caldren_fringe",
    name: "Caldren Outskirts",
    shell: "foundry",
    skyTop: "#303038",
    skyBottom: "#505058",
    haze: "#404048",
    smog: "#202028",
    groundDark: "#2A2A2A",
    groundLight: "#404040",
    floor: "#303030",
    floorAlt: "#404040",
    road: "#383838",
    roadLine: "#282828",
    sand: "#c7bf97",
    water: "#385d70",
    waterHi: "#9ec7d3",
    tree: "#303030",
    treeHi: "#484848",
    roof: "#404040",
    wall: "#383838",
    window: "#505050",
    door: "#202020",
    shadow: "rgba(10, 10, 15, 0.3)",
    lamp: "rgba(150, 150, 160, 0.2)",
    prompt: "#808080",
    accent: "#505050",
    overhead: "mist"
  },
  cindergrasp: {
    id: "cindergrasp",
    name: "Cindergrasp",
    shell: "floral",
    skyTop: "#121410",
    skyBottom: "#1C1E1A",
    haze: "#2A2820",
    smog: "#1E1C18",
    groundDark: "#121410",
    groundLight: "#0C0E0A",
    floor: "#121410",
    floorAlt: "#0C0E0A",
    road: "#1E1C18",
    roadLine: "#161410",
    sand: "#2A2820",
    water: "#0E1416",
    waterHi: "#141C1E",
    tree: "#283018",
    treeHi: "#324020",
    roof: "#1A1814",
    wall: "#1A1814",
    window: "#C8A040",
    door: "#121410",
    shadow: "rgba(10, 10, 8, 0.3)",
    lamp: "rgba(200, 160, 64, 0.2)",
    prompt: "#c8a040",
    accent: "#a08030",
    overhead: "mist"
  },
  millhaven_rebuilt: {
    id: "millhaven_rebuilt",
    name: "Millhaven",
    shell: "harbor",
    skyTop: "#21384e",
    skyBottom: "#8198a4",
    haze: "#d9d6c4",
    smog: "#8ca1aa",
    groundDark: "#121410",
    groundLight: "#0E100C",
    floor: "#121410",
    floorAlt: "#0E100C",
    road: "#1E1E1C",
    roadLine: "#161614",
    sand: "#2A2820",
    water: "#385d70",
    waterHi: "#9ec7d3",
    tree: "#2A3818",
    treeHi: "#384A22",
    roof: "#846250",
    wall: "#d8cfb2",
    window: "#D4AA40",
    door: "#674d36",
    shadow: "rgba(10, 14, 16, 0.24)",
    lamp: "rgba(212, 170, 64, 0.2)",
    prompt: "#d4aa40",
    accent: "#b58a20",
    overhead: "mist"
  }
});

function faintedCount(interactionState) {
  return Object.values(interactionState?.storyRoster ?? {}).filter((entry) => entry.fainted).length;
}

function mDialogue({ interactionState }) {
  const remaining = Number(interactionState?.revivesRemaining ?? 0);
  const fainted = faintedCount(interactionState);
  if (remaining <= 0) {
    return ["M: I told you three."];
  }
  if (fainted <= 0) {
    return [
      "M: I know why people come here.",
      "M: Not today. Nobody on your belt is marked COLLAPSED."
    ];
  }
  return [
    "M: I know why you're here.",
    "M: Collapsed means gone unless I convince something to stay.",
    `M: I can still do it ${remaining} more time${remaining === 1 ? "" : "s"}.`
  ];
}

function retiredCopDialogue({ completedChapters }) {
  if (!completedChapters.includes("erick")) {
    return [
      "Retired Cop: You're not ready for what I know.",
      "Retired Cop: Deal with Dunwall first. Then come back."
    ];
  }
  return [
    "Retired Cop: Word travels. Erick folded.",
    "Retired Cop: Director Vale owns Caldren top to bottom.",
    "Retired Cop: Find Vance in the Hollow Market if you want the buried floors."
  ];
}

function saffronCheckpointDialogue({ completedChapters }) {
  if (completedChapters.includes("rain")) {
    return [
      "Syndicate Captain: Clearance confirmed. Move through.",
      "Syndicate Captain: Not much point pretending this city is contained anymore."
    ];
  }
  return [
    "Syndicate Captain: Ironholt is under temporary operational security protocol.",
    "Syndicate Captain: All visitors require clearance from Syndicate Command at Caldren Corp."
  ];
}

function createGrid(width, height, fill = "g") {
  return Array.from({ length: height }, () => Array.from({ length: width }, () => fill));
}

function fillRect(grid, x, y, width, height, tile) {
  for (let row = y; row < y + height; row += 1) {
    for (let column = x; column < x + width; column += 1) {
      if (grid[row]?.[column] !== undefined) {
        grid[row][column] = tile;
      }
    }
  }
}

function drawHorizontal(grid, x1, x2, y, tile = "p") {
  for (let column = Math.min(x1, x2); column <= Math.max(x1, x2); column += 1) {
    if (grid[y]?.[column] !== undefined) {
      grid[y][column] = tile;
    }
  }
}

function drawVertical(grid, x, y1, y2, tile = "p") {
  for (let row = Math.min(y1, y2); row <= Math.max(y1, y2); row += 1) {
    if (grid[row]?.[x] !== undefined) {
      grid[row][x] = tile;
    }
  }
}

function drawBuilding(grid, x, y, width = 3, height = 2) {
  fillRect(grid, x, y, width, height, "b");
  const doorX = x + Math.floor(width / 2);
  const doorY = y + height - 1;
  if (grid[doorY]?.[doorX] !== undefined) {
    grid[doorY][doorX] = "d";
  }
}

const npcLookup = {
  "pamela": {
    id: "pamela",
    name: "Pamela",
    sprite: "margaux",
    direction: "left",
    chapterId: "pamela",
    ...chapterDialog.pamela
  },
  "johnson": {
    id: "johnson",
    name: "Johnson",
    sprite: "researcher",
    direction: "left",
    chapterId: "johnson",
    ...chapterDialog.johnson
  },
  "pike": {
    id: "pike",
    name: "Pike",
    sprite: "dock_worker",
    direction: "right",
    chapterId: "pike",
    ...chapterDialog.pike
  },
  "koga": {
    id: "koga",
    name: "Marrow",
    sprite: "cooltrainer_m",
    direction: "left",
    chapterId: "koga",
    ...chapterDialog.koga
  },
  "erick": {
    id: "erick",
    name: "Erick",
    sprite: "erick",
    direction: "left",
    chapterId: "erick",
    ...chapterDialog.erick
  },
  "blue": {
    id: "blue",
    name: "Kova",
    sprite: "corvin",
    direction: "right",
    chapterId: "blue",
    ...chapterDialog.blue
  },
  "giovanni": {
    id: "giovanni",
    name: "Director Vale",
    sprite: "vale",
    direction: "right",
    chapterId: "giovanni",
    ...chapterDialog.giovanni
  },
  "rain": {
    id: "rain",
    name: "Rain",
    sprite: "rain",
    direction: "left",
    text: rainFoundryGuide
  },
  "lance": {
    id: "lance",
    name: "Harlan",
    sprite: "harlan",
    direction: "right",
    text: harlanSummitGuide
  },
  "saffron_resident": {
    id: "saffron_resident",
    name: "Resident",
    sprite: "citizen",
    direction: "left",
    patrol: [
      { x: 22, y: 18, wait: 50 },
      { x: 24, y: 18, wait: 50 }
    ],
    text: [
      "Resident: The city feels like it's waiting for a second impact."
    ]
  },
  "saffron_checkpoint": {
    id: "saffron_checkpoint",
    name: "Syndicate Captain",
    sprite: "syndicate_agent",
    direction: "down",
    text: saffronCheckpointDialogue
  },
  "saffron_retired_cop": {
    id: "saffron_retired_cop",
    name: "Retired Cop",
    sprite: "balding_guy",
    direction: "left",
    patrol: [
      { x: 28, y: 18, wait: 70 },
      { x: 30, y: 18, wait: 70 }
    ],
    text: retiredCopDialogue
  },
  "celadon_tollpayer": {
    id: "celadon_tollpayer",
    name: "Traveler",
    sprite: "clerk",
    direction: "down",
    patrol: [
      { x: 21, y: 17, wait: 60 },
      { x: 21, y: 19, wait: 60 }
    ],
    text: [
      "Traveler: Don't. Just take the Velvet Circuit like everyone else.",
      "Traveler: The toll isn't worth finding out who Erick works for."
    ]
  },
  "celadon_patrol": {
    id: "celadon_patrol",
    name: "Syndicate Operative",
    sprite: "syndicate_agent",
    direction: "left",
    patrol: [
      { x: 22, y: 18, wait: 40 },
      { x: 24, y: 18, wait: 40 }
    ],
    text: [
      "Operative: Keep walking, kid. This block is ours.",
      "Operative: Nobody complains in Dunwall anymore."
    ]
  },
  "celadon_whisper": {
    id: "celadon_whisper",
    name: "Whispering Citizen",
    sprite: "girl",
    direction: "right",
    text: [
      "Whisper: There's a woman in the apartments off the Velvet Circuit.",
      "Whisper: She fixes things that aren't supposed to start moving again."
    ]
  },
  "cerulean_kid": {
    id: "cerulean_kid",
    name: "Kid",
    sprite: "girl",
    direction: "left",
    patrol: [
      { x: 33, y: 9, wait: 48 },
      { x: 35, y: 9, wait: 48 }
    ],
    text: [
      "Kid: The watchline lamps keep turning on by themselves at night."
    ]
  },
  "cerulean_sentinel_alpha": {
    id: "cerulean_sentinel_alpha",
    name: "Sentinel Prime",
    label: "Vayne High-Guard",
    sprite: "cooltrainer_m",
    direction: "left",
    scan: true,
    patrol: [
      { x: 36, y: 6, wait: 200 },
      { x: 33, y: 6, wait: 200 }
    ],
    text: [
      "Sentinel Prime: Vayne Cross scans every approach twice now.",
      "Sentinel Prime: Nobody says the word fracture out loud unless they've already decided to stay."
    ]
  },
  "cerulean_sentinel_beta": {
    id: "cerulean_sentinel_beta",
    name: "Watchline Guard",
    label: "Watchline Scan",
    sprite: "cooltrainer_m",
    direction: "up",
    scan: true,
    patrol: [
      { x: 34, y: 8, wait: 160 },
      { x: 37, y: 8, wait: 160 }
    ],
    text: [
      "Guard: The city kept building cleaner lights because it thought that would make the reports look sane."
    ]
  },
  "viridian_grunt": {
    id: "viridian_grunt",
    name: "Former Syndicate",
    sprite: "cooltrainer_m",
    direction: "left",
    patrol: [
      { x: 11, y: 23, wait: 52 },
      { x: 9, y: 23, wait: 52 }
    ],
    text: [
      "Former Syndicate: Director Vale's gone in his head before he ever leaves the room."
    ]
  },
  "cinnabar_sailor": {
    id: "cinnabar_sailor",
    name: "Sailor",
    sprite: "clerk",
    direction: "up",
    patrol: [
      { x: 10, y: 32, wait: 54 },
      { x: 10, y: 30, wait: 54 }
    ],
    text: [
      "Sailor: The sea stays calm until you start listening too closely."
    ]
  },
  "vayne_scout": {
    id: "vayne_scout",
    name: "Scout",
    sprite: "cooltrainer_m",
    direction: "down",
    patrol: [
      { x: 3, y: 5, wait: 60 },
      { x: 5, y: 5, wait: 60 }
    ],
    text: [
      "Scout: Pamela warned us about the water rising.",
      "Scout: No one believed her until the tide took the lower road."
    ]
  },
  "salt_merchant": {
    id: "salt_merchant",
    name: "Merchant",
    sprite: "clerk",
    direction: "left",
    text: [
      "Merchant: Caldren's port records are completely falsified.",
      "Merchant: They're moving something heavier than just freight."
    ]
  },
  "displaced_warden": {
    id: "displaced_warden",
    name: "Warden",
    sprite: "balding_guy",
    direction: "right",
    text: [
      "Warden: Pike is holding the line by himself.",
      "Warden: The cliffs are crumbling, but he refuses to leave the old post."
    ]
  },
  "graymere_mourner": {
    id: "graymere_mourner",
    name: "Mourner",
    sprite: "oleander",
    direction: "up",
    patrol: [
      { x: 5, y: 6, wait: 120 },
      { x: 5, y: 4, wait: 120 }
    ],
    text: [
      "Mourner: I have a redacted file for the memorial.",
      "Mourner: It has names they tried to erase from the project."
    ]
  },
  "syndicate_deserter": {
    id: "syndicate_deserter",
    name: "Deserter",
    sprite: "cooltrainer_m",
    direction: "left",
    text: [
      "Deserter: Erick's ledgers never add up. The numbers are a cover.",
      "Deserter: I saw the strange lights over the factory and ran."
    ]
  },
  "ferryman": {
    id: "ferryman",
    name: "Ferryman",
    sprite: "clerk",
    direction: "down",
    text: [
      "Ferryman: Kova runs the resort, but he doesn't control what's under it.",
      "Ferryman: The sub-basement is where the real money changes hands."
    ]
  },
  "resort_guest": {
    id: "resort_guest",
    name: "Guest",
    sprite: "beauty",
    direction: "right",
    text: [
      "Guest: I saw something moving under the water when the tide went out.",
      "Guest: It didn't look like anything that belonged to Embermoor."
    ]
  },
  "caldren_worker": {
    id: "caldren_worker",
    name: "Worker",
    sprite: "balding_guy",
    direction: "up",
    patrol: [
      { x: 5, y: 3, wait: 80 },
      { x: 3, y: 3, wait: 80 }
    ],
    text: [
      "Worker: Rain sealed the furnace doors entirely.",
      "Worker: There are shifts that never clocked out."
    ]
  },
  "summit_challenger": {
    id: "summit_challenger",
    name: "Challenger",
    sprite: "cooltrainer_m",
    direction: "down",
    text: [
      "Challenger: Harlan is waiting at the top, but the summit feels empty.",
      "Challenger: It's like the whole region is holding its breath."
    ]
  },
  "containment_officer": {
    id: "containment_officer",
    name: "Officer",
    sprite: "syndicate_agent",
    direction: "left",
    text: [
      "Officer: Caldren East is under strict quarantine by Director Vale.",
      "Officer: Don't ask what's spreading."
    ]
  },
  "two_years_witness": {
    id: "two_years_witness",
    name: "Wanderer",
    sprite: "girl",
    direction: "right",
    text: [
      "Wanderer: The ground hasn't settled since the fracture.",
      "Wanderer: We lost two years and half the map when it opened."
    ]
  },
  "cindergrasp_scout": {
    id: "cindergrasp_scout",
    name: "Scout",
    sprite: "cooltrainer_m",
    direction: "up",
    text: [
      "Scout: This trail used to lead somewhere.",
      "Scout: Now it just points into the burn."
    ]
  },
  "t1_botanist": {
    id: "t1_botanist",
    name: "Elara",
    sprite: "clerk",
    direction: "left",
    text: [
      "Elara: The leaves are turning silver. It's the Caldren's resonance—it's changing the soil."
    ]
  },
  "t1_hiker": {
    id: "t1_hiker",
    name: "Kael",
    sprite: "youngster",
    direction: "up",
    text: [
      "Kael: I saw a Syndicate scout near the switchback. They're looking for something in the roots."
    ]
  },
  "t1_scout": {
    id: "t1_scout",
    name: "Watcher",
    sprite: "cooltrainer_m",
    direction: "down",
    text: [
      "Watcher: Millhaven feels small from up here. Too small to survive what's coming."
    ]
  },
  "t2_beachcomber": {
    id: "t2_beachcomber",
    name: "Finn",
    sprite: "balding_guy",
    direction: "up",
    text: [
      "Finn: The tide brought in more scrap from the Old Docks. Aldenmere used to be a hub, you know."
    ]
  },
  "t2_drifter": {
    id: "t2_drifter",
    name: "Mina",
    sprite: "girl",
    direction: "right",
    text: [
      "Mina: Careful on the dunes. The sandshrew are aggressive since the Fracture opened."
    ]
  },
  "t2_fisherman": {
    id: "t2_fisherman",
    name: "Gale",
    sprite: "clerk",
    direction: "left",
    text: [
      "Gale: Nothing's biting. The water's too 'hummed' out by the psychic pressure."
    ]
  },
  "t3_climber": {
    id: "t3_climber",
    name: "Oren",
    sprite: "youngster",
    direction: "down",
    text: [
      "Oren: Vayne Cross looks like a jewel from here, but it's a cage of high-style glass."
    ]
  },
  "t3_syndicate_defector": {
    id: "t3_syndicate_defector",
    name: "Ren",
    sprite: "cooltrainer_m",
    direction: "up",
    text: [
      "Ren: I left the Foundry. The heat... it wasn't just the furnaces. It was the pressure to perform."
    ]
  },
  "t3_elder": {
    id: "t3_elder",
    name: "Gramps",
    sprite: "balding_guy",
    direction: "right",
    text: [
      "Gramps: These rocks were here before the Sovereign Chain, and they'll be here after it snaps."
    ]
  },
  "npc_merchant_hess": {
    id: "npc_merchant_hess",
    name: "Wayward Merchant",
    sprite: "clerk",
    direction: "right",
    text: [
      "Merchant: Caldren doesn't let outside traders in anymore. Only company goods move through that gate.",
      "Merchant: I used to run a route from Saltreach all the way to Ironholt. Those days are done.",
      "Merchant: You heading into the Caldren works? Watch what you say around the foremen. They report everything."
    ]
  },
  "op_vance": {
    id: "op_vance",
    name: "Syndicate Checkpoint",
    sprite: "syndicate_agent",
    direction: "down",
    text: [
      "Syndicate: Permit to enter Caldren territory? No? Then you're trespassing. My Vestigen will make that point clearly."
    ]
  },
  "npc_child_pip": {
    id: "npc_child_pip",
    name: "Road Child",
    sprite: "little_boy",
    direction: "up",
    text: [
      "Child: My dad works the smelters. He comes home coughing now.",
      "Child: The smoke's been worse since they put in the new furnace.",
      "Child: Mom says don't look at the red smoke. The red smoke is bad."
    ]
  },
  "npc_foreman_crale": {
    id: "npc_foreman_crale",
    name: "Foreman Crale",
    sprite: "balding_guy",
    direction: "left",
    patrol: [{x: 4, y: 3, wait: 100}, {x: 6, y: 3, wait: 100}],
    text: [
      "Foreman: You don't have a work badge. In Caldren, that means you work for me now — or you answer to my crew."
    ]
  },
  "npc_worker_dorin": {
    id: "npc_worker_dorin",
    name: "Worker",
    sprite: "balding_guy",
    direction: "down",
    text: [
      "Worker: We don't talk to people passing through. Orders.",
      "Worker: ...But if you're heading deeper — there's something wrong with Shaft Four. Don't go near Shaft Four."
    ]
  },
  "npc_worker_essa": {
    id: "npc_worker_essa",
    name: "Worker",
    sprite: "girl",
    direction: "right",
    text: [
      "Worker: The foremen count our shifts. They count our breaks. They count our words.",
      "Worker: I used to live in Vayne Cross. Feels like another life.",
      "Worker: Some of the workers talk about a woman named Rain who used to come through with supply crates. Haven't seen her in months."
    ]
  },
  "op_tessler": {
    id: "op_tessler",
    name: "Syndicate Engineer",
    sprite: "syndicate_agent",
    direction: "left",
    text: [
      "Engineer: No one leaves the district without a clearance scan. That includes wandering Vestigen trainers."
    ]
  },
  "npc_harlan_t9": {
    id: "npc_harlan_t9",
    name: "Harlan",
    sprite: "harlan",
    direction: "up",
    text: [
      "Harlan: Name's Harlan. I used to run supply logistics for the Syndicate — eastern routes, mostly. Quit about a year ago.",
      "Harlan: Don't look at me like that. I know how it sounds.",
      "Harlan: I'm not going to tell you I didn't know what they were doing. I knew enough.",
      "Harlan: What I didn't know was what was happening out here. What's been happening for a while, I think."
    ]
  },
  "npc_fracture_witness_t9": {
    id: "npc_fracture_witness_t9",
    name: "???",
    sprite: "beauty",
    direction: "up",
    text: [
      "???: The ground opened here. Just for a second. Like it was breathing.",
      "???: I keep coming back to see if it happens again. I don't know why.",
      "???: Your friend with the gray coat — he knows what it is. He's just not ready to say it."
    ]
  },
  "trainer_moll": {
    id: "trainer_moll",
    name: "Wandering Trainer",
    sprite: "beauty",
    direction: "left",
    text: [
      "Trainer: I don't know what's going on in there, but I'm not going in to find out. Fancy a battle instead?"
    ]
  },
  "npc_rain_t10": {
    id: "npc_rain_t10",
    name: "Rain",
    sprite: "rain",
    direction: "down",
    text: [
      "Rain: Fascinating. The anomaly has a rhythm. Expansion, contraction. Like it's alive.",
      "Rain: You're not the first person Harlan has dragged out here. You probably won't be the last.",
      "Rain: He told me about you. Said you fight differently. I'm inclined to believe him now."
    ]
  },
  "npc_void_remnant_01": {
    id: "npc_void_remnant_01",
    name: "Remnant",
    sprite: "girl",
    direction: "up",
    text: [
      "Remnant: ...still here...",
      "Remnant: ...it didn't take me all the way...",
      "Remnant: ...the chain... it broke..."
    ]
  },
  "npc_harlan_t11": {
    id: "npc_harlan_t11",
    name: "Harlan",
    sprite: "harlan",
    direction: "down",
    text: [
      "Harlan: Two years. It feels like twenty.",
      "Harlan: The Syndicate's gone. Not because anyone beat them — the Break just made them... beside the point.",
      "Harlan: I think about the workers from Caldren sometimes. Whether they found something better to do.",
      "Harlan: Are you still out here doing this? Good. Someone should be."
    ]
  },
  "npc_rain_t11": {
    id: "npc_rain_t11",
    name: "Rain",
    sprite: "rain",
    direction: "up",
    text: [
      "Rain: The scars are stable. They're not growing anymore. That's something.",
      "Rain: I sent my findings to four different research institutions. Three of them said the data was fabricated. The fourth offered me a job.",
      "Rain: I took it, obviously. Though I do miss being out here."
    ]
  },
  "npc_settler_wyn": {
    id: "npc_settler_wyn",
    name: "Settler",
    sprite: "clerk",
    direction: "right",
    text: [
      "Settler: They said this land was ruined. I said, ruined from what exactly?",
      "Settler: The void scars don't bother me. They're just there. Like the rocks.",
      "Settler: My son was born two months after the Break. He thinks this is all normal. I love that about him."
    ]
  },
  "npc_ex_caldren_davar": {
    id: "npc_ex_caldren_davar",
    name: "Former Worker",
    sprite: "balding_guy",
    direction: "up",
    text: [
      "Worker: I worked the Caldren smelters for six years. When the Break hit and the Syndicate fell apart...",
      "Worker: ...it took me a week to realize I was free. A full week. That tells you something.",
      "Worker: I grow things now. Just small things. Vegetables. It's enough."
    ]
  },
  "npc_idris_t12": {
    id: "npc_idris_t12",
    name: "Idris",
    sprite: "beauty",
    direction: "down",
    text: [
      "Idris: I stopped going back to where it happened. Finally.",
      "Idris: My name's Idris, by the way. I realize I never said.",
      "Idris: What I saw at the Break — I still can't fully describe it. But I'm not afraid of it anymore.",
      "Idris: Maybe that's all you can ask for. To stop being afraid of the things you can't explain."
    ]
  },
  "npc_gate_warden": {
    id: "npc_gate_warden",
    name: "Gate Warden",
    sprite: "cooltrainer_m",
    direction: "left",
    text: [
      "Warden: Welcome back to Millhaven. Or welcome for the first time. We don't check anymore.",
      "Warden: The toll gates came down after the Break. The Syndicate men just... left. Nobody came to replace them."
    ]
  }
};

export const aldenmere_map = {
  id: "aldenmere_map",
  name: "Millhaven",
  environmentId: "aldenmere",
  tileset: "overworld",
  width: 22,
  height: 16,
  defaultZone: "Millhaven",
  arrivalText: "Garden lanes, pale storefronts, and a break in the civic mask make Millhaven feel like a hometown trying to stay composed.",
  zones: [
    {
      id: "millhaven_streets",
      name: "Millhaven",
      environmentId: "millhaven",
      x: 3,
      y: 3,
      width: 16,
      height: 10,
      arrival: "Pastel facades, trimmed verges, and the first visible checkpoint pressure make the center of town feel lived in instead of decorative."
    }
  ],
  tiles: [
    "ttttttttttpptttttttttt",
    "ttttttttttpptttttttttt",
    "ttttttttttpptttttttttt",
    "tttbbhyggppppggyzzbttt",
    "tttbbhhggppppggzzzbttt",
    "tttbhhdbgppppzzhdbgttt",
    "tttgggghhppppgghhhgttt",
    "tttggppggppppggppggttt",
    "ttgppppggppppggppppgtt",
    "ttgppgggppppgggpppgttt",
    "tttghhhggppppgghhhgttt",
    "tttghdhggppppgghdhgttt",
    "tttggppggppppggppggttt",
    "ttttttttttppttwwwwtttt",
    "ttttttttttppttwwwwtttt",
    "ttttttttttpptttttttttt"
  ],
  
  warps: [
    { x: 6, y: 5, label: "Enter Millhaven Home", target: { mapId: "saffron_home", x: 5, y: 7, direction: "up" } },
    { x: 16, y: 5, label: "Enter Millhaven Break", target: { mapId: "fracture_row", x: 2, y: 6, direction: "right" } }
  ],
  signs: [
    { x: 7, y: 5, text: ["Millhaven Home", "South stoop, tea light, and a front room that still tries to feel normal."] },
    { x: 15, y: 5, text: ["Millhaven Break", "Fracture row access stays sealed until the route is ready to answer it."] },
    { x: 10, y: 7, text: ["Millhaven Center", "North: civic lane", "South: breakside homes"] }
  ],
  npcs: [
    { ...npcLookup["saffron_resident"], x: 6, y: 7 },
    { ...npcLookup["saffron_checkpoint"], x: 10, y: 11 },
    { ...npcLookup["saffron_retired_cop"], x: 15, y: 7 },
    { ...npcLookup["celadon_tollpayer"], x: 14, y: 12 },
    { ...npcLookup["celadon_patrol"], x: 11, y: 8 }
  ]
};

export const ironholt_map = {
  id: "ironholt_map",
  name: "Ironholt",
  environmentId: "ironholt",
  tileset: "overworld",
  width: 26,
  height: 18,
  defaultZone: "Ironholt",
  arrivalText: "Shift sirens, furnace haze, and sealed storefronts make Ironholt feel disciplined before it feels welcoming.",
  zones: [
    {
      id: "containment_gate",
      name: "Containment Gate",
      environmentId: "ironholt",
      x: 0,
      y: 4,
      width: 8,
      height: 8,
      arrival: "Checkpoint glass, ash-dark brick, and painted center lines make the west approach feel strictly managed."
    },
    {
      id: "ledger_row",
      name: "Ledger Row",
      environmentId: "ironholt",
      x: 8,
      y: 4,
      width: 10,
      height: 8,
      arrival: "Clerks, incident boards, and stamped doors turn the middle of Ironholt into a civic spine under industrial pressure."
    },
    {
      id: "foundry_approach",
      name: "Foundry Approach",
      environmentId: "ironholt",
      x: 18,
      y: 4,
      width: 8,
      height: 8,
      arrival: "The east lane glows with furnace spill and every posted notice sounds like a warning."
    },
    {
      id: "lower_row",
      name: "Lower Row",
      environmentId: "ironholt",
      x: 3,
      y: 12,
      width: 21,
      height: 4,
      arrival: "Worker stoops and the break stair give the south end of town the only hint that people still live here."
    }
  ],
  tiles: [
    "tttttttttttttttttttttttttt",
    "tttttttttttttttttttttttttt",
    "tttttttttttttttttttttttttt",
    "tttppppppppppppppppppppttt",
    "dpppppppppppppppppppyyyytt",
    "tttppppbhhbbbbyzzbbpyyyytt",
    "tttppppbzhbbbbyhzzbpyyyytt",
    "tttppppbyybbbzzbbbbpbbdbtt",
    "tttppppbbbbbbbbbbbbppppttt",
    "dppppppbhhbbbbyzzbbppppttt",
    "dppppppbbbbpddpbbbbppppttt",
    "tttppppppppppppppppppppttt",
    "tttppppppppppppppppppppttt",
    "ttthhhhhhppppppppzzzzzzttt",
    "ttthhhhhhppppppppzzzzzzttt",
    "tttbbbdbbttttttttbbbdbbttt",
    "tttttttttttttttttttttttttt",
    "ttttttttttddtttttttttttttt"
  ],
  
  warps: [
    { x: 0, y: 10, label: "Enter Gate Office", target: { mapId: "ironholt_gate_office", x: 5, y: 8, direction: "right" } },
    { x: 12, y: 10, label: "Enter Records Office", target: { mapId: "ironholt_records_office", x: 5, y: 8, direction: "up" } },
    { x: 13, y: 10, label: "Enter Caldren Foundry", target: { mapId: "ironholt_foundry", x: 7, y: 10, direction: "up" } },
    { x: 22, y: 7, label: "Enter Boiler Canteen", target: { mapId: "ironholt_canteen", x: 5, y: 8, direction: "up" } },
    { x: 6, y: 15, label: "Enter Millhaven Break", target: { mapId: "fracture_row", x: 2, y: 6, direction: "right" } },
    { x: 20, y: 15, label: "Enter Worker Quarters", target: { mapId: "ironholt_quarters", x: 5, y: 8, direction: "up" } }
  ],
  signs: [
    { x: 1, y: 10, text: ["Containment Gate Office", "Permits, route scans, and public advisories."] },
    { x: 11, y: 10, text: ["Ironholt Records", "Transfer ledgers, incident logs, and freight corrections."] },
    { x: 14, y: 10, text: ["Caldren Foundry", "Authorized personnel only. Furnace floor east."] },
    { x: 21, y: 7, text: ["Boiler Canteen", "Shift meals, notice boards, and route chalk."] },
    { x: 18, y: 5, text: ["IRONHOLT DIRECTORY", "West: Containment gate", "Center: Ledgers and foundry", "South: Lower row and break stair"] },
    { x: 7, y: 15, text: ["Millhaven Break", "Stairwell access below the lower row."] },
    { x: 19, y: 15, text: ["Worker Quarters", "Lower row bunks and washroom access."] }
  ],
  pickups: [
    {
      id: "ironholt-shift-bulletin",
      x: 5,
      y: 12,
      label: "Data Slate",
      summary: "Recovered a municipal route bulletin pinned beside the lower row.",
      reward: {
        dataSlate: {
          id: "ironholt-shift-bulletin",
          title: "Ironholt Shift Bulletin",
          text: "Public advisory: keep civilian foot traffic on the painted center strip. Lower row remains safe for evening travel. Foundry-adjacent side doors seal at the red-smoke horn."
        }
      }
    },
    {
      id: "ironholt-route-kit",
      x: 18,
      y: 12,
      label: "Aura Vial",
      summary: "Recovered an emergency route kit left beside the foundry approach rail.",
      reward: { auraVials: 1 }
    }
  ],
  npcs: [
    { ...npcLookup["rain"], x: 13, y: 12 },
    { ...npcLookup["containment_officer"], x: 20, y: 9 },
    { ...npcLookup["npc_worker_essa"], x: 16, y: 14 },
    { ...npcLookup["npc_worker_dorin"], x: 16, y: 13 },
    { ...npcLookup["npc_merchant_hess"], x: 4, y: 11 },
    { ...npcLookup["saffron_checkpoint"], x: 9, y: 13 },
    {
      id: "ironholt_route_runner",
      name: "Route Runner",
      sprite: "girl",
      x: 10,
      y: 12,
      direction: "right",
      patrol: [
        { x: 10, y: 12, wait: 44 },
        { x: 16, y: 12, wait: 44 }
      ],
      text: [
        "Runner: Records to canteen, canteen to lower row, lower row back to the gate. That's the whole town if you ignore the lies.",
        "Runner: The painted lane is on purpose. If somebody wanders off it, they usually come back with a story nobody wants."
      ]
    },
    {
      id: "ironholt_street_stoker",
      name: "Stoker",
      sprite: "balding_guy",
      x: 19,
      y: 10,
      direction: "left",
      text: [
        "Stoker: The foundry glow gets in your teeth after a while.",
        "Stoker: That's why everyone eats in the canteen first and panics later."
      ]
    },
    {
      id: "ironholt_lower_row_parent",
      name: "Resident",
      sprite: "beauty",
      x: 9,
      y: 14,
      direction: "right",
      text: ({ completedChapters }) => completedChapters.includes("rain")
        ? [
            "Resident: Rain walking the floor changed how the whole block breathes.",
            "Resident: People still whisper, but at least they're whispering to each other again."
          ]
        : [
            "Resident: Lower row stays busy on purpose. If the lamps go dark, the whole town starts listening to the furnaces.",
            "Resident: Keep moving and it feels almost normal."
          ]
    }
  ]
};

export const saltreach_map = {
  id: "saltreach_map",
  name: "Saltreach",
  environmentId: "saltreach",
  tileset: "overworld",
  width: 18,
  height: 16,
  defaultZone: "Meridian Promenade",
  arrivalText: "Salt haze, resort glass, and freight lights make Saltreach feel like a brochure stretched over a working port.",
  zones: [
    {
      id: "meridian_promenade",
      name: "Meridian Promenade",
      environmentId: "saltreach",
      x: 0,
      y: 0,
      width: 14,
      height: 4,
      arrival: "Resort railings and freight markers share the same boards here, so the promenade feels polished and compromised at once."
    },
    {
      id: "meridian_resort",
      name: "Meridian Resort",
      environmentId: "saltreach",
      x: 3,
      y: 4,
      width: 11,
      height: 4,
      arrival: "Pool glass, annex shutters, and carefully staged lighting make the resort center feel curated instead of truly calm."
    },
    {
      id: "tide_court",
      name: "Tide Court",
      environmentId: "saltreach",
      x: 0,
      y: 7,
      width: 10,
      height: 2,
      arrival: "Tide pools and deck lights share the same edge, which is exactly why the wilds press so close."
    },
    {
      id: "sunspring_baths",
      name: "Sunspring Baths",
      environmentId: "saltreach",
      x: 0,
      y: 12,
      width: 8,
      height: 4,
      arrival: "Warm spring sand and runoff channels turn the south terraces into the first place Saltreach stops pretending it is tame."
    },
    {
      id: "service_strand_gate",
      name: "Service Strand Gate",
      environmentId: "saltreach",
      x: 8,
      y: 12,
      width: 6,
      height: 4,
      arrival: "Painted service planks, guard rails, and cargo arrows carry the route south without any fake fork."
    },
    {
      id: "cliff_gardens",
      name: "Cliff Gardens",
      environmentId: "saltreach",
      x: 14,
      y: 0,
      width: 4,
      height: 15,
      arrival: "The cliff gardens are maintained just enough to hide how quickly the coast turns feral."
    }
  ],
  tiles: [
    "wwwppppppppppppggt",
    "wwspppppyhppppggtt",
    "wssppppyppppppggtt",
    "wsspdppppppppgggtt",
    "ssssppbhyzhbppggtt",
    "ssspppbdbzdbppggtt",
    "sssppppypphpppggtt",
    "ssppwwppppsspptgtt",
    "ppppwwppppsspppppp",
    "pppppppppppppppppp",
    "pbhybppppppssggttp",
    "pzbzbppppppssggttp",
    "pppppppppppsssgtpp",
    "sssssppppppsssgppp",
    "wsssspppppppssgppp",
    "wwsspppppppppppppp"
  ],
  wildEncounters: [
    { types: ["g"], chance: 0.12, pool: [
      { id: "tangela", minLevel: 12, maxLevel: 15, weight: 28 },
      { id: "sandshrew", minLevel: 12, maxLevel: 15, weight: 24 },
      { id: "gloom", minLevel: 13, maxLevel: 16, weight: 20 },
      { id: "staryu", minLevel: 13, maxLevel: 15, weight: 14 },
      { id: "parasect", minLevel: 15, maxLevel: 17, weight: 14 }
    ]},
    { types: ["s"], chance: 0.1, pool: [
      { id: "krabby", minLevel: 12, maxLevel: 15, weight: 32 },
      { id: "staryu", minLevel: 12, maxLevel: 16, weight: 26 },
      { id: "poliwag", minLevel: 11, maxLevel: 14, weight: 24 },
      { id: "koffing", minLevel: 13, maxLevel: 16, weight: 10 },
      { id: "grimer", minLevel: 14, maxLevel: 16, weight: 8 }
    ]}
  ],
  
  warps: [
    { x: 4, y: 3, label: "Descend To Brine Boardwalk", target: { mapId: "saltreach_boardwalk", x: 3, y: 9, direction: "up" } },
    { x: 7, y: 5, label: "Enter Meridian Lobby", target: { mapId: "saltreach_resort_lobby", x: 5, y: 8, direction: "up" } },
    { x: 10, y: 5, label: "Enter Manifest Annex", target: { mapId: "saltreach_registry_annex", x: 5, y: 8, direction: "up" } }
  ],
  signs: [
    {
      x: 8,
      y: 2,
      speaker: "Promenade Marker",
      label: "Read Marker",
      text: ({ completedChapters }) => completedChapters.includes("johnson")
        ? [
            "SALTREACH",
            "Secondary manifests have been unsealed in the annex east of the lobby.",
            "North: Coast Road and Ironholt lane."
          ]
        : [
            "SALTREACH",
            "Meridian Promenade ahead.",
            "North: Coast Road and Ironholt lane."
          ]
    },
    { x: 5, y: 3, text: ["Brine Boardwalk Lift", "Lower quay access stays open beneath the promenade."] },
    { x: 8, y: 4, text: ["Meridian Lobby", "Check-in, pool court, and glass-deck access."] },
    {
      x: 11,
      y: 4,
      speaker: "Registry Plaque",
      label: "Read Plaque",
      text: ({ completedChapters }) => completedChapters.includes("johnson")
        ? [
            "MANIFEST ANNEX",
            "Secondary freight drawer opened by Port Authority order.",
            "Caldren corrections remain under review."
          ]
        : [
            "MANIFEST ANNEX",
            "Harbor copies, sealed corrections, and port review.",
            "Public traffic only. Ask twice for the second drawer."
          ]
    },
    { x: 3, y: 12, text: ["Sunspring Baths", "Wilds gather where the hot sand meets the runoff decks after dusk."] },
    { x: 15, y: 2, text: ["Cliff Gardens", "Trimmed hedges up front. Wind-cut grass and wilds behind them."] },
    { x: 10, y: 14, text: ["Service Strand Gate", "South: Service strand", "West: Cliffline Pass"] }
  ],
  npcs: [
    { ...npcLookup["johnson"], x: 8, y: 8 },
    {
      id: "saltreach_guest",
      name: "Guest",
      sprite: "beauty",
      x: 5,
      y: 2,
      direction: "left",
      text: [
        "Guest: Meridian looks expensive from the promenade and compromised from every lower deck.",
        "Guest: I still keep coming back for the view."
      ]
    },
    {
      id: "saltreach_attendant",
      name: "Attendant",
      sprite: "clerk",
      x: 12,
      y: 6,
      direction: "left",
      shopId: "saltreach_promenade_kiosk",
      text: [
        "Attendant: Lobby straight ahead. Springs south. Cliff gardens east.",
        "Attendant: If you only want the next route, stay on the marked planks and the town reads clean.",
        "Attendant: If you need route stock first, the kiosk is live. I can sell without making you queue at the desk."
      ]
    },
    {
      id: "saltreach_registry_runner",
      name: "Registry Runner",
      sprite: "cooltrainer_f",
      x: 11,
      y: 6,
      direction: "up",
      text: ({ completedChapters }) => completedChapters.includes("johnson")
        ? [
            "Runner: Johnson broke the seal on the annex, so now everybody acts like they always meant to be honest.",
            "Runner: The ugly copies are still the useful ones."
          ]
        : [
            "Runner: The annex keeps the freight copies nobody puts in the brochure.",
            "Runner: If you're trying to understand Saltreach, start with the drawer management pretends not to own."
          ]
    },
    {
      id: "saltreach_pool_keeper",
      name: "Pool Keeper",
      sprite: "girl",
      x: 6,
      y: 6,
      direction: "right",
      text: [
        "Keeper: The glass decks are spotless because management only cleans what the guests can still see.",
        "Keeper: Take two steps south and the town starts sounding like a freight yard again."
      ]
    },
    {
      id: "saltreach_beachcomber",
      name: "Beachcomber",
      sprite: "balding_guy",
      x: 2,
      y: 13,
      direction: "right",
      text: [
        "Beachcomber: The wilds keep to the spring sand and the cliff grass now.",
        "Beachcomber: Everything built in planks and paint stays quiet if you keep moving."
      ]
    },
    {
      id: "saltreach_security",
      name: "Security",
      sprite: "cooltrainer_m",
      x: 15,
      y: 8,
      direction: "left",
      text: [
        "Security: West gate is Cliffline Pass. South lane is the service strand. No hidden exits. No excuses.",
        "Security: Management finally stopped decorating over the actual route."
      ]
    },
    {
      id: "saltreach_gardener",
      name: "Gardener",
      sprite: "beauty",
      x: 15,
      y: 4,
      direction: "left",
      text: [
        "Gardener: The cliff hedges are there to soften the resort edge, not to keep the wilds out.",
        "Gardener: Saltreach only looks seamless if you never stop to ask what the gardens are hiding."
      ]
    },
    {
      id: "saltreach_traveler",
      name: "Traveler",
      sprite: "girl",
      x: 9,
      y: 13,
      direction: "up",
      text: [
        "Traveler: The springs wake up after sunset. So do the gardens on the cliff edge.",
        "Traveler: Meridian only feels soft until you step off the marked route."
      ]
    }
  ]
};

export const saltreach_west_map = {
  id: "saltreach_west_map",
  name: "Saltreach West",
  environmentId: "saltreach",
  tileset: "overworld",
  width: 10,
  height: 7,
  defaultZone: "Saltreach",
  arrivalText: "Entering Saltreach West",
  tiles: [
    "ggggggpggg",
    "gggpppppgg",
    "gggpppppgg",
    "gggbbbpppp",
    "gggbdbppgg",
    "gggpppppgg",
    "ggggpggggg"
  ],
  wildEncounters: [
    { types: ["g"], chance: 0.12, pool: [
      { id: "poliwag", minLevel: 6, maxLevel: 10, weight: 30 },
      { id: "tangela", minLevel: 8, maxLevel: 12, weight: 20 },
      { id: "koffing", minLevel: 8, maxLevel: 14, weight: 20 },
      { id: "grimer", minLevel: 10, maxLevel: 14, weight: 15 },
      { id: "parasect", minLevel: 12, maxLevel: 16, weight: 10 },
      { id: "gloom", minLevel: 12, maxLevel: 17, weight: 5 }
    ]}
  ],
  warps: [
    
  ],
  signs: [
    { x: 4, y: 2, text: ["Saltreach West"] }
  ],
  npcs: [
    { ...npcLookup["giovanni"], x: 5, y: 4 },
    { ...npcLookup["viridian_grunt"], x: 7, y: 2 }
  ]
};

export const vayne_cross_map = {
  id: "vayne_cross_map",
  name: "Vayne Cross",
  environmentId: "vayne_cross",
  tileset: "overworld",
  width: 11,
  height: 8,
  defaultZone: "Vayne Cross",
  arrivalText: "Entering Vayne Cross",
  zones: [
    {
      id: "watchline_overlook",
      name: "Watchline Overlook",
      environmentId: "vayne_cross",
      x: 0,
      y: 0,
      width: 11,
      height: 2,
      arrival: "Pamela's floodline overlook keeps the crossroads readable before the route opens east."
    },
    {
      id: "watch_office",
      name: "Watch Office",
      environmentId: "vayne_cross",
      x: 2,
      y: 2,
      width: 7,
      height: 2,
      arrival: "The watch office sits above the lane so every exit stays visible from the door."
    },
    {
      id: "south_gate",
      name: "South Gate",
      environmentId: "vayne_cross",
      x: 0,
      y: 4,
      width: 11,
      height: 4,
      arrival: "The switchback feeds into one broad crossing: south to the trail, east to the coast road."
    }
  ],
  tiles: [
    "ggggpppgggg",
    "gggpppppggg",
    "ggppbbbppgg",
    "gpppbdbpppg",
    "ppppppppppp",
    "gpppgggpppg",
    "ggppgggpppg",
    "ggggggppggg"
  ],
  
  warps: [
    { x: 5, y: 3, label: "Enter Watch Office", target: { mapId: "vayne_watch_office", x: 5, y: 8, direction: "up" } }
  ],
  signs: [
    {
      x: 5,
      y: 1,
      speaker: "Watch Bulletin",
      label: "Read Bulletin",
      text: ({ completedChapters }) => completedChapters.includes("johnson")
        ? [
            "VAYNE CROSS WATCHLINE",
            "Floodline reports archived locally. Saltreach harbor tables came back altered.",
            "Keep a clean copy before anything goes east again."
          ]
        : completedChapters.includes("pamela")
          ? [
              "VAYNE CROSS WATCHLINE",
              "Pamela's floodline packet has been forwarded to Saltreach port review.",
              "Coast road east stays open. Report any self-lighting lamps."
            ]
          : [
              "VAYNE CROSS WATCHLINE",
              "North office: Pamela. East road: Saltreach.",
              "Floodline witnesses report to the watch office before dusk."
            ]
    }
  ],
  npcs: [
    { ...npcLookup["pamela"], x: 5, y: 4 },
    { ...npcLookup["cerulean_kid"], x: 2, y: 6 },
    { ...npcLookup["cerulean_sentinel_alpha"], x: 3, y: 2 },
    { ...npcLookup["cerulean_sentinel_beta"], x: 8, y: 5 },
    {
      id: "vayne_route_surveyor",
      name: "Surveyor",
      sprite: "clerk",
      x: 7,
      y: 6,
      direction: "up",
      text: ({ completedChapters }) => completedChapters.includes("pamela")
        ? [
            "Surveyor: Pamela's packet left for Saltreach this morning and came back with cleaner numbers than the tide gave us.",
            "Surveyor: That is when I stopped thinking this was weather."
          ]
        : [
            "Surveyor: Pamela keeps every wet-mark reading in the watch office.",
            "Surveyor: She says the numbers matter because the city keeps trying to sound calmer than the water does."
          ]
    }
  ]
};

const vayneWatchOfficeMap = {
  id: "vayne_watch_office",
  name: "Watch Office",
  environmentId: "vayne_watch_office",
  tileset: "reds_house",
  width: 12,
  height: 10,
  defaultZone: "Watch Office",
  arrivalText: "Clipboards, tide charts, and lamp relays make the office feel like Vayne Cross only looks calm from outside.",
  tiles: [
    "qqqqqqqqqqqq",
    "qffffffffffq",
    "qffuuffuuffq",
    "qffffccffffq",
    "qffcffcffcfq",
    "qffffffffffq",
    "qffuuffuuffq",
    "qffffffffffq",
    "qffffdfffffq",
    "qqqqqqqqqqqq"
  ],
  warps: [
    { x: 5, y: 8, label: "Return To Vayne Cross", target: { mapId: "vayne_cross_map", x: 5, y: 3, direction: "down" } }
  ],
  signs: [
    {
      x: 3,
      y: 2,
      speaker: "Duty Board",
      label: "Read Board",
      text: ({ completedChapters }) => completedChapters.includes("pamela")
        ? [
            "WATCH DUTY BOARD",
            "Packet 03 copied for Saltreach review. Keep one duplicate in local archive.",
            "If the harbor copy returns cleaner than the post readings, note the discrepancy in red."
          ]
        : [
            "WATCH DUTY BOARD",
            "Floodline Watch stays active through dusk.",
            "Report all phantom lamps, early tide surges, and wrong-sounding gull calls to Pamela."
          ]
    },
    {
      x: 8,
      y: 6,
      speaker: "Tide Ledger",
      label: "Inspect Ledger",
      text: [
        "TIDE LEDGER",
        "Three weeks of handwritten heights sit beside one typed Saltreach table.",
        "The handwritten line is always rougher. It is also the one that matches the shore."
      ]
    }
  ],
  pickups: [
    {
      id: "vayne-flood-report",
      x: 8,
      y: 7,
      label: "Data Slate",
      summary: "Recovered Pamela's copied floodline packet from beneath the relay ledgers.",
      reward: {
        dataSlate: {
          id: "vayne-flood-report",
          title: "Floodline Packet 03",
          text: "Watchline memo: north lamps ignited 2.3 minutes before the tide surge. Saltreach harbor tables do not match local post readings. Forward a full copy to Pamela and port review, but keep one duplicate in Vayne Cross in case the numbers come back cleaner than they should."
        }
      }
    },
    {
      id: "vayne-static-vial",
      x: 2,
      y: 7,
      label: "Static Vial",
      summary: "Recovered a Static Vial from the watch office emergency cabinet.",
      reward: { staticVials: 1 }
    }
  ],
  npcs: [
    {
      id: "vayne_watch_clerk",
      name: "Watch Clerk",
      sprite: "clerk",
      x: 4,
      y: 3,
      shopId: "vayne_watch_supply",
      text: ({ completedChapters }) => completedChapters.includes("johnson")
        ? [
            "Watch Clerk: Saltreach returned our floodline packet with calmer figures and a polite apology.",
            "Watch Clerk: The apology worried me less than the matching handwriting.",
            "Watch Clerk: If you need route stock before you go back out, I can spare some from the watch shelf."
          ]
        : completedChapters.includes("pamela")
          ? [
              "Watch Clerk: Pamela was right. The harbor copy and the watch copy are not the same document anymore.",
              "Watch Clerk: Once you get to Saltreach, ask for the secondary manifests and do not accept the first drawer.",
              "Watch Clerk: Take what you need before you leave. We keep a small emergency counter for field runners."
            ]
          : [
              "Watch Clerk: Pamela wants witnesses, not rumors. That is why this room still smells like wet paper.",
              "Watch Clerk: If the first badge matters, it is because this is where the first clean reports started.",
              "Watch Clerk: Keep the chain stocked. The coast road gets meaner once the tide starts answering back."
            ]
    },
    {
      id: "vayne_lamp_tech",
      name: "Lamp Tech",
      sprite: "cooltrainer_f",
      x: 7,
      y: 3,
      direction: "left",
      text: [
        "Lamp Tech: I checked the watchline relays twice. They are not turning themselves on.",
        "Lamp Tech: Something else is making them want to answer."
      ]
    },
    {
      id: "vayne_post_runner",
      name: "Post Runner",
      sprite: "girl",
      x: 6,
      y: 6,
      direction: "left",
      text: [
        "Runner: I carry copies south because Pamela stopped trusting the first envelope back.",
        "Runner: The road to Saltreach is short. The truth takes longer."
      ]
    }
  ]
};

export const dunwall_map = {
  id: "dunwall_map",
  name: "Dunwall",
  environmentId: "dunwall",
  tileset: "overworld",
  width: 11,
  height: 9,
  defaultZone: "Dunwall",
  arrivalText: "Cold windows, exchange booths, and ferry grime make Dunwall feel transactional before it feels inhabited.",
  zones: [
    {
      id: "apartment_row",
      name: "Apartment Row",
      environmentId: "dunwall",
      x: 2,
      y: 0,
      width: 7,
      height: 4,
      arrival: "Stacked row houses and low sodium lamps make the apartment block feel lived-in but carefully guarded."
    },
    {
      id: "exchange_lane",
      name: "Exchange Lane",
      environmentId: "dunwall",
      x: 0,
      y: 4,
      width: 11,
      height: 2,
      arrival: "Exchange Lane is all shutters, counters, and people pretending the money matters more than the fear."
    },
    {
      id: "ferry_gate",
      name: "Ferry Gate",
      environmentId: "dunwall",
      x: 2,
      y: 6,
      width: 7,
      height: 3,
      arrival: "The ferry lane stays deliberately bare, as if Dunwall wants the southern exit to feel like a transaction too."
    }
  ],
  tiles: [
    "gbyhppphzbg",
    "gbbdpppdbgg",
    "gppbbbbppgg",
    "pppybbbzppp",
    "ppppdpppppp",
    "gppygggzppg",
    "ggppgggpppg",
    "ggbpppppygg",
    "ggbbpppbbgg"
  ],
  
  warps: [
    { x: 4, y: 4, label: "Enter Dunwall Apartments", target: { mapId: "celadon_apartment", x: 5, y: 7, direction: "up" } }
  ],
  signs: [
    { x: 5, y: 1, text: ["DUNWALL", "Exchange road east", "Ferry lane south"] },
    { x: 2, y: 2, text: ["Apartment Row", "Keep lamps low. Keep names out of the ledger."] },
    { x: 4, y: 3, text: ["Dunwall Apartments"] },
    { x: 9, y: 2, text: ["Exchange Kiosk", "Recovery stock, tuned reagents, and no receipt unless you insist."] },
    { x: 6, y: 7, text: ["Ferry Reach", "Southbound lane to Embermoor. Keep moving once you're through."] }
  ],
  npcs: [
    { ...npcLookup["erick"], x: 7, y: 4 },
    { ...npcLookup["celadon_whisper"], x: 2, y: 6 },
    {
      id: "dunwall_broker",
      name: "Broker",
      sprite: "clerk",
      x: 9,
      y: 1,
      direction: "left",
      shopId: "dunwall_exchange_kiosk",
      text: [
        "Broker: Dunwall charges for certainty and sells it in glass vials.",
        "Broker: If you're still walking the route, I have stock worth carrying."
      ]
    },
    {
      id: "dunwall_reporter",
      name: "Reporter",
      sprite: "cooltrainer_f",
      x: 5,
      y: 7,
      direction: "up",
      text: [
        "Reporter: Every clean public statement in Dunwall has a dirtier copy somewhere behind it.",
        "Reporter: The trick is finding the second version before somebody prices it out of reach."
      ]
    },
    {
      id: "dunwall_porter",
      name: "Porter",
      sprite: "balding_guy",
      x: 1,
      y: 4,
      direction: "right",
      text: [
        "Porter: Exchange Lane looks orderly because everyone here practices being watched.",
        "Porter: Ferry's south. Broker's north-east. If you stop in the middle, somebody notices."
      ]
    },
    {
      id: "dunwall_resident",
      name: "Resident",
      sprite: "beauty",
      x: 8,
      y: 2,
      direction: "left",
      text: [
        "Resident: We keep the windows warm and the curtains shut. That's basically the whole Dunwall survival kit.",
        "Resident: The district feels nicer once the lights come on, but only if you don't look too long."
      ]
    }
  ]
};

export const graymere_map = {
  id: "graymere_map",
  name: "Graymere",
  environmentId: "graymere",
  tileset: "overworld",
  width: 12,
  height: 9,
  defaultZone: "Graymere",
  arrivalText: "Entering Graymere",
  tiles: [
    "gggggpgggggg",
    "gggggpgggggg",
    "ggppppppgggt",
    "ggbbbbbpgggt",
    "ggbdbdbppppt",
    "ggppppppgggt",
    "wwppppppgggg",
    "wwwwwwwggggg",
    "wwwwwwwggggg"
  ],
  
  warps: [
    
  ],
  signs: [
    { x: 4, y: 2, text: ["Graymere"] }
  ],
  npcs: [
    { ...npcLookup["koga"], x: 4, y: 4 }
  ]
};

export const cresthaven_map = {
  id: "cresthaven_map",
  name: "Cresthaven",
  environmentId: "cresthaven",
  tileset: "overworld",
  width: 7,
  height: 7,
  defaultZone: "Cresthaven",
  arrivalText: "Entering Cresthaven",
  tiles: [
    "mmmmmpp",
    "mmppppp",
    "mmbbpmm",
    "mmbdppp",
    "mmpppgg",
    "mmpppgg",
    "mmmgggg"
  ],
  
  warps: [
    { x: 3, y: 3, label: "Take Cresthaven Summit Lift", target: { mapId: "cresthaven_summit", x: 6, y: 10, direction: "up" } }
  ],
  signs: [
    { x: 2, y: 1, text: ["Cresthaven"] },
    { x: 3, y: 2, text: ["Summit Lift"] }
  ],
  npcs: [
    { ...npcLookup["lance"], x: 3, y: 3 }
  ]
};

export const dunwall_cliffs_map = {
  id: "dunwall_cliffs_map",
  name: "Dunwall Cliffs",
  environmentId: "dunwall_cliffs",
  tileset: "overworld",
  width: 9,
  height: 8,
  defaultZone: "Dunwall Cliffs",
  arrivalText: "Entering Dunwall Cliffs",
  tiles: [
    "mmmmggggg",
    "mmmmggggg",
    "mpppppggg",
    "mpbbbpggg",
    "mpbdbpppp",
    "mppppppgg",
    "pppppppgt",
    "pmmmggpgt"
  ],
  
  warps: [
    
  ],
  signs: [
    { x: 4, y: 2, text: ["Dunwall Cliffs"] }
  ],
  npcs: [
    { ...npcLookup["pike"], x: 3, y: 5 }
  ]
};

export const embermoor_map = {
  id: "embermoor_map",
  name: "Embermoor Island",
  environmentId: "embermoor",
  tileset: "overworld",
  width: 8,
  height: 5,
  defaultZone: "Embermoor Island",
  arrivalText: "Entering Embermoor Island",
  zones: [
    {
      id: "north_slip",
      name: "North Slip",
      environmentId: "embermoor",
      x: 4,
      y: 0,
      width: 4,
      height: 2,
      arrival: "The north slip keeps a straight return line back toward Dunwall."
    },
    {
      id: "spring_house",
      name: "Spring House",
      environmentId: "embermoor",
      x: 1,
      y: 1,
      width: 6,
      height: 2,
      arrival: "The ferry office and spring house split the island into one center lane and two short piers."
    },
    {
      id: "east_pier",
      name: "East Pier",
      environmentId: "embermoor",
      x: 3,
      y: 3,
      width: 5,
      height: 2,
      arrival: "The east pier runs straight into the resort strand and keeps the island from feeling boxed in."
    }
  ],
  tiles: [
    "ggggggpp",
    "wsssppsw",
    "psbbdbsw",
    "wsssppsw",
    "wwsspppp"
  ],
  
  warps: [
    
  ],
  signs: [
    { x: 4, y: 1, text: ["EMBERMOOR", "North: Dunwall ferry", "East: service strand"] }
  ],
  npcs: [
    { ...npcLookup["blue"], x: 4, y: 3 },
    { ...npcLookup["cinnabar_sailor"], x: 5, y: 1 }
  ]
};

export const trail_1 = {
  id: "trail_1",
  name: "Trail 1 - Vayne Switchback",
  environmentId: "vayne_cross",
  tileset: "overworld",
  width: 12,
  height: 18,
  defaultZone: "Vayne Switchback",
  arrivalText: "Entering the Vayne Switchback",
  tiles: [
    "ttttpptttttt",
    "tttgppgttttt",
    "ttggppggtttt",
    "tgggppgggttt",
    "tgggpppggttt",
    "tggggppggttt",
    "ttgggppgtttt",
    "ttgggppggttt",
    "tttggppgggtt",
    "tttggppgggtt",
    "tttggppgggtt",
    "ttgggppgggtt",
    "ttgggppgggtt",
    "tggggppgVVtt",
    "tgggppppggtt",
    "tggppggppgtt",
    "tfgppggppgft",
    "tttppppppttt"
  ],
  wildEncounters: [
    { types: ["g"], chance: 0.14, pool: [
      { id: "tangela", minLevel: 6, maxLevel: 8, weight: 28 },
      { id: "bellsprout", minLevel: 7, maxLevel: 9, weight: 28 },
      { id: "caterpie", minLevel: 5, maxLevel: 7, weight: 24 },
      { id: "pidgey", minLevel: 6, maxLevel: 8, weight: 20 }
    ]}
  ],
  warps: [
    
  ],
  signs: [
    { x: 5, y: 2, text: ["VAYNE SWITCHBACK", "North: Vayne Cross", "South: Verdant spur and watchline trail."] }
  ],
  pickups: [
    {
      id: "CALDREN_NOTE_1",
      x: 8,
      y: 10,
      label: "Data Slate",
      summary: "Found a data slate hidden in the switchbacks.",
      reward: {
        dataSlate: {
          id: "CALDREN_NOTE_1",
          title: "Caldren Field Notes",
          text: "ARCHIVE: Disruption levels at 14%. The forest is adapting faster than predicted."
        }
      }
    }
  ],
  npcs: [
    {
      id: "trail_1_rhea",
      name: "Scout Rhea",
      sprite: "cooltrainer_f",
      x: 5,
      y: 5,
      direction: "down",
      trainerId: "trail_1_rhea",
      before: [
        "Scout Rhea: First routes should read clean. If they do not, people panic and drift.",
        "Scout Rhea: Hold your lane and prove you can keep the switchback under control."
      ],
      after: [
        "Scout Rhea: Better. Follow the lantern line south if you want the side spur, north if you want Vayne Cross again."
      ]
    },
    {
      id: "trail_1_botanist",
      name: "Botanist",
      sprite: "clerk",
      x: 3,
      y: 10,
      direction: "right",
      text: [
        "Botanist: The outer grass is thick enough for wild Vestigen, but the center lane stays open on purpose."
      ]
    },
    {
      id: "trail_1_lookout",
      name: "Lookout",
      sprite: "balding_guy",
      x: 8,
      y: 15,
      direction: "left",
      text: [
        "Lookout: The vine gate only covers the grotto spur now. The main route stays clear."
      ]
    }
  ]
};

export const trail_2 = {
  id: "trail_2",
  name: "Trail 2 - Saltreach Coast Road",
  environmentId: "saltreach",
  tileset: "overworld",
  width: 16,
  height: 14,
  defaultZone: "Saltreach Coast Road",
  arrivalText: "Entering the Saltreach Coast Road",
  tiles: [
    "pppggggggsssssst",
    "ppppgggggsssswww",
    "gppppggggssswwww",
    "ggppppggsssswwww",
    "gggppppsssssswwt",
    "tggppppsssssswwt",
    "tgggppppssssswwt",
    "ttggppppsssswwwt",
    "ttsgppppssswwwwt",
    "ttssppppssswwwwt",
    "tsssppppsswwwwtt",
    "tsssppppssssswwt",
    "tsssgppppsssswwt",
    "ttssggppsssstttt"
  ],
  wildEncounters: [
    { types: ["g", "s"], chance: 0.13, pool: [
      { id: "poliwag", minLevel: 10, maxLevel: 12, weight: 30 },
      { id: "krabby", minLevel: 10, maxLevel: 12, weight: 25 },
      { id: "sandshrew", minLevel: 11, maxLevel: 13, weight: 25 },
      { id: "staryu", minLevel: 12, maxLevel: 14, weight: 20 }
    ]}
  ],
  warps: [
    
  ],
  signs: [
    { x: 4, y: 1, text: ["COAST ROAD", "West: Vayne Cross", "South: Saltreach promenade"] }
  ],
  pickups: [
    {
      id: "t2_beach_vial",
      x: 11,
      y: 11,
      label: "Aura Vial",
      summary: "Found an Aura Vial washed up on the sand dunes.",
      reward: { auraVials: 1 }
    }
  ],
  npcs: [
    {
      id: "trail_2_niall",
      name: "Niall",
      sprite: "cooltrainer_m",
      x: 6,
      y: 5,
      direction: "left",
      trainerId: "trail_2_niall",
      before: [
        "Niall: Coast roads only feel easy until the tide and the traffic hit at once.",
        "Niall: Show me you can battle without drifting off the main lane."
      ],
      after: [
        "Niall: You held center. Keep south and the Saltreach gate stays obvious."
      ]
    },
    {
      id: "trail_2_fisher",
      name: "Fisher",
      sprite: "clerk",
      x: 9,
      y: 10,
      direction: "left",
      text: [
        "Fisher: The dunes are where the wilds turn up. The boardwalk strips stay safe if you just keep moving."
      ]
    },
    {
      id: "trail_2_drifter",
      name: "Drifter",
      sprite: "beauty",
      x: 3,
      y: 11,
      direction: "up",
      text: [
        "Drifter: Saltreach is straight south. No hidden fork, no fake exit. Just one clean road now."
      ]
    }
  ]
};

export const trail_3 = {
  id: "trail_3",
  name: "Trail 3 - Cliffline Pass",
  environmentId: "dunwall_cliffs",
  tileset: "overworld",
  width: 14,
  height: 16,
  defaultZone: "Cliffline Pass",
  arrivalText: "Entering the Cliffline Pass",
  tiles: [
    "mmmmmmggggmmmm",
    "mmmmgggggggmmm",
    "mmggggppgggmmm",
    "ppppppppggmmmm",
    "mppppppgggmmmm",
    "mmppppggggmmmm",
    "mmmpppgggmmmmm",
    "mmmmpppgggmmmm",
    "mmmmgpppggmmmm",
    "mmmggppppgmmmm",
    "mmgggppppggmmm",
    "mggggppppgggmm",
    "gggggppppppppp",
    "mggggggpppppgm",
    "mmgggggppppggm",
    "mmmggggpppgggm"
  ],
  wildEncounters: [
    { types: ["g"], chance: 0.12, pool: [
      { id: "geodude", minLevel: 15, maxLevel: 18, weight: 32 },
      { id: "machop", minLevel: 16, maxLevel: 18, weight: 24 },
      { id: "zubat", minLevel: 15, maxLevel: 17, weight: 24 },
      { id: "koffing", minLevel: 16, maxLevel: 19, weight: 20 }
    ]}
  ],
  warps: [
    
  ],
  signs: [
    { x: 10, y: 12, text: ["CLIFFLINE PASS", "West: Dunwall Cliffs", "East: Saltreach"] }
  ],
  npcs: [
    {
      id: "trail_3_hale",
      name: "Cliffhand Hale",
      sprite: "cooltrainer_m",
      x: 7,
      y: 10,
      direction: "left",
      trainerId: "trail_3_hale",
      before: [
        "Hale: Pike keeps the west gate. I keep the road leading to him from turning into chaos.",
        "Hale: Show me you can stay composed while the cliffs lean in."
      ],
      after: [
        "Hale: Clean fight. Stay on the upper shelf and the Dunwall gate will be right where it should be."
      ]
    },
    {
      id: "trail_3_warden",
      name: "Former Warden",
      sprite: "balding_guy",
      x: 2,
      y: 4,
      direction: "right",
      text: [
        "Former Warden: We widened the pass and killed the fake choke points. The route finally reads like a road again."
      ]
    },
    {
      id: "trail_3_defector",
      name: "Defector",
      sprite: "beauty",
      x: 11,
      y: 13,
      direction: "up",
      text: [
        "Defector: The wilds keep to the grass ledges now. The center path is the safest line through."
      ]
    }
  ]
};

export const trail_4 = {
  id: "trail_4",
  name: "Trail 4 - Graymere Approach",
  environmentId: "graymere",
  tileset: "overworld",
  width: 10,
  height: 8,
  defaultZone: "Graymere Approach",
  arrivalText: "Entering the Graymere Approach",
  tiles: [
    "gggppppggg",
    "gggppppggg",
    "ggggppgggg",
    "ggggppgggg",
    "gmmmppmmgg",
    "gmmgppgmgg",
    "ggggppgggg",
    "gggppppggg"
  ],
  wildEncounters: [
    { types: ["g"], chance: 0.11, pool: [
      { id: "tangela", minLevel: 20, maxLevel: 22, weight: 25 },
      { id: "gloom", minLevel: 21, maxLevel: 24, weight: 25 },
      { id: "grimer", minLevel: 20, maxLevel: 23, weight: 20 },
      { id: "parasect", minLevel: 22, maxLevel: 24, weight: 20 },
      { id: "koffing", minLevel: 21, maxLevel: 23, weight: 10 }
    ]}
  ],
  warps: [
    
  ],
  signs: [
    { x: 5, y: 1, text: ["GRAYMERE APPROACH", "North: Graymere", "South: Dunwall Cliffs"] }
  ],
  npcs: [
    {
      id: "trail_4_sera",
      name: "Courier Sera",
      sprite: "cooltrainer_f",
      x: 4,
      y: 3,
      direction: "down",
      trainerId: "trail_4_sera",
      before: [
        "Sera: Graymere only has one honest approach now, and I am standing on it.",
        "Sera: If you want the clean route, earn it."
      ],
      after: [
        "Sera: You earned the north gate. Stay on the middle line and Graymere is straight ahead."
      ]
    },
    {
      id: "trail_4_mourner",
      name: "Mourner",
      sprite: "beauty",
      x: 8,
      y: 5,
      direction: "left",
      text: [
        "Mourner: They cut the dead-end spurs. All that remains is the walk to Graymere and whatever waits there."
      ]
    }
  ]
};

export const trail_5 = {
  id: "trail_5",
  name: "Trail 5 - Dunwall Exchange Road",
  environmentId: "dunwall",
  tileset: "overworld",
  width: 12,
  height: 6,
  defaultZone: "Dunwall Exchange Road",
  arrivalText: "Entering the Dunwall Exchange Road",
  tiles: [
    "bbggppppggbb",
    "bgggppppgggb",
    "ggggppppgggg",
    "pppppppppppp",
    "ppppppppgggg",
    "bgggppppgggb"
  ],
  wildEncounters: [
    { types: ["g"], chance: 0.11, pool: [
      { id: "gloom", minLevel: 25, maxLevel: 28, weight: 26 },
      { id: "koffing", minLevel: 25, maxLevel: 28, weight: 26 },
      { id: "grimer", minLevel: 24, maxLevel: 27, weight: 20 },
      { id: "parasect", minLevel: 26, maxLevel: 29, weight: 16 },
      { id: "weezing", minLevel: 28, maxLevel: 30, weight: 12 }
    ]}
  ],
  warps: [
    
  ],
  signs: [
    { x: 8, y: 3, text: ["EXCHANGE ROAD", "West: Dunwall", "East: Graymere"] }
  ],
  npcs: [
    {
      id: "trail_5_vern",
      name: "Vern",
      sprite: "cooltrainer_m",
      x: 6,
      y: 2,
      direction: "down",
      trainerId: "trail_5_vern",
      before: [
        "Vern: This road used to split into three alleys and none of them were worth the confusion.",
        "Vern: Now it is one lane and one battle. Let's keep it that way."
      ],
      after: [
        "Vern: Good. Dunwall is straight west and there is no reason to hesitate."
      ]
    },
    {
      id: "trail_5_reporter",
      name: "Reporter",
      sprite: "beauty",
      x: 9,
      y: 4,
      direction: "left",
      text: [
        "Reporter: They finally stripped out the maze layout. Now the route reads like a city approach instead of a trap."
      ]
    }
  ]
};





const homeMap = {
  id: "saffron_home",
  name: "Millhaven",
  environmentId: "millhaven",
  tileset: "reds_house",
  width: 12,
  height: 10,
  defaultZone: "Millhaven",
  arrivalText: "Rain's room still smells like harbor air and stale terminals.",
  tiles: [
    "qqqqqqqqqqqq",
    "quuuffffuuuq",
    "quuuffffuuuq",
    "qffffccffffq",
    "qffffccffffq",
    "qffffffffffq",
    "qffffffffffq",
    "qffffdfffffq",
    "qffffffffffq",
    "qqqqqqqqqqqq"
  ],
  warps: [
    { x: 5, y: 7, label: "Step Into Millhaven", target: { mapId: "aldenmere_map", x: 8, y: 3, direction: "down" } }
  ],
  signs: [],
  npcs: [
    {
      id: "home_terminal",
      name: "Terminal",
      sprite: "clerk",
      x: 4,
      y: 2,
      text: [
        "Terminal: Ledger sync is stable.",
        "Terminal: The weather outside is less certain."
      ]
    }
  ]
};

const saltreachBoardwalkMap = {
  id: "saltreach_boardwalk",
  name: "Saltreach Boardwalk",
  environmentId: "saltreach",
  tileset: "overworld",
  width: 16,
  height: 12,
  defaultZone: "Saltreach Boardwalk",
  arrivalText: "The lower quay hides beneath the resort lights above it, all brine rot and freight echoes.",
  switches: {
    saltreach_brine_bridge_down: false
  },
  dynamicTiles: {
    B: {
      switchId: "saltreach_brine_bridge_down",
      off: "w",
      on: "p"
    }
  },
  puzzles: [
    {
      id: "saltreach_brine_bridge",
      x: 11,
      y: 2,
      label: "Bridge Relay",
      switchId: "saltreach_brine_bridge_down",
      requiredSlateId: "saltreach-bridge-codes",
      lockedLines: [
        "Bridge Relay: The terminal wants an archived command key before it will answer.",
        "Bridge Relay: Somebody left the override buried somewhere along the lower boards."
      ],
      solvedLines: [
        "Bridge Relay: Command accepted. Lower tide bridge moving now.",
        "Bridge Relay: The planks lock into place across the blackwater lane."
      ],
      activeLines: [
        "Bridge Relay: Brine bridge is already down.",
        "Bridge Relay: The lower deck stays live until the tide takes it again."
      ],
      transitionTitle: "Bridge Lowered",
      transitionSubtitle: "The brine-gate answers the recovered command slate."
    }
  ],
  zones: [
    {
      id: "manifest_office",
      name: "Manifest Office",
      environmentId: "saltreach",
      x: 2,
      y: 1,
      width: 12,
      height: 3,
      arrival: "Salt and paper mix with the smell of machine oil."
    },
    {
      id: "brine_walk",
      name: "Brine Boardwalks",
      environmentId: "saltreach",
      x: 1,
      y: 3,
      width: 14,
      height: 7,
      arrival: "The planks sway over black water and quiet freight."
    }
  ],
  tiles: [
    "wwwwwwwwwwwwwwww",
    "wwwbbbpppbbbwwww",
    "wwwbbbpppbbbwwww",
    "wwppppppppppppww",
    "wwppppBBBBppppww",
    "wwppppBBBBppppww",
    "wwppppppppppppww",
    "wwppbbbbppbbbbww",
    "wwppppppppppppww",
    "wwwdppppppppdwww",
    "wwwwwwwwwwwwwwww",
    "wwwwwwwwwwwwwwww"
  ],
  wildEncounters: [
    { types: ["p"], chance: 0.08, areas: [
      { x: 2, y: 3, width: 3, height: 6 },
      { x: 11, y: 3, width: 3, height: 6 }
    ], pool: [
      { id: "grimer", minLevel: 14, maxLevel: 18, weight: 40 },
      { id: "koffing", minLevel: 15, maxLevel: 20, weight: 30 },
      { id: "weezing", minLevel: 20, maxLevel: 24, weight: 15 },
      { id: "muk", minLevel: 22, maxLevel: 26, weight: 15 }
    ]}
  ],
  warps: [
    { x: 3, y: 9, label: "Climb To Meridian Promenade", target: { mapId: "saltreach_map", x: 4, y: 4, direction: "down" } }
  ],
  signs: [
    { x: 4, y: 2, text: ["Meridian Service Stairs", "Promenade access is still open above the lower quay."] },
    { x: 11, y: 2, text: ["Bridge Relay", "Manual override requires an archived command slate."] }
  ],
  pickups: [
    {
      id: "saltreach-aura-vial",
      x: 12,
      y: 6,
      label: "Aura Vial",
      summary: "Recovered an Aura Vial from a tide-locked crate.",
      reward: { auraVials: 1 }
    },
    {
      id: "saltreach-ledger-slate",
      x: 4,
      y: 8,
      label: "Data Slate",
      summary: "Recovered a brine-stained command slate from the boardwalk rail.",
      reward: {
        dataSlate: {
          id: "saltreach-bridge-codes",
          title: "Saltreach Bridge Codes",
          text: "LOG 882: Bridge relay remains active at [11,2]. Feed the recovered tether key into the relay to drop the brine bridge. Every Caldren shipment after that point was re-dated to hide the timing."
        }
      }
    },
    {
      id: "saltreach-bridge-cache",
      x: 8,
      y: 4,
      label: "Tide Cache",
      summary: "A tether core was hidden beneath the temporary bridge decking.",
      reward: { tetherCores: 1 }
    },
    {
      id: "saltreach-chloro-vial",
      x: 6,
      y: 8,
      label: "Chloro Vial",
      summary: "Recovered a Chloro Vial from a freight crate lashed under the lower boards.",
      reward: { chloroVials: 1 }
    }
  ],
  npcs: [
    {
      id: "saltreach_dockhand",
      name: "Dockhand",
      sprite: "clerk",
      x: 10,
      y: 6,
      text: [
        "Dockhand: The boardwalk always moved. It just never used to move against the tide."
      ]
    },
    {
      id: "saltreach_runner",
      name: "Ledger Runner",
      sprite: "girl",
      x: 5,
      y: 7,
      direction: "right",
      patrol: [
        { x: 5, y: 7, wait: 46 },
        { x: 10, y: 7, wait: 46 }
      ],
      text: [
        "Runner: Every manifest from Caldren comes through here with a different date scratched off."
      ]
    },
    {
      id: "saltreach_witness",
      name: "Harbor Witness",
      sprite: "beauty",
      x: 13,
      y: 8,
      direction: "left",
      text: ({ completedChapters }) => completedChapters.includes("rain")
        ? [
            "Harbor Witness: After Rain, the freight cranes started stopping on their own.",
            "Harbor Witness: It feels like the city is listening for something under the water."
          ]
        : [
            "Harbor Witness: Keep your head down when Caldren shipments start moving.",
            "Harbor Witness: Nobody at the port wants to be the last one still reading the manifests."
          ]
    }
  ]
};

const ironholtFoundryMap = {
  id: "ironholt_foundry",
  name: "Caldren Foundry",
  environmentId: "ironholt",
  tileset: "facility",
  width: 14,
  height: 12,
  defaultZone: "Caldren Foundry",
  arrivalText: "Steam hammers under the floor while the furnace light keeps swallowing the walls.",
  zones: [
    {
      id: "pressure_floor",
      name: "Pressure Floor",
      environmentId: "ironholt",
      x: 1,
      y: 6,
      width: 12,
      height: 5,
      arrival: "Every plate underfoot rings like a warning."
    },
    {
      id: "furnace_dais",
      name: "Furnace Dais",
      environmentId: "ironholt",
      x: 1,
      y: 1,
      width: 12,
      height: 5,
      arrival: "Pressure valves hiss through the foundry air while Rain waits in the glow."
    }
  ],
  tiles: [
    "mmmmmmmmmmmmmm",
    "mttppppppptttm",
    "mtfcccccccfptm",
    "mtfccptttpccfm",
    "mppppptttppppm",
    "mpfccccppccfpm",
    "mpfctttpptcfpm",
    "mppppppppppppm",
    "mppbbbbdbbbbpm",
    "mppfccccccffpm",
    "mppppppdpppppm",
    "mmmmmmmmmmmmmm"
  ],
  wildEncounters: [
    { types: ["c", "f"], chance: 0.1, pool: [
      { id: "koffing", minLevel: 30, maxLevel: 35, weight: 40 },
      { id: "weezing", minLevel: 36, maxLevel: 40, weight: 25 },
      { id: "charmeleon", minLevel: 34, maxLevel: 38, weight: 20 },
      { id: "arcanine", minLevel: 40, maxLevel: 45, weight: 15 }
    ]}
  ],
  warps: [
    { x: 7, y: 10, label: "Return To Ironholt", target: { mapId: "ironholt_map", x: 4, y: 6, direction: "down" } }
  ],
  signs: [
    { x: 7, y: 8, text: ["Pressure Floor", "Clear the route or the whole lift shuts down."] },
    { x: 10, y: 2, text: ["Caldren Furnace Schedule", "No inactive shifts remain."] }
  ],
  pickups: [
    {
      id: "ironholt-core",
      x: 3,
      y: 9,
      label: "Tether Core",
      summary: "Recovered a Tether Core from the slag bins under the pressure floor.",
      reward: { tetherCores: 1 }
    },
    {
      id: "ironholt-pressure-log",
      x: 11,
      y: 4,
      label: "Data Slate",
      summary: "Recovered a heat-warped pressure log from the furnace dais.",
      reward: {
        dataSlate: {
          id: "ironholt-pressure-log",
          title: "Caldren Pressure Log",
          text: "Rain ordered the outer valves sealed hours before the summit lift was cleared. He expected the chain to break somewhere higher."
        }
      }
    }
  ],
  npcs: [
    {
      id: "foundry_foreman",
      name: "Foreman",
      sprite: "balding_guy",
      x: 3,
      y: 7,
      text: [
        "Foreman: Rain keeps asking for quiet. The foundry only knows how to answer with pressure."
      ]
    },
    {
      id: "rain_foundry",
      name: "Rain",
      label: "Rain - Furnace Floor",
      sprite: "rain",
      x: 10,
      y: 3,
      direction: "left",
      chapterId: "rain",
      ...chapterDialog.rain
    }
  ]
};

const ironholtRecordsOfficeMap = {
  id: "ironholt_records_office",
  name: "Ironholt Records",
  environmentId: "ironholt_interior",
  tileset: "reds_house",
  width: 12,
  height: 10,
  defaultZone: "Ironholt Records",
  arrivalText: "Stamped files, brass lamps, and dry heat make the records office feel more permanent than the people in it.",
  tiles: [
    "qqqqqqqqqqqq",
    "qffffffffffq",
    "qffuuccuuffq",
    "qffffccffffq",
    "qffffffffffq",
    "qffcffuufffq",
    "qffffccffffq",
    "qffffffffffq",
    "qffffdfffffq",
    "qqqqqqqqqqqq"
  ],
  warps: [
    { x: 5, y: 8, label: "Return To Ironholt", target: { mapId: "ironholt_map", x: 12, y: 10, direction: "down" } }
  ],
  signs: [
    { x: 4, y: 2, text: ["Ironholt Records", "Public ledgers, transfer seals, and incident copies."] },
    { x: 7, y: 5, text: ["Access Shelf", "Redacted files stay behind the counter. So do the originals."] }
  ],
  pickups: [
    {
      id: "ironholt-transfer-ledger",
      x: 8,
      y: 7,
      label: "Data Slate",
      summary: "Recovered a correction ledger tucked behind the stamped files.",
      reward: {
        dataSlate: {
          id: "ironholt-transfer-ledger",
          title: "Transfer Correction 7R-MORROW",
          text: "Secondary ledger entry: Bryant, Franklin J. IV reassigned from Caldren Research, Level 3, to SITE NULL under relocation directive 7R-MORROW. Port-facing copy amended to 'equipment correction.'"
        }
      }
    }
  ],
  npcs: [
    {
      id: "ironholt_archivist",
      name: "Archivist",
      sprite: "clerk",
      x: 4,
      y: 3,
      text: ({ completedChapters }) => completedChapters.includes("rain")
        ? [
            "Archivist: After Rain, everyone asks for the Bryant transfer first.",
            "Archivist: All we ever changed was the destination line. The rest of the lie was just formatting."
          ]
        : completedChapters.includes("giovanni")
          ? [
              "Archivist: Somebody on the port side finally stopped locking the secondary ledgers.",
              "Archivist: Bryant, F.J. keeps surfacing in the margins like the paperwork wants to confess."
            ]
          : [
              "Archivist: The public ledgers are clean because the dirty copies never stay on the front wall.",
              "Archivist: Anything stamped transfer correction came through Saltreach first and went somewhere worse after that."
            ]
    },
    {
      id: "ironholt_records_clerk",
      name: "Clerk",
      sprite: "cooltrainer_f",
      x: 7,
      y: 3,
      direction: "left",
      shopId: "ironholt_records_counter",
      text: [
        "Clerk: The center lane is for civilians, the furnace lane is for bad ideas, and the lower row is where people still try to eat dinner.",
        "Clerk: If you need route reagents, say so before I go back to pretending this is just a paperwork desk."
      ]
    },
    {
      id: "ironholt_ledger_runner",
      name: "Ledger Runner",
      sprite: "girl",
      x: 8,
      y: 6,
      direction: "left",
      text: [
        "Runner: Every crate gets two histories. One for Saltreach. One for whoever keeps the sub-basements fed."
      ]
    }
  ]
};

const ironholtCanteenMap = {
  id: "ironholt_canteen",
  name: "Boiler Canteen",
  environmentId: "ironholt_interior",
  tileset: "reds_house",
  width: 12,
  height: 10,
  defaultZone: "Boiler Canteen",
  arrivalText: "Shift bells, soup steam, and furnace rumor make the canteen the one room in Ironholt that still sounds human.",
  tiles: [
    "qqqqqqqqqqqq",
    "qffffffffffq",
    "qffuuffuuffq",
    "qffffccffffq",
    "qffcffcffcfq",
    "qffffffffffq",
    "qffuuffuuffq",
    "qffffffffffq",
    "qffffdfffffq",
    "qqqqqqqqqqqq"
  ],
  warps: [
    { x: 5, y: 8, label: "Return To Ironholt", target: { mapId: "ironholt_map", x: 22, y: 7, direction: "down" } }
  ],
  signs: [
    { x: 3, y: 2, text: ["Boiler Canteen", "Shift meals, posted route changes, and nowhere quiet enough to think."] },
    { x: 8, y: 6, text: ["Route Board", "West: gate. Center: ledgers. East: foundry. South: lower row."] }
  ],
  pickups: [
    {
      id: "ironholt-locker-core",
      x: 9,
      y: 7,
      label: "Tether Core",
      summary: "Found a Tether Core hidden in an off-shift locker.",
      reward: { tetherCores: 1 }
    }
  ],
  npcs: [
    {
      id: "ironholt_canteen_host",
      name: "Host",
      sprite: "clerk",
      x: 5,
      y: 3,
      shopId: "ironholt_canteen_window",
      text: ({ completedChapters }) => completedChapters.includes("rain")
        ? [
            "Host: Since Rain opened the floor, everybody eats faster and listens harder.",
            "Host: Nobody says why. Nobody has to.",
            "Host: I still keep the supply window open. Fear burns through stock faster than hunger does."
          ]
        : [
            "Host: West lane gets transit crews, east lane gets foundry overflow, and the south stools are for anyone trying to remember they're a person.",
            "Host: If you need field stock, ask before the next shift horn. The canteen carries more than soup."
          ]
    },
    { ...npcLookup["npc_worker_essa"], x: 5, y: 6 },
    { ...npcLookup["npc_worker_dorin"], x: 9, y: 4 }
  ]
};

const ironholtQuartersMap = {
  id: "ironholt_quarters",
  name: "Worker Quarters",
  environmentId: "ironholt_interior",
  tileset: "reds_house",
  width: 12,
  height: 10,
  defaultZone: "Worker Quarters",
  arrivalText: "The lower bunks are close, warm, and full of people pretending the shift whistle is farther away than it is.",
  tiles: [
    "qqqqqqqqqqqq",
    "qffuuffuuffq",
    "qffccffffcfq",
    "qffffffffffq",
    "qffuuffuuffq",
    "qffffccffffq",
    "qffffffffffq",
    "qffffffffffq",
    "qffffdfffffq",
    "qqqqqqqqqqqq"
  ],
  warps: [
    { x: 5, y: 8, label: "Return To Ironholt", target: { mapId: "ironholt_map", x: 20, y: 15, direction: "down" } }
  ],
  signs: [
    { x: 3, y: 1, text: ["Lower Row Quarters", "Keep windows latched when the red smoke starts."] },
    { x: 5, y: 5, text: ["Pinned Notice", "Break stair stays public. Foundry lane seals after the shift horn."] }
  ],
  pickups: [
    {
      id: "ironholt-housing-vial",
      x: 8,
      y: 7,
      label: "Aura Vial",
      summary: "Recovered an Aura Vial from a footlocker under the lower bunks.",
      reward: { auraVials: 1 }
    }
  ],
  npcs: [
    {
      id: "ironholt_lower_row_resident",
      name: "Resident",
      sprite: "beauty",
      x: 4,
      y: 3,
      text: ({ completedChapters }) => completedChapters.includes("rain")
        ? [
            "Resident: After Rain, half this block packed to leave and half decided there was nowhere better to go.",
            "Resident: That's still more honest than the ledgers upstairs."
          ]
        : [
            "Resident: My partner works the furnace lane and comes home speaking like every sentence has to clear inspection.",
            "Resident: The lower row keeps the lamps warm so the place doesn't forget it's a town."
          ]
    },
    {
      id: "ironholt_lower_row_clerk",
      name: "Night Clerk",
      sprite: "girl",
      x: 8,
      y: 6,
      direction: "left",
      text: [
        "Night Clerk: If you just want to cross Ironholt, keep to the lit center strip and don't let the foundry siren talk you into wandering."
      ]
    },
    { ...npcLookup["caldren_worker"], x: 3, y: 7 }
  ]
};

const ironholtGateOfficeMap = {
  id: "ironholt_gate_office",
  name: "Containment Gate Office",
  environmentId: "ironholt_interior",
  tileset: "reds_house",
  width: 12,
  height: 10,
  defaultZone: "Containment Gate Office",
  arrivalText: "Observation glass, permit trays, and route maps make the west office feel like Ironholt is still deciding who counts as local.",
  tiles: [
    "qqqqqqqqqqqq",
    "qffffffffffq",
    "qffuuffuuffq",
    "qffffccffffq",
    "qffcffcffcfq",
    "qffffffffffq",
    "qffffccffffq",
    "qffuuffffffq",
    "qffffdfffffq",
    "qqqqqqqqqqqq"
  ],
  warps: [
    { x: 5, y: 8, label: "Return To Ironholt", target: { mapId: "ironholt_map", x: 0, y: 10, direction: "right" } }
  ],
  signs: [
    { x: 4, y: 2, text: ["West Containment Desk", "Civilian route permits and incident copies."] },
    { x: 7, y: 6, text: ["Pinned Map", "Trail 9 stays public. Foundry traffic does not."] }
  ],
  pickups: [
    {
      id: "ironholt-gate-memo",
      x: 8,
      y: 7,
      label: "Data Slate",
      summary: "Recovered a gate memo hidden under the permit forms.",
      reward: {
        dataSlate: {
          id: "ironholt-gate-memo",
          title: "Containment Gate Memo",
          text: "Supplemental routing notice: all Bryant-associated cargo references are to be reclassified as furnace maintenance under 7R-MORROW. Civilian-facing copies should never mention Site Null."
        }
      }
    },
    {
      id: "ironholt-flame-vial",
      x: 2,
      y: 7,
      label: "Flame Vial",
      summary: "Recovered a Flame Vial from the permit desk emergency lockbox.",
      reward: { flameVials: 1 }
    }
  ],
  npcs: [
    {
      id: "ironholt_gate_sergeant",
      name: "Gate Sergeant",
      sprite: "cooltrainer_m",
      x: 5,
      y: 3,
      text: ({ completedChapters }) => completedChapters.includes("rain")
        ? [
            "Gate Sergeant: After Rain, half the sealed folders stopped mattering and the other half got more dangerous.",
            "Gate Sergeant: We still stamp permits so the town can pretend the difference is administrative."
          ]
        : completedChapters.includes("giovanni")
          ? [
              "Gate Sergeant: Saltreach started forwarding corrections instead of denials. That's never happened before.",
              "Gate Sergeant: If you're looking for where the paperwork gets weird, Records is the honest answer."
            ]
          : [
              "Gate Sergeant: West lane leaves clean, center lane stays public, east lane belongs to the furnaces.",
              "Gate Sergeant: That's the speech. The real version is that everybody in town already knows where not to linger."
            ]
    },
    {
      id: "ironholt_gate_clerk",
      name: "Permit Clerk",
      sprite: "cooltrainer_f",
      x: 8,
      y: 4,
      direction: "left",
      text: [
        "Permit Clerk: Most people come in here to ask if the lower row is safe tonight.",
        "Permit Clerk: I tell them yes first and the truth second."
      ]
    },
    {
      id: "ironholt_gate_resident",
      name: "Commuter",
      sprite: "clerk",
      x: 3,
      y: 6,
      direction: "right",
      text: [
        "Commuter: I keep the Trail 9 pass in my pocket even on nights I know I won't leave.",
        "Commuter: It helps to believe the gate still opens both ways."
      ]
    }
  ]
};

const fractureRowMap = {
  id: "fracture_row",
  name: "Millhaven Break",
  environmentId: "millhaven_break",
  tileset: "facility",
  width: 18,
  height: 14,
  defaultZone: "Millhaven Break",
  arrivalText: "The harbor road splits into something older than the city around it.",
  zones: [
    {
      id: "break_threshold",
      name: "Break Threshold",
      environmentId: "millhaven_break",
      x: 0,
      y: 6,
      width: 18,
      height: 8,
      arrival: "The row houses peel back from a wound the harbor should not be able to make."
    },
    {
      id: "fracture_heart",
      name: "Fracture Heart",
      environmentId: "millhaven_break",
      x: 4,
      y: 1,
      width: 10,
      height: 5,
      arrival: "Streetlight and voidlight stop agreeing here."
    }
  ],
  tiles: [
    "bbbbbbbbbbbbbbbbbb",
    "bppppppppppppppppb",
    "bppppppvppvppppppb",
    "bpppppvvppvvpppppb",
    "bpppppvvppvvpppppb",
    "bppppbbppppbbppppb",
    "bdpppppppppppppppb",
    "bppppvvppppvvppppb",
    "bppppvvppppvvppppb",
    "bppppvvppppvvppppb",
    "bppppvvvvppvvvvppb",
    "bppppppppdpppppppb",
    "bppppppppppppppppb",
    "bbbbbbbbbbbbbbbbbb"
  ],
  safeZones: [
    { x: 1, y: 6, width: 3, height: 2 }
  ],
  wildEncounters: [
    { types: ["p", "v"], chance: 0.15, pool: [
      { id: "gengar", minLevel: 55, maxLevel: 62, weight: 40 },
      { id: "alakazam", minLevel: 58, maxLevel: 65, weight: 30 },
      { id: "dragonair", minLevel: 50, maxLevel: 56, weight: 20 },
      { id: "dragonite", minLevel: 60, maxLevel: 66, weight: 10 }
    ]}
  ],
  warps: [
    { x: 1, y: 6, label: "Return To Millhaven", target: { mapId: "aldenmere_map", x: 6, y: 2, direction: "right" } }
  ],
  signs: [
    { x: 9, y: 11, text: ["Barrier Stanchion", "Past this point the city does not guarantee your return."] },
    { x: 9, y: 5, text: ["Street marker", "Millhaven Break no longer matches any survey grid."] }
  ],
  pickups: [
    {
      id: "fracture-black-slate",
      x: 13,
      y: 11,
      label: "Data Slate",
      summary: "Recovered a black-screened slate humming beside the break.",
      reward: {
        dataSlate: {
          id: "fracture-witness",
          title: "Break Witness Fragment",
          text: "The city stopped behaving like a survey the first time Voidrex answered back."
        }
      }
    }
  ],
  npcs: [
    {
      id: "fracture_witness",
      name: "Witness",
      sprite: "girl",
      x: 4,
      y: 8,
      direction: "right",
      text: fractureWitnessText
    },
    {
      id: "voidrex",
      name: "Voidrex",
      sprite: "cooltrainer_m",
      x: 9,
      y: 1,
      chapterId: "voidrex",
      ...chapterDialog.voidrex
    }
  ]
};

const cresthavenSummitMap = {
  id: "cresthaven_summit",
  name: "Cresthaven Summit",
  environmentId: "cresthaven",
  tileset: "plateau",
  width: 14,
  height: 12,
  defaultZone: "Cresthaven Summit",
  arrivalText: "Cold air, clean stone, and the feeling that every step is being measured.",
  zones: [
    {
      id: "summit_lift",
      name: "Summit Lift",
      environmentId: "cresthaven",
      x: 1,
      y: 8,
      width: 12,
      height: 3,
      arrival: "The lift lets you off into a corridor of wind-polished stone."
    },
    {
      id: "zenith_hall",
      name: "Zenith Hall",
      environmentId: "cresthaven",
      x: 1,
      y: 1,
      width: 12,
      height: 7,
      arrival: "The summit corridor narrows into a final straight walk toward Harlan."
    }
  ],
  tiles: [
    "mmmmmmmmmmmmmm",
    "mppppppppppppm",
    "mppccccccccppm",
    "mppcfffffffcpm",
    "mppcfmmmmmfcpm",
    "mppcfmtttmfcpm",
    "mppcfmtttmfcpm",
    "mppcfffffffcpm",
    "mppccccccccppm",
    "mppppppppppppm",
    "mpppppdppppppm",
    "mmmmmmmmmmmmmm"
  ],
  wildEncounters: [
    { types: ["c", "f"], chance: 0.1, pool: [
      { id: "aerodactyl", minLevel: 50, maxLevel: 56, weight: 30 },
      { id: "gyarados", minLevel: 48, maxLevel: 55, weight: 30 },
      { id: "rhydon", minLevel: 52, maxLevel: 58, weight: 25 },
      { id: "dragonair", minLevel: 55, maxLevel: 60, weight: 15 }
    ]}
  ],
  warps: [
    { x: 6, y: 10, label: "Return To Cresthaven", target: { mapId: "cresthaven_map", x: 3, y: 4, direction: "down" } }
  ],
  signs: [
    { x: 6, y: 9, text: ["Summit Lift", "Only challengers and wardens are cleared for the upper hall."] },
    { x: 7, y: 2, text: ["Zenith Registry", "Final champion approach. No escorts beyond this point."] }
  ],
  pickups: [
    {
      id: "cresthaven-aura-vial",
      x: 4,
      y: 7,
      label: "Aura Vial",
      summary: "Recovered an Aura Vial from a summit attendant cache.",
      reward: { auraVials: 1 }
    }
  ],
  npcs: [
    {
      id: "cresthaven_attendant",
      name: "Attendant",
      sprite: "clerk",
      x: 3,
      y: 8,
      text: [
        "Attendant: Harlan asked for no ceremony. The wind handled that for us."
      ]
    },
    {
      id: "harlan_summit",
      name: "Harlan",
      label: "Champion Harlan",
      sprite: "harlan",
      x: 7,
      y: 2,
      direction: "down",
      chapterId: "lance",
      ...chapterDialog.lance
    }
  ]
};

const celadonApartmentMap = {
  id: "celadon_apartment",
  name: "Dunwall Apartments",
  environmentId: "dunwall_apartment",
  tileset: "reds_house",
  width: 12,
  height: 10,
  defaultZone: "Dunwall Apartments",
  arrivalText: "M keeps the lights low and the impossible cases quiet.",
  tiles: [
    "qqqqqqqqqqqq",
    "qffffffffffq",
    "qffuuccuuffq",
    "qffffccffffq",
    "qffffffffffq",
    "qffffffffffq",
    "qffffuuffffq",
    "qffffdfffffq",
    "qffffffffffq",
    "qqqqqqqqqqqq"
  ],
  warps: [
    { x: 5, y: 7, label: "Return To Dunwall", target: { mapId: "dunwall_map", x: 3, y: 5, direction: "down" } }
  ],
  signs: [
    {
      x: 3,
      y: 7,
      text: [
        "Mail slot: M.",
        "No first name. Nothing else."
      ]
    }
  ],
  npcs: [
    {
      id: "m_healer",
      name: "M",
      sprite: "beauty",
      x: 6,
      y: 3,
      text: mDialogue
    }
  ]
};

const saltreachResortLobbyMap = {
  id: "saltreach_resort_lobby",
  name: "Meridian Lobby",
  environmentId: "saltreach_resort",
  tileset: "reds_house",
  width: 12,
  height: 10,
  defaultZone: "Meridian Lobby",
  arrivalText: "Glass lamps, damp stone, and polished wood make the lobby feel like the town is pretending harder here.",
  tiles: [
    "qqqqqqqqqqqq",
    "qffffffffffq",
    "qffuuccuuffq",
    "qffffccffffq",
    "qffffffffffq",
    "qffcffcffcfq",
    "qffffffffffq",
    "qffffuuffffq",
    "qffffdfffffq",
    "qqqqqqqqqqqq"
  ],
  warps: [
    { x: 5, y: 8, label: "Return To Saltreach", target: { mapId: "saltreach_map", x: 7, y: 6, direction: "down" } }
  ],
  signs: [
    {
      x: 5,
      y: 2,
      speaker: "Concierge Board",
      label: "Read Board",
      text: ({ completedChapters }) => completedChapters.includes("johnson")
        ? [
            "MERIDIAN CONCIERGE",
            "Guest wings close at dusk. Spring terrace access remains open.",
            "Manifest annex east of lobby now open by Port Authority order."
          ]
        : [
            "MERIDIAN CONCIERGE",
            "Guest wings close at dusk. Spring terrace access remains open.",
            "Freight questions belong in the annex east of the lobby, not at the front desk."
          ]
    },
    { x: 8, y: 7, text: ["Sunspring Registry", "Keep to the marked decks once you leave the lobby."] }
  ],
  npcs: [
    {
      id: "meridian_concierge",
      name: "Concierge",
      sprite: "clerk",
      x: 5,
      y: 3,
      shopId: "meridian_registry_desk",
      text: ({ completedChapters }) => completedChapters.includes("johnson")
        ? [
            "Concierge: Welcome to Meridian Lobby. The promenade is north, the springs are south, and the manifest annex is no longer pretending not to exist.",
            "Concierge: I preferred the version of town where the paperwork stayed off the guest route.",
            "Concierge: Since the route is openly ugly now, we may as well keep the supply desk honest too."
          ]
        : [
            "Concierge: Welcome to Meridian Lobby. The promenade is north, the springs are south, and the lower quay is absolutely not part of the brochure.",
            "Concierge: If you want freight answers, the annex east of the lobby keeps the ugly copies.",
            "Concierge: If you want route stock, I can handle that without involving guest services."
          ]
    },
    {
      id: "meridian_guest",
      name: "Guest",
      sprite: "beauty",
      x: 8,
      y: 6,
      direction: "left",
      text: [
        "Guest: I booked the springs. I did not book the security patrols or the freight horns.",
        "Guest: Nice towels though."
      ]
    },
    {
      id: "meridian_host",
      name: "Host",
      sprite: "girl",
      x: 3,
      y: 6,
      direction: "right",
      text: [
        "Host: The resort works when the routes stay obvious. Lobby to promenade, promenade to baths, baths to the strand.",
        "Host: Somebody finally made the layout match the signage."
      ]
    }
  ]
};

const saltreachRegistryAnnexMap = {
  id: "saltreach_registry_annex",
  name: "Manifest Annex",
  environmentId: "saltreach_registry",
  tileset: "reds_house",
  width: 12,
  height: 10,
  defaultZone: "Manifest Annex",
  arrivalText: "Sealed drawers, damp ledgers, and brine-stiff paper make the annex feel like Saltreach only tells the truth after hours.",
  tiles: [
    "qqqqqqqqqqqq",
    "qffffffffffq",
    "qffuuccuuffq",
    "qffffccffffq",
    "qffcffcffcfq",
    "qffffffffffq",
    "qffuuffuuffq",
    "qffffffffffq",
    "qffffdfffffq",
    "qqqqqqqqqqqq"
  ],
  warps: [
    { x: 5, y: 8, label: "Return To Saltreach", target: { mapId: "saltreach_map", x: 10, y: 6, direction: "down" } }
  ],
  signs: [
    {
      x: 4,
      y: 2,
      speaker: "Corrections Board",
      label: "Read Board",
      text: ({ completedChapters }) => completedChapters.includes("giovanni")
        ? [
            "SECONDARY MANIFESTS",
            "Director Vale exit protocol removed. Eastbound Caldren corrections remain active.",
            "Forward every surviving copy to Ironholt before someone asks for them back."
          ]
        : completedChapters.includes("johnson")
          ? [
              "SECONDARY MANIFESTS",
              "Johnson lifted the seal on drawer two.",
              "Compare every public cargo line against the annex copy before you believe the port again."
            ]
          : [
              "SECONDARY MANIFESTS",
              "Public manifests front desk. Corrected freight copies drawer two.",
              "If a crate changes weight between rooms, file it here first and ask questions later."
            ]
    },
    {
      x: 8,
      y: 6,
      speaker: "Drawer Label",
      label: "Inspect Drawer",
      text: [
        "DRAWER TWO",
        "The labels read furnace parts, survey glass, and maintenance valves.",
        "The handwriting underneath says the same shipments needed escorts."
      ]
    }
  ],
  pickups: [
    {
      id: "saltreach-secondary-manifest",
      x: 8,
      y: 7,
      label: "Data Slate",
      summary: "Recovered a secondary manifest copy from the annex drawer.",
      reward: {
        dataSlate: {
          id: "saltreach-secondary-manifest",
          title: "Manifest Correction 14B",
          text: "Annex copy, eastbound freight 14B: public line item remains 'furnace regulators.' Internal correction adds sealed escort, one living passenger, and immediate transfer on Ironholt receipt under route code 7R-MORROW. Origin line scrubbed before guest-facing filing."
        }
      }
    }
  ],
  npcs: [
    {
      id: "saltreach_annex_clerk",
      name: "Annex Clerk",
      sprite: "clerk",
      x: 4,
      y: 3,
      text: ({ completedChapters }) => completedChapters.includes("giovanni")
        ? [
            "Annex Clerk: Vale left the keys, Johnson left the drawer open, and now everyone wants to act surprised by the same papers they filed.",
            "Annex Clerk: If you are carrying copies east, make three."
          ]
        : completedChapters.includes("johnson")
          ? [
              "Annex Clerk: Johnson was right. The public manifests were never the real story.",
              "Annex Clerk: The second drawer is where Saltreach stops sounding like a resort and starts sounding like a route crime."
            ]
          : [
              "Annex Clerk: We keep one set of manifests for guests and one for the people who have to unload the truth.",
              "Annex Clerk: Johnson works outside because he got tired of pretending the front drawer mattered."
            ]
    },
    {
      id: "saltreach_manifest_auditor",
      name: "Auditor",
      sprite: "cooltrainer_m",
      x: 7,
      y: 3,
      direction: "left",
      text: [
        "Auditor: Every Caldren crate carries two weights and three stories.",
        "Auditor: The heaviest part is always the line nobody is allowed to read aloud."
      ]
    },
    {
      id: "saltreach_drawer_runner",
      name: "Drawer Runner",
      sprite: "girl",
      x: 6,
      y: 6,
      direction: "left",
      text: [
        "Runner: I move copies from this room to the boardwalk because papers survive longer when nobody thinks they're important.",
        "Runner: That only works until someone starts paying attention."
      ]
    }
  ]
};


export const trail_6 = {
  id: "trail_6",
  name: "Trail 6 - Ember Ferry Reach",
  environmentId: "embermoor",
  tileset: "overworld",
  width: 8,
  height: 8,
  defaultZone: "Ember Ferry Reach",
  arrivalText: "Entering the Ember Ferry Reach",
  zones: [
    {
      id: "north_board",
      name: "North Boardwalk",
      environmentId: "embermoor",
      x: 1,
      y: 0,
      width: 6,
      height: 2,
      arrival: "The Dunwall lane drops onto a marked boardwalk with no fake fork at the top."
    },
    {
      id: "ferry_lane",
      name: "Ferry Lane",
      environmentId: "embermoor",
      x: 2,
      y: 2,
      width: 4,
      height: 3,
      arrival: "Straight planks hold the middle while marsh growth presses in from both sides."
    },
    {
      id: "south_slip",
      name: "South Slip",
      environmentId: "embermoor",
      x: 2,
      y: 5,
      width: 6,
      height: 3,
      arrival: "The ferry reach opens directly into Embermoor's north slip."
    }
  ],
  tiles: [
    "gggppggg",
    "gssppssg",
    "gssppssg",
    "gfppppfg",
    "gfppppfg",
    "gssppssg",
    "wssppssw",
    "wwggpppp"
  ],
  wildEncounters: [
    { types: ["g", "s"], chance: 0.11, pool: [
      { id: "poliwag", minLevel: 30, maxLevel: 32, weight: 26 },
      { id: "krabby", minLevel: 31, maxLevel: 33, weight: 24 },
      { id: "staryu", minLevel: 31, maxLevel: 34, weight: 24 },
      { id: "charmeleon", minLevel: 32, maxLevel: 34, weight: 14 },
      { id: "tangela", minLevel: 30, maxLevel: 33, weight: 12 }
    ]}
  ],
  warps: [],
  signs: [{ x: 3, y: 1, text: ["EMBER FERRY REACH", "North: Dunwall", "South: Embermoor"] }],
  npcs: [
    {
      id: "trail_6_iona",
      name: "Iona",
      sprite: "cooltrainer_f",
      x: 5,
      y: 4,
      direction: "left",
      trainerId: "trail_6_iona",
      before: [
        "Iona: Ferry lanes only stay safe when someone insists on structure.",
        "Iona: Battle me here and prove the dock route is worth keeping open."
      ],
      after: [
        "Iona: Good line. The ferry slip south is open and it stays obvious from here."
      ]
    },
    {
      id: "trail_6_ferryman",
      name: "Ferryman",
      sprite: "clerk",
      x: 2,
      y: 1,
      direction: "down",
      text: [
        "Ferryman: Wilds stay in the marsh tiles. The boardwalk strips are your clean approach."
      ]
    }
  ]
};

export const trail_7 = {
  id: "trail_7",
  name: "Trail 7 - Resort Service Strand",
  environmentId: "service_strand",
  tileset: "overworld",
  width: 10,
  height: 6,
  defaultZone: "Resort Service Strand",
  arrivalText: "Salt-stained service boards, shuttered resort sheds, and the low wash of the tide turn this route into a back-of-house coastal lane.",
  tiles: [
    "bbpppphhbb",
    "byppppzhhb",
    "ppggppggpp",
    "ppgssgpppp",
    "sssgggppss",
    "wwsssswwww"
  ],
  wildEncounters: [
    { types: ["g", "s"], chance: 0.11, pool: [
      { id: "staryu", minLevel: 35, maxLevel: 37, weight: 24 },
      { id: "poliwag", minLevel: 34, maxLevel: 36, weight: 18 },
      { id: "tangela", minLevel: 35, maxLevel: 37, weight: 22 },
      { id: "krabby", minLevel: 34, maxLevel: 36, weight: 24 },
      { id: "arcanine", minLevel: 37, maxLevel: 39, weight: 12 }
    ]}
  ],
  warps: [],
  signs: [{ x: 4, y: 1, text: ["SERVICE STRAND", "North: Meridian service ramp", "West: Embermoor ferry lane"] }],
  npcs: [
    {
      id: "trail_7_dax",
      name: "Dax",
      sprite: "cooltrainer_m",
      x: 6,
      y: 3,
      direction: "left",
      trainerId: "trail_7_dax",
      before: [
        "Dax: This used to be a tangle of fake resort exits. Now it is one pier lane and me.",
        "Dax: Beat me and the north route stays clean."
      ],
      after: [
        "Dax: Fair enough. The pier run is straight north now. Hard to miss on purpose."
      ]
    },
    {
      id: "trail_7_guest",
      name: "Guest",
      sprite: "beauty",
      x: 2,
      y: 1,
      direction: "right",
      text: [
        "Guest: Even the resort staff admit the route is easier to read now. One lane, one pier, one way out."
      ]
    }
  ]
};

export const trail_8 = {
  id: "trail_8",
  name: "Trail 8 - Ironholt Service Road",
  environmentId: "ironholt",
  tileset: "overworld",
  width: 8,
  height: 10,
  defaultZone: "Ironholt Service Road",
  arrivalText: "Entering the Ironholt Service Road",
  tiles: [
    "tttppttt",
    "ttgppgtt",
    "tggppggt",
    "tbbppbbt",
    "tggppggt",
    "tggppggt",
    "tbbppbbt",
    "tggppggt",
    "ttgppgtt",
    "tttppttt"
  ],
  wildEncounters: [
    { types: ["g"], chance: 0.1, pool: [
      { id: "grimer", minLevel: 42, maxLevel: 44, weight: 28 },
      { id: "koffing", minLevel: 42, maxLevel: 44, weight: 26 },
      { id: "weezing", minLevel: 44, maxLevel: 46, weight: 20 },
      { id: "muk", minLevel: 45, maxLevel: 47, weight: 14 },
      { id: "geodude", minLevel: 41, maxLevel: 44, weight: 12 }
    ]}
  ],
  warps: [],
  signs: [{ x: 3, y: 2, text: ["IRONHOLT SERVICE ROAD", "North: Ironholt", "South: Meridian promenade"] }],
  npcs: [
    {
      id: "trail_8_holt",
      name: "Foreman Holt",
      sprite: "cooltrainer_m",
      x: 5,
      y: 4,
      direction: "left",
      trainerId: "trail_8_holt",
      before: [
        "Holt: Factory roads work when they are legible, disciplined, and a little unforgiving.",
        "Holt: Show me your route control."
      ],
      after: [
        "Holt: Fine. Keep the center strip north and you hit Ironholt clean."
      ]
    },
    {
      id: "trail_8_worker",
      name: "Worker",
      sprite: "balding_guy",
      x: 1,
      y: 4,
      direction: "right",
      text: [
        "Worker: The fumes stay in the side grass. The center road is clear if you do not wander."
      ]
    }
  ]
};

export const trail_9 = {
  id: "trail_9",
  name: "Trail 9 - Cresthaven Ascent",
  environmentId: "cresthaven",
  tileset: "overworld",
  width: 8,
  height: 12,
  defaultZone: "Cresthaven Ascent",
  arrivalText: "Entering the Cresthaven Ascent",
  tiles: [
    "mmmpppmm",
    "mppppppm",
    "mppggppm",
    "ppggggpp",
    "mppgggpp",
    "mmppggpp",
    "mmppggpp",
    "mggppggp",
    "gggppggg",
    "ggppppgg",
    "gppggppg",
    "ppggggpp"
  ],
  wildEncounters: [
    { types: ["g"], chance: 0.1, pool: [
      { id: "zubat", minLevel: 48, maxLevel: 50, weight: 18 },
      { id: "geodude", minLevel: 47, maxLevel: 49, weight: 16 },
      { id: "aerodactyl", minLevel: 50, maxLevel: 52, weight: 24 },
      { id: "dragonair", minLevel: 51, maxLevel: 53, weight: 18 },
      { id: "rhydon", minLevel: 49, maxLevel: 52, weight: 24 }
    ]}
  ],
  warps: [],
  signs: [{ x: 5, y: 2, text: ["CRESTHAVEN ASCENT", "North: Cresthaven", "East: Ironholt"] }],
  npcs: [
    {
      id: "trail_9_sorin",
      name: "Sorin",
      sprite: "cooltrainer_m",
      x: 4,
      y: 5,
      direction: "down",
      trainerId: "trail_9_sorin",
      before: [
        "Sorin: Summit roads should narrow the focus, not confuse the player.",
        "Sorin: Beat me and you get the last clean ascent."
      ],
      after: [
        "Sorin: You earned the climb. Cresthaven is due north and the path does not split again."
      ]
    },
    {
      id: "trail_9_challenger",
      name: "Challenger",
      sprite: "beauty",
      x: 2,
      y: 9,
      direction: "right",
      text: [
        "Challenger: The wilds keep to the snow grass. The stone lane up the middle is your route."
      ]
    }
  ]
};

export const trail_10 = {
  id: "trail_10",
  name: "Trail 10 - Containment Transit",
  environmentId: "ironholt",
  tileset: "overworld",
  width: 10,
  height: 6,
  defaultZone: "Containment Transit",
  arrivalText: "Entering Containment Transit",
  tiles: [
    "bbggppggbb",
    "bggcppcggb",
    "pppppppppp",
    "ppggvvggpp",
    "bggcppcggb",
    "bbggppggbb"
  ],
  wildEncounters: [
    { types: ["g"], chance: 0.09, pool: [
      { id: "muk", minLevel: 52, maxLevel: 55, weight: 24 },
      { id: "gengar", minLevel: 53, maxLevel: 55, weight: 18 },
      { id: "alakazam", minLevel: 54, maxLevel: 56, weight: 18 },
      { id: "dragonair", minLevel: 54, maxLevel: 56, weight: 20 },
      { id: "rhydon", minLevel: 54, maxLevel: 56, weight: 20 }
    ]}
  ],
  warps: [],
  signs: [{ x: 4, y: 1, text: ["CONTAINMENT TRANSIT", "West: Millhaven", "East: Ironholt works"] }],
  npcs: [
    {
      id: "trail_10_vesk",
      name: "Researcher Vesk",
      sprite: "cooltrainer_f",
      x: 7,
      y: 1,
      direction: "left",
      trainerId: "trail_10_vesk",
      before: [
        "Vesk: Containment roads should be strict, not messy.",
        "Vesk: If you cannot clear me, you should not be heading deeper."
      ],
      after: [
        "Vesk: You are through. Follow the east lane and the checkpoint stays readable."
      ]
    },
    {
      id: "trail_10_guard",
      name: "Guard",
      sprite: "balding_guy",
      x: 2,
      y: 4,
      direction: "right",
      text: [
        "Guard: The hazard tiles stay off the center route now. Step into the grass only if you want wild pressure."
      ]
    }
  ]
};

export const trail_11 = {
  id: "trail_11",
  name: "Trail 11 - Breakside Thicket",
  environmentId: "aldenmere",
  tileset: "overworld",
  width: 6,
  height: 8,
  defaultZone: "Breakside Thicket",
  arrivalText: "Entering the Breakside Thicket",
  tiles: [
    "ggppgg",
    "ggppgg",
    "gppppg",
    "gppggg",
    "gppggg",
    "ggppgg",
    "ggppgg",
    "tttppg"
  ],
  wildEncounters: [
    { types: ["g"], chance: 0.1, pool: [
      { id: "gloom", minLevel: 56, maxLevel: 58, weight: 24 },
      { id: "gengar", minLevel: 57, maxLevel: 59, weight: 20 },
      { id: "dragonair", minLevel: 56, maxLevel: 58, weight: 18 },
      { id: "muk", minLevel: 56, maxLevel: 58, weight: 18 },
      { id: "tangela", minLevel: 55, maxLevel: 57, weight: 20 }
    ]}
  ],
  warps: [],
  signs: [{ x: 2, y: 1, text: ["BREAKSIDE THICKET", "North: Millhaven", "South: Burnline crossing"] }],
  npcs: [
    {
      id: "trail_11_morrow",
      name: "Morrow",
      sprite: "cooltrainer_m",
      x: 4,
      y: 4,
      direction: "left",
      trainerId: "trail_11_morrow",
      before: [
        "Morrow: Optional routes still need structure. Especially the ones that lead toward the fracture line.",
        "Morrow: Beat me and the south trail stays honest."
      ],
      after: [
        "Morrow: Good. The thicket only goes one way from here. Keep south."
      ]
    },
    {
      id: "trail_11_witness",
      name: "Witness",
      sprite: "beauty",
      x: 1,
      y: 6,
      direction: "right",
      text: [
        "Witness: They cut the false spurs. The route now carries you straight toward the burn if you want it."
      ]
    }
  ]
};

export const trail_12 = {
  id: "trail_12",
  name: "Trail 12 - Burnline Crossing",
  environmentId: "embermoor",
  tileset: "overworld",
  width: 12,
  height: 6,
  defaultZone: "Burnline Crossing",
  arrivalText: "Entering the Burnline Crossing",
  tiles: [
    "tgggppgggttt",
    "ggggppggggtt",
    "gggppppggggt",
    "ggppsspppppp",
    "gppssssggggg",
    "gppggggggggg"
  ],
  wildEncounters: [
    { types: ["g", "s"], chance: 0.1, pool: [
      { id: "arcanine", minLevel: 59, maxLevel: 61, weight: 24 },
      { id: "gyarados", minLevel: 58, maxLevel: 60, weight: 22 },
      { id: "aerodactyl", minLevel: 59, maxLevel: 61, weight: 18 },
      { id: "dragonair", minLevel: 58, maxLevel: 60, weight: 18 },
      { id: "charmeleon", minLevel: 57, maxLevel: 59, weight: 18 }
    ]}
  ],
  warps: [],
  signs: [{ x: 5, y: 1, text: ["BURNLINE CROSSING", "North: Breakside thicket", "East: Embermoor"] }],
  npcs: [
    {
      id: "trail_12_tala",
      name: "Tala",
      sprite: "cooltrainer_f",
      x: 7,
      y: 2,
      direction: "left",
      trainerId: "trail_12_tala",
      before: [
        "Tala: Last optional route. Last chance to make the path feel deliberate instead of messy.",
        "Tala: Beat me and the burnline stays open all the way to Embermoor."
      ],
      after: [
        "Tala: That is the pace. Keep east and the crossing carries you straight into Embermoor."
      ]
    },
    {
      id: "trail_12_scout",
      name: "Scout",
      sprite: "clerk",
      x: 3,
      y: 4,
      direction: "up",
      text: [
        "Scout: The sand pockets pull in wilds. The broad center strip is the route."
      ]
    }
  ]
};

export const grotto_v1 = {
  id: "grotto_v1",
  name: "Verdant Sanctum",
  environmentId: "aldenmere", // Re-using standard for now, will override in renderer
  tileset: "overworld",
  width: 8,
  height: 8,
  defaultZone: "Hidden Grotto",
  arrivalText: "Entering the Sanctum",
  tiles: [
    "wwwwwwww",
    "wppppppw",
    "wppppppw",
    "wppppppw",
    "wppppppw",
    "wppppppw",
    "wpSppppw", // S for Shrine
    "wwwwwwww" // Or maybe m for mountains
  ],
  wildEncounters: [],
  warps: [], // Warp back will be dynamic or hardcoded to Trail 1
  signs: [],
  pickups: [
    { x: 4, y: 2, item: 'dataSlate', id: 'GROTTO_LORE_01', text: "The first Sovereign was not a human, but a resonant frequency." }
  ],
  npcs: []
};

export const overworldMaps = {
  saffron_home: homeMap,
  celadon_apartment: celadonApartmentMap,
  vayne_watch_office: vayneWatchOfficeMap,
  saltreach_resort_lobby: saltreachResortLobbyMap,
  saltreach_registry_annex: saltreachRegistryAnnexMap,
  saltreach_boardwalk: saltreachBoardwalkMap,
  ironholt_gate_office: ironholtGateOfficeMap,
  ironholt_records_office: ironholtRecordsOfficeMap,
  ironholt_canteen: ironholtCanteenMap,
  ironholt_quarters: ironholtQuartersMap,
  ironholt_foundry: ironholtFoundryMap,
  cresthaven_summit: cresthavenSummitMap,
  fracture_row: fractureRowMap,
  aldenmere_map, ironholt_map, saltreach_map, saltreach_west_map,
  vayne_cross_map, dunwall_map, graymere_map, cresthaven_map, dunwall_cliffs_map, embermoor_map,
  trail_1, trail_2, trail_3, trail_4, trail_5, trail_6, trail_7, trail_8, trail_9, trail_10, trail_11, trail_12,
  grotto_v1
};

export function getOverworldMap(mapId) {
  return overworldMaps[mapId];
}

export function getNextChapterId(completedChapters) {
  return chapterOrder.find((chapterId) => !completedChapters.includes(chapterId)) ?? null;
}

export function isChapterUnlocked(chapterId, completedChapters) {
  const nextChapter = getNextChapterId(completedChapters);
  return completedChapters.includes(chapterId) || nextChapter === chapterId;
}

export function getObjectiveText(completedChapters) {
  const nextChapter = getNextChapterId(completedChapters);
  if (!nextChapter) {
    return "The whole route is cleared. Go home if you want the fracture to answer.";
  }

  switch (nextChapter) {
    case "pamela":
      return "Head north through Aldenmere and challenge Pamela in Vayne Cross.";
    case "johnson":
      return "Saltreach is active. Johnson is waiting by the port.";
    case "pike":
      return "Trail west to the Dunwall Cliffs and clear Pike's attrition wall.";
    case "koga":
      return "The lockdown reroutes you through Graymere. Find Marrow.";
    case "erick":
      return "Dunwall has the next open badge and the next clean data drop.";
    case "blue":
      return "Cross to Embermoor. Kova wants the conversation finished properly.";
    case "giovanni":
      return "Saltreach is open. Director Vale has the keycard and the last clear line into Caldren.";
    case "rain":
      return "Go back to Ironholt and take the foundry floor. Rain is waiting inside Caldren.";
    case "lance":
      return "Cresthaven is open. Take the summit lift and clear Harlan.";
    case "voidrex":
      return "Return to Millhaven Break. The fracture gate is finally open.";
    default:
      return "Keep moving through Aldenmere.";
  }
}

export function getZoneName(map, x, y) {
  if (!map?.zones?.length) {
    return map?.defaultZone ?? map?.name ?? "";
  }

  const zone = map.zones.find((entry) => (
    x >= entry.x &&
    y >= entry.y &&
    x < entry.x + entry.width &&
    y < entry.y + entry.height
  ));
  return zone?.name ?? map.defaultZone ?? map.name;
}

export function getZoneForTile(map, x, y) {
  if (!map?.zones?.length) {
    return null;
  }

  return map.zones.find((entry) => (
    x >= entry.x &&
    y >= entry.y &&
    x < entry.x + entry.width &&
    y < entry.y + entry.height
  )) ?? null;
}

export function getLocationFlavor(map, x, y) {
  const zone = getZoneForTile(map, x, y);
  return zone?.arrival ?? map?.arrivalText ?? map?.defaultZone ?? map?.name ?? "";
}

const chapterFieldBriefings = Object.freeze({
  pamela: {
    title: "First Open Trial",
    summary: "Rain is finally out in the field and the city is testing whether one clean bond can hold under live conditions.",
    pressure: "The opening route should teach roads, safe lanes, and wild pressure before the larger conspiracy starts talking back.",
    nextStep: "Follow the marked northern line through Trail 1 and meet Pamela in Vayne Cross."
  },
  johnson: {
    title: "Port Pressure",
    summary: "Saltreach turns the story from local badge route into freight records, port lies, and Caldren cargo that does not add up.",
    pressure: "This is where the campaign should start feeling bigger than a trial circuit.",
    nextStep: "Push into Saltreach, read the signs, and chase Johnson through the port-facing districts."
  },
  pike: {
    title: "Cliff Attrition",
    summary: "The route west stops being civic and starts feeling defensive, like the region is holding its breath against erosion and pressure.",
    pressure: "Pike's section should narrow the route and make every side path feel intentional.",
    nextStep: "Take the western line and clear Pike's wall at the Dunwall Cliffs."
  },
  koga: {
    title: "Dossier Route",
    summary: "Graymere and Ironholt are where rumor becomes paperwork and the missing witness stops being abstract.",
    pressure: "The player should feel the Syndicate's cover story cracking in public spaces before the deeper facilities open.",
    nextStep: "Use the rerouted districts, read the records, and find Marrow."
  },
  erick: {
    title: "Ledger Exposure",
    summary: "Dunwall is where the clean city facade finally gives way to transactional rot and personal complicity.",
    pressure: "The next badge should feel like a data handoff, not just another duel.",
    nextStep: "Push into Dunwall, shake loose Erick's files, and keep the route moving."
  },
  blue: {
    title: "Island Interrogation",
    summary: "Embermoor is smaller, stranger, and more intimate than the mainland districts. It should feel like a controlled conversation with pressure under it.",
    pressure: "By here the campaign is no longer hiding what the route is really about.",
    nextStep: "Cross into Embermoor and finish the conversation with Kova properly."
  },
  giovanni: {
    title: "Last Clean Line",
    summary: "Saltreach reopens as the gateway to Caldren, and Director Vale is the last person still pretending the machine can stay orderly.",
    pressure: "The player should feel like every route since Johnson was quietly feeding into this confrontation.",
    nextStep: "Return to Saltreach, corner Director Vale, and take the line into Caldren."
  },
  rain: {
    title: "Foundry Truth",
    summary: "Ironholt stops being a locked town and becomes the threshold where Rain, Caldren, and Bryant's trail finally overlap.",
    pressure: "At this point the world should feel loaded with consequence even before the battle begins.",
    nextStep: "Go back to Ironholt and take the foundry floor. Rain is waiting inside."
  },
  lance: {
    title: "Summit Proof",
    summary: "Cresthaven is the last test of whether Rain can carry the whole story without flinching from it.",
    pressure: "The route should feel focused and almost ceremonial here.",
    nextStep: "Ride the summit lift, face Harlan, and clear the last human gate before the Break."
  },
  voidrex: {
    title: "Return To The Break",
    summary: "Everything routes back to Millhaven because the fracture was always the center of the story, not the backdrop.",
    pressure: "By now the player should know exactly why going home is the most dangerous move left.",
    nextStep: "Return to Millhaven Break and answer the fracture gate directly."
  }
});

const mapFieldBriefings = Object.freeze({
  saffron_home: {
    title: "Rain's Room",
    summary: "This is the last controlled room before the city starts asking Rain to move.",
    pressure: "M's briefing matters because the field stops being patient as soon as the door opens."
  },
  aldenmere_map: {
    title: "Millhaven Streets",
    summary: "Millhaven should feel like a hometown under pressure, not an empty buffer before the first route.",
    pressure: "Every lane here should point north toward the first sanctioned trial."
  },
  trail_1: {
    title: "Vayne Switchback",
    summary: "This is the first real route: a safe center strip, side growth for wild pressure, and enough signage to teach how the world reads.",
    pressure: "The player should learn movement and threat placement here instead of wandering until the story accidentally happens."
  },
  vayne_cross_map: {
    title: "Pamela's Crossing",
    summary: "Vayne Cross is the first place where the route feels supervised, civic, and ready for Rain.",
    pressure: "Pamela should read like the first real checkpoint in a larger regional story."
  },
  vayne_watch_office: {
    title: "Floodline Office",
    summary: "The watch office is where the first anomaly stops being rumor and starts becoming copied evidence.",
    pressure: "If the player is going to care about the wider story, the first paperwork has to feel worth reading."
  },
  trail_2: {
    title: "Coast Road",
    summary: "The coast road is where Aldenmere stops looking inland and starts pointing toward freight, resort money, and syndicate traffic.",
    pressure: "This route should teach that safe travel and wild pressure can occupy the same road without becoming chaos."
  },
  saltreach_map: {
    title: "Saltreach Pressure",
    summary: "Saltreach should feel layered: resort facade up front, industrial reality beneath it, Caldren influence behind both.",
    pressure: "This is the town where the campaign starts sounding like a cover-up."
  },
  saltreach_boardwalk: {
    title: "Lower Quay",
    summary: "The boardwalk is where Saltreach quietly admits the freight system matters more than the brochure.",
    pressure: "It should feel like an optional detour that still deepens the main story."
  },
  saltreach_registry_annex: {
    title: "Secondary Manifests",
    summary: "The annex is where Saltreach stops sounding like a resort and starts sounding like a criminal logistics network.",
    pressure: "This room should make the cargo lie tangible before the player ever reaches Ironholt."
  },
  ironholt_map: {
    title: "Ironholt Lockdown",
    summary: "Ironholt should play like a functioning lockdown town with civic lanes, worker life, and a foundry everyone is trying not to talk about directly.",
    pressure: "Bryant's trail is in the paperwork, the rumors, and the furnace glow long before the battle starts."
  },
  ironholt_gate_office: {
    title: "Containment Desk",
    summary: "The gate office frames Ironholt as a place still pretending its fear can be filed, stamped, and routed.",
    pressure: "This is where public procedure and private panic live in the same drawer."
  },
  ironholt_records_office: {
    title: "Paper Trail",
    summary: "The records room is where the town starts confessing through corrections, transfer seals, and bad archival habits.",
    pressure: "If the player wants Bryant to feel real, the paperwork has to feel damning."
  },
  ironholt_canteen: {
    title: "Shift Noise",
    summary: "The canteen is the social core of Ironholt, where labor, rumor, and route direction finally sound human again.",
    pressure: "This room should make the town feel inhabited instead of merely authored."
  },
  ironholt_quarters: {
    title: "Lower Row",
    summary: "The worker quarters prove people still live under the foundry schedule instead of only suffering beside it.",
    pressure: "Without spaces like this, Ironholt risks reading like a level instead of a town."
  },
  ironholt_foundry: {
    title: "Foundry Floor",
    summary: "Once Rain opens the furnace line, the route should feel like it has crossed from civic tension into industrial truth.",
    pressure: "This is no longer a sightseeing district. It is a confrontation space."
  },
  fracture_row: {
    title: "Break Threshold",
    summary: "Millhaven Break is where all the district logic fails and the world starts answering with its real shape.",
    pressure: "The city should feel recognizable enough here that the fracture actually hurts."
  },
  cresthaven_map: {
    title: "Summit Approach",
    summary: "Cresthaven should feel stripped down, deliberate, and final.",
    pressure: "By this point the route is no longer hiding what it has been preparing Rain for."
  }
});

const zoneFieldBriefings = Object.freeze({
  "ironholt_map:containment_gate": {
    title: "Containment Gate",
    summary: "The west approach frames Ironholt as a town that only feels open because its controls are painted to look civic.",
    pressure: "Gate speech, public advisories, and visible checkpoint glass should all reinforce that you are entering under terms."
  },
  "ironholt_map:ledger_row": {
    title: "Ledger Row",
    summary: "This is where Ironholt admits what the foundry costs: clerks, correction ledgers, and civic lies written in polite language.",
    pressure: "Bryant's trail should feel reachable here even before the dossier becomes explicit."
  },
  "ironholt_map:foundry_approach": {
    title: "Foundry Approach",
    summary: "The east lane should feel hotter, harsher, and less public than the rest of town.",
    pressure: "Even before entering Caldren, the player should know this is the wrong kind of light."
  },
  "ironholt_map:lower_row": {
    title: "Lower Row",
    summary: "The south end keeps Ironholt from becoming pure industry by showing where the workers actually recover, eat, and worry.",
    pressure: "This district should make the stakes feel domestic instead of abstract."
  },
  "vayne_cross_map:watchline_overlook": {
    title: "Floodline Watch",
    summary: "Pamela's side of the city reads the route from above so the player understands this first badge is also a civic responsibility.",
    pressure: "Vayne Cross should feel supervised, not empty."
  },
  "vayne_cross_map:watch_office": {
    title: "Watch Office Steps",
    summary: "The north office should feel like the first administrative seam in the story, where reports begin before they are cleaned up elsewhere.",
    pressure: "The player should understand that Pamela is guarding records as much as a route."
  },
  "vayne_cross_map:south_gate": {
    title: "First Crossing",
    summary: "This is where the switchback turns into a real intersection and the campaign starts feeling staged on purpose.",
    pressure: "The player should sense that the route is opening, not just continuing."
  }
});

function mergeFieldBriefing(base, override) {
  if (!override) {
    return base;
  }
  return {
    title: override.title ?? base.title,
    summary: override.summary ?? base.summary,
    pressure: override.pressure ?? base.pressure,
    nextStep: override.nextStep ?? base.nextStep
  };
}

export function getFieldBriefing({ completedChapters = [], onboarding = null, map = null, x = 0, y = 0 } = {}) {
  if (!onboarding?.starterChoice) {
    return {
      title: "M's Briefing",
      summary: "Rain is still being oriented to the fracture, the Sovereign Chain, and why Aldenmere stopped behaving like a normal region.",
      pressure: "The field should not open until the player understands what kind of story they are stepping into.",
      nextStep: "Listen to M, choose a first Vestigen, and begin the harbor drill."
    };
  }

  if (!onboarding?.tutorialCleared) {
    return {
      title: "Harbor Drill",
      summary: "M is forcing a live drill so one bonded Vestigen, chain pressure, and command flow make sense before the city turns real.",
      pressure: "This is the last controlled lesson before Aldenmere starts expecting movement.",
      nextStep: "Finish the drill clean, then leave Millhaven and head north."
    };
  }

  const nextChapter = getNextChapterId(completedChapters);
  const zone = getZoneForTile(map, x, y);
  const zoneKey = zone ? `${map?.id}:${zone.id}` : `${map?.id}:default`;
  const base = mergeFieldBriefing({
    title: map?.name ?? "Aldenmere",
    summary: getLocationFlavor(map, x, y) || "Keep moving through the district and read the route as you go.",
    pressure: nextChapter ? getObjectiveText(completedChapters) : "The route is open. Survey the city and keep looking for what the fracture changed.",
    nextStep: getObjectiveText(completedChapters)
  }, chapterFieldBriefings[nextChapter]);
  const withMap = mergeFieldBriefing(base, mapFieldBriefings[map?.id]);
  return mergeFieldBriefing(withMap, zoneFieldBriefings[zoneKey]);
}

export function getEnvironmentProfile(map, x = 0, y = 0) {
  const zone = getZoneForTile(map, x, y);
  const environmentId = zone?.environmentId ?? map?.environmentId ?? "aldenmere";
  return environmentProfiles[environmentId] ?? environmentProfiles.aldenmere;
}

export function getEnvironmentProfiles() {
  return environmentProfiles;
}

export function findChapterAnchor(chapterId) {
  for (const [mapId, map] of Object.entries(overworldMaps)) {
    const npc = map.npcs?.find((entry) => entry.chapterId === chapterId);
    if (npc) {
      return {
        mapId,
        x: npc.x,
        y: npc.y,
        name: npc.name,
        chapterId
      };
    }
  }
  return null;
}

// ----------------------------------------------------
// MAP NETWORK & TRAIL SEPARATION
// ----------------------------------------------------

// 1. Millhaven  --(North)--> Trail 1 --(North)--> Vayne Cross (Badge 1)
aldenmere_map.warps.push( { x: 10, y: 0, label: "To Trail 1", target: { mapId: "trail_1", x: 4, y: 17, direction: "up" } } );
aldenmere_map.warps.push( { x: 11, y: 0, label: "To Trail 1", target: { mapId: "trail_1", x: 5, y: 17, direction: "up" } } );
trail_1.warps.push( 
  { x: 4, y: 17, label: "South to Millhaven", target: { mapId: "aldenmere_map", x: 10, y: 1, direction: "down" } },
  { x: 5, y: 17, label: "South to Millhaven", target: { mapId: "aldenmere_map", x: 11, y: 1, direction: "down" } },
  { x: 4, y: 0, label: "North to Vayne Cross", target: { mapId: "vayne_cross_map", x: 6, y: 7, direction: "up" } },
  { x: 5, y: 0, label: "North to Vayne Cross", target: { mapId: "vayne_cross_map", x: 7, y: 7, direction: "up" } }
);
vayne_cross_map.warps.push( 
  { x: 6, y: 7, label: "South to Trail 1", target: { mapId: "trail_1", x: 4, y: 1, direction: "down" } },
  { x: 7, y: 7, label: "South to Trail 1", target: { mapId: "trail_1", x: 5, y: 1, direction: "down" } } 
);

// 2. Vayne Cross --(East)--> Trail 2 --(South)--> Saltreach (Badge 2)
vayne_cross_map.warps.push( { x: 10, y: 4, label: "East to Trail 2", target: { mapId: "trail_2", x: 0, y: 1, direction: "right" } } );

trail_1.warps.push( { x: 9, y: 13, label: "Enter Hidden Grotto", target: { mapId: "grotto_v1", x: 4, y: 7, direction: "up" }, requiresSwitch: "verdant_vines_cleared" } );
grotto_v1.warps.push( { x: 4, y: 7, label: "Exit Grotto", target: { mapId: "trail_1", x: 9, y: 14, direction: "down" } } );
trail_2.warps.push(
  { x: 0, y: 1, label: "West to Vayne Cross", target: { mapId: "vayne_cross_map", x: 9, y: 4, direction: "left" } },
  { x: 6, y: 13, label: "South to Saltreach", target: { mapId: "saltreach_map", x: 7, y: 1, direction: "down" } },
  { x: 7, y: 13, label: "South to Saltreach", target: { mapId: "saltreach_map", x: 8, y: 1, direction: "down" } }
);
saltreach_map.warps.push( 
  { x: 7, y: 0, label: "North to Trail 2", target: { mapId: "trail_2", x: 6, y: 12, direction: "up" } },
  { x: 8, y: 0, label: "North to Trail 2", target: { mapId: "trail_2", x: 7, y: 12, direction: "up" } } 
);

// 3. Saltreach --(West)--> Trail 3 --(West)--> Dunwall Cliffs (Badge 3)
saltreach_map.warps.push( 
  { x: 0, y: 8, label: "West to Trail 3", target: { mapId: "trail_3", x: 13, y: 12, direction: "left" } },
  { x: 0, y: 9, label: "West to Trail 3", target: { mapId: "trail_3", x: 13, y: 12, direction: "left" } }
);
trail_3.warps.push(
  { x: 13, y: 12, label: "East to Saltreach", target: { mapId: "saltreach_map", x: 1, y: 8, direction: "right" } },
  { x: 0, y: 3, label: "West to Dunwall Cliffs", target: { mapId: "dunwall_cliffs_map", x: 8, y: 6, direction: "left" } }
);
dunwall_cliffs_map.warps.push( { x: 8, y: 6, label: "East to Trail 3", target: { mapId: "trail_3", x: 1, y: 3, direction: "right" } } );

// 4. Dunwall Cliffs --(North)--> Trail 4 --(North)--> Graymere (Badge 4)
dunwall_cliffs_map.warps.push( { x: 6, y: 0, label: "North to Trail 4", target: { mapId: "trail_4", x: 6, y: 7, direction: "up" } } );
trail_4.warps.push(
  { x: 6, y: 7, label: "South to Dunwall Cliffs", target: { mapId: "dunwall_cliffs_map", x: 6, y: 1, direction: "down" } },
  { x: 6, y: 0, label: "North to Graymere", target: { mapId: "graymere_map", x: 5, y: 8, direction: "up" } },
  { x: 7, y: 0, label: "North to Graymere", target: { mapId: "graymere_map", x: 6, y: 8, direction: "up" } }
);
graymere_map.warps.push( 
  { x: 5, y: 8, label: "South to Trail 4", target: { mapId: "trail_4", x: 6, y: 1, direction: "down" } },
  { x: 6, y: 8, label: "South to Trail 4", target: { mapId: "trail_4", x: 7, y: 1, direction: "down" } }
);

// 5. Graymere --(West)--> Trail 5 --(West)--> Dunwall (Badge 5)
graymere_map.warps.push( { x: 0, y: 4, label: "West to Trail 5", target: { mapId: "trail_5", x: 11, y: 3, direction: "left" } } );
trail_5.warps.push(
  { x: 11, y: 3, label: "East to Graymere", target: { mapId: "graymere_map", x: 1, y: 4, direction: "right" } },
  { x: 0, y: 3, label: "West to Dunwall", target: { mapId: "dunwall_map", x: 10, y: 4, direction: "left" } },
  { x: 0, y: 4, label: "West to Dunwall", target: { mapId: "dunwall_map", x: 10, y: 4, direction: "left" } }
);
dunwall_map.warps.push( { x: 10, y: 4, label: "East to Trail 5", target: { mapId: "trail_5", x: 1, y: 3, direction: "right" } } );

// 6. Dunwall --(South)--> Trail 6 --(South)--> Embermoor (Badge 6)
dunwall_map.warps.push( { x: 6, y: 8, label: "South to Trail 6", target: { mapId: "trail_6", x: 3, y: 0, direction: "down" } } );
trail_6.warps.push(
  { x: 3, y: 0, label: "North to Dunwall", target: { mapId: "dunwall_map", x: 6, y: 7, direction: "up" } },
  { x: 4, y: 7, label: "South to Embermoor", target: { mapId: "embermoor_map", x: 6, y: 0, direction: "down" } },
  { x: 5, y: 7, label: "South to Embermoor", target: { mapId: "embermoor_map", x: 7, y: 0, direction: "down" } }
);
embermoor_map.warps.push( 
  { x: 6, y: 0, label: "North to Trail 6", target: { mapId: "trail_6", x: 4, y: 6, direction: "up" } },
  { x: 7, y: 0, label: "North to Trail 6", target: { mapId: "trail_6", x: 5, y: 6, direction: "up" } }
);

// 7. Embermoor --(East)--> Trail 7 --(North)--> Saltreach (Badge 7 repeat)
// Provide an eastern ferry dock on Embermoor
embermoor_map.warps.push( { x: 7, y: 4, label: "East to Trail 7", target: { mapId: "trail_7", x: 0, y: 3, direction: "right" } } );
trail_7.warps.push(
  { x: 0, y: 3, label: "West to Embermoor", target: { mapId: "embermoor_map", x: 6, y: 4, direction: "left" } },
  { x: 4, y: 0, label: "North to Saltreach Side", target: { mapId: "saltreach_map", x: 11, y: 14, direction: "up" } },
  { x: 5, y: 0, label: "North to Saltreach Side", target: { mapId: "saltreach_map", x: 12, y: 14, direction: "up" } }
);
saltreach_map.warps.push(
  { x: 11, y: 15, label: "South to Trail 7", target: { mapId: "trail_7", x: 4, y: 1, direction: "down" } },
  { x: 12, y: 15, label: "South to Trail 7", target: { mapId: "trail_7", x: 5, y: 1, direction: "down" } }
);

// 8. Saltreach --(North)--> Trail 8 --(North)--> Ironholt (Badge 8)
// Saltreach keeps a second marked north lane for Ironholt.
saltreach_map.warps.push(
  { x: 13, y: 0, label: "North to Trail 8", target: { mapId: "trail_8", x: 3, y: 9, direction: "up" } },
  { x: 14, y: 0, label: "North to Trail 8", target: { mapId: "trail_8", x: 4, y: 9, direction: "up" } }
);
trail_8.warps.push(
  { x: 3, y: 9, label: "South to Saltreach", target: { mapId: "saltreach_map", x: 13, y: 1, direction: "down" } },
  { x: 4, y: 9, label: "South to Saltreach", target: { mapId: "saltreach_map", x: 14, y: 1, direction: "down" } },
  { x: 3, y: 0, label: "North to Ironholt", target: { mapId: "ironholt_map", x: 10, y: 17, direction: "up" } },
  { x: 4, y: 0, label: "North to Ironholt", target: { mapId: "ironholt_map", x: 11, y: 17, direction: "up" } }
);
ironholt_map.warps.push( 
  { x: 10, y: 17, label: "South to Trail 8", target: { mapId: "trail_8", x: 3, y: 1, direction: "down" } },
  { x: 11, y: 17, label: "South to Trail 8", target: { mapId: "trail_8", x: 4, y: 1, direction: "down" } } 
);

// 9. Ironholt --(West)--> Trail 9 --(North)--> Cresthaven (Badge 9)
ironholt_map.warps.push( 
  { x: 0, y: 9, label: "West to Trail 9", target: { mapId: "trail_9", x: 7, y: 3, direction: "left" } }
);
trail_9.warps.push(
  { x: 7, y: 3, label: "East to Ironholt", target: { mapId: "ironholt_map", x: 1, y: 9, direction: "right" } },
  { x: 5, y: 0, label: "North to Cresthaven", target: { mapId: "cresthaven_map", x: 5, y: 6, direction: "up" } }
);
cresthaven_map.warps.push( 
  { x: 5, y: 6, label: "South to Trail 9", target: { mapId: "trail_9", x: 5, y: 1, direction: "down" } },
  { x: 6, y: 6, label: "South to Trail 9", target: { mapId: "trail_9", x: 6, y: 1, direction: "down" } } 
);

// 10. Millhaven --(East)--> Trail 10 --(East)--> Caldren
aldenmere_map.warps.push(
  { x: 21, y: 8, label: "East to Trail 10", target: { mapId: "trail_10", x: 0, y: 2, direction: "right" } },
  { x: 21, y: 9, label: "East to Trail 10", target: { mapId: "trail_10", x: 0, y: 3, direction: "right" } }
);
trail_10.warps.push(
  { x: 0, y: 2, label: "West to Millhaven", target: { mapId: "aldenmere_map", x: 20, y: 8, direction: "left" } },
  { x: 0, y: 3, label: "West to Millhaven", target: { mapId: "aldenmere_map", x: 20, y: 9, direction: "left" } },
  { x: 9, y: 2, label: "East to Caldren", target: { mapId: "ironholt_map", x: 0, y: 4, direction: "right" } }
);
ironholt_map.warps.push( { x: 0, y: 4, label: "West to Trail 10", target: { mapId: "trail_10", x: 8, y: 2, direction: "left" } } );

// 11. Millhaven --(South)--> Trail 11 --(South)--> Cindergrasp
aldenmere_map.warps.push(
  { x: 10, y: 15, label: "South to Trail 11", target: { mapId: "trail_11", x: 2, y: 0, direction: "down" } },
  { x: 11, y: 15, label: "South to Trail 11", target: { mapId: "trail_11", x: 3, y: 0, direction: "down" } }
);
trail_11.warps.push(
  { x: 2, y: 0, label: "North to Millhaven", target: { mapId: "aldenmere_map", x: 10, y: 14, direction: "up" } },
  { x: 3, y: 0, label: "North to Millhaven", target: { mapId: "aldenmere_map", x: 11, y: 14, direction: "up" } },
  { x: 3, y: 7, label: "South to Trail 12", target: { mapId: "trail_12", x: 5, y: 0, direction: "down" } }
);

// 12. Trail 12 (Secret loop: Cindergrasp to Embermoor)
// cindergrasp_map not implemented yet... Connects trail 11 to 12
trail_12.warps.push(
  { x: 5, y: 0, label: "North to Trail 11", target: { mapId: "trail_11", x: 3, y: 6, direction: "up" } },
  { x: 11, y: 3, label: "East to Embermoor", target: { mapId: "embermoor_map", x: 0, y: 2, direction: "right" } }
);
embermoor_map.warps.push({ x: 0, y: 2, label: "West to Trail 12", target: { mapId: "trail_12", x: 10, y: 3, direction: "left" } });


export const TRAIL_NPCS = {
  "trail_1": [
    {
      "id": "farmer_aldric",
      "type": "citizen",
      "beaten": true,
      "name": "FARMER",
      "label": "Local Farmer",
      "dlgIdx": 0,
      "dialogue": [
        "The new toll booth went up overnight. Didn't ask anyone. Just appeared.",
        "They say it's for 'infrastructure maintenance.' My crops don't see any maintenance.",
        "The floodline's been rising. Pamela files reports. Nobody reads them."
      ]
    },
    {
      "id": "child_vayne",
      "type": "citizen",
      "beaten": true,
      "name": "CHILD",
      "label": "Local Kid",
      "dlgIdx": 0,
      "dialogue": [
        "The lights in the north marsh blink sometimes. Blue-white. Real fast.",
        "Dad says it's equipment. But the equipment guys left three months ago.",
        "I named the lights. The big one is Gerald."
      ]
    },
    {
      "id": "warden_ret_1",
      "type": "citizen",
      "beaten": true,
      "name": "RETIRED WARDEN",
      "label": "Former Regional Warden",
      "dlgIdx": 0,
      "dialogue": [
        "Pamela's a good girl. Thorough. It won't matter.",
        "The Syndicate doesn't need her to be wrong. They just need her to be quiet.",
        "Nobody retires from this work. They just stop being listened to."
      ]
    }
  ],
  "trail_2": [
    {
      "id": "dock_hand_pel",
      "type": "citizen",
      "beaten": true,
      "name": "DOCK HAND",
      "label": "Port Worker",
      "dlgIdx": 0,
      "dialogue": [
        "I don't ask what's in the crates anymore. Easier that way.",
        "The manifests stopped matching the cargo about a year back. Johnson signs off anyway.",
        "You want to know what's in crate seven-seven? No. You don't."
      ]
    },
    {
      "id": "fisher_coast",
      "type": "citizen",
      "beaten": true,
      "name": "FISHER",
      "label": "Saltreach Fisher",
      "dlgIdx": 0,
      "dialogue": [
        "The tidal readings have been off for two seasons. Not weather — something under.",
        "I pulled up a net last week that had melted on one side. Clean melt. No burn.",
        "Johnson's people told me to log it as 'equipment degradation.' I logged it that way."
      ]
    },
    {
      "id": "syndicate_clerk_s2",
      "type": "citizen",
      "beaten": true,
      "name": "SYNDICATE CLERK",
      "label": "Logistics Administrator",
      "dlgIdx": 0,
      "dialogue": [
        "Cargo routing through Saltreach is strictly regulated. For safety.",
        "The destination codes in the manifest aren't for you to interpret.",
        "Have a productive journey. The road is maintained by Caldren for your benefit."
      ]
    }
  ],
  "trail_3": [
    {
      "id": "pilgrim_pike_road",
      "type": "citizen",
      "beaten": true,
      "name": "PILGRIM",
      "label": "Traveler",
      "dlgIdx": 0,
      "dialogue": [
        "Pike's been holding this road for twenty years. Knows every crack in it.",
        "He talks about the old Wardens like they're still filing reports somewhere.",
        "Maybe they are. Maybe that's the problem."
      ]
    },
    {
      "id": "cliff_guard_ret",
      "type": "citizen",
      "beaten": true,
      "name": "EX-GUARD",
      "label": "Former Warden Guard",
      "dlgIdx": 0,
      "dialogue": [
        "I served under the old Warden system for six years. Real oversight. Real accountability.",
        "Pike kept the model alive here longer than anywhere. That counts for something.",
        "Doesn't mean he's right. Just means he remembers what right used to look like."
      ]
    },
    {
      "id": "npc_lost_hiker",
      "type": "citizen",
      "beaten": true,
      "name": "HIKER",
      "label": "Lost Tourist",
      "dlgIdx": 0,
      "dialogue": [
        "I came for the cliff views. The Syndicate brochure said 'unspoiled vistas.'",
        "The whole north face has drilling equipment on it now.",
        "The brochure is two years old."
      ]
    }
  ],
  "trail_4": [
    {
      "id": "foreman_graymere_gate",
      "type": "citizen",
      "beaten": true,
      "name": "FOREMAN",
      "label": "Graymere Site Foreman",
      "dlgIdx": 0,
      "dialogue": [
        "Graymere wasn't always a lockdown zone. People used to live past that gate.",
        "Marrow runs it clean. Clean meaning quiet. Clean meaning no questions.",
        "A man came through asking about the sub-basement records eight months ago. Haven't seen him since."
      ]
    },
    {
      "id": "surveyor_gray",
      "type": "citizen",
      "beaten": true,
      "name": "SURVEYOR",
      "label": "Independent Surveyor",
      "dlgIdx": 0,
      "dialogue": [
        "I was hired to map the eastern substrata. My contract was terminated before I filed the report.",
        "I kept a copy.",
        "I'm still deciding what to do with it."
      ]
    },
    {
      "id": "npc_worried_spouse",
      "type": "citizen",
      "beaten": true,
      "name": "RESIDENT",
      "label": "Graymere Resident",
      "dlgIdx": 0,
      "dialogue": [
        "My husband worked inside for three months. Now he won't talk about it.",
        "He sleeps fine. That's the part that scares me.",
        "Whatever they showed him — or told him — it worked."
      ]
    }
  ],
  "trail_5": [
    {
      "id": "exchange_runner",
      "type": "citizen",
      "beaten": true,
      "name": "RUNNER",
      "label": "Exchange Courier",
      "dlgIdx": 0,
      "dialogue": [
        "Erick's operation is clean because the mess is somewhere else.",
        "Follow the transfer records back three steps and you end up in Caldren. Every time.",
        "I deliver envelopes. I don't open them. That's the deal."
      ]
    },
    {
      "id": "dunwall_journalist",
      "type": "citizen",
      "beaten": true,
      "name": "JOURNALIST",
      "label": "Independent Reporter",
      "dlgIdx": 0,
      "dialogue": [
        "I've filed fourteen requests for the anomaly data under public access law.",
        "Eleven were denied. Two were 'lost in processing.'",
        "One came back. Fully redacted. All forty pages."
      ]
    },
    {
      "id": "syndicate_pr",
      "type": "citizen",
      "beaten": true,
      "name": "PR OFFICER",
      "label": "Syndicate Communications",
      "dlgIdx": 0,
      "dialogue": [
        "The Syndicate's investment in Aldenmere has generated thousands of jobs.",
        "Any irregularities you may have heard about are under active internal review.",
        "We take the safety of the region very seriously."
      ]
    }
  ],
  "trail_6": [
    {
      "id": "ferry_deckhand",
      "type": "citizen",
      "beaten": true,
      "name": "DECKHAND",
      "label": "Ferry Crew",
      "dlgIdx": 0,
      "dialogue": [
        "Embermoor used to be a fishing community. Now it's a 'resort and research installation.'",
        "Same island. Different people allowed on it.",
        "Kova redesigned the dock herself. I'll give her that — the woman has taste."
      ]
    },
    {
      "id": "tourist_ferry",
      "type": "citizen",
      "beaten": true,
      "name": "TOURIST",
      "label": "Embermoor Guest",
      "dlgIdx": 0,
      "dialogue": [
        "I paid twelve thousand for a week here. It's lovely.",
        "There's a wing of the resort that's always locked. Staff says it's 'in renovation.'",
        "Has been for two years, apparently. Longest renovation I've ever seen."
      ]
    },
    {
      "id": "npc_former_fisher_emb",
      "type": "citizen",
      "beaten": true,
      "name": "ISLANDER",
      "label": "Former Embermoor Resident",
      "dlgIdx": 0,
      "dialogue": [
        "They bought us out. Fair price, technically. Technically.",
        "The thing is, we didn't know what we were sitting on top of.",
        "I'm not sure they did either. At first."
      ]
    }
  ],
  "trail_7_8": [
    {
      "id": "syndicate_defector",
      "type": "citizen",
      "beaten": true,
      "name": "DEFECTOR",
      "label": "Former Syndicate Analyst",
      "dlgIdx": 0,
      "dialogue": [
        "Vale's been running exit protocols for six weeks. I've seen the memos.",
        "When a Director starts archiving his own clearance codes, you update your resume.",
        "I updated mine."
      ]
    },
    {
      "id": "npc_road_medic",
      "type": "citizen",
      "beaten": true,
      "name": "MEDIC",
      "label": "Field Medic",
      "dlgIdx": 0,
      "dialogue": [
        "The workers coming out of Caldren in the last six months — the ones who got out — they have similar symptoms.",
        "Not injury. Exposure. To something without a clean classification.",
        "I report it as fatigue and send them home. It's the most honest thing I can do."
      ]
    },
    {
      "id": "npc_old_warden_trail8",
      "type": "citizen",
      "beaten": true,
      "name": "OLD WARDEN",
      "label": "Retired Regional Warden",
      "dlgIdx": 0,
      "dialogue": [
        "The Syndicate didn't dismantle the Warden system. They just stopped funding it.",
        "Took about two years for the last of us to stop showing up.",
        "The anomaly records from those final two years are the ones nobody can find now."
      ]
    }
  ],
  "trail_9_10": [
    {
      "id": "caldren_escapee",
      "type": "citizen",
      "beaten": true,
      "name": "ESCAPEE",
      "label": "Caldren Worker",
      "dlgIdx": 0,
      "dialogue": [
        "Ironholt is where they send the ones who know too much to fire and too little to trust.",
        "The lab under the main floor — the one they don't list on the schematics.",
        "I didn't see what was inside. I just know the door was warm."
      ]
    },
    {
      "id": "npc_rain_proxy_witness",
      "type": "citizen",
      "beaten": true,
      "name": "RESEARCHER",
      "label": "Independent Researcher",
      "dlgIdx": 0,
      "dialogue": [
        "The data from the Break was supposed to be public. That was the original agreement.",
        "Someone in the Syndicate chain decided 'public' meant 'whoever we choose.'",
        "You know who Rain is? Find her. She has the original files."
      ]
    },
    {
      "id": "npc_ironholt_guard_off",
      "type": "citizen",
      "beaten": true,
      "name": "OFF-DUTY GUARD",
      "label": "Ironholt Gate Guard",
      "dlgIdx": 0,
      "dialogue": [
        "I've been on the gate for eight months. Something inside has been humming for six.",
        "Low frequency. Felt in the teeth, not heard.",
        "The foreman says it's the generators. Generators don't hum like that."
      ]
    }
  ]
};

export const GROTTO_DATA_SLATES = [
  {
    "id": "slate_fjb_001",
    "title": "FIELD MEMO 001 — Initial Observation Report",
    "author": "Franklin J. Bryant IV",
    "date": "Day 1, Site A",
    "text": [
      "The fissure in Grid-7 is approximately 1.4 meters at widest point. Non-geological in origin.",
      "No seismic event precedes it. The surrounding soil shows no compression pattern.",
      "It simply opened.",
      "I have designated this a Class-1 Anomaly pending further analysis.",
      "My colleague Reyes suggests we notify the Syndicate immediately.",
      "I have decided to complete my baseline readings first.",
      "I do not know why I feel this is important. I know only that it is."
    ]
  },
  {
    "id": "slate_fjb_002",
    "title": "FIELD MEMO 007 — Fauna Observation (Supplemental)",
    "author": "Franklin J. Bryant IV",
    "date": "Day 9, Site A",
    "text": [
      "The Vestigen in the surrounding area are behaving abnormally.",
      "The HOLLOW-types have not left the immediate vicinity of the fissure in four days.",
      "They are not feeding. They are not territorial. They are watching.",
      "I attempted to document a FRACTURE-type specimen near the lip of the fissure.",
      "My recording equipment developed a fault on playback.",
      "The audio is intact. The visual track shows 14 seconds of footage from an angle I was not standing at.",
      "I have reviewed this fourteen times.",
      "I cannot account for the angle."
    ]
  },
  {
    "id": "slate_fjb_003",
    "title": "FIELD MEMO 012 — Structural Notes",
    "author": "Franklin J. Bryant IV",
    "date": "Day 17, Site A / Site B (NEW)",
    "text": [
      "A second fissure has opened 800 meters northwest. Site B.",
      "The alignment between Site A and Site B is mathematically precise.",
      "A third site, if the pattern holds, would be located directly beneath the Caldren sub-basement.",
      "I reported this calculation to my supervisor.",
      "He thanked me for my diligence and told me the third site was 'already known and accounted for.'",
      "He said this without looking up from his desk.",
      "He said it the way you say something you have rehearsed."
    ]
  },
  {
    "id": "slate_fjb_004",
    "title": "FIELD MEMO 019 — Night Observation (Personal Log)",
    "author": "Franklin J. Bryant IV",
    "date": "Day 26, Site A",
    "text": [
      "I am writing this at 3:12 AM. I could not sleep.",
      "The fissure emits no light. I want to be precise about this.",
      "It does not emit light. And yet I can see it clearly from my tent.",
      "I have tested this. I covered the tent. It remained visible.",
      "I have tested this again with my eyes closed.",
      "Still visible.",
      "I think the fissure is not something you see with your eyes.",
      "I think you see it with the part of your brain that knows when something is looking back."
    ]
  },
  {
    "id": "slate_fjb_005",
    "title": "FIELD MEMO 031 — Final Authorized Report (Redacted Copy)",
    "author": "Franklin J. Bryant IV",
    "date": "Day 38, CALDREN FACILITY",
    "text": [
      "I have been relocated to the Caldren facility at the request of the Syndicate.",
      "My field notes from Sites A and B have been [REDACTED] for [REDACTED].",
      "I understand the operational necessity of this decision.",
      "The sub-basement is [REDACTED].",
      "What I observed on my first access to Level [REDACTED] is consistent with my Site A findings,",
      "and is [REDACTED] larger than any surface manifestation I previously documented.",
      "I am told the correct response is to [REDACTED].",
      "I am told a lot of things now.",
      "Reyes is not here. I have asked where she was transferred. No one answers directly.",
      "I am writing this note in the margin of a supply manifest.",
      "If you are reading this, you found it the way I hoped someone would.",
      "The third fissure is not contained.",
      "It was never being contained.",
      "They were measuring it."
    ]
  },
  {
    "id": "slate_fjb_006",
    "title": "FIELD MEMO [UNDATED] — Fragment",
    "author": "Franklin J. Bryant IV",
    "date": "[DATE CORRUPTED]",
    "text": [
      "I have stopped numbering the memos.",
      "The fissure does not have a bottom.",
      "I know this because I dropped a weighted line six days ago.",
      "The line came back.",
      "It was warm.",
      "It was warm and the weight at the end had been replaced with a different weight.",
      "Same mass. Same line.",
      "Different weight.",
      "I have not told anyone.",
      "I do not know what I would say."
    ]
  }
];
