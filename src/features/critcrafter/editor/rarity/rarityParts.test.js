// The Rarity switch's two shared components (#36): the control with its empty state, and the tag.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const template = (name) =>
  readFileSync(new URL(`./${name}`, import.meta.url), 'utf8').match(
    /<template>[\s\S]*<\/template>/,
  )[0]

test('the tag is plain text: no badge, so no live region on every row', () => {
  const tag = template('RarityTag.vue')
  assert.doesNotMatch(tag, /q-badge|q-chip|role=|aria-hidden/)
  assert.match(tag, /\{\{\s*rarity\s*\}\}/)
})

test('the switch says what it shows, how much is hidden, and offers the hidden matches', () => {
  const control = template('RaritySwitch.vue')
  assert.match(control, /<q-toggle[^>]*label="Show uncommon &amp; rare"/)
  assert.match(control, /filtered\.hidden\.toLocaleString\(\) \}\} hidden/)
  assert.match(control, /filtered\.message/)
  assert.match(control, /label="Show them"/)
})
