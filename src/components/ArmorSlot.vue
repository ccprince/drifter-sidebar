<script setup lang="ts">
import { computed } from 'vue'
import { useGameStore } from '../stores/game'
import { formatEventBlur, formatEventInput } from '../utils/eventFormat'

const store = useGameStore()
const entry = computed(() => store.armor)
const isEmpty = computed(() => !entry.value.name && !entry.value.event)

function onEventInput(event: Event) {
  const input = event.target as HTMLInputElement
  const val = formatEventInput(input.value)
  if (val !== input.value) {
    input.value = val
  }
  store.updateArmor({ event: val })
}

function onEventBlur(event: Event) {
  const input = event.target as HTMLInputElement
  const val = formatEventBlur(input.value)
  if (val !== input.value) {
    input.value = val
    store.updateArmor({ event: val })
  }
}
</script>

<template>
  <div class="armor-slot">
    <span class="slot-label" title="Armor">A</span>
    <input
      class="armor-input name-input"
      type="text"
      placeholder="Armor"
      :value="entry.name"
      @input="store.updateArmor({ name: ($event.target as HTMLInputElement).value })"
    />
    <input
      class="armor-input event-input"
      type="text"
      placeholder="E000"
      maxlength="4"
      :value="entry.event"
      @input="onEventInput($event)"
      @blur="onEventBlur($event)"
    />
    <button class="clear-btn" :disabled="isEmpty" title="Clear armor" @click="store.clearArmor()">
      ✕
    </button>
  </div>
</template>

<style scoped>
.armor-slot {
  display: flex;
  align-items: center;
  gap: 0.3rem;
}

.slot-label {
  font-size: 0.72rem;
  color: var(--color-text-muted);
  width: 1rem;
  text-align: center;
  flex-shrink: 0;
}

.armor-input {
  font-size: 0.8rem;
  padding: 0.22rem 0.4rem;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  background: var(--color-input-bg);
  color: var(--color-text);
  transition: border-color 0.1s;
}

.armor-input:focus {
  outline: none;
  border-color: var(--color-accent);
}

.armor-input::placeholder {
  color: var(--color-text-muted);
}

.name-input {
  flex: 1;
  min-width: 0;
}

.event-input {
  width: 3rem;
  font-family: monospace;
  text-align: center;
}

.clear-btn {
  padding: 0.2rem 0.38rem;
  font-size: 0.72rem;
  line-height: 1;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
  flex-shrink: 0;
  transition:
    color 0.1s,
    border-color 0.1s;
}

.clear-btn:hover:not(:disabled) {
  color: #d44;
  border-color: #d44;
}

.clear-btn:disabled {
  opacity: 0.25;
  cursor: default;
}
</style>
