import { api } from '../lib/api.ts'
import type { PeriodQuery } from '../types/api.ts'
import { useAsync } from './useAsync.ts'

export function useCategories(query: PeriodQuery) {
  return useAsync(() => api.getCategories(query), [query.from, query.to])
}
