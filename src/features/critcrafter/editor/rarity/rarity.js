// The Rarity switch (#36): each picker offers only common entries until its own switch reveals the rest. Every picker
// filters through this, after its other filters.
const ORDER = ['uncommon', 'rare', 'unique']

/** Uncommon, rare or unique. No rarity, `common` and `focus` are not. */
export const isRare = (rarity) => ORDER.includes(rarity)

const listed = (words) => (words.length > 1 ? `${words.slice(0, -1).join(', ')} and ${words.at(-1)}` : words.join(''))

/**
 * @param {object[]} matches what the picker's other filters let through, in the order to list it
 * @param {object} o
 * @param {(e) => string | undefined} o.rarityOf
 * @param {boolean} o.on the picker's switch
 * @param {(e) => boolean} [o.keep] an entry already picked or staged: listed whatever its rarity
 * @returns {{ on: boolean, rows: object[], hidden: number, words: string, message: string, counts: (e) => boolean }}
 *   `words` names the hidden rarities, `message` is what a list says when every match is hidden ('' otherwise),
 *   `counts` says whether any entry belongs in a tab or category count.
 */
export function rarityFilter(matches, { rarityOf, on, keep = () => false }) {
  const counts = (e) => on || !isRare(rarityOf(e)) || keep(e)
  const rows = matches.filter(counts)
  const hidden = matches.length - rows.length
  const out = new Set(matches.filter((e) => !counts(e)).map(rarityOf))
  const words = listed(ORDER.filter((r) => out.has(r)))
  const message = hidden && !rows.length ? `${hidden === 1 ? 'The only match is' : `All ${hidden.toLocaleString()} matches are`} ${words}.` : ''
  return { on, rows, hidden, words, message, counts }
}
