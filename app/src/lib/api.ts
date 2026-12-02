import { loadCached, type CacheRead } from './request-cache.ts'
import type {
  AccountQuery,
  CategoriesResponseDto,
  OverviewDto,
  SessionDto,
  TransactionQuery,
  TransactionsResponseDto,
} from '../types/api.ts'

class ApiError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

function toSearch(params: Record<string, string | number | undefined>): string {
  const search = new URLSearchParams()
  for (const key of Object.keys(params).sort()) {
    const value = params[key]
    if (value === undefined || value === '') continue
    search.set(key, String(value))
  }
  const encoded = search.toString()
  return encoded ? `?${encoded}` : ''
}

export function sessionPath(): string {
  return '/api/session'
}

export function overviewPath(query: AccountQuery): string {
  return `/api/overview${toSearch({
    accountNumber: query.accountNumber,
    from: query.from,
    to: query.to,
  })}`
}

export function categoriesPath(query: AccountQuery): string {
  return `/api/categories${toSearch({
    accountNumber: query.accountNumber,
    from: query.from,
    to: query.to,
    limit: query.limit,
  })}`
}

export function transactionsPath(query: TransactionQuery): string {
  return `/api/transactions${toSearch({
    accountNumber: query.accountNumber,
    from: query.from,
    to: query.to,
    category: query.category,
    q: query.q,
    limit: query.limit,
  })}`
}

async function getJson<T>(path: string, fresh = false): Promise<T> {
  const response = await fetch(
    path,
    fresh ? { cache: 'reload', headers: { 'Cache-Control': 'no-cache' } } : undefined,
  )
  if (!response.ok) {
    let message = `Request failed (${response.status})`
    try {
      const body = (await response.json()) as { error?: string }
      if (body.error) message = body.error
    } catch {
      // keep fallback message
    }
    throw new ApiError(response.status, message)
  }
  return (await response.json()) as T
}

function read<T>(path: string, options?: CacheRead): Promise<T> {
  return loadCached(path, () => getJson<T>(path, Boolean(options?.fresh)), options)
}

export const api = {
  getSession: (options?: CacheRead) => read<SessionDto>(sessionPath(), options),
  getOverview: (query: AccountQuery, options?: CacheRead) =>
    read<OverviewDto>(overviewPath(query), options),
  getTransactions: (query: TransactionQuery, options?: CacheRead) =>
    read<TransactionsResponseDto>(transactionsPath(query), options),
  getCategories: (query: AccountQuery, options?: CacheRead) =>
    read<CategoriesResponseDto>(categoriesPath(query), options),
}
