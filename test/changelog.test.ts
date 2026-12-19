// scripts/changelog.ts: the redraw threshold, the pending-changeset check, and the committed
// icon-changelog.json. Nothing here reads git, so it runs in a shallow clone too.
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  checkChangesets,
  compareVersions,
  pascal,
  REDRAW_PIXELS,
  visualDifference,
  type IconChangelog,
  type VariantChanges,
} from '../scripts/changelog.ts'
import { ROOT } from '../scripts/lib.ts'

const svg = (paths: string) => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">${paths}</svg>`
const none = (): VariantChanges => ({ added: [], renamed: [], removed: [], redrawn: [] })
const changes = (filled: Partial<VariantChanges>, duotone: Partial<VariantChanges> = {}) => ({
  filled: { ...none(), ...filled },
  duotone: { ...none(), ...duotone },
})

describe('visualDifference', () => {
  const square = svg('<path d="M4 4H20V20H4Z" fill="black"/>')

  it('ignores rounding in the path data', () => {
    expect(visualDifference(square, svg('<path d="M4.00001 3.99999H20V20.00002H4Z" fill="black"/>'))).toBe(0)
  })

  it('ignores the same shape split into a different number of paths', () => {
    const halves = svg('<path d="M4 4H12V20H4Z" fill="black"/><path d="M12 4H20V20H12Z" fill="black"/>')
    expect(visualDifference(square, halves)).toBeLessThanOrEqual(REDRAW_PIXELS)
  })

  it('counts a changed shape as a redraw', () => {
    expect(visualDifference(square, svg('<circle cx="12" cy="12" r="8" fill="black"/>'))).toBeGreaterThan(REDRAW_PIXELS)
  })

  it('sees a change in a 0.15 tint', () => {
    const a = svg('<path d="M4 4H20V20H4Z" fill="black" opacity="0.15"/>')
    const b = svg('<path d="M4 4H14V20H4Z" fill="black" opacity="0.15"/>')
    expect(visualDifference(a, b)).toBeGreaterThan(REDRAW_PIXELS)
  })
})

describe('pascal', () => {
  it('matches the component names', () => {
    expect(pascal('navigation-2')).toBe('Navigation2')
    expect(pascal('grid-3x3-off')).toBe('Grid3x3Off')
  })
})

describe('checkChangesets', () => {
  const added = changes({ added: ['duck', 'clock-x'] }, { added: ['duck'] })
  const good = 'Add 2 filled and 1 duotone icons:\n\n- Lucide 1.92.0: `duck`, and filled only: `clock-x`\n'

  it('passes a changeset that names every change correctly', () => {
    expect(checkChangesets(added, [good])).toEqual([])
  })

  it('wants a changeset when icons changed', () => {
    expect(checkChangesets(added, [])).toHaveLength(1)
  })

  it('reports an icon it leaves out', () => {
    expect(checkChangesets(added, ['Add 2 filled and 1 duotone icons:\n\n- Lucide 1.92.0: `duck`\n'])).toEqual([
      'The changesets don\'t mention `clock-x` (added, filled only).',
    ])
  })

  it('reports a wrong count', () => {
    expect(checkChangesets(added, [good.replace('Add 2 filled', 'Add 3 filled')])).toEqual([
      'The changesets say 3 filled icons were added, but 2 were.',
    ])
  })

  it('reports a wrong "filled only"', () => {
    const text = 'Add 2 filled and 1 duotone icons:\n\n- Lucide 1.92.0: and filled only: `duck`, `clock-x`\n'
    expect(checkChangesets(added, [text])).toEqual(['`duck` is listed as filled only, but filled and duotone was added.'])
  })

  it('sums counts over several changesets', () => {
    const two = ['Add 1 filled and 1 duotone icon:\n\n- Lucide 1.92.0: `duck`\n', 'Add 1 filled icon:\n\n- Lucide 1.93.0: filled only: `clock-x`\n']
    expect(checkChangesets(added, two)).toEqual([])
  })

  it('accepts renames and merges written as component names', () => {
    const renamed = changes(
      { renamed: [{ from: 'bike', to: 'person-cycling' }], removed: [{ name: 'square-split-vertical', mergedInto: 'square-axis-horizontal' }] },
      { renamed: [{ from: 'bike', to: 'person-cycling' }] },
    )
    const text = '- `Bike…` → `PersonCyclingFilled` / `PersonCyclingDuotone`\n- `SquareSplitVerticalFilled` → `SquareAxisHorizontalFilled`\n'
    expect(checkChangesets(renamed, [text])).toEqual([])
    expect(checkChangesets(renamed, ['- `Bike…` → `PersonCyclingFilled`\n'])).toEqual([
      "The changesets don't mention `square-split-vertical` (merged into `square-axis-horizontal`).",
    ])
  })

  it('wants every redraw named', () => {
    const redrawn = changes({ redrawn: ['mountain'] }, { redrawn: ['mountain'] })
    expect(checkChangesets(redrawn, ['Redraw `mountain` (filled and duotone).'])).toEqual([])
    expect(checkChangesets(redrawn, ['Redraw some icons.'])).toHaveLength(1)
  })
})

describe('icon-changelog.json', () => {
  const { releases }: IconChangelog = JSON.parse(readFileSync(path.join(ROOT, 'icon-changelog.json'), 'utf8'))

  it('lists each version once, newest first', () => {
    const versions = releases.map((r) => r.version)
    expect(new Set(versions).size).toBe(versions.length)
    expect([...versions].sort((a, b) => compareVersions(b, a))).toEqual(versions)
  })

  it('has a kind that agrees with its changes', () => {
    for (const r of releases) {
      const count = (['filled', 'duotone'] as const).reduce(
        (n, v) => n + r[v].added.length + r[v].renamed.length + r[v].removed.length + r[v].redrawn.length,
        0,
      )
      expect(r.kind === 'icons', r.version).toBe(count > 0)
      expect(r.date, r.version).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }
  })

  it('sorts every list', () => {
    for (const r of releases) {
      for (const v of ['filled', 'duotone'] as const) {
        expect(r[v].added, `${r.version} ${v}`).toEqual([...r[v].added].sort())
        expect(r[v].redrawn, `${r.version} ${v}`).toEqual([...r[v].redrawn].sort())
      }
    }
  })
})
