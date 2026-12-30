// The language picker's Rarity switch (#36): it uses the shared filter, switch and tag. Read off the template and script.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const SRC = readFileSync(new URL('LangPicker.vue', import.meta.url), 'utf8')
const [script, template] = [
  /<script setup>[\s\S]*?<\/script>/,
  /<template>[\s\S]*<\/template>/,
].map((part) => SRC.match(part)[0])

test('the shared filter decides what is offered, with the switch off when the picker opens', () => {
  assert.match(script, /const on = ref\(false\)/)
  assert.match(script, /rarityFilter\(/)
  assert.doesNotMatch(script, /'(uncommon|rare|unique)'/, 'no rarity filtering of its own')
})

test('a language is never offered as custom because the switch hides it', () => {
  // "Exists" is asked of every offered, chosen and known name, not of the rows listed.
  assert.match(script, /const exists = info\.value\.options\.some\(/)
})

test('the switch sits above the list and offers the hidden matches when they are all there is', () => {
  assert.match(
    template,
    /<RaritySwitch v-model="on" :filtered="filtered" \/>[\s\S]*<RaritySwitch v-model="on" :filtered="filtered" empty \/>[\s\S]*<q-select/,
  )
  assert.match(template, /<template v-if="!filtered\.message" #no-option>/)
})

test('options and both kinds of chip carry the tag', () => {
  assert.match(template, /<RarityTag v-if="!opt\.custom" :rarity="opt\.rarity" \/>/)
  assert.equal(template.match(/<RarityTag :rarity="rarityOf\.get\(n\)" \/>/g)?.length, 2)
})
