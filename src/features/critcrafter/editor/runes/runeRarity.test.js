// The Rarity switch in the rune pickers (#36, #38): the slot picker and rune learning filter, switch and tag through the
// shared pieces only. No component mounting: the script and template are checked, as for the item picker.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parse } from '@vue/compiler-dom'

function sfc(path) {
  const source = readFileSync(new URL(path, import.meta.url), 'utf8')
  const nodes = []
  const walk = (n) => {
    if (n.type === 1) nodes.push(n)
    ;(n.children || []).forEach(walk)
  }
  walk(parse(source.match(/<template>[\s\S]*<\/template>/)[0]))
  return { script: source.match(/<script setup>([\s\S]*?)<\/script>/)[1], nodes }
}
const attr = (n, name) =>
  n.props.find(
    (p) =>
      (p.type === 6 && p.name === name) ||
      (p.type === 7 && p.name === 'bind' && p.arg?.content === name),
  )
const value = (n, name) => attr(n, name)?.value?.content ?? attr(n, name)?.exp?.content
const directive = (n, name) => n.props.find((p) => p.type === 7 && p.name === name)?.exp?.content
const switches = (file) =>
  file.nodes
    .filter((n) => n.tag === 'RaritySwitch')
    .map((n) => [directive(n, 'model'), !!attr(n, 'empty')])
const tags = (file) =>
  file.nodes.filter((n) => n.tag === 'RarityTag').map((n) => value(n, 'rarity'))

const PICKERS = {
  'the rune slot picker': sfc('./RuneSlotPicker.vue'),
  'rune learning': sfc('../plan/RuneLearn.vue'),
}

for (const [name, file] of Object.entries(PICKERS)) {
  test(`${name}: the switch is off on each open, and the list comes from the shared filter`, () => {
    assert.match(file.script, /const showRare = ref\(false\)/)
    assert.match(file.script, /rarityFilter\(/)
    assert.doesNotMatch(file.script, /isRare|uncommon|rarity\s*[!=]==/)
  })

  test(`${name}: the switch sits with the other filters, and again for when every match is hidden`, () => {
    assert.deepEqual(switches(file), [
      ['showRare', false],
      ['showRare', true],
    ])
  })
}

test('the slot picker keeps the rune on the item now and the selected one', () => {
  const { script } = PICKERS['the rune slot picker']
  assert.match(script, /keep: \(r\) => r\.value === staged\.value \|\| onItem\(r\)/)
  assert.match(script, /const onItem = \(r\) => r\.current \|\|/)
})

test('runes waiting in runestones are tagged and never filtered', () => {
  const { script, nodes } = PICKERS['the rune slot picker']
  assert.equal(tags(PICKERS['the rune slot picker']).length, 1)
  assert.ok(nodes.some((n) => n.tag === 'q-item' && directive(n, 'for')?.includes('in stones')))
  assert.doesNotMatch(script, /rarityFilter\(stones/)
})

test('a rune’s tags use the shared rarity tag, and rarity is never struck', () => {
  const file = sfc('./RuneTags.vue')
  assert.deepEqual(tags(file), ['r.rarity'])
  assert.ok(!file.nodes.some((n) => directive(n, 'if')?.includes('rarity')))
})

test('the list says nothing of its own when rarity hid every rune', () => {
  const empty = PICKERS['the rune slot picker'].nodes.find(
    (n) => n.tag === 'q-item' && value(n, 'role') === 'status',
  )
  assert.equal(directive(empty, 'if'), '!list.length && !stones.length && !filtered.message')
})

test('choosing from known runes hides nothing and has no switch', () => {
  const { script, nodes } = PICKERS['rune learning']
  assert.match(script, /on: showRare\.value \|\| w\.value\.known/)
  assert.match(
    script,
    /keep: \(c\) => chosen\.value\.has\(c\.id\) \|\| c\.status === 'taken-twice'/,
  )
  const filterRow = nodes.filter((n) => n.tag === 'RaritySwitch' && !attr(n, 'empty'))
  assert.equal(directive(filterRow[0], 'if'), '!w.known')
})

test('a learnable rune row carries the shared tag', () => {
  assert.deepEqual(tags(PICKERS['rune learning']), ['rarityOf(c.entry)'])
})
