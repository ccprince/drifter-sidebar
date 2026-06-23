<script setup lang="ts">
import { computed } from 'vue'
import { useGameStore } from '../stores/game'
import EquipmentSlot from './EquipmentSlot.vue'

const store = useGameStore()
const title = computed(() => store.variant.equipmentLabel)
</script>

<template>
  <section class="equipment-section">
    <h2 class="section-title">{{ title }}</h2>
    <div class="equipment-list">
      <EquipmentSlot v-for="i in 5" :key="i" :index="i - 1" />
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
