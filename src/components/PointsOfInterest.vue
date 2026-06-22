<script setup lang="ts">
import PoiSlot from './PoiSlot.vue'
</script>

<template>
  <section class="poi-section">
    <h2 class="section-title">Points of Interest</h2>
    <div class="poi-list">
      <PoiSlot v-for="i in 5" :key="i" :index="i - 1" />
    </div>
  </section>
</template>

<style scoped>
.poi-section {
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

.poi-list {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}
</style>
