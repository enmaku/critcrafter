// #1020 (F-a11y-04): the Add-an-item picker's row badges are static, so Quasar's role="status" must not put a live
// region on every row: the badges are out of the accessibility tree, and a screen-reader-only span names the level.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { parse } from '@vue/compiler-dom'

const SRC = readFileSync(fileURLToPath(new URL('ItemPicker.vue', import.meta.url)), 'utf8')
  .replace(/<(script|style)[\s\S]*?<\/\1>/g, (x) => x.replace(/[^\n]/g, ' '))
const ROOT = parse(SRC)
const ELEMENT = 1, TEXT = 2, INTERPOLATION = 5
const attr = (n, name) => n.props.find((p) => (p.type === 6 ? p.name === name : p.name === 'bind' && p.arg?.content === name))
const value = (n, name) => { const a = attr(n, name); return a?.type === 6 ? a.value?.content : a?.type === 7 ? a.exp?.content : undefined }
const all = (n) => (n.children || []).filter((c) => c.type === ELEMENT).flatMap((c) => [c, ...all(c)])
const text = (n) => (n.children || []).map((c) => (c.type === TEXT ? c.content : c.type === INTERPOLATION ? `{{ ${c.content.content} }}` : c.type === ELEMENT ? text(c) : '')).join('')

const list = all(ROOT).find((n) => n.tag === 'q-virtual-scroll')
const row = list && all(list).find((n) => n.tag === 'q-item')

test('the picker rows keep their static badges out of the accessibility tree', () => {
  assert.ok(row, 'no q-item inside the picker list')
  const badges = all(row).filter((n) => n.tag === 'q-badge')
  assert.equal(badges.length, 2, 'the row has its status and level badges')
  for (const b of badges) assert.equal(value(b, 'aria-hidden'), 'true', `line ${b.loc.start.line}: q-badge is role="status" unless aria-hidden`)
})

test('a row names its level "Level N" for assistive tech and keeps the bare number as the visible badge', () => {
  const badges = all(row).filter((n) => n.tag === 'q-badge')
  assert.ok(badges.some((b) => value(b, 'label') === 'item.lvl'), 'the visible level badge still shows the number')
  const spoken = all(row).filter((n) => (value(n, 'class') || '').split(/\s+/).includes('ep-sr'))
  assert.ok(spoken.some((n) => text(n).trim() === 'Level {{ item.lvl }}'), `expected a screen-reader "Level {{ item.lvl }}", got ${JSON.stringify(spoken.map((n) => text(n)))}`)
})

// The Rarity switch (#36, #37): the picker filters, switches and tags through the shared pieces only.
const SCRIPT = readFileSync(fileURLToPath(new URL('ItemPicker.vue', import.meta.url)), 'utf8').match(/<script setup>([\s\S]*?)<\/script>/)[1]
const everything = all(ROOT)
const model = (n) => n.props.find((p) => p.type === 7 && p.name === 'model')?.exp?.content

test('the switch is off each time the picker opens, and the list comes from the shared filter', () => {
  assert.match(SCRIPT, /const showRare = ref\(false\)/)
  assert.match(SCRIPT, /rarityFilter\(/)
  assert.doesNotMatch(SCRIPT, /isRare|uncommon|rarity\s*[!=]==/)
})

test('the switch sits with the other filters, and again in the list for when every match is hidden', () => {
  const switches = everything.filter((n) => n.tag === 'RaritySwitch')
  assert.deepEqual(switches.map((n) => [model(n), !!n.props.find((p) => p.name === 'empty')]), [['showRare', false], ['showRare', true]])
})

test('the rows and the detail pane carry the shared rarity tag', () => {
  const tags = everything.filter((n) => n.tag === 'RarityTag').map((n) => value(n, 'rarity'))
  assert.deepEqual(tags, ['item.rarity', 'cur.rarity'])
  assert.ok(all(row).some((n) => n.tag === 'RarityTag'), 'the tag is on the row')
})
