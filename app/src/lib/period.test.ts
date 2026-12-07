import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { clampMonth, monthOptionsFromInception } from './period.ts'

const now = new Date(2026, 10, 30)

describe('monthOptionsFromInception', () => {
  it('drops months before the account inception month', () => {
    const options = monthOptionsFromInception('2026-10-01', 3, now)
    assert.deepEqual(
      options.map((option) => option.month),
      ['2026-11', '2026-10'],
    )
  })

  it('keeps the last three months when inception is earlier', () => {
    const options = monthOptionsFromInception('2026-01-15', 3, now)
    assert.deepEqual(
      options.map((option) => option.month),
      ['2026-11', '2026-10', '2026-09'],
    )
  })
})

describe('clampMonth', () => {
  it('snaps an unknown month to the current month', () => {
    const options = monthOptionsFromInception('2026-10-01', 3, now)
    assert.equal(clampMonth('2026-09', options), '2026-11')
  })

  it('keeps a month that is still valid for the account', () => {
    const options = monthOptionsFromInception('2026-10-01', 3, now)
    assert.equal(clampMonth('2026-11', options), '2026-11')
  })
})
