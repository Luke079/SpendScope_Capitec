import { api } from '../lib/api.ts'
import type { PeriodQuery } from '../types/api.ts'
import { useAsync } from './useAsync.ts'

export function useOverview(query: PeriodQuery) {
  return useAsync(() => api.getOverview(query), [query.from, query.to])
}
