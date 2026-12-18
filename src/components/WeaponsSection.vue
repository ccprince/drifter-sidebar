<script setup lang="ts">
import { computed } from 'vue'
import { useGameStore } from '../stores/game'
import WeaponSlot from './WeaponSlot.vue'
import ArmorSlot from './ArmorSlot.vue'

const store = useGameStore()
const title = computed(() => store.variant.weaponsLabel)
</script>

<template>
  <section class="weapons-section">
    <h2 class="section-title">{{ title }}</h2>
    <div class="weapons-list">
      <WeaponSlot v-for="(_, i) in store.weapons" :key="`${store.variantId}-${i}`" :index="i" />
      <ArmorSlot v-if="store.variant.hasArmor" />
    </div>
  </section>
</template>

<style scoped>
.weapons-section {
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

.weapons-list {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}
</style>
