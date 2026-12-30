// The plan step that learns or picks spells: which rows it lists, and why a listed one can't be chosen.
import test from 'node:test'
import assert from 'node:assert/strict'
import { choose } from '../../engine/testing.js'
import { character } from '../../engine/ladders/ladder.js'
import { learnRows, learnListing } from './spells.js'

const slot = 'mastery:class:wizard'

test('Spell Mastery: other spells of an already-picked rank are hidden unless ineligible ones are shown, with the reason (F-spells-01)', async () => {
  const s = await character({ class: 'Wizard', key: 'int' })
  s.apply({ type: 'setLevel', level: 20 })
  choose(s, { 'class-20': 'Spell Mastery' })
  const learn = (id, names) => s.apply({ type: 'choose', slot: id, value: names.map((n) => s.view.choice(id).options.find((o) => o.name === n)?.id || assert.fail(n)) })
  learn('spells:class:wizard:1', ['Alarm', 'Fear'])
  learn('spells:class:wizard:3', ['Haste'])
  const choice = s.view.choice(slot)
  const alarm = choice.options.find((o) => o.name === 'Alarm').id
  const listed = (chosen, filters) => learnRows(choice, new Set(chosen), filters).map((r) => [r.name, r.why])

  assert.deepEqual(listed([], {}), [['Alarm', ''], ['Fear', ''], ['Haste', '']])
  assert.deepEqual(listed([alarm], {}), [['Alarm', ''], ['Haste', '']])
  assert.deepEqual(listed([alarm], { showBad: true }), [['Alarm', ''], ['Fear', 'rank 1 already picked'], ['Haste', '']])
})

test('the learning step starts common: the switch reveals the rest, and chosen and known spells stay listed', async () => {
  const s = await character({ class: 'Wizard', key: 'int' })
  s.apply({ type: 'setLevel', level: 3 })
  const choice = s.view.choice('spells:class:wizard:3')
  const pull = choice.options.find((o) => o.name === 'Warping Pull')
  const found = (chosen, filters) => learnListing(choice, new Set(chosen), { q: 'warping pull', ...filters })

  assert.deepEqual([found([]).rows, found([]).hidden, found([]).message], [[], 1, 'The only match is uncommon.'])
  assert.deepEqual(found([], { showRare: true }).rows.map((r) => r.name), ['Warping Pull'])
  assert.deepEqual(found([pull.id]).rows.map((r) => r.name), ['Warping Pull'])
  const known = { ...choice, options: [{ ...pull, known: 1 }] }
  assert.deepEqual(learnListing(known, new Set(), {}).rows.map((r) => r.name), ['Warping Pull'])
})
