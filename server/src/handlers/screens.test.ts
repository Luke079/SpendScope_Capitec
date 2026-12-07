import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { HttpError } from '../lib/async-handler.js'
import { categoriesFor } from './get-categories.js'
import { overviewFor } from './get-overview.js'
import { sessionFor } from './get-session.js'
import { transactionsFor } from './get-transactions.js'

const november = { accountNumber: 'all', from: '2026-11-01', to: '2026-11-30' }

describe('bff screens', () => {
  it('joins the customer, account, and account-detail gateways', () => {
    const session = sessionFor()
    assert.equal(session.owner.firstName, 'Thandi')
    assert.equal(session.accounts[0]?.maskedNumber, '•••• 1428')
    assert.equal(session.accounts[0]?.inceptionDate, '2026-01-15')
  })

  it('builds overview spend from the month summary and the average from history', () => {
    const overview = overviewFor(november)
    const categories = categoriesFor(november)
    const groceries = categories.categories.find((row) => row.category === 'groceries')
    const novemberHistory = overview.months.find((month) => month.month === '2026-11')

    assert.equal(overview.totalSpent, categories.totalSpent)
    assert.equal(overview.categories.some((row) => row.category === 'income'), false)
    assert.ok(overview.averageSpent !== null)
    assert.notEqual(overview.averageSpent, novemberHistory?.totalSpent)
    assert.equal(groceries?.keywords.includes('food'), true)
    assert.ok((groceries?.averageSpent ?? 0) > 0)
  })

  it('keeps category detail totals separate from the month summary', () => {
    const categories = categoriesFor(november)
    const transactions = transactionsFor({ ...november, category: 'groceries' })
    const summary = categories.categories.find((row) => row.category === 'groceries')
    const detail = transactions.months.find((month) => month.month === '2026-11')

    assert.notEqual(summary?.amount, detail?.totalSpent)
    assert.notEqual(summary?.averageSpent, transactions.averageSpent)
  })

  it('limits top categories after dropping categories with no spend', () => {
    const categories = categoriesFor({ ...november, limit: 5 })

    assert.equal(categories.categories.length, 5)
    assert.ok(categories.categories.every((row) => row.amount > 0))
    assert.equal(categories.categories.some((row) => row.category === 'income'), false)
  })

  it('lists the latest transactions across categories when none is selected', () => {
    const recent = transactionsFor({ ...november, limit: 8 })
    const dates = recent.transactions.map((txn) => txn.date)

    assert.equal(recent.transactions.length, 8)
    assert.equal(recent.category, undefined)
    assert.deepEqual(dates, [...dates].sort((a, b) => b.localeCompare(a)))
    assert.ok(new Set(recent.transactions.map((txn) => txn.category)).size > 1)
  })

  it('searches one category by merchant and keyword', () => {
    assert.throws(() => transactionsFor({ ...november, category: 'not-a-category' }), (error: unknown) => {
      assert.ok(error instanceof HttpError)
      assert.equal(error.status, 400)
      return true
    })

    const byMerchant = transactionsFor({ ...november, category: 'groceries', q: 'woolworths' })
    const byKeyword = transactionsFor({ ...november, category: 'groceries', q: 'food' })

    assert.ok(byMerchant.transactions.length > 0)
    assert.ok(byMerchant.transactions.every((txn) => txn.merchant.toLowerCase().includes('woolworths')))
    assert.ok(byKeyword.transactions.length > byMerchant.transactions.length)
  })
})
