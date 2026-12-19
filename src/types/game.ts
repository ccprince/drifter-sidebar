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
  /** Maximum total number of items (counting quantities), or null for no limit */
  itemLimit: number | null
  weaponsLabel: string
  weaponSymbols: string[]
  weaponSlots: WeaponEntry[]
  hasArmor: boolean
}

export interface PoiEntry {
  name: string
  hex: string
  event: string
}

export interface EquipmentEntry {
  name: string
  event: string
  /** How many of this item the player has; always at least 1 */
  qty: number
}

export interface WeaponEntry {
  name: string
  /** Index into the variant's weaponSymbols, or null when no symbol is selected */
  symbol: number | null
}

export interface ArmorEntry {
  name: string
  event: string
}
