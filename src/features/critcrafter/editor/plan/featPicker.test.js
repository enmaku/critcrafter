// The Rarity switch in the feat-style pickers (#36, #39): feats, ancestry, heritage, background, class and whatever else is
// chosen the same way. FeatPicker filters, switches and tags through the shared pieces only.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parse } from '@vue/compiler-dom'

const read = (name) => readFileSync(new URL(name, import.meta.url), 'utf8')
const SRC = read('FeatPicker.vue')
const SCRIPT = SRC.match(/<script setup>([\s\S]*?)<\/script>/)[1]
const ROOT = parse(SRC.replace(/<(script|style)[\s\S]*?<\/\1>/g, (x) => x.replace(/[^\n]/g, ' ')))
const all = (n) => (n.children || []).filter((c) => c.type === 1).flatMap((c) => [c, ...all(c)])
const everything = all(ROOT)
const prop = (n, name) => {
  const p = n.props.find((x) =>
    x.type === 6 ? x.name === name : x.name === 'bind' && x.arg?.content === name,
  )
  return p?.type === 6 ? p.value?.content : p?.exp?.content
}
const model = (n) => n.props.find((p) => p.type === 7 && p.name === 'model')?.exp?.content
const row = all(everything.find((n) => n.tag === 'q-virtual-scroll')).find(
  (n) => n.tag === 'q-item',
)

test('the switch is off each time the picker opens, and the list comes from the shared filter', () => {
  assert.match(SCRIPT, /const showRare = ref\(false\)/)
  assert.match(SCRIPT, /rarityFilter\(/)
  assert.doesNotMatch(SCRIPT, /isRare|uncommon|rarity\s*[!=]==/)
})

test('the pick on the character and the selected row are kept', () => {
  assert.match(
    SCRIPT,
    /keep: \(e\) => e\.name === staged\.value \|\| e\.name === initial \|\| e\.name === left\.value\?\.name \|\| e\.status === 'taken'/,
  )
})

test('both tab counts follow the switch', () => {
  assert.match(SCRIPT, /const inSlot = [^\n]*filtered\.value\.counts/)
  assert.match(SCRIPT, /const inAll = [^\n]*filtered\.value\.counts/)
  assert.match(SRC, /'All feats \(' \+ inAll\.toLocaleString\(\)/)
})

test('one switch sits with the other filters, for feats and other entries alike, and again in the list for when every match is hidden', () => {
  const switches = everything.filter((n) => n.tag === 'RaritySwitch')
  assert.deepEqual(
    switches.map((n) => [model(n), !!n.props.find((p) => p.name === 'empty')]),
    [
      ['showRare', false],
      ['showRare', true],
    ],
  )
  const bar = everything.find((n) => n.tag === 'div' && n.children.includes(switches[0]))
  assert.equal(prop(bar, 'if'), undefined)
  assert.ok(
    !bar.props.some((p) => p.type === 7 && p.name === 'if'),
    'the filter bar is there for every kind of entry',
  )
})

test('the rows and the detail pane carry the shared rarity tag', () => {
  assert.deepEqual(
    everything.filter((n) => n.tag === 'RarityTag').map((n) => prop(n, 'rarity')),
    ['item.rarity', 'cur.rarity'],
  )
  assert.ok(
    all(row).some((n) => n.tag === 'RarityTag'),
    'the tag is on the row',
  )
})

test('the choice shown without its picker tags the rarity too', () => {
  const view = read('../viewerLink/ViewDialogs.vue')
  assert.match(view, /cur\?\.rarity/)
  assert.match(view, /<RarityTag :rarity="info\.rarity" \/>/)
})
