extends Node

const TYPES = [
	"TIDE", "EMBER", "VERDANT", "STONE", "VOLT", "GALE", "VENOM", "IRON",
	"FRACTURE", "PSYCHE", "HOLLOW", "DEEP", "GLACIAL", "FERAL", "BONE", "CRAWL", "VOID"
]

const EFFECTIVENESS = {
	"TIDE": { "EMBER": 2.0, "STONE": 2.0, "VERDANT": 0.5, "VOLT": 0.5 },
	"EMBER": { "VERDANT": 2.0, "FRACTURE": 2.0, "TIDE": 0.5, "STONE": 0.5 },
	"VERDANT": { "TIDE": 2.0, "STONE": 2.0, "EMBER": 0.5, "VENOM": 0.5 },
	"STONE": { "VOLT": 2.0, "VENOM": 2.0, "TIDE": 0.5, "VERDANT": 0.5 },
	"VOLT": { "TIDE": 2.0, "GALE": 2.0, "STONE": 0.0, "VERDANT": 0.5 },
	"GALE": { "VERDANT": 2.0, "VENOM": 2.0, "STONE": 0.5, "VOLT": 0.5 },
	"VENOM": { "VERDANT": 2.0, "HOLLOW": 2.0, "STONE": 0.5, "IRON": 0.0 },
	"IRON": { "STONE": 2.0, "GALE": 2.0, "EMBER": 0.5, "VOLT": 0.5 },
	"FRACTURE": { "PSYCHE": 2.0, "HOLLOW": 2.0, "IRON": 0.5, "STONE": 0.5 },
	"PSYCHE": { "VENOM": 2.0, "IRON": 2.0, "HOLLOW": 0.5, "FRACTURE": 0.5 },
	"HOLLOW": { "PSYCHE": 2.0, "FRACTURE": 2.0, "IRON": 0.5, "VENOM": 0.5 },
	"DEEP": { "EMBER": 2.0, "STONE": 2.0, "TIDE": 0.5, "VERDANT": 0.5 },
	"GLACIAL": { "VERDANT": 2.0, "GALE": 2.0, "EMBER": 0.5, "IRON": 0.5 },
	"FERAL": { "PSYCHE": 2.0, "HOLLOW": 2.0, "IRON": 0.5, "STONE": 0.5 },
	"BONE": { "PSYCHE": 2.0, "HOLLOW": 2.0, "IRON": 0.5, "STONE": 0.5 },
	"CRAWL": { "VERDANT": 2.0, "PSYCHE": 2.0, "GALE": 0.5, "IRON": 0.5 },
	"VOID": { "FRACTURE": 0.0, "PSYCHE": 0.0, "HOLLOW": 0.0, "VOID": 2.0 }
}

func get_effectiveness(attack_type: String, defend_type: String) -> float:
	if not EFFECTIVENESS.has(attack_type):
		return 1.0
	if EFFECTIVENESS[attack_type].has(defend_type):
		return EFFECTIVENESS[attack_type][defend_type]
	return 1.0
