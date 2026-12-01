import { useTheme } from 'styled-components'
import { CategoryChart } from '../components/CategoryChart.tsx'
import { KpiCard } from '../components/KpiCard.tsx'
import { ErrorState, LoadingState } from '../components/StatusState.tsx'
import { TransactionTable } from '../components/TransactionTable.tsx'
import { useWorkspace } from '../context/WorkspaceContext.tsx'
import { useCategories } from '../hooks/useCategories.ts'
import { useOverview } from '../hooks/useOverview.ts'
import { useTransactions } from '../hooks/useTransactions.ts'
import { formatMonthYear, formatPct, formatZar } from '../lib/format.ts'
import { workspaceSearch } from '../lib/workspace-search.ts'
import {
  AmountCol,
  BarFill,
  BarTrack,
  CategoryRow,
  Grid,
  PageHeading,
  Panel,
  PanelHeader,
  Stack,
  TextLink,
} from './pages.styled.tsx'

export function DashboardPage() {
  const theme = useTheme()
  const { owner, from, query } = useWorkspace()
  const overview = useOverview(query)
  const categories = useCategories({ ...query, limit: 5 })
  const transactions = useTransactions({ ...query, limit: 8 })
  const search = workspaceSearch(query)
  const topCategories = categories.data?.categories ?? []
  const recentTransactions = transactions.data?.transactions ?? []

  const change = overview.data?.spentChangePct ?? null
  const tone = change === null ? 'neutral' : change > 0 ? 'up' : change < 0 ? 'down' : 'neutral'
  const hint =
    !overview.data || change === null
      ? 'No spend in the previous period'
      : `${formatPct(change)} vs ${formatZar(overview.data.previousTotalSpent)} last period`

  return (
    <Stack data-qa="page-dashboard">
      <PageHeading>
        <h1 data-qa="heading-dashboard">{owner ? `Hello, ${owner.firstName}` : 'SpendScope'}</h1>
        <p>Spending insights for {formatMonthYear(from)}</p>
      </PageHeading>

      {overview.loading ? <LoadingState label="Loading overview" /> : null}
      {overview.error ? (
        <ErrorState message={overview.error} />
      ) : null}
      {overview.data ? (
        <Grid>
          <KpiCard
            label="Spent"
            value={formatZar(overview.data.totalSpent)}
            hint={hint}
            tone={tone}
          />
          <KpiCard
            label="Money in"
            value={formatZar(overview.data.totalInflow)}
            hint="Salary and credits"
          />
          <KpiCard
            label="Previous period"
            value={formatZar(overview.data.previousTotalSpent)}
            hint="Same calendar month before this one"
          />
        </Grid>
      ) : null}

      <Grid $cols={2}>
        <Panel>
          <PanelHeader>
            <h2>Spend by category</h2>
            <TextLink data-qa="button-see-all-categories" to={`/categories?${search}`}>
              See all
            </TextLink>
          </PanelHeader>
          {categories.loading ? <LoadingState label="Loading categories" /> : null}
          {categories.error ? <ErrorState message={categories.error} /> : null}
          {!categories.loading && !categories.error && topCategories.length === 0 ? (
            <p>No spending in this period.</p>
          ) : null}
          {topCategories.length > 0 ? (
            <CategoryChart categories={topCategories} periodQuery={search} />
          ) : null}
        </Panel>
        <Panel>
          <PanelHeader>
            <h2>Top categories</h2>
          </PanelHeader>
          {categories.loading ? <LoadingState label="Loading categories" /> : null}
          {categories.error ? <ErrorState message={categories.error} /> : null}
          {topCategories.map((row) => (
            <CategoryRow
              key={row.category}
              to={`/transactions?${workspaceSearch(query, { category: row.category })}`}
            >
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
          <TextLink data-qa="button-view-all-transactions" to={`/transactions?${search}`}>
            View all
          </TextLink>
        </PanelHeader>
        {transactions.loading ? <LoadingState label="Loading transactions" /> : null}
        {transactions.error ? <ErrorState message={transactions.error} /> : null}
        {!transactions.loading && !transactions.error && recentTransactions.length === 0 ? (
          <p>No transactions in this period.</p>
        ) : null}
        {recentTransactions.length > 0 ? (
          <TransactionTable transactions={recentTransactions} periodQuery={search} />
        ) : null}
      </Panel>
    </Stack>
  )
}
