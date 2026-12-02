import { useWorkspace } from '../../context/WorkspaceContext.tsx'
import { formatMonthYear } from '../../lib/format.ts'
import { PageHeading, Stack } from '../../shared/pages.styled.tsx'
import { CategoriesSection } from './components/CategoriesSection.tsx'
import { InsightsSection } from './components/InsightsSection.tsx'
import { TransactionsSection } from './components/TransactionsSection.tsx'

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
