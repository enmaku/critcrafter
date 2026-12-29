// PROTOTYPE (wayfinder #34, throwaway): three takes on the rarity switch, chosen with ?variant=A|B|C.
import { computed, ref } from 'vue'

export const VARIANTS = { A: 'Switch in the filter bar', B: 'Footer under the list', C: 'Common | All, with counts' }
const asked = new URLSearchParams(window.location.search).get('variant')
export const variant = ref(VARIANTS[asked] ? asked : 'A')
export function setVariant(v) {
  variant.value = v
  const url = new URL(window.location.href)
  url.searchParams.set('variant', v)
  window.history.replaceState(window.history.state, '', url)
}

export const rare = (r) => !!r && r !== 'common' && r !== 'focus'

/**
 * One picker's own switch, off each time it opens. `matches` is everything the other filters let through.
 * `keep` marks an entry that is already picked: it is listed even while the switch is off.
 */
export function useRarity(matches, rarityOf, keep = () => false) {
  const on = ref(false)
  const extra = computed(() => matches.value.filter((e) => rare(rarityOf(e))))
  const hidden = computed(() => extra.value.filter((e) => !keep(e)))
  const rows = computed(() => {
    const list = on.value ? matches.value : matches.value.filter((e) => !rare(rarityOf(e)) || keep(e))
    // B reveals them below the common ones.
    if (variant.value !== 'B' || !on.value) return list
    return [...list.filter((e) => !rare(rarityOf(e))), ...list.filter((e) => rare(rarityOf(e)))]
  })
  const words = computed(() => [...new Set(extra.value.map((e) => rarityOf(e)))].sort((a, b) => ['uncommon', 'rare', 'unique'].indexOf(a) - ['uncommon', 'rare', 'unique'].indexOf(b)).join(' and ') || 'uncommon and rare')
  /** For tab and category counts: whether an entry counts while the switch stands where it does. */
  const counts = (e) => on.value || !rare(rarityOf(e))
  return { on, rows, hidden, extra, words, counts, total: computed(() => matches.value.length) }
}
