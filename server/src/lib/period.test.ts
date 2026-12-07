import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { isIsoDate, monthContaining, monthsEnding, previousPeriod } from './period.js'

describe('period', () => {
  it('rejects invalid calendar dates', () => {
    assert.equal(isIsoDate('2026-11-31'), false)
    assert.equal(isIsoDate('2026-11-29'), true)
  })

  it('uses the previous calendar month for a full-month range', () => {
    assert.deepEqual(previousPeriod('2026-11-01', '2026-11-30'), {
      from: '2026-10-01',
      to: '2026-10-31',
    })
  })

  it('slides by day count for a partial range', () => {
    assert.deepEqual(previousPeriod('2026-11-10', '2026-11-19'), {
      from: '2026-10-31',
      to: '2026-11-09',
    })
  })

  it('lists the months ending at the requested month', () => {
    assert.deepEqual(monthsEnding('2026-11', 6), [
      '2026-06',
      '2026-07',
      '2026-08',
      '2026-09',
      '2026-10',
      '2026-11',
    ])
  })

  it('returns the UTC month that contains a date', () => {
    assert.deepEqual(monthContaining('2026-11-29'), {
      from: '2026-11-01',
      to: '2026-11-30',
    })
  })
})
