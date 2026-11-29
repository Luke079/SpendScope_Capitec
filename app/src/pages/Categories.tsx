import { useTheme } from 'styled-components'
import { CategoryChart } from '../components/CategoryChart.tsx'
import { ErrorState, EmptyState, LoadingState } from '../components/StatusState.tsx'
import { usePeriod } from '../context/PeriodContext.tsx'
import { useCategories } from '../hooks/useCategories.ts'
import { formatZar } from '../lib/format.ts'
import {
  AmountCol,
  BarFill,
  BarTrack,
  CategoryRow,
  Grid,
  Panel,
  PanelHeader,
  Stack,
} from './pages.styled.tsx'

export function CategoriesPage() {
  const theme = useTheme()
  const { from, to } = usePeriod()
  const { data, error, loading } = useCategories({ from, to })
  const periodQuery = `from=${from}&to=${to}`

  if (loading) return <LoadingState label="Loading categories" />
  if (error || !data) return <ErrorState message={error ?? 'Could not load categories'} />
  if (data.categories.length === 0) {
    return <EmptyState message="No spending in this period." />
  }

  return (
    <Stack>
      <Grid $cols={2}>
        <Panel>
          <PanelHeader>
            <h2>Category mix</h2>
          </PanelHeader>
          <CategoryChart categories={data.categories} />
        </Panel>
        <Panel>
          <PanelHeader>
            <h2>Total spent</h2>
          </PanelHeader>
          <p style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.03em' }}>
            {formatZar(data.totalSpent)}
          </p>
          <p style={{ color: theme.colors.muted, marginTop: 8 }}>
            {data.categories.length} categories this period
          </p>
        </Panel>
      </Grid>

      <Panel>
        <PanelHeader>
          <h2>All categories</h2>
        </PanelHeader>
        {data.categories.map((row) => (
          <CategoryRow key={row.category} to={`/transactions?${periodQuery}&category=${row.category}`}>
            <div>
              <strong>{row.label}</strong>
              <span>
                {row.count === 1 ? '1 transaction' : `${row.count} transactions`} · {row.percent.toFixed(0)}%
              </span>
              <BarTrack>
                <BarFill $color={theme.category[row.category]} $width={row.percent} />
              </BarTrack>
            </div>
            <AmountCol>{formatZar(row.amount)}</AmountCol>
          </CategoryRow>
        ))}
      </Panel>
    </Stack>
  )
}
