import { api } from '../lib/api.ts'
import type { AccountQuery } from '../types/api.ts'
import { useAsync } from './useAsync.ts'

export function useOverview(query: AccountQuery) {
  return useAsync(() => api.getOverview(query), [
    query.accountNumber,
    query.from,
    query.to,
  ])
}
