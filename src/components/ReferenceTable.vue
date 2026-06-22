<script setup lang="ts">
import type { TableData } from '../types/game'

const props = defineProps<{ data: TableData }>()

function cellClass(value: string): string {
  const base = value.replace(/\*+$/, '')
  if (base === 'MISS' || base === 'FAIL') return 'cell-bad'
  if (base === 'PASS') return 'cell-good'
  if (base === 'LD') return 'cell-ld'
  if (base === 'MD') return 'cell-md'
  if (base === 'HD') return 'cell-hd'
  if (base === 'DD' || base === 'D') return 'cell-dd'
  return ''
}

function cellParts(value: string): { text: string; sup: string } {
  const match = value.match(/^(.*?)(\*+)$/)
  if (match?.[1] !== undefined && match?.[2] !== undefined) {
    return { text: match[1], sup: match[2] }
  }
  return { text: value, sup: '' }
}
</script>

<template>
  <div class="ref-table-wrap">
    <table class="ref-table">
      <thead>
        <tr>
          <th class="roll-col" rowspan="2">D10</th>
          <th :colspan="props.data.columns.length" class="group-header">
            {{ props.data.columnGroup }}
          </th>
        </tr>
        <tr>
          <th v-for="(col, i) in props.data.columns" :key="col" class="col-header">
            <template v-if="props.data.columnIcons">
              <div class="col-icon">{{ props.data.columnIcons[i] }}</div>
              <div class="col-text">{{ col }}</div>
            </template>
            <template v-else>{{ col }}</template>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in props.data.rows" :key="row.roll">
          <td class="roll-cell">{{ row.roll }}</td>
          <td
            v-for="(val, i) in row.values"
            :key="i"
            class="val-cell"
            :class="cellClass(val)"
          >
            <template v-if="cellParts(val).sup">
              {{ cellParts(val).text }}<sup>{{ cellParts(val).sup }}</sup>
            </template>
            <template v-else>{{ val }}</template>
          </td>
        </tr>
      </tbody>
    </table>
    <ul v-if="props.data.footnotes.length" class="footnotes">
      <li v-for="note in props.data.footnotes" :key="note">{{ note }}</li>
    </ul>
  </div>
</template>

<style scoped>
.ref-table-wrap {
  width: 100%;
}

.ref-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.72rem;
  font-family: monospace;
}

.ref-table th,
.ref-table td {
  border: 1px solid var(--color-border);
  padding: 0.15rem 0.3rem;
  text-align: center;
  white-space: nowrap;
}

.group-header {
  background: var(--color-bar-bg);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  color: var(--color-text-muted);
  font-family: inherit;
}

.col-header {
  background: var(--color-bar-bg);
  font-weight: 600;
  font-family: inherit;
  font-size: 1.17rem;
}

.col-icon {
  font-size: 1.17rem;
  line-height: 1.2;
}

.col-text {
  font-size: 0.78rem;
  line-height: 1.2;
}

.roll-col {
  background: var(--color-bar-bg);
  font-weight: 600;
  font-family: inherit;
  font-size: 0.7rem;
  color: var(--color-text-muted);
}

.roll-cell {
  color: var(--color-text-muted);
  font-size: 0.7rem;
}

.val-cell {
  font-weight: 500;
}

.cell-bad {
  color: #a33;
}

.cell-good {
  color: #2a7a2a;
}

.cell-ld {
  color: #8a7000;
}

.cell-md {
  color: #b05a00;
}

.cell-hd {
  color: #b02020;
}

.cell-dd {
  color: #6a0000;
  font-weight: 700;
}

.footnotes {
  margin: 0.4rem 0 0;
  padding: 0;
  list-style: none;
  font-size: 0.65rem;
  color: var(--color-text-muted);
  line-height: 1.4;
}
</style>
