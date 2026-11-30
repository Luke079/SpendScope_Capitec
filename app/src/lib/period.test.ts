import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { clampPeriod, monthOptionsFromInception } from './period.ts'

const now = new Date(2026, 10, 30)

describe('monthOptionsFromInception', () => {
  it('drops months that end before the account inception date', () => {
    const options = monthOptionsFromInception('2026-10-01', 3, now)
    assert.deepEqual(
      options.map((option) => option.from),
      ['2026-11-01', '2026-10-01'],
    )
  })

  it('keeps the last three months when inception is earlier', () => {
    const options = monthOptionsFromInception('2026-01-15', 3, now)
    assert.deepEqual(
      options.map((option) => option.from),
      ['2026-11-01', '2026-10-01', '2026-09-01'],
    )
  })
})

describe('clampPeriod', () => {
  it('snaps a pre-inception month to the inception month', () => {
    const options = monthOptionsFromInception('2026-10-01', 3, now)
    assert.deepEqual(clampPeriod('2026-09-01', '2026-09-30', options), {
      from: '2026-10-01',
      to: '2026-10-31',
    })
  })

  it('keeps a period that is still valid for the account', () => {
    const options = monthOptionsFromInception('2026-10-01', 3, now)
    assert.deepEqual(clampPeriod('2026-11-01', '2026-11-30', options), {
      from: '2026-11-01',
      to: '2026-11-30',
    })
  })
})
