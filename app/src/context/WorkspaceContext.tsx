/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useAsync } from '../hooks/useAsync.ts'
import { api, sessionPath } from '../lib/api.ts'
import {
  clampPeriod,
  currentMonthRange,
  monthOptionsFromInception,
  recentMonthOptions,
  type MonthOption,
} from '../lib/period.ts'
import { ALL_ACCOUNTS, inceptionFor } from '../lib/workspace-search.ts'
import type { AccountDto, AccountQuery, OwnerDto } from '../types/api.ts'

type WorkspaceContextValue = {
  loading: boolean
  error: string | null
  ready: boolean
  owner: OwnerDto | null
  accounts: AccountDto[]
  accountNumber: string
  from: string
  to: string
  options: MonthOption[]
  query: AccountQuery
  setAccount: (accountNumber: string) => void
  setPeriod: (from: string, to: string) => void
  retry: () => void
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null)

function isKnownAccount(accountNumber: string, accounts: AccountDto[]): boolean {
  return (
    accountNumber === ALL_ACCOUNTS ||
    accounts.some((account) => account.accountNumber === accountNumber)
  )
}

export function WorkspaceProvider({ children }: { children: ReactNode }) {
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

  const fallback = options[0] ?? currentMonthRange()
  const requestedFrom = params.get('from') ?? fallback.from
  const requestedTo = params.get('to') ?? fallback.to
  const period = clampPeriod(requestedFrom, requestedTo, options)

  useEffect(() => {
    if (!session.data) return
    if (
      params.get('account') === accountNumber &&
      params.get('from') === period.from &&
      params.get('to') === period.to
    ) {
      return
    }
    setParams(
      (current) => {
        const next = new URLSearchParams(current)
        next.set('account', accountNumber)
        next.set('from', period.from)
        next.set('to', period.to)
        return next
      },
      { replace: true },
    )
  }, [accountNumber, params, period.from, period.to, session.data, setParams])

  const value = useMemo<WorkspaceContextValue>(
    () => ({
      loading: session.loading,
      error: session.error,
      ready: Boolean(session.data) && !session.loading && !session.error,
      owner: session.data?.owner ?? null,
      accounts,
      accountNumber,
      from: period.from,
      to: period.to,
      options,
      query: { accountNumber, from: period.from, to: period.to },
      setAccount: (nextAccount) => {
        const nextInception = inceptionFor(nextAccount, accounts)
        const nextOptions = nextInception
          ? monthOptionsFromInception(nextInception)
          : recentMonthOptions(3)
        const nextPeriod = clampPeriod(period.from, period.to, nextOptions)
        setParams(
          (current) => {
            const next = new URLSearchParams(current)
            next.set('account', nextAccount)
            next.set('from', nextPeriod.from)
            next.set('to', nextPeriod.to)
            return next
          },
          { replace: true },
        )
      },
      setPeriod: (nextFrom, nextTo) => {
        setParams(
          (current) => {
            const next = new URLSearchParams(current)
            next.set('account', accountNumber)
            next.set('from', nextFrom)
            next.set('to', nextTo)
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
      options,
      period.from,
      period.to,
      session.data,
      session.error,
      session.loading,
      session.retry,
      setParams,
    ],
  )

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>
}

export function useWorkspace(): WorkspaceContextValue {
  const value = useContext(WorkspaceContext)
  if (!value) {
    throw new Error('useWorkspace must be used within WorkspaceProvider')
  }
  return value
}
