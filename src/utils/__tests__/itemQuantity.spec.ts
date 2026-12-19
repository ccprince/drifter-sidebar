import { describe, expect, it } from 'vitest'
import { parseQuantity } from '../itemQuantity'

describe('parseQuantity', () => {
  it('splits a trailing xN suffix off the name', () => {
    expect(parseQuantity('Apple x3')).toEqual({ name: 'Apple', qty: 3 })
    expect(parseQuantity('Rope X 12')).toEqual({ name: 'Rope', qty: 12 })
    expect(parseQuantity('Torch ×2')).toEqual({ name: 'Torch', qty: 2 })
  })

  it('ignores names that merely end in a number', () => {
    expect(parseQuantity('Mk 2 Blaster')).toEqual({ name: 'Mk 2 Blaster', qty: null })
    expect(parseQuantity('Medkit 2000')).toEqual({ name: 'Medkit 2000', qty: null })
    expect(parseQuantity('Box3')).toEqual({ name: 'Box3', qty: null })
    expect(parseQuantity('x3')).toEqual({ name: 'x3', qty: null })
  })
})
