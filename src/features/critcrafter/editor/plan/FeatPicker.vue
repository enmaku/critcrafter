<script setup>
// #664: the feat / pick picker over the full-size catalogue (about 3,000 entries): search, a filter bar,
// ineligible entries greyed with their reason on the row, the Rarity switch (#36), prerequisites with one-click repairs in the detail pane,
// "Needed by" (later picks that lean on this one), virtual scrolling, keyboard (arrows, Enter, / for search).
import { ref, computed, nextTick, onMounted } from 'vue'
import { state, optionsFor, setPick, clearSlot, ackSlot, problemsOf, checksOf, neededBy } from '../store/index.js'
import { leftFor } from '../importing/imp.js'
import { usePickerKeys } from '../a11y/usePickerKeys.js'
import { rarityFilter } from '../rarity/rarity.js'
import RaritySwitch from '../rarity/RaritySwitch.vue'
import RarityTag from '../rarity/RarityTag.vue'

const props = defineProps({ id: { type: String, required: true } })
const emit = defineEmits(['accept', 'next', 'fix', 'changed'])
const sl = computed(() => state.slots.find((s) => s.id === props.id))
const left = computed(() => leftFor(props.id))
const isFeat = computed(() => sl.value?.kind === 'feat')
const all = optionsFor(sl.value) // once per open: eligibility at the slot's level
const tab = ref('slot')
// Each tab keeps its own search.
const queries = ref({ slot: '', all: '' })
const q = computed({ get: () => queries.value[tab.value], set: (v) => (queries.value[tab.value] = v || '') })
const showBad = ref(false); const showHigh = ref(false); const showRare = ref(false)
const sort = ref('level')
const staged = ref(sl.value.value || null)
const initial = staged.value
const ORDER = { ok: 0, unchecked: 1, unmet: 2, taken: 3, high: 4, other: 5 }
// Everything the other filters let through; the Rarity switch has the last word.
const matches = computed(() => {
  const needle = q.value.trim().toLowerCase()
  const out = all.filter((e) => {
    if (tab.value === 'slot' && e.status === 'other') return false
    if (!showHigh.value && e.status === 'high') return false
    // Site standard: ineligible entries stay hidden until asked for. The current pick is always listed, even when flagged.
    if (!showBad.value && !['ok', 'unchecked', 'high'].includes(e.status) && e.name !== initial) return false
    if (isFeat.value && !showHigh.value && e.lvl > (sl.value.maxLevel ?? sl.value.level)) return false
    if (needle && !(e.name.toLowerCase().includes(needle) || e.traits.some((x) => x.toLowerCase() === needle) || e.text().toLowerCase().includes(needle))) return false
    return true
  })
  out.sort((a, b) => (ORDER[a.status] - ORDER[b.status]) || (sort.value === 'name' ? a.name.localeCompare(b.name) : sort.value === 'level' ? b.lvl - a.lvl || a.name.localeCompare(b.name) : a.lvl - b.lvl || a.name.localeCompare(b.name)))
  return out
})
// Listed whatever its rarity: this step's pick (also one an import had to leave out), what the character already has, and the selected row.
const filtered = computed(() => rarityFilter(matches.value, {
  rarityOf: (e) => e.rarity, on: showRare.value,
  keep: (e) => e.name === staged.value || e.name === initial || e.name === left.value?.name || e.status === 'taken',
}))
const rows = computed(() => filtered.value.rows)
const inSlot = computed(() => all.filter((e) => e.status !== 'other' && filtered.value.counts(e)).length)
const inAll = computed(() => all.filter(filtered.value.counts).length)
// Matches a search the other filters hide (the Rarity switch counts its own), so "0 shown" can say when Show ineligible or Show higher-level would show some.
const hidden = computed(() => {
  const needle = q.value.trim().toLowerCase()
  if (!needle) return 0
  const shown = new Set(matches.value)
  return all.filter((e) => (tab.value !== 'slot' || e.status !== 'other') && !shown.has(e)
    && (e.name.toLowerCase().includes(needle) || e.traits.some((x) => x.toLowerCase() === needle) || e.text().toLowerCase().includes(needle))).length
})
const cur = computed(() => all.find((e) => e.name === staged.value))
const problems = computed(() => (sl.value ? problemsOf(sl.value) : []))
const checks = computed(() => (cur.value ? checksOf(sl.value, cur.value) : []))
const needs = computed(() => (cur.value ? neededBy(sl.value, cur.value.id) : []))
const BADGE = { unmet: ['warning', 'black', 'prereq'], unchecked: ['grey-8', 'white', 'check'], taken: ['grey-8', 'white', 'taken'], high: ['grey-8', 'white', 'too high'], other: ['grey-8', 'white', 'other'] }
const vs = ref(null); const search = ref(null)
function move(d) {
  const i = Math.max(0, Math.min(rows.value.length - 1, rows.value.findIndex((r) => r.name === staged.value) + d))
  if (!rows.value[i]) return
  const name = (staged.value = rows.value[i].name)
  // Leaving a row that was listed only because it was selected shifts the rest up, so the row is found again before scrolling.
  nextTick(() => vs.value?.scrollTo(rows.value.findIndex((r) => r.name === name)))
}
// Called by the step dialog when leaving this step (Back, Forward, Accept).
function apply() {
  if (staged.value && staged.value !== initial) setPick(sl.value, staged.value)
}
function clear() { clearSlot(sl.value) }
defineExpose({ apply, clear, filled: computed(() => !!staged.value), canClear: computed(() => !!sl.value && !!sl.value.value) })
usePickerKeys({ search, list: vs, listbox: { id: 'ep-feats', label: () => sl.value.label }, move, accept: (more) => { if (staged.value) emit(more ? 'next' : 'accept') } })
// The list's one Tab stop: the selected row, or the first while none (or a filtered-out one) is selected.
const tabStop = computed(() => (rows.value.some((r) => r.name === staged.value) ? staged.value : rows.value[0]?.name))
const optionId = (name) => 'ep-feat-' + name.replace(/\W+/g, '-')
onMounted(() => { const i = rows.value.findIndex((r) => r.name === staged.value); if (i > 0) nextTick(() => vs.value?.scrollTo(i, 'center')) })
const statusColor = (c) => (c.ok === true ? 'positive' : c.ok === false ? 'warning' : 'grey-5')
const statusIcon = (c) => (c.ok === true ? 'check_circle' : c.ok === false ? 'warning' : 'help')
</script>
<template>
  <div v-if="sl" class="column no-wrap" style="height:100%">
      <div class="q-px-md q-pb-xs text-caption text-grey-5">Now: {{ sl.value || 'not selected' }}</div>
      <q-banner v-if="left" dense rounded class="bg-grey-9 q-mx-md q-mb-sm" role="status"><template #avatar><q-icon name="info" /></template>{{ left.name }} was left out: {{ left.why }}. Turn on Show ineligible to take it anyway; it will be flagged.</q-banner>
      <q-tabs v-if="isFeat" v-model="tab" dense no-caps align="left" active-color="primary" class="q-px-md">
          <q-tab name="slot" :label="sl.label + 's (' + inSlot.toLocaleString() + ')'" /><q-tab name="all" :label="'All feats (' + inAll.toLocaleString() + ')'" />
        </q-tabs>
      <q-input ref="search" v-model="q" dense outlined clearable autofocus placeholder="Search names, traits, text  ( / )" aria-label="Search" role="combobox" aria-expanded="true" aria-controls="ep-feats" :aria-activedescendant="cur ? optionId(staged) : undefined" class="q-px-md q-pt-sm"><template #prepend><q-icon name="search" /></template></q-input>
      <div class="row items-center q-px-md q-pt-sm q-gutter-sm">
        <q-toggle v-model="showBad" dense label="Show ineligible" />
        <q-toggle v-if="isFeat" v-model="showHigh" dense label="Show higher-level" />
        <RaritySwitch v-model="showRare" :filtered="filtered" />
        <q-btn-toggle v-if="isFeat" v-model="sort" role="group" aria-label="Sort" dense no-caps unelevated toggle-color="primary" color="grey-9" :options="[{ label: 'Level ↓', value: 'level' }, { label: 'Level ↑', value: 'levelUp' }, { label: 'A–Z', value: 'name' }]" />
      </div>
      <div class="q-px-md q-py-xs text-caption text-grey-6">{{ rows.length.toLocaleString() }} shown<template v-if="hidden"> · {{ hidden.toLocaleString() }} hidden by filters (turn on Show ineligible or Show higher-level)</template> · ↑ ↓ to move, Enter to accept, Shift+Enter forward</div>
      <q-separator />
      <div class="row col no-wrap" style="min-height:0">
        <div class="col-6 column no-wrap" style="height:100%">
          <RaritySwitch v-model="showRare" :filtered="filtered" empty />
          <q-virtual-scroll ref="vs" role="none" tabindex="-1" :items="rows" virtual-scroll-item-size="52" class="col" style="min-height:0" v-slot="{ item }">
            <q-item :id="optionId(item.name)" :key="item.id || item.name" clickable role="option" :aria-selected="staged === item.name" :tabindex="tabStop === item.name ? '0' : '-1'" dense :active="staged === item.name" active-class="bg-primary text-white" style="min-height:52px" @click="staged = item.name" @dblclick="staged = item.name; emit('next')">
              <q-item-section :class="['ok', 'unchecked'].includes(item.status) || staged === item.name ? '' : 'text-grey-6'">
                <q-item-label>{{ item.name }} <RarityTag :rarity="item.rarity" /></q-item-label>
                <q-item-label caption :class="staged === item.name ? 'text-white' : item.status === 'unmet' ? 'text-warning' : 'text-grey-6'" lines="1">{{ item.why || item.traits.slice(0, 4).join(' · ') }}</q-item-label>
              </q-item-section>
              <q-item-section side class="row no-wrap items-center q-gutter-xs">
                <q-badge v-if="BADGE[item.status]" aria-hidden="true" :color="BADGE[item.status][0]" :text-color="BADGE[item.status][1]" :label="BADGE[item.status][2]" />
                <q-badge v-if="isFeat" aria-hidden="true" color="blue-grey-8" :label="item.lvl" /><span v-if="isFeat" class="ep-sr">Level {{ item.lvl }}</span>
              </q-item-section>
            </q-item>
          </q-virtual-scroll>
        </div>
        <q-separator vertical />
        <q-scroll-area class="col-6" style="height:100%"><div class="q-pa-md">
          <template v-if="cur">
            <div class="row items-baseline"><div class="text-h6 col">{{ cur.name }} <RarityTag :rarity="cur.rarity" /></div><div v-if="isFeat" class="text-grey-5">Feat {{ cur.lvl }} · {{ cur.src }}</div></div>
            <div class="q-my-xs"><q-chip v-for="t in cur.traits" :key="t" dense outline size="sm">{{ t }}</q-chip></div>
            <div class="text-grey-4 q-mb-md" style="white-space:pre-line">{{ cur.text() }}</div>
            <q-banner v-if="['other', 'high', 'taken'].includes(cur.status)" dense rounded class="bg-grey-9 q-mb-sm"><template #avatar><q-icon name="info" /></template>{{ cur.why }}. You can still take it; it will be flagged.</q-banner>
            <template v-if="checks.length">
              <div class="cc-label">Prerequisites at level {{ sl.level }}</div>
              <div v-for="(c, i) in checks" :key="i" class="q-mb-sm">
                <div class="row no-wrap items-start"><q-icon :name="statusIcon(c)" :color="statusColor(c)" size="18px" class="q-mr-sm q-mt-xs" /><div><b>{{ c.text }}</b> <span class="text-grey-5">· {{ c.why }}</span></div></div>
                <div v-if="c.fixes?.length" class="q-ml-lg q-mt-xs row q-gutter-xs"><q-btn v-for="f in c.fixes" :key="f.label" dense outline no-caps size="sm" :color="f.danger ? 'negative' : 'primary'" :icon="f.danger ? 'delete' : 'build'" :label="f.label" @click="emit('fix', f)" /></div>
              </div>
            </template>
            <template v-if="needs.length">
              <div class="cc-label q-mt-md">Needed by</div>
              <div v-for="n in needs" :key="n.id" class="text-grey-4">{{ n.text }} <span class="text-grey-6">· {{ n.label }} (L{{ n.level }}{{ n.level > state.level ? ', planned' : '' }})</span></div>
            </template>
            <template v-if="sl.value && staged !== sl.value">
              <div class="cc-label q-mt-md">Replacing {{ sl.value }}</div>
            </template>
          </template>
          <div v-else class="text-grey-6">Select an entry to see its details.</div>
          <template v-if="problems.length && staged === sl.value">
            <q-separator class="q-my-md" />
            <div class="cc-label text-warning">Problems with the current pick</div>
            <div v-for="(p, i) in problems" :key="'m' + i" class="q-mb-sm"><b>{{ p.text }}</b> <span class="text-grey-5">· {{ p.why }}</span>
              <div v-if="p.fixes?.length" class="q-mt-xs row q-gutter-xs"><q-btn v-for="f in p.fixes" :key="f.label" dense outline no-caps size="sm" :color="f.danger ? 'negative' : 'primary'" :icon="f.danger ? 'delete' : 'build'" :label="f.label" @click="emit('fix', f)" /></div></div>
            <q-btn v-if="['unmet', 'unchecked'].includes(sl.status) && !sl.unresolved" outline no-caps color="warning" label="Keep it (acknowledge)" @click="ackSlot(sl); emit('changed')" />
          </template>
        </div></q-scroll-area>
      </div>
  </div>
</template>
