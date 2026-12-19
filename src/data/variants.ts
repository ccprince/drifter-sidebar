import type { VariantConfig } from '../types/game'
import {
  combatTable as drifterCombat,
  skillTable as drifterSkill,
  lootTable as drifterLoot,
  lootEventTable as drifterLootEvents,
  SUIT_ICONS,
} from './drifterTables'
import { combatTable as starCombat, skillTable as starSkill, lucreTable } from './starDrifterTables'
import {
  combatTable as advCombat,
  skillTable as advSkill,
  treasureTable as advTreasure,
  SHIELDS,
} from './adventurerTables'

const STAR_ICONS = ['\u{1F7C0}', '\u{1F7C4}', '✶', '✹'].map(
  (s) =>
    `<svg xmlns="http://www.w3.org/2000/svg" width="1.3em" height="1.3em" style="display:block;overflow:visible" aria-hidden="true"><text x="50%" y="50%" text-anchor="middle" dominant-baseline="central" font-size="1.3em" font-family="Noto Sans Symbols 2,sans-serif" fill="currentColor">${s}</text></svg>`,
)

export const variants: VariantConfig[] = [
  {
    id: 'drifter',
    name: 'Drifter',
    statusLabel: 'Bounty',
    statusOptions: SUIT_ICONS,
    poiLabel: 'Points of Interest',
    equipmentLabel: 'Equipment',
    itemLimit: null,
    weaponsLabel: 'Weapons',
    weaponSymbols: SUIT_ICONS,
    weaponSlots: [
      { name: 'Fists', symbol: 0 },
      { name: 'Pistol', symbol: 2 },
      { name: '', symbol: null },
      { name: '', symbol: null },
    ],
    hasArmor: false,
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
    statusOptions: STAR_ICONS,
    poiLabel: 'Sectors of Interest',
    equipmentLabel: 'Auxiliary',
    itemLimit: null,
    weaponsLabel: 'Weapons',
    weaponSymbols: STAR_ICONS,
    weaponSlots: [
      { name: 'Ray Gun', symbol: 0 },
      { name: '', symbol: null },
      { name: '', symbol: null },
    ],
    hasArmor: false,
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
    statusOptions: SHIELDS.slice(1),
    poiLabel: 'Points of Interest',
    equipmentLabel: 'Items',
    itemLimit: 5,
    weaponsLabel: 'Weapon & Armor',
    weaponSymbols: SHIELDS,
    weaponSlots: [{ name: '', symbol: null }],
    hasArmor: true,
    tables: [
      { id: 'combat', label: 'Combat', data: advCombat },
      { id: 'skill', label: 'Skill', data: advSkill },
      { id: 'treasure', label: 'Treasure', data: advTreasure },
    ],
  },
]

export const defaultVariant = variants[0]
