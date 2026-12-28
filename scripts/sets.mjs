/** Which sets this module has. What the rest of the code needs to know about them is in scripts/looks. */

export const MODULE_ID = "sogrom-dnd-dice-damage-types";

/** The sets, by the series they're from. Each is a folder under `assets/dice`. */
export const GROUPS = {
  Weapons: ["slashing", "piercing", "bludgeoning"],
  Elements: ["fire", "cold", "lightning", "thunder", "acid", "poison"],
  Magic: ["force", "necrotic", "radiant", "psychic"]
};
