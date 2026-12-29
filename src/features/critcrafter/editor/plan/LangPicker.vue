<script setup>
// #664: languages as pills in a search-first dropdown. Already-known ones are grey pills with no X; typing
// filters the list at once, and text that matches nothing exactly can be added as a custom language.
// Uncommon and rare languages wait behind the Rarity switch (#36).
import { computed, ref } from 'vue'
import { slotById, choiceFor } from '../store/index.js'
import { rarityFilter } from '../rarity/rarity.js'
import RaritySwitch from '../rarity/RaritySwitch.vue'
import RarityTag from '../rarity/RarityTag.vue'
const props = defineProps({ slotId: { type: String, required: true }, modelValue: { type: Array, default: null } })
const emit = defineEmits(['update:modelValue'])
const info = computed(() => choiceFor(slotById(props.slotId), props.modelValue))
const known = computed(() => info.value.options.filter((o) => o.why).map((o) => o.name))
const chosen = computed(() => (props.modelValue || []).filter((x) => !known.value.includes(x)))
const full = computed(() => chosen.value.length >= info.value.count)
const rarityOf = computed(() => new Map(info.value.options.map((o) => [o.name, o.rarity])))
const q = ref('')
const on = ref(false)
const filtered = computed(() => {
  const low = q.value.trim().toLowerCase()
  const free = full.value ? [] : info.value.options.filter((o) => !known.value.includes(o.name) && !chosen.value.includes(o.name))
  return rarityFilter(free.filter((o) => o.name.toLowerCase().includes(low)), { rarityOf: (o) => o.rarity, on: on.value })
})
const options = computed(() => {
  if (full.value) return []
  const typed = q.value.trim()
  const list = filtered.value.rows.map((o) => ({ label: o.name, value: o.name, rarity: o.rarity }))
  // Asked of every language, hidden ones too: a real one is never added as custom.
  const exists = info.value.options.some((o) => o.name.toLowerCase() === typed.toLowerCase())
  return typed && !exists ? [...list, { label: `Add custom: “${typed}”`, value: typed, custom: true }] : list
})
function filter(val, update) {
  update(() => { q.value = val }, (select) => { if (val && select.options.length) { select.setOptionIndex(-1); select.moveOptionSelection(1, true) } })
}
const field = ref(null)
function add(name) {
  if (name == null || full.value) return
  emit('update:modelValue', [...chosen.value, name])
  q.value = ''
  field.value.updateInputValue('')
  field.value.hidePopup() // the list would cover the pills underneath
}
const remove = (name) => emit('update:modelValue', chosen.value.filter((x) => x !== name))
</script>
<template>
  <div class="q-px-md q-pt-sm">
    <div v-for="n in info.notes" :key="n" class="text-caption text-grey-5">{{ n }}</div>
    <div class="text-subtitle2 q-mb-sm" :class="chosen.length < info.count ? 'text-warning' : 'text-positive'">{{ chosen.length }} of {{ info.count }} chosen</div>
    <RaritySwitch v-model="on" :filtered="filtered" />
    <RaritySwitch v-model="on" :filtered="filtered" empty />
    <q-select ref="field" class="q-mt-sm" :model-value="null" :options="options" use-input :autofocus="!full" outlined dense emit-value input-debounce="0" :disable="full" :label="full ? 'No picks left' : 'Add a language'" @filter="filter" @update:model-value="add">
      <template #prepend><q-icon name="search" /></template>
      <template #option="{ opt, itemProps }">
        <q-item v-bind="itemProps" dense><q-item-section :class="{ 'text-amber-5': opt.custom }"><span>{{ opt.label }} <RarityTag v-if="!opt.custom" :rarity="opt.rarity" /></span></q-item-section></q-item>
      </template>
      <template v-if="!filtered.message" #no-option><q-item dense><q-item-section class="text-grey-5">No matches</q-item-section></q-item></template>
    </q-select>
    <div class="row q-gutter-xs q-mt-sm">
      <q-chip v-for="n in known" :key="n" dense color="grey-9" text-color="grey-5">{{ n }} <RarityTag :rarity="rarityOf.get(n)" /></q-chip>
      <q-chip v-for="n in chosen" :key="n" dense removable :remove-aria-label="`Remove ${n}`" color="primary" text-color="white" @remove="remove(n)">{{ n }} <RarityTag :rarity="rarityOf.get(n)" /></q-chip>
    </div>
  </div>
</template>
