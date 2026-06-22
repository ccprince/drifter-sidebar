<script setup lang="ts">
import { computed } from 'vue'
import { useGameStore } from '../stores/game'

const props = defineProps<{ index: number }>()
const store = useGameStore()
const entry = computed(() => store.poi[props.index]!)
const isEmpty = computed(() => !entry.value.name && !entry.value.hex && !entry.value.event)

function updateField(field: 'name' | 'hex' | 'event', value: string) {
  store.updatePoi(props.index, { [field]: value })
}

function onHexInput(event: Event) {
  const input = event.target as HTMLInputElement
  let val = input.value
  const digits = val.replace(/\D/g, '')
  if (digits.length === 4 && !val.includes('-')) {
    val = `${digits.slice(0, 2)}-${digits.slice(2)}`
    input.value = val
  }
  updateField('hex', val)
}

function onHexBlur(event: Event) {
  const input = event.target as HTMLInputElement
  let val = input.value
  const match = val.match(/^(\d{1,2})-(\d{1,2})$/)
  if (match) {
    val = `${match[1]!.padStart(2, '0')}-${match[2]!.padStart(2, '0')}`
  }
  if (val !== input.value) {
    input.value = val
    updateField('hex', val)
  }
}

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
  updateField('event', val)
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
    updateField('event', val)
  }
}
</script>

<template>
  <div class="poi-slot">
    <span class="slot-num">{{ index + 1 }}</span>
    <input
      class="poi-input name-input"
      type="text"
      placeholder="Name"
      :value="entry.name"
      @input="updateField('name', ($event.target as HTMLInputElement).value)"
    />
    <input
      class="poi-input hex-input"
      type="text"
      placeholder="00-00"
      maxlength="5"
      :value="entry.hex"
      @input="onHexInput($event)"
      @blur="onHexBlur($event)"
    />
    <input
      class="poi-input event-input"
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
      @click="store.clearPoi(index)"
    >
      ✕
    </button>
  </div>
</template>

<style scoped>
.poi-slot {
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

.poi-input {
  font-size: 0.8rem;
  padding: 0.22rem 0.4rem;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  background: var(--color-input-bg);
  color: var(--color-text);
  transition: border-color 0.1s;
}

.poi-input:focus {
  outline: none;
  border-color: var(--color-accent);
}

.poi-input::placeholder {
  color: var(--color-text-muted);
}

.name-input {
  flex: 1;
  min-width: 0;
}

.hex-input {
  width: 3.6rem;
  font-family: monospace;
  text-align: center;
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
