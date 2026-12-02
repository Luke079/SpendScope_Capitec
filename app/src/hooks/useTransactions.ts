import { api, transactionsPath } from '../lib/api.ts'
import type { TransactionQuery } from '../types/api.ts'
import { useAsync } from './useAsync.ts'

export function useTransactions(query: TransactionQuery) {
  const path = transactionsPath(query)
  return useAsync(path, (options) => api.getTransactions(query, options))
}
