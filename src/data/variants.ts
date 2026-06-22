import type { VariantConfig } from '../types/game'
import {
  combatTable as drifterCombat,
  skillTable as drifterSkill,
  lootTable as drifterLoot,
  lootEventTable as drifterLootEvents,
} from './drifterTables'
import { combatTable as starCombat, skillTable as starSkill, lucreTable } from './starDrifterTables'
import {
  combatTable as advCombat,
  skillTable as advSkill,
  treasureTable as advTreasure,
} from './adventurerTables'

export const variants: VariantConfig[] = [
  {
    id: 'drifter',
    name: 'Drifter',
    statusLabel: 'Bounty',
    statusOptions: ['None', '♣', '♦', '♥', '♠'],
    tables: [
      { id: 'combat', label: 'Combat', data: drifterCombat },
      { id: 'skill', label: 'Skill', data: drifterSkill },
      { id: 'loot', label: 'Loot', data: drifterLoot },
      { id: 'loot-events', label: 'Loot Events', data: drifterLootEvents },
    ],
  },
  {
    id: 'star-drifter',
    name: 'Star Drifter',
    statusLabel: 'Notoriety',
    statusOptions: ['None', '1', '2', '3', '4'],
    tables: [
      { id: 'combat', label: 'Combat', data: starCombat },
      { id: 'skill', label: 'Skill', data: starSkill },
      { id: 'lucre', label: 'Lucre', data: lucreTable },
    ],
  },
  {
    id: 'adventurer',
    name: 'Adventurer',
    statusLabel: 'Aura Shield',
    statusOptions: ['None', '1', '2', '3', '4'],
    tables: [
      { id: 'combat', label: 'Combat', data: advCombat },
      { id: 'skill', label: 'Skill', data: advSkill },
      { id: 'treasure', label: 'Treasure', data: advTreasure },
    ],
  },
]

export const defaultVariant = variants[0]
