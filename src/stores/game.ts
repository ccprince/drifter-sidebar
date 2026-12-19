import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type {
  GameVariant,
  PoiEntry,
  EquipmentEntry,
  WeaponEntry,
  ArmorEntry,
  VariantConfig,
} from '../types/game'
import { variants, defaultVariant } from '../data/variants'
import { parseQuantity } from '../utils/itemQuantity'

const STORAGE_KEY = 'drifter-sidebar'

function emptyPoi(): PoiEntry {
  return { name: '', hex: '', event: '' }
}

function isEmptyEquipment(e: EquipmentEntry): boolean {
  return !e.name && !e.event
}

/** Read stored equipment, dropping blank slots left over from the old fixed five-slot format. */
function loadEquipment(raw: unknown[]): EquipmentEntry[] {
  return raw.flatMap((e) => {
    if (typeof e !== 'object' || e === null) return []
    const { name, event, qty } = e as Partial<EquipmentEntry>
    if (typeof name !== 'string' || typeof event !== 'string') return []
    const entry = {
      name,
      event,
      qty: typeof qty === 'number' && Number.isInteger(qty) && qty >= 1 ? qty : 1,
    }
    return isEmptyEquipment(entry) ? [] : [entry]
  })
}

function defaultWeapons(v: VariantConfig): WeaponEntry[] {
  return v.weaponSlots.map((w) => ({ ...w }))
}

function emptyArmor(): ArmorEntry {
  return { name: '', event: '' }
}

function isValidWeapon(w: unknown, v: VariantConfig): w is WeaponEntry {
  if (typeof w !== 'object' || w === null) return false
  const { name, symbol } = w as Partial<WeaponEntry>
  if (typeof name !== 'string') return false
  if (symbol === null) return true
  return (
    typeof symbol === 'number' &&
    Number.isInteger(symbol) &&
    symbol >= 0 &&
    symbol < v.weaponSymbols.length
  )
}

export const useGameStore = defineStore('game', () => {
  const variantId = ref<GameVariant>(defaultVariant!.id)
  const statusIndex = ref(0)
  const lastEvent = ref<string | null>(null)
  const poi = ref<PoiEntry[]>(Array.from({ length: 5 }, emptyPoi))
  const equipment = ref<EquipmentEntry[]>([])
  const weapons = ref<WeaponEntry[]>(defaultWeapons(defaultVariant!))
  const armor = ref<ArmorEntry>(emptyArmor())

  const variant = computed(() => variants.find((v) => v.id === variantId.value)!)

  function selectVariant(id: GameVariant) {
    variantId.value = id
    statusIndex.value = 0
    lastEvent.value = null
    poi.value = Array.from({ length: 5 }, emptyPoi)
    equipment.value = []
    weapons.value = defaultWeapons(variant.value)
    armor.value = emptyArmor()
    persist()
  }

  function setStatus(index: number) {
    statusIndex.value = index
    lastEvent.value = null
    persist()
  }

  function setLastEvent(event: string | null) {
    lastEvent.value = event
  }

  function updatePoi(index: number, updates: Partial<PoiEntry>) {
    poi.value[index] = { ...poi.value[index], ...updates } as PoiEntry
    persist()
  }

  function clearPoi(index: number) {
    poi.value[index] = emptyPoi()
    persist()
  }

  /** Total number of items carried, counting quantities. */
  const equipmentTotal = computed(() => equipment.value.reduce((sum, e) => sum + e.qty, 0))

  /** Number of blank rows to show after the items. */
  const blankEquipmentRows = computed(() => {
    const limit = variant.value.itemLimit
    return limit === null ? 1 : Math.max(0, limit - equipmentTotal.value)
  })

  /** Largest quantity the item at index may have without exceeding the item limit. */
  function maxEquipmentQty(index: number): number {
    const limit = variant.value.itemLimit
    if (limit === null) return Infinity
    const own = equipment.value[index]?.qty ?? 0
    return Math.max(1, limit - (equipmentTotal.value - own))
  }

  /** Start a new item from a blank row. Does nothing if the item limit is reached. */
  function addEquipment(updates: Partial<Pick<EquipmentEntry, 'name' | 'event'>>) {
    const limit = variant.value.itemLimit
    if (limit !== null && equipmentTotal.value >= limit) return
    equipment.value.push({ name: '', event: '', qty: 1, ...updates })
    persist()
  }

  function updateEquipment(
    index: number,
    updates: Partial<Pick<EquipmentEntry, 'name' | 'event'>>,
  ) {
    equipment.value[index] = { ...equipment.value[index], ...updates } as EquipmentEntry
    persist()
  }

  /** Set an item's quantity, clamped to [1, limit]. Returns true if the value was clamped. */
  function setEquipmentQty(index: number, qty: number): boolean {
    const entry = equipment.value[index]
    if (!entry) return false
    const clamped = Math.min(Math.max(1, qty), maxEquipmentQty(index))
    entry.qty = clamped
    persist()
    return clamped !== qty
  }

  /**
   * Finish editing an item's name: a trailing "xN" becomes the quantity.
   * Returns true if the quantity had to be clamped to fit the item limit.
   */
  function commitEquipmentName(index: number): boolean {
    const entry = equipment.value[index]
    if (!entry) return false
    const { name, qty } = parseQuantity(entry.name)
    if (qty === null) return false
    entry.name = name
    return setEquipmentQty(index, qty)
  }

  /** Remove an item entirely, whatever its quantity. */
  function removeEquipment(index: number) {
    equipment.value.splice(index, 1)
    persist()
  }

  /** Remove the item at index if its name and event have both been erased. */
  function pruneEquipment(index: number) {
    const entry = equipment.value[index]
    if (entry && isEmptyEquipment(entry)) removeEquipment(index)
  }

  function updateWeapon(index: number, updates: Partial<WeaponEntry>) {
    weapons.value[index] = { ...weapons.value[index], ...updates } as WeaponEntry
    persist()
  }

  /** Reset a weapon slot to its starting state (e.g. "Pistol" / ♦ in Drifter). */
  function resetWeapon(index: number) {
    weapons.value[index] = { ...variant.value.weaponSlots[index]! }
    persist()
  }

  function updateArmor(updates: Partial<ArmorEntry>) {
    armor.value = { ...armor.value, ...updates }
    persist()
  }

  function clearArmor() {
    armor.value = emptyArmor()
    persist()
  }

  function persist() {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        variantId: variantId.value,
        statusIndex: statusIndex.value,
        poi: poi.value,
        equipment: equipment.value,
        weapons: weapons.value,
        armor: armor.value,
      }),
    )
  }

  function load() {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return
    try {
      const data = JSON.parse(raw) as {
        variantId?: GameVariant
        statusIndex?: number
        poi?: PoiEntry[]
        equipment?: unknown[]
        weapons?: unknown[]
        armor?: ArmorEntry
      }
      if (data.variantId && variants.some((v) => v.id === data.variantId)) {
        variantId.value = data.variantId
        weapons.value = defaultWeapons(variant.value)
      }
      if (
        typeof data.statusIndex === 'number' &&
        data.statusIndex >= 0 &&
        data.statusIndex < variant.value.statusOptions.length
      ) {
        statusIndex.value = data.statusIndex
      }
      if (Array.isArray(data.poi) && data.poi.length === 5) {
        poi.value = data.poi
      }
      if (Array.isArray(data.equipment)) {
        equipment.value = loadEquipment(data.equipment)
      }
      const v = variant.value
      if (
        Array.isArray(data.weapons) &&
        data.weapons.length === v.weaponSlots.length &&
        data.weapons.every((w) => isValidWeapon(w, v))
      ) {
        weapons.value = data.weapons as WeaponEntry[]
      }
      if (
        data.armor &&
        typeof data.armor.name === 'string' &&
        typeof data.armor.event === 'string'
      ) {
        armor.value = data.armor
      }
    } catch {
      // ignore malformed storage
    }
  }

  load()

  return {
    variantId,
    statusIndex,
    lastEvent,
    poi,
    equipment,
    weapons,
    armor,
    variant,
    selectVariant,
    setStatus,
    setLastEvent,
    updatePoi,
    clearPoi,
    equipmentTotal,
    blankEquipmentRows,
    maxEquipmentQty,
    addEquipment,
    updateEquipment,
    setEquipmentQty,
    commitEquipmentName,
    removeEquipment,
    pruneEquipment,
    updateWeapon,
    resetWeapon,
    updateArmor,
    clearArmor,
  }
})
