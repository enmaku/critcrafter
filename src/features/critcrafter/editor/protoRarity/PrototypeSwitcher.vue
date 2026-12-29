<script setup>
// PROTOTYPE (#34): floating bar to flip variants. Also above open dialogs.
import { onMounted, onBeforeUnmount } from 'vue'
import { VARIANTS, variant, setVariant } from './proto.js'
const keys = Object.keys(VARIANTS)
const step = (d) => setVariant(keys[(keys.indexOf(variant.value) + d + keys.length) % keys.length])
function onKey(e) {
  if (e.target.closest?.('input, textarea, [contenteditable], [role=listbox], [role=group]')) return
  if (e.key === 'ArrowLeft') step(-1)
  if (e.key === 'ArrowRight') step(1)
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>
<template>
  <Teleport to="body">
    <div class="row items-center no-wrap" style="position:fixed;bottom:8px;left:50%;transform:translateX(-50%);z-index:9999;background:#ffd600;color:#000;border-radius:24px;padding:2px 8px;box-shadow:0 4px 16px #000a;pointer-events:all">
      <q-btn flat round dense icon="chevron_left" aria-label="Previous variant" @mousedown.prevent @click="step(-1)" />
      <div class="q-px-md text-weight-bold" style="min-width:250px;text-align:center">{{ variant }} · {{ VARIANTS[variant] }}</div>
      <q-btn flat round dense icon="chevron_right" aria-label="Next variant" @mousedown.prevent @click="step(1)" />
    </div>
  </Teleport>
</template>
