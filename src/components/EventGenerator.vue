<script setup lang="ts">
import { computed } from 'vue'
import { useGameStore } from '../stores/game'

const store = useGameStore()
const statusLabel = computed(() => store.variant.statusLabel)
const statusOptions = computed(() => store.variant.statusOptions)

function roll() {
  // placeholder — real event table logic TBD
  const n = Math.floor(Math.random() * 100) + 1
  store.setLastEvent(`E${String(n).padStart(3, '0')}`)
}
</script>

<template>
  <section class="event-generator">
    <h2 class="section-title">Event Generator</h2>

    <div class="status-row">
      <span class="status-label">{{ statusLabel }}</span>
      <div class="status-buttons">
        <button
          v-for="(opt, i) in statusOptions"
          :key="i"
          class="status-btn"
          :class="{ active: store.statusIndex === i }"
          @click="store.setStatus(i)"
        >
          {{ opt }}
        </button>
      </div>
    </div>

    <div class="roll-row">
      <button class="roll-btn" @click="roll">Roll Event</button>
      <span class="event-result">{{ store.lastEvent ?? '—' }}</span>
    </div>
  </section>
</template>

<style scoped>
.event-generator {
  padding: 0.75rem;
  border-bottom: 1px solid var(--color-border);
}

.section-title {
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-text-muted);
  margin-bottom: 0.6rem;
}

.status-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.6rem;
  flex-wrap: wrap;
}

.status-label {
  font-size: 0.82rem;
  color: var(--color-text-muted);
  white-space: nowrap;
}

.status-buttons {
  display: flex;
  gap: 0.25rem;
  flex-wrap: wrap;
}

.status-btn {
  padding: 0.2rem 0.5rem;
  font-size: 0.82rem;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  background: var(--color-input-bg);
  color: var(--color-text);
  cursor: pointer;
  transition:
    background 0.1s,
    color 0.1s,
    border-color 0.1s;
}

.status-btn.active {
  background: var(--color-accent);
  color: #fff;
  border-color: var(--color-accent);
}

.roll-row {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.roll-btn {
  padding: 0.35rem 0.9rem;
  font-size: 0.88rem;
  font-weight: 600;
  background: var(--color-accent);
  color: #fff;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: opacity 0.1s;
}

.roll-btn:hover {
  opacity: 0.85;
}

.event-result {
  font-size: 1.5rem;
  font-weight: 700;
  font-family: monospace;
  color: var(--color-heading);
  letter-spacing: 0.05em;
  min-width: 3.5rem;
}
</style>
