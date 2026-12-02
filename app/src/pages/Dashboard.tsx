import { useWorkspace } from '../context/WorkspaceContext.tsx'
import { formatMonthYear } from '../lib/format.ts'
import { CategoriesSection } from './dashboard/CategoriesSection.tsx'
import { InsightsSection } from './dashboard/InsightsSection.tsx'
import { TransactionsSection } from './dashboard/TransactionsSection.tsx'
import { PageHeading, Stack } from './pages.styled.tsx'

export function DashboardPage() {
  const { owner, from } = useWorkspace()

  return (
    <Stack data-qa="page-dashboard">
      <PageHeading>
        <h1 data-qa="heading-dashboard">{owner ? `Hello, ${owner.firstName}` : 'SpendScope'}</h1>
        <p>Spending insights for {formatMonthYear(from)}</p>
      </PageHeading>
      <InsightsSection />
      <CategoriesSection />
      <TransactionsSection />
    </Stack>
  )
}
