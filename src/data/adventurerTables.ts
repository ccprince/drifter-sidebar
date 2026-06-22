import type { TableData } from '../types/game'

const P = 'M 1,1 L 15,1 L 15,13 L 8,19 L 1,13 Z'
const CP = `style="clip-path: path('${P}')"`
const FILL = `<path d="${P}" fill="white" stroke="currentColor" stroke-width="1.5"/>`
const bar = (x1: number, y1: number, x2: number, y2: number) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="black" stroke-width="2.5" ${CP}/>`
const svg = (inner: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 20" style="height:18px;width:auto;vertical-align:middle">${inner}</svg>`

export const SHIELDS = [
  // None: outline only
  svg(`<path d="${P}" fill="none" stroke="currentColor" stroke-width="1.5"/>`),
  // Low: filled
  svg(FILL),
  // Moderate: filled + NW→SE diagonal bar
  svg(`${FILL}${bar(0, 0, 16, 21)}`),
  // High: filled + crossed diagonal bars
  svg(`${FILL}${bar(0, 0, 16, 21)}${bar(16, 0, 0, 21)}`),
  // Highest: filled + crossed diagonals + vertical bar
  svg(`${FILL}${bar(0, 0, 16, 21)}${bar(16, 0, 0, 21)}${bar(8, 0, 8, 21)}`),
]

const SHIELD_LABELS = ['None', 'Low', 'Moderate', 'High', 'Highest']

export const combatTable: TableData = {
  columnGroup: 'Weapon',
  dieLabel: 'D12',
  columns: SHIELD_LABELS,
  columnIcons: SHIELDS,
  rows: [
    { roll: '< 1', values: ['MISS*', 'MISS*', 'MISS*', 'MISS*', 'MISS*'] },
    { roll: '2-4', values: ['MISS', 'MISS', 'MISS', 'MISS', 'MISS'] },
    { roll: '5', values: ['MISS', 'MISS', 'MISS', 'MISS', 'MISS'] },
    { roll: '6', values: ['MISS', 'LW', 'LW', 'LW', 'LW'] },
    { roll: '7', values: ['LW', 'LW', 'LW', 'LW', 'MW'] },
    { roll: '8', values: ['LW', 'LW', 'LW', 'MW', 'MW'] },
    { roll: '9', values: ['LW', 'LW', 'MW', 'MW', 'MW'] },
    { roll: '10', values: ['LW', 'MW', 'MW', 'HW', 'HW'] },
    { roll: '11', values: ['MW', 'MW', 'HW', 'HW', 'HW'] },
    { roll: '12', values: ['HW', 'HW', 'HW', 'HW', 'HW'] },
    { roll: '13+', values: ['D**', 'D**', 'D**', 'D**', 'D**'] },
  ],
  footnotes: [
    '* Countered! — attacker immediately takes a LW.',
    '** Swift! — attacker immediately gets another attack.',
  ],
}

export const skillTable: TableData = {
  columnGroup: 'Difficulty',
  columns: ['Low', 'Moderate', 'High', 'Highest'],
  columnIcons: SHIELDS.slice(1),
  rows: [
    { roll: '< 1', values: ['*FAIL', '*FAIL', '*FAIL', '*FAIL'] },
    { roll: '2', values: ['**FAIL', '**FAIL', '**FAIL', '**FAIL'] },
    { roll: '3-4', values: ['PASS', 'FAIL', 'FAIL', 'FAIL'] },
    { roll: '5', values: ['*PASS', '*PASS', '*FAIL', '*FAIL'] },
    { roll: '6-7', values: ['PASS', 'PASS', 'PASS', 'FAIL'] },
    { roll: '8-9', values: ['PASS', 'PASS', 'PASS', 'PASS'] },
    { roll: '10+', values: ['PASS', 'PASS', 'PASS', 'PASS'] },
  ],
  footnotes: [
    '* Immediately gain 1 Hero Point (maximum of 3).',
    '** Immediately gain 2 XP (Experience Points).',
  ],
}

export const treasureTable: TableData = {
  columnGroup: 'Aura Shield',
  dieLabel: 'D20',
  columns: SHIELD_LABELS,
  columnIcons: SHIELDS,
  rows: [
    { roll: '1-2', values: ['0 gp***', '0 gp***', '0 gp***', '3 gp***', 'E002***'] },
    { roll: '3-7', values: ['0 gp**', '0 gp**', '3 gp**', '6 gp**', '9 gp**'] },
    { roll: '8-10', values: ['0 gp', '3 gp', '7 gp', '11 gp', '16 gp'] },
    { roll: '11-12', values: ['2 gp', '8 gp', '11 gp', '18 gp', '28 gp'] },
    { roll: '13-15', values: ['3 gp', '10 gp', '16 gp', '23 gp', '35 gp'] },
    { roll: '16-17', values: ['5 gp', '14 gp', '21 gp', '28 gp', '42 gp'] },
    { roll: '18', values: ['12 gp', '28 gp', '50 gp', '76 gp', '88 gp'] },
    { roll: '19', values: ['E002', 'E002', 'E002', 'E002', '146 gp'] },
    { roll: '20', values: ['20 gp*', '30 gp*', '75 gp*', '115 gp*', '250 gp*'] },
  ],
  footnotes: [
    "* There's more! — roll again under the same shield.",
    '** Hero Point! — +1 Hero Point (Maximum of 3).',
    '*** Immediately gain 2 XP (Experience Points).',
  ],
}
