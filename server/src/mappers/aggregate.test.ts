import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import type { TransactionDto } from '../types/dto.js'
import { spentChangePct, summariseCategories, totalInflow, totalSpent } from './aggregate.js'

const tx = (
  partial: Pick<TransactionDto, 'category' | 'amount'> & Partial<TransactionDto>,
): TransactionDto => ({
  id: partial.id ?? 'txn',
  date: partial.date ?? '2026-11-01',
  merchant: partial.merchant ?? 'Test',
  description: partial.description ?? 'Test',
  categoryLabel: partial.categoryLabel ?? partial.category,
  ...partial,
})

describe('aggregate', () => {
  it('totals spend and inflow separately', () => {
    const transactions = [
      tx({ category: 'groceries', amount: -100 }),
      tx({ category: 'income', amount: 500 }),
      tx({ category: 'transport', amount: -40.5 }),
    ]

    assert.equal(totalSpent(transactions), 140.5)
    assert.equal(totalInflow(transactions), 500)
  })

  it('summarises spend categories and ignores income', () => {
    const transactions = [
      tx({ category: 'groceries', amount: -80, categoryLabel: 'Groceries' }),
      tx({ category: 'groceries', amount: -20, categoryLabel: 'Groceries' }),
      tx({ category: 'transport', amount: -150, categoryLabel: 'Transport' }),
      tx({ category: 'income', amount: 1000, categoryLabel: 'Income' }),
    ]

    const summary = summariseCategories(transactions)

    assert.deepEqual(
      summary.map((row) => row.category),
      ['transport', 'groceries'],
    )
    assert.equal(summary[0]?.amount, 150)
    assert.equal(summary[0]?.percent, 60)
    assert.equal(summary[1]?.count, 2)
    assert.equal(summary[1]?.percent, 40)
  })

  it('returns null change when the previous period had no spend', () => {
    assert.equal(spentChangePct(120, 0), null)
    assert.equal(spentChangePct(120, 100), 20)
  })
})
