import { api, categoriesPath } from '../lib/api.ts'
import type { AccountQuery } from '../types/api.ts'
import { useAsync } from './useAsync.ts'

export function useCategories(query: AccountQuery) {
  const path = categoriesPath(query)
  return useAsync(path, (options) => api.getCategories(query, options))
}
