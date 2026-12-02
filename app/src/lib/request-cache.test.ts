import assert from 'node:assert/strict'
import { beforeEach, describe, it } from 'node:test'
import { categoriesPath, overviewPath, transactionsPath } from './api.ts'
import { clearRequestCache, loadCached, readCached } from './request-cache.ts'

describe('bff request cache', () => {
  beforeEach(() => {
    clearRequestCache()
  })

  it('returns the stored response for the same path', async () => {
    let calls = 0
    const first = await loadCached('overview', async () => {
      calls += 1
      return { total: 10 }
    })
    const second = await loadCached('overview', async () => {
      calls += 1
      return { total: 99 }
    })

    assert.equal(calls, 1)
    assert.deepEqual(second, first)
  })

  it('keeps a different query as a different entry', async () => {
    await loadCached('a', async () => 'one')
    const other = await loadCached('b', async () => 'two')
    assert.equal(other, 'two')
    assert.equal(readCached('a'), 'one')
  })

  it('shares one request while the first call is still in flight', async () => {
    let calls = 0
    let resolve: (value: string) => void = () => {}
    const pending = new Promise<string>((done) => {
      resolve = done
    })
    const first = loadCached('overview', () => {
      calls += 1
      return pending
    })
    const second = loadCached('overview', () => {
      calls += 1
      return Promise.resolve('other')
    })

    assert.equal(calls, 1)
    resolve('shared')
    assert.equal(await first, 'shared')
    assert.equal(await second, 'shared')
  })

  it('does not store a failed request', async () => {
    await assert.rejects(loadCached('overview', async () => Promise.reject(new Error('down'))))
    const value = await loadCached('overview', async () => 'ok')
    assert.equal(value, 'ok')
  })

  it('fetches again after the entry expires', async () => {
    await loadCached('overview', async () => 'old', { now: 0, ttlMs: 1000 })
    const next = await loadCached('overview', async () => 'new', { now: 1000 })
    assert.equal(next, 'new')
  })

  it('refetches when asked for a fresh copy and ignores the older response', async () => {
    let resolveOld: (value: string) => void = () => {}
    const older = loadCached('overview', () => new Promise<string>((done) => {
      resolveOld = done
    }))
    const newer = loadCached('overview', async () => 'new', { fresh: true })

    assert.equal(await newer, 'new')
    resolveOld('old')
    assert.equal(await older, 'old')
    assert.equal(readCached('overview'), 'new')
  })
})

describe('bff paths', () => {
  it('keys overview, categories, and transactions by the query the server reads', () => {
    const period = { accountNumber: 'all', from: '2026-11-01', to: '2026-11-30' }
    assert.equal(
      overviewPath(period),
      '/api/overview?accountNumber=all&from=2026-11-01&to=2026-11-30',
    )
    assert.equal(
      categoriesPath({ ...period, limit: 5 }),
      '/api/categories?accountNumber=all&from=2026-11-01&limit=5&to=2026-11-30',
    )
    assert.equal(
      transactionsPath({ ...period, category: 'groceries', q: 'shop', limit: 8 }),
      '/api/transactions?accountNumber=all&category=groceries&from=2026-11-01&limit=8&q=shop&to=2026-11-30',
    )
  })
})
