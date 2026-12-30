<script setup>
// The coloured tag naming a non-common entry's rarity (#36), for rows, detail panes and chips. Nothing for a common one.
// Plain text rather than a q-badge, whose role="status" would make a live region of every row.
import { isRare } from './rarity.js'

defineProps({ rarity: { type: String, default: '' } })
</script>
<template>
  <span v-if="isRare(rarity)" class="rarity-tag" :class="`rarity-tag--${rarity}`">{{
    rarity
  }}</span>
</template>
<style scoped>
.rarity-tag {
  display: inline-block;
  margin-left: 2px;
  padding: 0 6px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 4px;
  color: #fff;
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: normal;
  vertical-align: 1px;
}
.rarity-tag--uncommon {
  background: #98513d;
}
.rarity-tag--rare {
  background: #1e4a9a;
}
.rarity-tag--unique {
  background: #6d2386;
}
</style>
