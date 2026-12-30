/** A rules entry's rarity: `common` when it names none. */
export const rarityOf = (entry) => entry?.system.traits?.rarity || 'common'
