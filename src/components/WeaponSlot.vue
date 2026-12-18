<script setup lang="ts">
import { computed } from 'vue'
import { useGameStore } from '../stores/game'
import SymbolPicker from './SymbolPicker.vue'

const props = defineProps<{ index: number }>()
const store = useGameStore()
const entry = computed(() => store.weapons[props.index]!)
const defaults = computed(() => store.variant.weaponSlots[props.index]!)
const isDefault = computed(
  () => entry.value.name === defaults.value.name && entry.value.symbol === defaults.value.symbol,
)
</script>

<template>
  <div class="weapon-slot">
    <span class="slot-num">{{ index + 1 }}</span>
    <input
      class="weapon-input name-input"
      type="text"
      placeholder="Weapon"
      :value="entry.name"
      @input="store.updateWeapon(index, { name: ($event.target as HTMLInputElement).value })"
    />
    <SymbolPicker
      :options="store.variant.weaponSymbols"
      :model-value="entry.symbol"
      @update:model-value="store.updateWeapon(index, { symbol: $event })"
    />
    <button
      class="clear-btn"
      :disabled="isDefault"
      title="Reset slot"
      @click="store.resetWeapon(index)"
    >
      ✕
    </button>
  </div>
</template>

<style scoped>
.weapon-slot {
  display: flex;
  align-items: center;
  gap: 0.3rem;
}

.slot-num {
  font-size: 0.72rem;
  color: var(--color-text-muted);
  width: 1rem;
  text-align: center;
  flex-shrink: 0;
}

.weapon-input {
  font-size: 0.8rem;
  padding: 0.22rem 0.4rem;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  background: var(--color-input-bg);
  color: var(--color-text);
  transition: border-color 0.1s;
}

.weapon-input:focus {
  outline: none;
  border-color: var(--color-accent);
}

.weapon-input::placeholder {
  color: var(--color-text-muted);
}

.name-input {
  flex: 1;
  min-width: 0;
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
