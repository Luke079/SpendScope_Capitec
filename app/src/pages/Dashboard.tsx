import { useTheme } from 'styled-components'
import { CategoryChart } from '../components/CategoryChart.tsx'
import { KpiCard } from '../components/KpiCard.tsx'
import { ErrorState, LoadingState } from '../components/StatusState.tsx'
import { TransactionTable } from '../components/TransactionTable.tsx'
import { usePeriod } from '../context/PeriodContext.tsx'
import { useOverview } from '../hooks/useOverview.ts'
import { formatPct, formatZar } from '../lib/format.ts'
import {
  AmountCol,
  BarFill,
  BarTrack,
  CategoryRow,
  Grid,
  Panel,
  PanelHeader,
  Stack,
  TextLink,
} from './pages.styled.tsx'

export function DashboardPage() {
  const theme = useTheme()
  const { from, to } = usePeriod()
  const { data, error, loading } = useOverview({ from, to })
  const periodQuery = `from=${from}&to=${to}`

  if (loading) return <LoadingState label="Loading overview" />
  if (error || !data) return <ErrorState message={error ?? 'Could not load overview'} />

  const change = data.spentChangePct
  const tone = change === null ? 'neutral' : change > 0 ? 'up' : change < 0 ? 'down' : 'neutral'
  const hint =
    change === null
      ? 'No spend in the previous period'
      : `${formatPct(change)} vs ${formatZar(data.previousTotalSpent)} last period`

  return (
    <Stack>
      <Grid>
        <KpiCard label="Spent" value={formatZar(data.totalSpent)} hint={hint} tone={tone} />
        <KpiCard label="Money in" value={formatZar(data.totalInflow)} hint="Salary and credits" />
        <KpiCard
          label="Previous period"
          value={formatZar(data.previousTotalSpent)}
          hint="Same calendar month before this one"
        />
      </Grid>

      <Grid $cols={2}>
        <Panel>
          <PanelHeader>
            <h2>Spend by category</h2>
            <TextLink to={`/categories?${periodQuery}`}>See all</TextLink>
          </PanelHeader>
          {data.topCategories.length === 0 ? (
            <p>No spending in this period.</p>
          ) : (
            <CategoryChart categories={data.topCategories} />
          )}
        </Panel>
        <Panel>
          <PanelHeader>
            <h2>Top categories</h2>
          </PanelHeader>
          {data.topCategories.map((row) => (
            <CategoryRow key={row.category} to={`/transactions?${periodQuery}&category=${row.category}`}>
              <div>
                <strong>{row.label}</strong>
                <span>{row.percent.toFixed(0)}% of spend</span>
                <BarTrack>
                  <BarFill $color={theme.category[row.category]} $width={row.percent} />
                </BarTrack>
              </div>
              <AmountCol>{formatZar(row.amount)}</AmountCol>
            </CategoryRow>
          ))}
        </Panel>
      </Grid>

      <Panel>
        <PanelHeader>
          <h2>Recent transactions</h2>
          <TextLink to={`/transactions?${periodQuery}`}>View all</TextLink>
        </PanelHeader>
        <TransactionTable transactions={data.recentTransactions} periodQuery={periodQuery} />
      </Panel>
    </Stack>
  )
}
