// The Rarity switch in the spell picker and the spell learning step (#36, #40): what is listed and how many are held back.
import test, { before } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { loadBundleFromDisk } from '../rules/bundleFromDisk.js'
import { rules } from '../rules/rules.js'
import { pickerListing, spellInfo } from './spells.js'

before(async () => {
  rules.bundle.value = await loadBundleFromDisk()
})

const wizard = (more = {}) => ({
  key: 'class:wizard',
  type: 'prepared',
  engine: true,
  tradition: 'arcane',
  slots: { 1: 3, 2: 3, 3: 2 },
  adj: {},
  book: [],
  prep: {},
  cantrips: [],
  school: [],
  ...more,
})
const names = (l) => l.rows.map((r) => r.n)
const book = { key: 'class:wizard', list: 'book', rank: null }

test('the spell picker lists common spells until its switch is on, and says how many it holds back', () => {
  const off = pickerListing(wizard(), book, { q: 'warping pull' })
  assert.deepEqual(names(off), [])
  assert.equal(off.hidden, 1)
  assert.equal(off.message, 'The only match is uncommon.')
  assert.deepEqual(names(pickerListing(wizard(), book, { q: 'warping pull', showRare: true })), [
    'Warping Pull',
  ])
})

test('a focus spell is not a rarity', () => {
  assert.equal(spellInfo('Agile Feet').rarity, '')
  assert.equal(spellInfo('Warping Pull').rarity, 'uncommon')
  assert.equal(spellInfo('Alarm').rarity, 'common')
})

test('the staged spell and spells already known stay listed with the switch off', () => {
  const listed = (c, pick = book, more = {}) =>
    names(pickerListing(c, pick, { q: 'warping pull', ...more }))
  assert.deepEqual(listed(wizard(), book, { staged: 'Warping Pull' }), ['Warping Pull'])
  assert.deepEqual(listed(wizard({ book: ['Warping Pull'] })), ['Warping Pull'])
  const sorcerer = wizard({
    type: 'spontaneous',
    book: undefined,
    prep: undefined,
    rep: { 2: ['Warping Pull'] },
  })
  assert.deepEqual(listed(sorcerer, { key: 'x', list: 'rep', rank: null }), ['Warping Pull'])
  // An item's own spells, chosen in the Attach spells dialog.
  const draft = { tradition: 'arcane', slots: {}, adj: {}, spells: ['Warping Pull'] }
  assert.deepEqual(listed(draft, { list: 'item', rank: null }), ['Warping Pull'])
})

test('heightening and preparing again hide nothing by rarity', () => {
  const c = wizard({ book: ['Warping Pull'] })
  for (const [list, rank] of [
    ['heighten', 3],
    ['again', 2],
  ]) {
    const found = pickerListing(c, { key: c.key, list, rank }, {})
    assert.deepEqual([names(found), found.hidden], [['Warping Pull'], 0], list)
  }
})

// Picker wiring: both pickers filter, switch and tag through the shared pieces only.
const part = (file, tag) =>
  readFileSync(new URL(file, import.meta.url), 'utf8').match(
    new RegExp(`<${tag}[^>]*>([\\s\\S]*)</${tag.split(' ')[0]}>`),
  )[1]
const PICKERS = [
  ['SpellPicker.vue', 'pickerListing', ['r.rarity', 'cur.rarity']],
  ['../plan/SpellLearn.vue', 'learnListing', ['rarityOf(c.entry)']],
]

for (const [file, listing, tagged] of PICKERS) {
  test(`${file}: the switch is off each time it opens, with the shared filter, switch and tag`, () => {
    const script = part(file, 'script setup'),
      template = part(file, 'template')
    assert.match(script, /const showRare = ref\(false\)/)
    assert.match(script, new RegExp(`${listing}\\(`))
    assert.doesNotMatch(script, /isRare|uncommon|traits\.rarity\s*[!=]==/)
    const switches = [...template.matchAll(/<RaritySwitch [^>]*\/>/g)].map((m) => [
      /v-model="showRare"/.test(m[0]),
      / empty /.test(m[0]),
    ])
    assert.deepEqual(switches, [
      [true, false],
      [true, true],
    ])
    assert.deepEqual(
      [...template.matchAll(/<RarityTag :rarity="([^"]+)"/g)].map((m) => m[1]),
      tagged,
    )
  })
}

test('neither spell caption names the rarity in words', () => {
  assert.doesNotMatch(
    part('SpellPicker.vue', 'script setup').match(/const meta = .*/)[0],
    /rarity|r\.s\b/,
  )
  assert.doesNotMatch(
    part('../plan/SpellLearn.vue', 'script setup').match(
      /const caption = [\s\S]*?filter\(Boolean\)/,
    )[0],
    /rarity/,
  )
})
