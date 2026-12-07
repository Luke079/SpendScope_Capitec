/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useAsync } from '../hooks/useAsync.ts'
import { api, sessionPath } from '../lib/api.ts'
import {
  clampMonth,
  currentMonth,
  monthOptionsFromInception,
  recentMonthOptions,
  type MonthOption,
} from '../lib/period.ts'
import { ALL_ACCOUNTS, inceptionFor } from '../lib/workspace-search.ts'
import type { AccountDto, AccountQuery, OwnerDto } from '../types/api.ts'

type AppContextValue = {
  loading: boolean
  error: string | null
  ready: boolean
  owner: OwnerDto | null
  accounts: AccountDto[]
  accountNumber: string
  month: string
  options: MonthOption[]
  query: AccountQuery
  setAccount: (accountNumber: string) => void
  setMonth: (month: string) => void
  retry: () => void
}

const AppContext = createContext<AppContextValue | null>(null)

function isKnownAccount(accountNumber: string, accounts: AccountDto[]): boolean {
  return (
    accountNumber === ALL_ACCOUNTS ||
    accounts.some((account) => account.accountNumber === accountNumber)
  )
}

export function AppProvider({ children }: { children: ReactNode }) {
  const session = useAsync(sessionPath(), (options) => api.getSession(options))
  const [params, setParams] = useSearchParams()
  const accounts = useMemo(() => session.data?.accounts ?? [], [session.data])

  const requestedAccount = params.get('account') ?? ALL_ACCOUNTS
  const accountNumber =
    !session.data || isKnownAccount(requestedAccount, accounts)
      ? requestedAccount
      : ALL_ACCOUNTS

  const inception = inceptionFor(accountNumber, accounts)
  const options = useMemo(() => {
    if (!inception) return recentMonthOptions(3)
    return monthOptionsFromInception(inception)
  }, [inception])

  const fallback = options[0]?.month ?? currentMonth()
  const month = clampMonth(params.get('month') ?? fallback, options)

  useEffect(() => {
    if (!session.data) return
    if (params.get('account') === accountNumber && params.get('month') === month) return
    setParams(
      (current) => {
        const next = new URLSearchParams(current)
        next.set('account', accountNumber)
        next.set('month', month)
        next.delete('from')
        next.delete('to')
        return next
      },
      { replace: true },
    )
  }, [accountNumber, month, params, session.data, setParams])

  const value = useMemo<AppContextValue>(
    () => ({
      loading: session.loading,
      error: session.error,
      ready: Boolean(session.data) && !session.loading && !session.error,
      owner: session.data?.owner ?? null,
      accounts,
      accountNumber,
      month,
      options,
      query: { accountNumber, month },
      setAccount: (nextAccount) => {
        const nextInception = inceptionFor(nextAccount, accounts)
        const nextOptions = nextInception
          ? monthOptionsFromInception(nextInception)
          : recentMonthOptions(3)
        const nextMonth = clampMonth(month, nextOptions)
        setParams(
          (current) => {
            const next = new URLSearchParams(current)
            next.set('account', nextAccount)
            next.set('month', nextMonth)
            next.delete('from')
            next.delete('to')
            return next
          },
          { replace: true },
        )
      },
      setMonth: (nextMonth) => {
        setParams(
          (current) => {
            const next = new URLSearchParams(current)
            next.set('account', accountNumber)
            next.set('month', nextMonth)
            next.delete('from')
            next.delete('to')
            return next
          },
          { replace: true },
        )
      },
      retry: session.retry,
    }),
    [
      accountNumber,
      accounts,
      month,
      options,
      session.data,
      session.error,
      session.loading,
      session.retry,
      setParams,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp(): AppContextValue {
  const value = useContext(AppContext)
  if (!value) {
    throw new Error('useApp must be used within AppProvider')
  }
  return value
}
