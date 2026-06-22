<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useGameStore } from '../stores/game'
import ReferenceTable from './ReferenceTable.vue'

const store = useGameStore()
const tables = computed(() => store.variant.tables)
const activeTab = ref(tables.value[0]?.id ?? '')

watch(tables, (newTables) => {
  activeTab.value = newTables[0]?.id ?? ''
})

const activeLabel = computed(() => tables.value.find((t) => t.id === activeTab.value)?.label ?? '')
const activeTableData = computed(
  () => tables.value.find((t) => t.id === activeTab.value)?.data ?? null,
)
</script>

<template>
  <section class="tables-section">
    <h2 class="section-title">Tables</h2>
    <div class="tab-bar">
      <button
        v-for="table in tables"
        :key="table.id"
        class="tab-btn"
        :class="{ active: activeTab === table.id }"
        @click="activeTab = table.id"
      >
        {{ table.label }}
      </button>
    </div>
    <div class="table-content">
      <ReferenceTable v-if="activeTableData" :data="activeTableData" />
      <p v-else class="placeholder">{{ activeLabel }} table — coming soon.</p>
    </div>
  </section>
</template>

<style scoped>
.tables-section {
  border-bottom: 1px solid var(--color-border);
}

.section-title {
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-text-muted);
  padding: 0.75rem 0.75rem 0.5rem;
}

.tab-bar {
  display: flex;
  background: var(--color-bar-bg);
  border-bottom: 1px solid var(--color-border);
}

.tab-btn {
  padding: 0.4rem 0.8rem;
  font-size: 0.78rem;
  font-weight: 500;
  border: none;
  border-bottom: 2px solid transparent;
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
  transition:
    color 0.1s,
    border-color 0.1s;
}

.tab-btn.active {
  color: var(--color-accent);
  border-bottom-color: var(--color-accent);
}

.tab-btn:hover:not(.active) {
  color: var(--color-text);
}

.table-content {
  padding: 0.75rem;
  min-height: 8rem;
  display: flex;
  align-items: flex-start;
}

.placeholder {
  font-size: 0.78rem;
  color: var(--color-text-muted);
  font-style: italic;
}
</style>
