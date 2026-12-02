import assert from 'node:assert/strict'
import { beforeEach, describe, it } from 'node:test'
import {
  cachedResponse,
  clearResponseCache,
  refreshRequested,
  responseCacheKey,
} from './response-cache.js'

describe('response cache', () => {
  beforeEach(() => {
    clearResponseCache()
  })

  it('runs the handler once for the same account and period', async () => {
    let calls = 0
    const key = responseCacheKey('overview', {
      accountNumber: '10504281428',
      from: '2026-11-01',
      to: '2026-11-30',
    })

    const first = await cachedResponse(key, () => {
      calls += 1
      return { totalSpent: 10 }
    })
    const second = await cachedResponse(key, () => {
      calls += 1
      return { totalSpent: 99 }
    })

    assert.equal(calls, 1)
    assert.deepEqual(second, first)
  })

  it('keeps category and search filters in the key', () => {
    const base = { accountNumber: 'all', from: '2026-11-01', to: '2026-11-30' }
    assert.notEqual(
      responseCacheKey('transactions', { ...base, category: 'groceries' }),
      responseCacheKey('transactions', { ...base, q: 'shop' }),
    )
  })

  it('shares one load while the first request is still running', async () => {
    let calls = 0
    let resolve: (value: string) => void = () => {}
    const pending = new Promise<string>((done) => {
      resolve = done
    })
    const first = cachedResponse('categories', () => {
      calls += 1
      return pending
    })
    const second = cachedResponse('categories', () => {
      calls += 1
      return 'other'
    })

    assert.equal(calls, 1)
    resolve('shared')
    assert.equal(await first, 'shared')
    assert.equal(await second, 'shared')
  })

  it('does not store a failed load', async () => {
    await assert.rejects(cachedResponse('overview', () => Promise.reject(new Error('down'))))
    const value = await cachedResponse('overview', () => 'ok')
    assert.equal(value, 'ok')
  })

  it('loads again after the entry expires', async () => {
    await cachedResponse('overview', () => 'old', { now: 0, ttlMs: 1000 })
    const next = await cachedResponse('overview', () => 'new', { now: 1000 })
    assert.equal(next, 'new')
  })

  it('reloads when the client asks to bypass the cache', async () => {
    await cachedResponse('overview', () => 'old')
    const next = await cachedResponse('overview', () => 'new', { refresh: true })
    assert.equal(next, 'new')
    assert.equal(refreshRequested('no-cache'), true)
    assert.equal(refreshRequested(undefined), false)
  })
})
