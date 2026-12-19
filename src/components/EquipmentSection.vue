<script setup lang="ts">
import { computed } from 'vue'
import { useGameStore } from '../stores/game'
import EquipmentSlot from './EquipmentSlot.vue'

const store = useGameStore()
const title = computed(() => store.variant.equipmentLabel)
const rowCount = computed(() => store.equipment.length + store.blankEquipmentRows)

/**
 * Items fill from the top, so typing into a blank row below the first blank one would put the
 * text in a different row. Send focus to the first blank row instead.
 */
function onFocusIn(event: FocusEvent) {
  const target = event.target as HTMLElement
  const row = target.closest<HTMLElement>('.equipment-slot')
  const firstBlank = store.equipment.length
  if (!row || Number(row.dataset.row) <= firstBlank) return
  const field = target.classList.contains('event-input') ? '.event-input' : '.name-input'
  const list = event.currentTarget as HTMLElement
  list.querySelector<HTMLElement>(`.equipment-slot[data-row="${firstBlank}"] ${field}`)?.focus()
}
</script>

<template>
  <section class="equipment-section">
    <h2 class="section-title">{{ title }}</h2>
    <div class="equipment-list" @focusin="onFocusIn">
      <EquipmentSlot v-for="i in rowCount" :key="i" :index="i - 1" />
    </div>
  </section>
</template>

<style scoped>
.equipment-section {
  padding: 0.75rem;
}

.section-title {
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-text-muted);
  margin-bottom: 0.5rem;
}

.equipment-list {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}
</style>
