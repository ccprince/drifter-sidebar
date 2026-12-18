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

const STORAGE_KEY = 'drifter-sidebar'

function emptyPoi(): PoiEntry {
  return { name: '', hex: '', event: '' }
}

function emptyEquipment(): EquipmentEntry {
  return { name: '', event: '' }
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
  const equipment = ref<EquipmentEntry[]>(Array.from({ length: 5 }, emptyEquipment))
  const weapons = ref<WeaponEntry[]>(defaultWeapons(defaultVariant!))
  const armor = ref<ArmorEntry>(emptyArmor())

  const variant = computed(() => variants.find((v) => v.id === variantId.value)!)

  function selectVariant(id: GameVariant) {
    variantId.value = id
    statusIndex.value = 0
    lastEvent.value = null
    poi.value = Array.from({ length: 5 }, emptyPoi)
    equipment.value = Array.from({ length: 5 }, emptyEquipment)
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

  function updateEquipment(index: number, updates: Partial<EquipmentEntry>) {
    equipment.value[index] = { ...equipment.value[index], ...updates } as EquipmentEntry
    persist()
  }

  function clearEquipment(index: number) {
    equipment.value[index] = emptyEquipment()
    persist()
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
        equipment?: EquipmentEntry[]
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
      if (Array.isArray(data.equipment) && data.equipment.length === 5) {
        equipment.value = data.equipment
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
    updateEquipment,
    clearEquipment,
    updateWeapon,
    resetWeapon,
    updateArmor,
    clearArmor,
  }
})
