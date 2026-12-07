import { ErrorState, LoadingState } from "../../../shared/StatusState.tsx";
import { KpiCard } from "./KpiCard.tsx";
import { useApp } from "../../../context/AppContext.tsx";
import { useOverview } from "../../../hooks/useOverview.ts";
import { formatPct, formatZar } from "../../../lib/format.ts";
import { Grid, Stack } from "../../../shared/styles/pages.styled.tsx";

export function InsightsSection() {
  const { query } = useApp();
  const overview = useOverview(query);
  const spent = overview.data?.totalSpent ?? 0;
  const average = overview.data?.averageSpent ?? null;
  const change =
    average === null || average === 0 ? null : ((spent - average) / average) * 100;
  const tone =
    change === null ? "neutral" : change > 0 ? "up" : change < 0 ? "down" : "neutral";
  const hint =
    average === null
      ? "No earlier months to average"
      : `${formatPct(change ?? 0)} vs ${formatZar(average)} usual month`;

  return (
    <Stack data-qa="section-insights">
      {overview.loading ? <LoadingState label="Loading overview" /> : null}
      {overview.error ? <ErrorState onRetry={overview.retry} /> : null}
      {overview.data && !overview.loading ? (
        <Grid>
          <KpiCard
            label={overview.data.basis === "statement" ? "Statement spend" : "Spend"}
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
            label="Usual month"
            value={average === null ? "—" : formatZar(average)}
            hint="Average of the earlier months"
          />
        </Grid>
      ) : null}
    </Stack>
  );
}
