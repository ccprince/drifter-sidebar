import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { GameVariant, PoiEntry, EquipmentEntry } from '../types/game'
import { variants, defaultVariant } from '../data/variants'

const STORAGE_KEY = 'drifter-sidebar'

function emptyPoi(): PoiEntry {
  return { name: '', hex: '', event: '' }
}

function emptyEquipment(): EquipmentEntry {
  return { name: '', event: '' }
}

export const useGameStore = defineStore('game', () => {
  const variantId = ref<GameVariant>(defaultVariant!.id)
  const statusIndex = ref(0)
  const lastEvent = ref<string | null>(null)
  const poi = ref<PoiEntry[]>(Array.from({ length: 5 }, emptyPoi))
  const equipment = ref<EquipmentEntry[]>(Array.from({ length: 5 }, emptyEquipment))

  const variant = computed(() => variants.find((v) => v.id === variantId.value)!)

  function selectVariant(id: GameVariant) {
    variantId.value = id
    statusIndex.value = 0
    lastEvent.value = null
    poi.value = Array.from({ length: 5 }, emptyPoi)
    equipment.value = Array.from({ length: 5 }, emptyEquipment)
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

  function persist() {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        variantId: variantId.value,
        statusIndex: statusIndex.value,
        poi: poi.value,
        equipment: equipment.value,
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
      }
      if (data.variantId && variants.some((v) => v.id === data.variantId)) {
        variantId.value = data.variantId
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
    } catch {
      // ignore malformed storage
    }
  }

  load()

  return { variantId, statusIndex, lastEvent, poi, equipment, variant, selectVariant, setStatus, setLastEvent, updatePoi, clearPoi, updateEquipment, clearEquipment }
})
