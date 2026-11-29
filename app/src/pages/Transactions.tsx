import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ErrorState, EmptyState, LoadingState } from '../components/StatusState.tsx'
import { TransactionTable } from '../components/TransactionTable.tsx'
import { usePeriod } from '../context/PeriodContext.tsx'
import { useTransactions } from '../hooks/useTransactions.ts'
import type { CategoryId } from '../types/api.ts'
import { Control, Field, Filters, Panel, PanelHeader, SelectControl, Stack } from './pages.styled.tsx'

const CATEGORY_OPTIONS: Array<{ value: '' | CategoryId; label: string }> = [
  { value: '', label: 'All categories' },
  { value: 'groceries', label: 'Groceries' },
  { value: 'transport', label: 'Transport' },
  { value: 'eatingOut', label: 'Eating out' },
  { value: 'subscriptions', label: 'Subscriptions' },
  { value: 'housing', label: 'Housing' },
  { value: 'health', label: 'Health' },
  { value: 'shopping', label: 'Shopping' },
  { value: 'income', label: 'Income' },
  { value: 'other', label: 'Other' },
]

function isCategoryId(value: string): value is CategoryId {
  return CATEGORY_OPTIONS.some((option) => option.value === value && option.value !== '')
}

export function TransactionsPage() {
  const { from, to } = usePeriod()
  const [params, setParams] = useSearchParams()
  const categoryParam = params.get('category') ?? ''
  const q = params.get('q') ?? ''
  const category = isCategoryId(categoryParam) ? categoryParam : undefined
  const periodQuery = `from=${from}&to=${to}`

  const query = useMemo(
    () => ({ from, to, category, q: q || undefined }),
    [category, from, q, to],
  )
  const { data, error, loading } = useTransactions(query)

  const updateParam = (key: string, value: string) => {
    setParams(
      (current) => {
        const next = new URLSearchParams(current)
        if (value) next.set(key, value)
        else next.delete(key)
        next.set('from', from)
        next.set('to', to)
        return next
      },
      { replace: true },
    )
  }

  return (
    <Stack>
      <Panel>
        <PanelHeader>
          <h2>Transactions</h2>
        </PanelHeader>
        <Filters
          onSubmit={(event) => {
            event.preventDefault()
          }}
        >
          <Field>
            Search
            <Control
              type="search"
              placeholder="Merchant or description"
              value={q}
              onChange={(event) => updateParam('q', event.target.value)}
            />
          </Field>
          <Field>
            Category
            <SelectControl
              value={category ?? ''}
              onChange={(event) => updateParam('category', event.target.value)}
            >
              {CATEGORY_OPTIONS.map((option) => (
                <option key={option.label} value={option.value}>
                  {option.label}
                </option>
              ))}
            </SelectControl>
          </Field>
        </Filters>
      </Panel>

      {loading ? <LoadingState label="Loading transactions" /> : null}
      {error ? <ErrorState message={error} /> : null}
      {!loading && !error && data?.transactions.length === 0 ? (
        <EmptyState message="No transactions match these filters." />
      ) : null}
      {!loading && data && data.transactions.length > 0 ? (
        <Panel>
          <TransactionTable transactions={data.transactions} periodQuery={periodQuery} />
        </Panel>
      ) : null}
    </Stack>
  )
}
