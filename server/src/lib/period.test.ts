import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { isCalendarMonth, isIsoDate, monthContaining, monthsEnding } from './period.js'

describe('period', () => {
  it('accepts a calendar month and rejects a date or an impossible month', () => {
    assert.equal(isCalendarMonth('2026-11'), true)
    assert.equal(isCalendarMonth('2026-11-01'), false)
    assert.equal(isCalendarMonth('2026-13'), false)
    assert.equal(isCalendarMonth('nope'), false)
  })

  it('rejects invalid calendar dates', () => {
    assert.equal(isIsoDate('2026-11-31'), false)
    assert.equal(isIsoDate('2026-11-29'), true)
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
