import { ErrorState, LoadingState } from "../../../shared/StatusState.tsx";
import { KpiCard } from "./KpiCard.tsx";
import { useApp } from "../../../context/AppContext.tsx";
import { useOverview } from "../../../hooks/useOverview.ts";
import { formatPct, formatZar } from "../../../lib/format.ts";
import { Grid, Stack } from "../../../shared/styles/pages.styled.tsx";

export function InsightsSection() {
  const { query } = useApp();
  const overview = useOverview(query);

  const change = overview.data?.spentChangePct ?? null;
  const tone =
    change === null
      ? "neutral"
      : change > 0
        ? "up"
        : change < 0
          ? "down"
          : "neutral";
  const hint =
    !overview.data || change === null
      ? "No spend in the previous period"
      : `${formatPct(change)} vs ${formatZar(overview.data.previousTotalSpent)} last period`;

  return (
    <Stack data-qa="section-insights">
      {overview.loading ? <LoadingState label="Loading overview" /> : null}
      {overview.error ? <ErrorState onRetry={overview.retry} /> : null}
      {overview.data && !overview.loading ? (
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
    </Stack>
  );
}
