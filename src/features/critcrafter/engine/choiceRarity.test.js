// The choices an entry carries name each option's rarity, so their chips can wait for the Rarity switch (#36). Rarity is Foundry's.
import test from 'node:test'
import assert from 'node:assert/strict'
import { open, choose, ids, HUMAN_FIGHTER } from './testing.js'

/** The options of the choice `flag` carried by whatever is picked in `picks`, on a level 3 human fighter. */
const offered = async (flag, picks) => {
  const s = choose(await open(), { ...HUMAN_FIGHTER, ...picks })
  s.apply({ type: 'setLevel', level: 3 })
  const slot = [1, 2, 3].flatMap((n) => ids(s, n)).find((id) => id.endsWith(`#${flag}`))
  return Object.fromEntries(s.view.choice(slot).options.map((o) => [o.name, o.rarity]))
}

test('options that are entries carry their rarity', async () => {
  const of = await offered('ancestry', { 'general-3': 'feat:adopted-ancestry' })
  assert.deepEqual([of.Dwarf, of.Athamaru, of.Automaton], ['common', 'uncommon', 'rare'])
})

test('a base weapon type carries the rarity of the weapon it names', async () => {
  const of = await offered('weaponOne', { 'ancestry-1': 'feat:samsaran-weapon-memory' })
  assert.deepEqual([of.Adze, of['Breaching pike']], ['common', 'uncommon'])
})

test('a written list of weapons carries their rarity', async () => {
  assert.deepEqual(await offered('clanWeapon', { ancestry: 'Dwarf' }), {
    'Clan dagger': 'uncommon',
    'Clan pistol': 'uncommon',
  })
})

test('options that are no entry, such as skills, have no rarity', async () => {
  const of = await offered('assurance', { 'skill-2': 'Assurance' })
  assert.ok('Acrobatics' in of)
  assert.deepEqual(Object.values(of).filter(Boolean), [])
})
