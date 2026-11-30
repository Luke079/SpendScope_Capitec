import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import type { Gateways } from '../gateways/index.js'
import type { GatewayAccountSummary, GatewayTransaction } from '../types/gateway.js'
import { HttpError } from './async-handler.js'
import { loadTransactions, resolveAccountNumbers } from './load-transactions.js'

const accounts: GatewayAccountSummary[] = [
  {
    customerId: 'cust_thandi_nkosi',
    accountNumber: '111',
    accountName: 'Global One',
    product: 'Transactional',
  },
  {
    customerId: 'cust_thandi_nkosi',
    accountNumber: '222',
    accountName: 'Live Better',
    product: 'Savings',
  },
]

function txn(
  accountId: string,
  id: string,
  postedAt: string,
): GatewayTransaction {
  return {
    id,
    customerId: 'cust_thandi_nkosi',
    accountId,
    postedAt,
    merchant: id,
    description: id,
    merchantCategoryCode: '5411',
    amountCents: -1000,
    currency: 'ZAR',
  }
}

function createGateways(listImpl?: Gateways['transactions']['list']): Gateways {
  return {
    owner: { get: async () => null },
    accounts: {
      list: async () => accounts,
      getDetail: async () => null,
    },
    transactions: {
      list:
        listImpl ??
        (async ({ accountNumber }) => {
          if (accountNumber === '111') {
            return [txn('acc_global_one', 'g1', '2026-11-10T00:00:00.000Z')]
          }
          if (accountNumber === '222') {
            return [txn('acc_live_better', 's1', '2026-11-12T00:00:00.000Z')]
          }
          return []
        }),
    },
  }
}

describe('resolveAccountNumbers', () => {
  it('returns every account number for all', async () => {
    const numbers = await resolveAccountNumbers(createGateways(), 'all')
    assert.deepEqual(numbers, ['111', '222'])
  })

  it('rejects an unknown account number', async () => {
    await assert.rejects(
      () => resolveAccountNumbers(createGateways(), '999'),
      (error: unknown) => error instanceof HttpError && error.status === 400,
    )
  })
})

describe('loadTransactions', () => {
  it('loads a single account without fan-out', async () => {
    const gateways = createGateways()
    const result = await loadTransactions(gateways, ['111'], '2026-11-01', '2026-11-30')
    assert.deepEqual(
      result.map((row) => row.id),
      ['g1'],
    )
  })

  it('merges all accounts when every list succeeds', async () => {
    const gateways = createGateways()
    const result = await loadTransactions(
      gateways,
      ['111', '222'],
      '2026-11-01',
      '2026-11-30',
    )
    assert.deepEqual(
      result.map((row) => row.id),
      ['s1', 'g1'],
    )
  })

  it('keeps surviving accounts when one list fails', async () => {
    const gateways = createGateways(async ({ accountNumber }) => {
      if (accountNumber === '111') throw new Error('timeout')
      return [txn('acc_live_better', 's1', '2026-11-12T00:00:00.000Z')]
    })

    const result = await loadTransactions(
      gateways,
      ['111', '222'],
      '2026-11-01',
      '2026-11-30',
    )
    assert.deepEqual(
      result.map((row) => row.id),
      ['s1'],
    )
  })

  it('fails when every account list fails', async () => {
    const gateways = createGateways(async () => {
      throw new Error('down')
    })

    await assert.rejects(
      () => loadTransactions(gateways, ['111', '222'], '2026-11-01', '2026-11-30'),
      (error: unknown) => error instanceof HttpError && error.status === 502,
    )
  })
})
