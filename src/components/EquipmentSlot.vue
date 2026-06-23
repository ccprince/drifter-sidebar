<script setup lang="ts">
import { computed } from 'vue'
import { useGameStore } from '../stores/game'

const props = defineProps<{ index: number }>()
const store = useGameStore()
const entry = computed(() => store.equipment[props.index]!)
const isEmpty = computed(() => !entry.value.name && !entry.value.event)

function onEventInput(event: Event) {
  const input = event.target as HTMLInputElement
  let val = input.value
  if (val.startsWith('e')) {
    val = 'E' + val.slice(1)
  }
  if (/^\d+$/.test(val)) {
    val = 'E' + val.slice(0, 3)
  }
  if (val !== input.value) {
    input.value = val
  }
  store.updateEquipment(props.index, { event: val })
}

function onEventBlur(event: Event) {
  const input = event.target as HTMLInputElement
  let val = input.value
  if (/^\d+$/.test(val)) {
    val = 'E' + val.slice(0, 3)
  }
  const match = val.match(/^E(\d{1,3})$/)
  if (match) {
    val = 'E' + match[1]!.padStart(3, '0')
  }
  if (val !== input.value) {
    input.value = val
    store.updateEquipment(props.index, { event: val })
  }
}
</script>

<template>
  <div class="equipment-slot">
    <span class="slot-num">{{ index + 1 }}</span>
    <input
      class="equip-input name-input"
      type="text"
      placeholder="Name"
      :value="entry.name"
      @input="store.updateEquipment(index, { name: ($event.target as HTMLInputElement).value })"
    />
    <input
      class="equip-input event-input"
      type="text"
      placeholder="E000"
      maxlength="4"
      :value="entry.event"
      @input="onEventInput($event)"
      @blur="onEventBlur($event)"
    />
    <button
      class="clear-btn"
      :disabled="isEmpty"
      title="Clear slot"
      @click="store.clearEquipment(index)"
    >
      ✕
    </button>
  </div>
</template>

<style scoped>
.equipment-slot {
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

.equip-input {
  font-size: 0.8rem;
  padding: 0.22rem 0.4rem;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  background: var(--color-input-bg);
  color: var(--color-text);
  transition: border-color 0.1s;
}

.equip-input:focus {
  outline: none;
  border-color: var(--color-accent);
}

.equip-input::placeholder {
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
