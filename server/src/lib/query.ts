import type { Request } from 'express'

export type ScreenQuery = {
  accountNumber: string
  from: string
  to: string
  category?: string
  q?: string
  limit?: number
}

export function readQuery(query: Request['query']): ScreenQuery {
  const limitRaw = asString(query.limit)
  const limit = limitRaw ? Number(limitRaw) : undefined

  return {
    accountNumber: asString(query.accountNumber) ?? 'all',
    from: asString(query.from) ?? '',
    to: asString(query.to) ?? '',
    category: asString(query.category),
    q: asString(query.q)?.toLowerCase(),
    limit: limit !== undefined && Number.isInteger(limit) && limit > 0 ? limit : undefined,
  }
}

function asString(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined
  const trimmed = value.trim()
  return trimmed === '' ? undefined : trimmed
}
