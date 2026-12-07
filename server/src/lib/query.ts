import type { Request } from 'express'
import { HttpError } from './async-handler.js'
import { isCalendarMonth } from './period.js'

export type ScreenQuery = {
  accountNumber: string
  month: string
  category?: string
  q?: string
  limit?: number
}

export function readQuery(query: Request['query']): ScreenQuery {
  const month = asString(query.month)
  if (!month || !isCalendarMonth(month)) {
    throw new HttpError(400, 'Invalid month')
  }

  const limitRaw = asString(query.limit)
  const limit = limitRaw ? Number(limitRaw) : undefined

  return {
    accountNumber: asString(query.accountNumber) ?? 'all',
    month,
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
