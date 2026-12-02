import { api, overviewPath } from '../lib/api.ts'
import type { AccountQuery } from '../types/api.ts'
import { useAsync } from './useAsync.ts'

export function useOverview(query: AccountQuery) {
  const path = overviewPath(query)
  return useAsync(path, (options) => api.getOverview(query, options))
}
