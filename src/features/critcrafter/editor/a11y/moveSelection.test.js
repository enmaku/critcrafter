// Arrow keys on a virtual list whose rows can change as the selection leaves them.
import test from 'node:test'
import assert from 'node:assert/strict'
import { computed, nextTick, ref } from 'vue'
import { moveSelection } from './moveSelection.js'

function picker(selected, names = ['a', 'b', 'c']) {
  const staged = ref(selected)
  // 'kept' is listed only while it is selected.
  const rows = computed(() => [...(staged.value === 'kept' ? ['kept'] : []), ...names])
  const scrolled = []
  const move = (d) =>
    moveSelection(d, {
      rows,
      staged,
      idOf: (r) => r,
      list: ref({ scrollTo: (i) => scrolled.push(i) }),
    })
  return { staged, scrolled, move }
}

test('the selection moves by rows, stops at both ends, and is scrolled to where it is once the list has settled', async () => {
  const p = picker('a')
  p.move(1)
  await nextTick()
  p.move(Infinity)
  await nextTick()
  p.move(-Infinity)
  await nextTick()
  assert.deepEqual([p.staged.value, p.scrolled], ['a', [1, 2, 0]])
})

test('leaving a row listed only because it was selected finds the next row again', async () => {
  const p = picker('kept')
  p.move(1)
  await nextTick()
  assert.deepEqual([p.staged.value, p.scrolled], ['a', [0]])
})

test('an empty list moves nothing', async () => {
  const p = picker(null, [])
  p.move(1)
  await nextTick()
  assert.deepEqual([p.staged.value, p.scrolled], [null, []])
})
