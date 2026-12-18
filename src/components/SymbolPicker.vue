<script setup lang="ts">
/** Radio-style symbol buttons. A null modelValue means no button is selected. */
const props = defineProps<{ options: string[]; modelValue: number | null }>()
const emit = defineEmits<{ 'update:modelValue': [value: number | null] }>()
</script>

<template>
  <div class="symbol-picker" role="radiogroup">
    <button
      v-for="(opt, i) in props.options"
      :key="i"
      type="button"
      class="symbol-btn"
      :class="{ active: i === props.modelValue }"
      role="radio"
      :aria-checked="i === props.modelValue"
      @click="emit('update:modelValue', i)"
      v-html="opt"
    />
  </div>
</template>

<style scoped>
.symbol-picker {
  display: flex;
  gap: 0.15rem;
  flex-shrink: 0;
}

.symbol-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.6rem;
  height: 1.6rem;
  padding: 0;
  font-size: 0.9rem;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  background: var(--color-input-bg);
  color: var(--color-text-muted);
  cursor: pointer;
  transition:
    background 0.1s,
    color 0.1s,
    border-color 0.1s;
}

.symbol-btn:hover {
  border-color: var(--color-accent);
  color: var(--color-text);
}

.symbol-btn.active {
  background: var(--color-accent);
  color: #fff;
  border-color: var(--color-accent);
}
</style>

<style>
.symbol-btn span,
.symbol-btn svg {
  display: block;
  line-height: 1;
}

.symbol-btn svg[viewBox] {
  height: 1rem !important;
}
</style>
