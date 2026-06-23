export type GameVariant = 'drifter' | 'star-drifter' | 'adventurer'

export interface TableRow {
  roll: string
  values: string[]
}

export interface TableData {
  columnGroup: string
  columns: string[]
  columnIcons?: string[]
  dieLabel?: string
  rows: TableRow[]
  footnotes: string[]
}

export interface TableConfig {
  id: string
  label: string
  data?: TableData
}

export interface VariantConfig {
  id: GameVariant
  name: string
  statusLabel: string
  statusOptions: string[]
  tables: TableConfig[]
  poiLabel: string
  equipmentLabel: string
}

export interface PoiEntry {
  name: string
  hex: string
  event: string
}

export interface EquipmentEntry {
  name: string
  event: string
}
