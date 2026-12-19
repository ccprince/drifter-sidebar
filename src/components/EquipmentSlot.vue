<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useGameStore } from '../stores/game'
import { formatEventBlur, formatEventInput } from '../utils/eventFormat'

const props = defineProps<{ index: number }>()
const store = useGameStore()

/** Blank rows sit after the items and have no store entry until the user types into them. */
const isBlank = computed(() => props.index >= store.equipment.length)
const entry = computed(() => store.equipment[props.index] ?? { name: '', event: '', qty: 1 })
const atMax = computed(() => entry.value.qty >= store.maxEquipmentQty(props.index))
const limitTitle = computed(() =>
  atMax.value && store.variant.itemLimit !== null
    ? `Item limit reached (${store.variant.itemLimit})`
    : 'One more',
)

// The spinner shows while qty > 1. When "−" brings it down to 1, keep it in place until the
// pointer and focus leave the row, so a quick extra click doesn't land on the event field.
const hovered = ref(false)
const focused = ref(false)
const sticky = ref(false)
const showSpinner = computed(
  () => entry.value.qty > 1 || (sticky.value && (hovered.value || focused.value)),
)
watch(
  () => entry.value.qty,
  (qty) => {
    if (qty > 1) sticky.value = true
  },
  { immediate: true },
)
watch(showSpinner, (shown) => {
  if (!shown) sticky.value = false
})

// Brief highlight when an "xN" entry had to be reduced to fit the item limit.
const clamped = ref(false)
let clampTimer: ReturnType<typeof setTimeout> | undefined
function flashClamped() {
  clamped.value = true
  clearTimeout(clampTimer)
  clampTimer = setTimeout(() => (clamped.value = false), 1500)
}
onBeforeUnmount(() => clearTimeout(clampTimer))

function setName(name: string) {
  if (isBlank.value) store.addEquipment({ name })
  else store.updateEquipment(props.index, { name })
}

function setEvent(event: string) {
  if (isBlank.value) store.addEquipment({ event })
  else store.updateEquipment(props.index, { event })
}

function commitName() {
  if (!isBlank.value && store.commitEquipmentName(props.index)) flashClamped()
}

function onEventInput(event: Event) {
  const input = event.target as HTMLInputElement
  const val = formatEventInput(input.value)
  if (val !== input.value) {
    input.value = val
  }
  setEvent(val)
}

function onEventBlur(event: Event) {
  const input = event.target as HTMLInputElement
  const val = formatEventBlur(input.value)
  if (val !== input.value) {
    input.value = val
    if (!isBlank.value) store.updateEquipment(props.index, { event: val })
  }
}

function onRowFocusOut(event: FocusEvent) {
  const row = event.currentTarget as HTMLElement
  if (row.contains(event.relatedTarget as Node | null)) return
  focused.value = false
  // An item whose text was erased by hand goes away, like pressing ✕.
  store.pruneEquipment(props.index)
}

function step(delta: number) {
  store.setEquipmentQty(props.index, entry.value.qty + delta)
}
</script>

<template>
  <div
    class="equipment-slot"
    :class="{ clamped }"
    :data-row="index"
    @mouseenter="hovered = true"
    @mouseleave="hovered = false"
    @focusin="focused = true"
    @focusout="onRowFocusOut"
  >
    <span class="slot-num">{{ index + 1 }}</span>
    <input
      class="equip-input name-input"
      type="text"
      placeholder="Name"
      :value="entry.name"
      @input="setName(($event.target as HTMLInputElement).value)"
      @blur="commitName"
      @keydown.enter="commitName"
    />
    <div v-if="showSpinner && !isBlank" class="qty-spinner">
      <button
        class="qty-btn"
        :disabled="entry.qty <= 1"
        title="One fewer"
        aria-label="Decrease quantity"
        @click="step(-1)"
      >
        −
      </button>
      <span class="qty-value" aria-live="polite">{{ entry.qty }}</span>
      <button
        class="qty-btn"
        :disabled="atMax"
        :title="limitTitle"
        aria-label="Increase quantity"
        @click="step(1)"
      >
        +
      </button>
    </div>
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
      :disabled="isBlank"
      title="Remove item"
      @click="store.removeEquipment(index)"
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

.qty-spinner {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  transition: border-color 0.1s;
}

.qty-btn {
  padding: 0.2rem 0.32rem;
  font-size: 0.72rem;
  line-height: 1;
  border: none;
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
}

.qty-btn:hover:not(:disabled) {
  color: var(--color-accent);
}

.qty-btn:disabled {
  opacity: 0.25;
  cursor: default;
}

.qty-value {
  min-width: 1.1rem;
  font-size: 0.78rem;
  font-family: monospace;
  text-align: center;
  color: var(--color-text);
}

.clamped .qty-spinner,
.clamped .name-input {
  border-color: #d90;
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
