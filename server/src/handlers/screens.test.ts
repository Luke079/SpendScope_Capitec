import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { HttpError } from '../lib/async-handler.js'
import { UpstreamError } from '../lib/upstream-error.js'
import { categoriesFor } from './get-categories.js'
import { overviewFor } from './get-overview.js'
import { sessionFor } from './get-session.js'
import { transactionsFor } from './get-transactions.js'

const november = { accountNumber: 'all', month: '2026-11' }

describe('bff screens', () => {
  it('joins the customer, account, and account-detail gateways', async () => {
    const session = await sessionFor()
    assert.equal(session.owner.firstName, 'Thandi')
    assert.equal(session.accounts[0]?.maskedNumber, '•••• 1428')
    assert.equal(session.accounts[0]?.inceptionDate, '2026-01-15')
  })

  it('builds overview spend from the month summary and the average from history', async () => {
    const overview = await overviewFor(november)
    const categories = await categoriesFor(november)
    const groceries = categories.categories.find((row) => row.category === 'groceries')
    const novemberHistory = overview.months.find((month) => month.month === '2026-11')

    assert.equal(overview.basis, 'statement')
    assert.equal(overview.month, '2026-11')
    assert.equal(categories.basis, 'statement')
    assert.equal(overview.totalSpent, categories.totalSpent)
    assert.equal(overview.categories.some((row) => row.category === 'income'), false)
    assert.ok(overview.averageSpent !== null)
    assert.notEqual(overview.averageSpent, novemberHistory?.totalSpent)
    assert.equal(groceries?.keywords.includes('food'), true)
    assert.ok((groceries?.averageSpent ?? 0) > 0)
  })

  it('keeps posted category totals separate from the statement', async () => {
    const categories = await categoriesFor(november)
    const transactions = await transactionsFor({ ...november, category: 'groceries' })
    const summary = categories.categories.find((row) => row.category === 'groceries')
    assert.equal(transactions.kind, 'category')
    const detail = transactions.months.find((month) => month.month === '2026-11')

    assert.equal(transactions.basis, 'posted')
    assert.notEqual(summary?.amount, detail?.totalSpent)
    assert.notEqual(summary?.averageSpent, transactions.averageSpent)
  })

  it('limits top categories after dropping categories with no spend', async () => {
    const categories = await categoriesFor({ ...november, limit: 5 })

    assert.equal(categories.categories.length, 5)
    assert.ok(categories.categories.every((row) => row.amount > 0))
    assert.equal(categories.categories.some((row) => row.category === 'income'), false)
  })

  it('lists the latest posted transactions in one read when none is selected', async () => {
    const recent = await transactionsFor({ ...november, limit: 8 })
    assert.equal(recent.kind, 'list')
    const dates = recent.transactions.map((txn) => txn.date)

    assert.equal(recent.transactions.length, 8)
    assert.equal(recent.basis, 'posted')
    assert.deepEqual(dates, [...dates].sort((a, b) => b.localeCompare(a)))
    assert.ok(new Set(recent.transactions.map((txn) => txn.category)).size > 1)
    assert.ok(new Set(recent.transactions.map((txn) => txn.accountName)).size > 1)
    assert.equal(recent.transactions[0]?.accountName, 'Live Better')
  })

  it('names the account on a single-account transaction list', async () => {
    const recent = await transactionsFor({
      accountNumber: '10504281428',
      month: '2026-11',
      limit: 8,
    })

    assert.ok(recent.transactions.length > 0)
    assert.ok(recent.transactions.every((txn) => txn.accountName === 'Global One'))
  })

  it('rejects an unknown account before returning an empty statement', async () => {
    await assert.rejects(
      () => overviewFor({ accountNumber: '999', month: '2026-11' }),
      (error: unknown) => {
        assert.ok(error instanceof UpstreamError)
        assert.equal(error.status, 404)
        return true
      },
    )
  })

  it('searches one category by merchant and keyword', async () => {
    await assert.rejects(
      () => transactionsFor({ ...november, category: 'not-a-category' }),
      (error: unknown) => {
        assert.ok(error instanceof HttpError)
        assert.equal(error.status, 400)
        return true
      },
    )

    const byMerchant = await transactionsFor({ ...november, category: 'groceries', q: 'woolworths' })
    const byKeyword = await transactionsFor({ ...november, category: 'groceries', q: 'food' })
    assert.equal(byMerchant.kind, 'category')
    assert.equal(byKeyword.kind, 'category')

    assert.ok(byMerchant.transactions.length > 0)
    assert.ok(byMerchant.transactions.every((txn) => txn.merchant.toLowerCase().includes('woolworths')))
    assert.ok(byKeyword.transactions.length > byMerchant.transactions.length)
  })
})
