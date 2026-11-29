import { api } from '../lib/api.ts'
import { useAsync } from './useAsync.ts'

export function useCustomer() {
  return useAsync(() => api.getCustomer(), [])
}
