import type { VariantConfig } from '../types/game'
import { combatTable, skillTable, lucreTable } from './starDrifterTables'

export const variants: VariantConfig[] = [
  {
    id: 'drifter',
    name: 'Drifter',
    statusLabel: 'Bounty',
    statusOptions: ['None', '♣', '♦', '♥', '♠'],
    tables: [
      { id: 'combat', label: 'Combat' },
      { id: 'skill', label: 'Skill' },
      { id: 'treasure', label: 'Treasure' },
    ],
  },
  {
    id: 'star-drifter',
    name: 'Star Drifter',
    statusLabel: 'Notoriety',
    statusOptions: ['None', '1', '2', '3', '4'],
    tables: [
      { id: 'combat', label: 'Combat', data: combatTable },
      { id: 'skill', label: 'Skill', data: skillTable },
      { id: 'lucre', label: 'Lucre', data: lucreTable },
    ],
  },
  {
    id: 'adventurer',
    name: 'Adventurer',
    statusLabel: 'Aura Shield',
    statusOptions: ['None', '1', '2', '3', '4'],
    tables: [
      { id: 'combat', label: 'Combat' },
      { id: 'skill', label: 'Skill' },
      { id: 'treasure', label: 'Treasure' },
    ],
  },
]

export const defaultVariant = variants[0]
