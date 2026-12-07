import { useApp } from "../../context/AppContext.tsx";
import { formatMonthYear } from "../../lib/format.ts";
import { PageHeading, Stack } from "../../shared/styles/pages.styled.tsx";
import { CategoriesSection } from "./components/CategoriesSection.tsx";
import { InsightsSection } from "./components/InsightsSection.tsx";
import { TransactionsSection } from "./components/TransactionsSection.tsx";

export function DashboardPage() {
  const { owner, month } = useApp();

  return (
    <Stack data-qa="page-dashboard">
      <PageHeading>
        <h1 data-qa="heading-dashboard">
          {owner ? `Hello, ${owner.firstName}` : "SpendScope"}
        </h1>
        <p>Spending insights for {formatMonthYear(`${month}-01`)}</p>
      </PageHeading>
      <InsightsSection />
      <CategoriesSection />
      <TransactionsSection />
    </Stack>
  );
}
