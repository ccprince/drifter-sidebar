import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useGameStore } from '../game'

describe('game store weapons', () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
  })

  it('starts Drifter with Fists (x) and Pistol (diamond) plus two blank slots', () => {
    const store = useGameStore()
    expect(store.weapons).toEqual([
      { name: 'Fists', symbol: 0 },
      { name: 'Pistol', symbol: 2 },
      { name: '', symbol: null },
      { name: '', symbol: null },
    ])
  })

  it('allows a slot symbol to be unselected and persists that', () => {
    const store = useGameStore()
    store.updateWeapon(1, { symbol: null })
    setActivePinia(createPinia())
    expect(useGameStore().weapons[1]).toEqual({ name: 'Pistol', symbol: null })
  })

  it('uses three slots with Ray Gun for Star Drifter', () => {
    const store = useGameStore()
    store.selectVariant('star-drifter')
    expect(store.weapons).toHaveLength(3)
    expect(store.weapons[0]).toEqual({ name: 'Ray Gun', symbol: 0 })
    expect(store.variant.hasArmor).toBe(false)
  })

  it('uses one weapon slot plus armor for Adventurer', () => {
    const store = useGameStore()
    store.selectVariant('adventurer')
    expect(store.weapons).toEqual([{ name: '', symbol: null }])
    expect(store.variant.hasArmor).toBe(true)
    store.updateArmor({ name: 'Chain Mail', event: 'E042' })
    expect(store.armor).toEqual({ name: 'Chain Mail', event: 'E042' })
  })

  it('resets a weapon slot to its default without touching the variant config', () => {
    const store = useGameStore()
    store.updateWeapon(1, { name: 'Rifle', symbol: 4 })
    expect(store.variant.weaponSlots[1]).toEqual({ name: 'Pistol', symbol: 2 })
    store.resetWeapon(1)
    expect(store.weapons[1]).toEqual({ name: 'Pistol', symbol: 2 })
  })

  it('persists weapons and armor across reloads', () => {
    const store = useGameStore()
    store.selectVariant('adventurer')
    store.updateWeapon(0, { name: 'Sword', symbol: 3 })
    store.updateArmor({ name: 'Leather', event: 'E010' })

    setActivePinia(createPinia())
    const reloaded = useGameStore()
    expect(reloaded.variantId).toBe('adventurer')
    expect(reloaded.weapons).toEqual([{ name: 'Sword', symbol: 3 }])
    expect(reloaded.armor).toEqual({ name: 'Leather', event: 'E010' })
  })

  it('falls back to variant defaults when stored weapons are missing', () => {
    localStorage.setItem('drifter-sidebar', JSON.stringify({ variantId: 'star-drifter' }))
    const store = useGameStore()
    expect(store.weapons[0]).toEqual({ name: 'Ray Gun', symbol: 0 })
  })
})

describe('game store equipment', () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
  })

  it('starts with no items and one blank row when there is no item limit', () => {
    const store = useGameStore()
    expect(store.equipment).toEqual([])
    expect(store.blankEquipmentRows).toBe(1)
    store.addEquipment({ name: 'Rope' })
    store.addEquipment({ name: 'Lamp' })
    expect(store.blankEquipmentRows).toBe(1)
    expect(store.equipment).toHaveLength(2)
  })

  it('turns an xN suffix into a quantity when the name is committed', () => {
    const store = useGameStore()
    store.addEquipment({ name: 'Apple x30' })
    expect(store.commitEquipmentName(0)).toBe(false)
    expect(store.equipment[0]).toEqual({ name: 'Apple', event: '', qty: 30 })
  })

  it('removes an item entirely regardless of quantity', () => {
    const store = useGameStore()
    store.addEquipment({ name: 'Apple x3' })
    store.commitEquipmentName(0)
    store.addEquipment({ name: 'Rope' })
    store.removeEquipment(0)
    expect(store.equipment).toEqual([{ name: 'Rope', event: '', qty: 1 }])
  })

  it('prunes an item whose text was erased', () => {
    const store = useGameStore()
    store.addEquipment({ name: 'R' })
    store.updateEquipment(0, { name: '' })
    store.pruneEquipment(0)
    expect(store.equipment).toEqual([])
  })

  it('caps Adventurer at five items counting quantities', () => {
    const store = useGameStore()
    store.selectVariant('adventurer')
    expect(store.blankEquipmentRows).toBe(5)
    store.addEquipment({ name: 'Potion x2' })
    store.commitEquipmentName(0)
    expect(store.blankEquipmentRows).toBe(3)

    store.addEquipment({ name: 'Arrow x9' })
    expect(store.commitEquipmentName(1)).toBe(true)
    expect(store.equipment[1]!.qty).toBe(3)
    expect(store.blankEquipmentRows).toBe(0)

    expect(store.setEquipmentQty(0, 3)).toBe(true)
    expect(store.equipment[0]!.qty).toBe(2)
    store.addEquipment({ name: 'Key' })
    expect(store.equipment).toHaveLength(2)

    store.setEquipmentQty(1, 1)
    expect(store.blankEquipmentRows).toBe(2)
    expect(store.maxEquipmentQty(0)).toBe(4)
  })

  it('migrates the old fixed five-slot format', () => {
    localStorage.setItem(
      'drifter-sidebar',
      JSON.stringify({
        variantId: 'drifter',
        equipment: [
          { name: 'Rope', event: '' },
          { name: '', event: '' },
          { name: '', event: 'E012' },
          { name: '', event: '' },
          { name: '', event: '' },
        ],
      }),
    )
    const store = useGameStore()
    expect(store.equipment).toEqual([
      { name: 'Rope', event: '', qty: 1 },
      { name: '', event: 'E012', qty: 1 },
    ])
  })

  it('persists quantities across reloads', () => {
    const store = useGameStore()
    store.addEquipment({ name: 'Apple x4' })
    store.commitEquipmentName(0)
    setActivePinia(createPinia())
    expect(useGameStore().equipment).toEqual([{ name: 'Apple', event: '', qty: 4 }])
  })
})
