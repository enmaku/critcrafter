// The Rarity switch (#36) on the choices shown as chips inside an entry: a spell, an ancestry, a weapon. No component
// mounting, so these read the template, as the item picker's test does.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parse } from '@vue/compiler-dom'

const FILE = readFileSync(new URL('./SubChoice.vue', import.meta.url), 'utf8')
const SCRIPT = FILE.match(/<script setup>([\s\S]*?)<\/script>/)[1]
const ROOT = parse(FILE.replace(/<(script|style)[\s\S]*?<\/\1>/g, (x) => x.replace(/[^\n]/g, ' ')))
const all = (n) => (n.children || []).filter((c) => c.type === 1).flatMap((c) => [c, ...all(c)])
const everything = all(ROOT)
const prop = (n, name) =>
  n.props.find((p) => (p.type === 6 ? p.name === name : p.arg?.content === name))
const model = (n) => n.props.find((p) => p.type === 7 && p.name === 'model')?.exp?.content

test('the switch is off each time the choice opens, and the chips come from the shared filter', () => {
  assert.match(SCRIPT, /const showRare = ref\(false\)/)
  assert.match(SCRIPT, /rarityFilter\(/)
  assert.doesNotMatch(SCRIPT, /isRare|uncommon|rarity\s*[!=]==/)
})

test('the answer on the character and the one selected are listed whatever their rarity', () => {
  assert.match(
    SCRIPT,
    /keep: \(o\) => o\.name === props\.modelValue \|\| o\.name === current\.value/,
  )
})

test('the switch sits above the chips, and again in their place for when every match is hidden', () => {
  const switches = everything.filter((n) => n.tag === 'RaritySwitch')
  assert.deepEqual(
    switches.map((n) => [model(n), !!prop(n, 'empty')]),
    [
      ['showRare', false],
      ['showRare', true],
    ],
  )
  // Only choices whose options carry a rarity have it: a skill carries none.
  for (const n of switches)
    assert.equal(n.props.find((p) => p.name === 'if')?.exp?.content, 'hasRarity')
})

test('each chip carries the shared rarity tag', () => {
  assert.deepEqual(
    everything.filter((n) => n.tag === 'RarityTag').map((n) => prop(n, 'rarity')?.exp.content),
    ['o.rarity'],
  )
})

test('a choice shown without its picker tags the answer', () => {
  const viewer = readFileSync(new URL('../viewerLink/ViewDialogs.vue', import.meta.url), 'utf8')
  assert.match(viewer, /s\.kind === 'sub' \? choiceFor\(s, s\.value\)\.options\?\.find/)
})
