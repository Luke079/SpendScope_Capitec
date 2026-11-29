/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { currentMonthRange, recentMonthOptions, type MonthOption } from '../lib/period.ts'

type PeriodContextValue = {
  from: string
  to: string
  options: MonthOption[]
  setPeriod: (from: string, to: string) => void
}

const PeriodContext = createContext<PeriodContextValue | null>(null)

export function PeriodProvider({ children }: { children: ReactNode }) {
  const [params, setParams] = useSearchParams()
  const options = useMemo(() => recentMonthOptions(3), [])
  const fallback = options[0] ?? currentMonthRange()

  const from = params.get('from') ?? fallback.from
  const to = params.get('to') ?? fallback.to

  const value = useMemo<PeriodContextValue>(
    () => ({
      from,
      to,
      options,
      setPeriod: (nextFrom, nextTo) => {
        setParams(
          (current) => {
            const next = new URLSearchParams(current)
            next.set('from', nextFrom)
            next.set('to', nextTo)
            return next
          },
          { replace: true },
        )
      },
    }),
    [from, options, setParams, to],
  )

  return <PeriodContext.Provider value={value}>{children}</PeriodContext.Provider>
}

export function usePeriod(): PeriodContextValue {
  const value = useContext(PeriodContext)
  if (!value) {
    throw new Error('usePeriod must be used within PeriodProvider')
  }
  return value
}
