import type { AccountQuery } from '../types/api.ts'

export const ALL_ACCOUNTS = 'all'

export function workspaceSearch(
  query: AccountQuery,
  extra?: Record<string, string | undefined>,
): string {
  const search = new URLSearchParams()
  search.set('account', query.accountNumber)
  search.set('from', query.from)
  search.set('to', query.to)
  if (extra) {
    for (const [key, value] of Object.entries(extra)) {
      if (value) search.set(key, value)
    }
  }
  return search.toString()
}

export function inceptionFor(
  accountNumber: string,
  accounts: Array<{ accountNumber: string; inceptionDate: string }>,
): string | null {
  if (accounts.length === 0) return null
  if (accountNumber === ALL_ACCOUNTS) {
    return accounts.reduce(
      (earliest, account) =>
        account.inceptionDate < earliest ? account.inceptionDate : earliest,
      accounts[0]!.inceptionDate,
    )
  }
  return accounts.find((account) => account.accountNumber === accountNumber)?.inceptionDate ?? null
}
