// The Rarity switch's rules (#36): which entries a picker lists, how many it holds back and what it calls them.
import test from 'node:test'
import assert from 'node:assert/strict'
import { rarityFilter } from './rarity.js'

const entry = (name, rarity) => ({ name, rarity })
const SWORD = entry('Sword', 'common')
const PLAIN = entry('Rock') // no rarity at all
const HEX = entry('Hex', 'focus')
const WAND = entry('Wand', 'uncommon')
const ORB = entry('Orb', 'rare')
const CROWN = entry('Crown', 'unique')
const ALL = [CROWN, SWORD, ORB, PLAIN, WAND, HEX]

const filter = (matches, { on = false, keep } = {}) =>
  rarityFilter(matches, { rarityOf: (e) => e.rarity, on, keep })
const names = (r) => r.rows.map((e) => e.name)

test('off, only common, focus and unrated entries are listed, in their order, and the rest are counted', () => {
  const r = filter(ALL)
  assert.deepEqual(names(r), ['Sword', 'Rock', 'Hex'])
  assert.equal(r.hidden, 3)
})

test('on, everything is listed where it was and nothing is hidden', () => {
  const r = filter(ALL, { on: true })
  assert.deepEqual(names(r), ['Crown', 'Sword', 'Orb', 'Rock', 'Wand', 'Hex'])
  assert.deepEqual([r.hidden, r.words], [0, ''])
})

test('a kept entry stays listed with the switch off and is not counted as hidden', () => {
  const r = filter(ALL, { keep: (e) => e === ORB })
  assert.deepEqual(names(r), ['Sword', 'Orb', 'Rock', 'Hex'])
  assert.deepEqual([r.hidden, r.words], [2, 'uncommon and unique'])
})

test('the hidden rarities are named once each, commonest first', () => {
  assert.equal(filter([WAND]).words, 'uncommon')
  assert.equal(filter([ORB, ORB]).words, 'rare')
  assert.equal(filter([ORB, WAND]).words, 'uncommon and rare')
  assert.equal(filter([CROWN, ORB, WAND]).words, 'uncommon, rare and unique')
})

test('with every match hidden it says so, for one and for many', () => {
  assert.equal(filter([WAND]).message, 'The only match is uncommon.')
  assert.equal(filter([ORB, ORB, ORB]).message, 'All 3 matches are rare.')
  assert.equal(filter([ORB, WAND]).message, 'All 2 matches are uncommon and rare.')
  assert.equal(
    filter(Array(1200).fill(ORB)).message,
    `All ${(1200).toLocaleString()} matches are rare.`,
  )
})

test('there is no message while something is listed, or when nothing matched at all', () => {
  assert.equal(filter(ALL).message, '')
  assert.equal(filter([]).message, '')
  assert.equal(filter([WAND], { on: true }).message, '')
})

test('tab and category counts follow the switch and include kept entries', () => {
  const count = (o) => ALL.filter(filter([], o).counts).map((e) => e.name)
  assert.deepEqual(count(), ['Sword', 'Rock', 'Hex'])
  assert.deepEqual(
    count({ on: true }),
    ALL.map((e) => e.name),
  )
  assert.deepEqual(count({ keep: (e) => e === CROWN }), ['Crown', 'Sword', 'Rock', 'Hex'])
})
