export type GameVariant = 'drifter' | 'star-drifter' | 'adventurer'

export interface TableConfig {
  id: string
  label: string
}

export interface VariantConfig {
  id: GameVariant
  name: string
  statusLabel: string
  statusOptions: string[]
  tables: TableConfig[]
}

export interface PoiEntry {
  name: string
  hex: string
  event: string
}
