// The `move` usePickerKeys asks of a picker with a virtual list.
import { nextTick } from 'vue'

/**
 * Selects the row `d` rows from the selected one, stopping at the ends, and scrolls to it.
 * Leaving a row that was listed only because it was selected shifts the rest up, so the row is found again before scrolling.
 * @param {number} d rows to move by; ±Infinity for the ends
 * @param {object} o
 * @param {import('vue').Ref<object[]>} o.rows the rows listed
 * @param {import('vue').Ref} o.staged the selected row's id
 * @param {(row) => unknown} o.idOf
 * @param {import('vue').Ref} o.list the q-virtual-scroll
 */
export function moveSelection(d, { rows, staged, idOf, list }) {
  const at = () => rows.value.findIndex((r) => idOf(r) === staged.value)
  const row = rows.value[Math.max(0, Math.min(rows.value.length - 1, at() + d))]
  if (!row) return
  staged.value = idOf(row)
  nextTick(() => list.value?.scrollTo(at()))
}
