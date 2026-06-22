import type { TableData } from '../types/game'

export const combatTable: TableData = {
  columnGroup: 'Weapon',
  columns: ['\u{1F7C0}', '\u{1F7C4}', '✶', '✹'],
  rows: [
    { roll: '< -1', values: ['MISS*', 'MISS*', 'MISS*', 'MISS*'] },
    { roll: '0', values: ['MISS**', 'MISS**', 'MISS**', 'MISS**'] },
    { roll: '1-4', values: ['MISS', 'MISS', 'MISS', 'MISS'] },
    { roll: '5', values: ['MISS', 'LD', 'LD', 'LD'] },
    { roll: '6', values: ['LD', 'LD', 'LD', 'LD'] },
    { roll: '7', values: ['LD', 'LD', 'LD', 'MD'] },
    { roll: '8', values: ['MD', 'MD', 'MD', 'MD'] },
    { roll: '9', values: ['MD', 'MD', 'HD', 'HD'] },
    { roll: '10', values: ['HD', 'HD', 'HD', 'HD'] },
    { roll: '11+', values: ['DD***', 'DD***', 'D***', 'D***'] },
  ],
  footnotes: [
    '* Countered! Attacker immediately takes Light DMG.',
    '** Weapon degraded! Attacker\'s Weapon is downgraded one Star.',
    '*** Swift! Attacker immediately gets another attack.',
  ],
}

export const skillTable: TableData = {
  columnGroup: 'Difficulty',
  columns: ['Easy', 'Moderate', 'Hard', 'Hardest'],
  columnIcons: ['\u{1F7C0}', '\u{1F7C4}', '✶', '✹'],
  rows: [
    { roll: '< 0', values: ['FAIL*', 'FAIL*', 'FAIL*', 'FAIL*'] },
    { roll: '1-3', values: ['FAIL', 'FAIL', 'FAIL', 'FAIL'] },
    { roll: '4', values: ['PASS', 'FAIL', 'FAIL', 'FAIL'] },
    { roll: '5', values: ['PASS*', 'PASS*', 'FAIL*', 'FAIL*'] },
    { roll: '6', values: ['PASS', 'PASS', 'PASS', 'FAIL'] },
    { roll: '7', values: ['PASS', 'PASS', 'PASS', 'PASS'] },
    { roll: '8', values: ['PASS', 'PASS', 'PASS', 'PASS'] },
    { roll: '9', values: ['PASS', 'PASS', 'PASS', 'PASS'] },
    { roll: '10+', values: ['PASS', 'PASS', 'PASS', 'PASS'] },
  ],
  footnotes: ['* +1 Destiny Point (maximum of 4)'],
}

export const lucreTable: TableData = {
  columnGroup: 'Lucre ₺',
  columns: ['\u{1F7C0}', '\u{1F7C4}', '✶', '✹'],
  rows: [
    { roll: '1', values: ['₺0', '₺0', '₺1', '₺1'] },
    { roll: '2', values: ['₺1*', '₺2*', '₺3*', '₺5*'] },
    { roll: '3-4', values: ['₺2**', '₺4**', '₺6**', '₺8**'] },
    { roll: '5-6', values: ['₺4', '₺6', '₺8', '₺12'] },
    { roll: '7', values: ['₺6', '₺9', '₺12', '₺15'] },
    { roll: '8', values: ['₺8', '₺12', '₺15', '₺20'] },
    { roll: '9', values: ['₺10', '₺15', '₺20', '₺25'] },
    { roll: '10', values: ['E105', 'E105', 'E105', 'E105'] },
  ],
  footnotes: [
    '* There\'s more! Roll again under the same star.',
    '** +1 Destiny Point (Maximum of 4)',
  ],
}
