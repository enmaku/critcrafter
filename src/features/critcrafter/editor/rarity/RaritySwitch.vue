<script setup>
// A picker's own Rarity switch (#36). Used twice by each picker: with the other filters, and, with `empty`, inside the list
// for when every match is hidden. The picker owns the ref (false each time it opens) and passes what rarityFilter returned.
import { nextTick } from 'vue'

const props = defineProps({
  modelValue: { type: Boolean, required: true },
  filtered: { type: Object, required: true },
  empty: { type: Boolean, default: false },
})
const emit = defineEmits(['update:modelValue'])

// "Show them" goes away as it is used, so the focus goes to the switch it turned on.
function showThem(event) {
  const picker = event.target.closest('.q-dialog, .q-menu')
  emit('update:modelValue', true)
  nextTick(() => picker?.querySelector('.rarity-switch')?.focus())
}
</script>
<template>
  <template v-if="empty">
    <div v-if="props.filtered.message" class="q-pa-md text-grey-5" role="status">
      {{ filtered.message }}
      <q-btn flat dense no-caps color="primary" label="Show them" @click="showThem" />
    </div>
  </template>
  <div v-else class="row items-center no-wrap">
    <q-toggle
      class="rarity-switch"
      :model-value="modelValue"
      dense
      label="Show uncommon &amp; rare"
      @update:model-value="emit('update:modelValue', $event)"
    />
    <span v-if="filtered.hidden" class="text-caption text-grey-5 q-ml-sm"
      >{{ filtered.hidden.toLocaleString() }} hidden</span
    >
  </div>
</template>
