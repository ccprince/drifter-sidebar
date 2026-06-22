<script setup lang="ts">
import { useGameStore } from '../stores/game'
import { variants } from '../data/variants'
import type { GameVariant } from '../types/game'

const store = useGameStore()

function onVariantChange(event: Event) {
  const select = event.target as HTMLSelectElement
  const newVariant = select.value as GameVariant
  if (newVariant === store.variantId) return
  const name = variants.find((v) => v.id === newVariant)?.name ?? newVariant
  if (confirm(`Switch to ${name}? This will clear all current game data.`)) {
    store.selectVariant(newVariant)
  } else {
    select.value = store.variantId
  }
}
</script>

<template>
  <header class="app-bar">
    <span class="app-title">Drifter Sidebar</span>
    <label class="variant-label" for="variant-select">Game</label>
    <select id="variant-select" :value="store.variantId" @change="onVariantChange">
      <option v-for="v in variants" :key="v.id" :value="v.id">{{ v.name }}</option>
    </select>
  </header>
</template>

<style scoped>
.app-bar {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.75rem;
  background: var(--color-bar-bg);
  border-bottom: 1px solid var(--color-border);
  flex-shrink: 0;
}

.app-title {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--color-heading);
  flex: 1;
}

.variant-label {
  font-size: 0.78rem;
  color: var(--color-text-muted);
}

select {
  font-size: 0.82rem;
  padding: 0.2rem 0.4rem;
  border-radius: 4px;
  border: 1px solid var(--color-border);
  background: var(--color-input-bg);
  color: var(--color-text);
  cursor: pointer;
}

select:focus {
  outline: none;
  border-color: var(--color-accent);
}
</style>
