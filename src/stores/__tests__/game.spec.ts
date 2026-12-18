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
