<script setup>
// PROTOTYPE (#34): the plain tag, the same in every variant.
import { rare } from './proto.js'
defineProps({ rarity: { type: String, default: '' } })
const COLOR = { uncommon: '#98513d', rare: '#1e4a9a', unique: '#6d2386' }
</script>
<template>
  <q-badge v-if="rare(rarity)" class="q-ml-xs" :style="{ background: COLOR[rarity], color: '#fff' }" :label="rarity" />
</template>
