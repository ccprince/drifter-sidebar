import type { TableData } from '../types/game'

export const SUIT_ICONS = [
  '✕',
  '<span style="font-size:1.3em">♣</span>',
  '<span style="font-size:1.3em">♦</span>',
  '<span style="font-size:1.3em">♥</span>',
  '<span style="font-size:1.3em">♠</span>',
]
const SUIT_LABELS = ['None', 'Low', 'Moderate', 'High', 'Highest']

export const combatTable: TableData = {
  columnGroup: 'Weapon Suit',
  columns: SUIT_LABELS,
  columnIcons: SUIT_ICONS,
  rows: [
    { roll: '< 2', values: ['Miss**', 'Miss**', 'Miss**', 'Miss**', 'Miss**'] },
    { roll: '2', values: ['Miss', 'Miss', 'Miss', 'Miss', 'Miss'] },
    { roll: '3-4', values: ['Miss', 'Miss', 'Miss', 'Miss', 'LW'] },
    { roll: '5', values: ['Miss', 'LW', 'LW', 'LW', 'MW'] },
    { roll: '6-7', values: ['LW', 'LW', 'LW', 'MW', 'HW'] },
    { roll: '8-9', values: ['LW', 'MW', 'MW', 'HW', 'DW'] },
    { roll: '10', values: ['MW', 'MW', 'HW', 'DW', 'D'] },
    { roll: '11+', values: ['MW*', 'HW*', 'D*', 'D*', 'D*'] },
  ],
  footnotes: [
    '* Fast! — attacker immediately gets another attack.',
    '** Countered! — attacker immediately takes a LW.',
  ],
}

export const skillTable: TableData = {
  columnGroup: 'Difficulty Suit',
  columns: ['Low', 'Moderate', 'High', 'Highest'],
  columnIcons: ['♣', '♦', '♥', '♠'],
  rows: [
    { roll: '< 2', values: ['Fail*', 'Fail*', 'Fail*', 'Fail*'] },
    { roll: '2', values: ['Fail', 'Fail', 'Fail', 'Fail'] },
    { roll: '3-4', values: ['Pass', 'Fail', 'Fail', 'Fail'] },
    { roll: '5', values: ['Pass', 'Pass', 'Fail', 'Fail'] },
    { roll: '6-7', values: ['Pass', 'Pass', 'Pass', 'Fail'] },
    { roll: '8-9', values: ['Pass', 'Pass', 'Pass', 'Pass'] },
    { roll: '10+', values: ['Pass', 'Pass', 'Pass', 'Pass'] },
  ],
  footnotes: ['* Immediately gain 1 Karma Point (Max of 4).'],
}

export const lootTable: TableData = {
  columnGroup: 'Loot Suit',
  columns: SUIT_LABELS,
  columnIcons: SUIT_ICONS,
  rows: [
    { roll: '1', values: ['$0', '$0', '$0', '$1', '$2'] },
    { roll: '2', values: ['$0', '$0', '$2', '$3', '$4'] },
    { roll: '3-4', values: ['$0', '$1', '$8*', '$12*', '$15'] },
    { roll: '5-6', values: ['$1', '$4*', '$12', '$15', '$20'] },
    { roll: '7-8', values: ['$2*', '$8', '$15', '$20', '$30'] },
    { roll: '9', values: ['$4', 'Q', 'Q', 'K', '$45'] },
    { roll: '10', values: ['Q', 'K', 'A', 'A', '$150*'] },
  ],
  footnotes: [
    "* There's more! Roll again on the same suit.",
    'For Q, K, A results, roll on the Loot Event Table.',
  ],
}

export const lootEventTable: TableData = {
  columnGroup: '',
  dieLabel: 'D6',
  columns: ['Q', 'K', 'A'],
  rows: [
    { roll: '1', values: ['E023', '$8', '$12'] },
    { roll: '2-4', values: ['E009', '$15', '$20'] },
    { roll: '5', values: ['E010', 'E019', 'E019'] },
    { roll: '6', values: ['E040', 'E040', 'E040'] },
  ],
  footnotes: [],
}
