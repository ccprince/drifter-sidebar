<script setup lang="ts">
import type { TableData } from '../types/game'

const props = defineProps<{ data: TableData }>()

function cellClass(value: string): string {
  const base = value.replace(/^\*+/, '').replace(/\*+$/, '')
  if (base === 'MISS' || base === 'Miss' || base === 'FAIL' || base === 'Fail') return 'cell-bad'
  if (base === 'PASS' || base === 'Pass') return 'cell-good'
  if (base === 'LD' || base === 'LW') return 'cell-ld'
  if (base === 'MD' || base === 'MW') return 'cell-md'
  if (base === 'HD' || base === 'HW') return 'cell-hd'
  if (base === 'DD' || base === 'DW' || base === 'D') return 'cell-dd'
  return ''
}

function cellParts(value: string): { text: string; leadingSup: string; trailingSup: string } {
  const leading = value.match(/^(\*+)(.+)$/)
  if (leading?.[1] !== undefined && leading?.[2] !== undefined) {
    return { text: leading[2], leadingSup: leading[1], trailingSup: '' }
  }
  const trailing = value.match(/^(.+?)(\*+)$/)
  if (trailing?.[1] !== undefined && trailing?.[2] !== undefined) {
    return { text: trailing[1], leadingSup: '', trailingSup: trailing[2] }
  }
  return { text: value, leadingSup: '', trailingSup: '' }
}

const dieLabel = () => props.data.dieLabel ?? 'D10'
const hasGroup = () => !!props.data.columnGroup
</script>

<template>
  <div class="ref-table-wrap">
    <table class="ref-table">
      <thead>
        <tr v-if="hasGroup()">
          <th class="roll-col" rowspan="2">{{ dieLabel() }}</th>
          <th :colspan="props.data.columns.length" class="group-header">
            {{ props.data.columnGroup }}
          </th>
        </tr>
        <tr>
          <th v-if="!hasGroup()" class="roll-col">{{ dieLabel() }}</th>
          <th v-for="(col, i) in props.data.columns" :key="i" class="col-header">
            <template v-if="props.data.columnIcons">
              <div class="col-icon">
                <span v-if="props.data.columnIcons[i]?.startsWith('<')" v-html="props.data.columnIcons[i]" />
                <template v-else>{{ props.data.columnIcons[i] }}</template>
              </div>
              <div v-if="col" class="col-text">{{ col }}</div>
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
            <template v-if="cellParts(val).leadingSup || cellParts(val).trailingSup">
              <sup v-if="cellParts(val).leadingSup">{{ cellParts(val).leadingSup }}</sup>
              {{ cellParts(val).text
              }}<sup v-if="cellParts(val).trailingSup">{{ cellParts(val).trailingSup }}</sup>
            </template>
            <template v-else>{{ val }}</template>
          </td>
        </tr>
      </tbody>
    </table>
    <ul v-if="props.data.footnotes.length" class="footnotes">
      <li v-for="note in props.data.footnotes" :key="note" class="footnote-item">
        <span class="footnote-marker">{{ note.match(/^\*+/)?.[0] ?? '' }}</span>
        <span>{{ note.replace(/^\*+/, '') }}</span>
      </li>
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
  font-size: 0.94rem;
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
  font-size: 0.91rem;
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
  color: #b89400;
}

.cell-md {
  color: #d06600;
}

.cell-hd {
  color: #cc2828;
}

.cell-dd {
  color: #a80000;
  font-weight: 700;
}

.footnotes {
  margin: 0.4rem 0 0;
  padding: 0;
  list-style: none;
  font-size: 0.91rem;
  color: var(--color-text-muted);
  line-height: 1.4;
}

.footnote-item {
  display: flex;
}

.footnote-marker {
  flex-shrink: 0;
  width: 1.4em;
  text-align: right;
  padding-right: 0.25em;
}
</style>
