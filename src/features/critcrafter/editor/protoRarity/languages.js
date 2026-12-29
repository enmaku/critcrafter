// PROTOTYPE (#34): Foundry's LANGUAGES_BY_RARITY.pf2e, from #33 (research/language-rarity). Everything not listed here is uncommon.
const COMMON = 'common taldane draconic dwarven elven fey gnomish goblin halfling jotun orcish sakvroth'.split(' ')
const RARE = 'azlanti dziriak jistkan minaten samsaran strix surki tanuki yaksha'.split(' ')
export const languageRarity = (name) => {
  const slug = String(name).toLowerCase().replace(/[^a-z]/g, '')
  return COMMON.includes(slug) ? 'common' : RARE.includes(slug) ? 'rare' : 'uncommon'
}
