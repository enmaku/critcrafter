<script setup>
// PROTOTYPE (#34): the switch's three shapes. at="bar" sits with the filters, "foot" under the list, "empty" inside an empty list.
import { variant } from './proto.js'
const props = defineProps({ r: { type: Object, required: true }, at: { type: String, required: true } })
defineOptions({ name: 'RaritySwitch' })
const { on } = props.r
const set = (v) => (on.value = v)
</script>
<template>
  <template v-if="at === 'bar'">
    <div v-if="variant === 'A'" class="row items-center no-wrap">
      <q-toggle :model-value="r.on.value" dense label="Show uncommon &amp; rare" @update:model-value="set" />
      <span v-if="!r.on.value && r.hidden.value.length" class="text-caption text-grey-5 q-ml-sm">{{ r.hidden.value.length.toLocaleString() }} hidden</span>
    </div>
    <q-btn-toggle v-else-if="variant === 'C'" :model-value="r.on.value" role="group" aria-label="Rarity" dense no-caps unelevated padding="2px 10px" toggle-color="primary" color="grey-9"
      :options="[{ label: `Common (${(r.total.value - r.extra.value.length).toLocaleString()})`, value: false }, { label: `All rarities (${r.total.value.toLocaleString()})`, value: true }]" @update:model-value="set" />
  </template>
  <template v-else-if="at === 'foot'">
    <div v-if="variant === 'B' && r.extra.value.length" class="row items-center no-wrap q-px-md q-py-xs bg-grey-10" style="border-top:1px solid #444">
      <div class="col text-caption text-grey-4">{{ r.on.value ? `${r.extra.value.length.toLocaleString()} ${r.words.value}, listed after the common ones` : r.hidden.value.length ? `${r.hidden.value.length.toLocaleString()} ${r.words.value} hidden` : `Showing what you already have` }}</div>
      <q-btn flat dense no-caps color="primary" :label="r.on.value ? 'Hide' : 'Show'" @click="set(!r.on.value)" />
    </div>
  </template>
  <div v-else-if="!r.on.value && r.hidden.value.length && !r.rows.value.length" class="q-pa-md text-grey-5" role="status">
    {{ r.hidden.value.length === 1 ? 'The only match is' : `All ${r.hidden.value.length.toLocaleString()} matches are` }} {{ r.words.value }}.
    <q-btn flat dense no-caps color="primary" label="Show them" @click="set(true)" />
  </div>
</template>
