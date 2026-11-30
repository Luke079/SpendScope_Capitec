import { api } from '../lib/api.ts'
import type { AccountQuery } from '../types/api.ts'
import { useAsync } from './useAsync.ts'

export function useCategories(query: AccountQuery) {
  return useAsync(() => api.getCategories(query), [
    query.accountNumber,
    query.from,
    query.to,
    query.limit,
  ])
}
