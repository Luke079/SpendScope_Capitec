import { useTheme } from "styled-components";
import { CategoryChart } from "../../shared/CategoryChart.tsx";
import {
  ErrorState,
  EmptyState,
  LoadingState,
} from "../../shared/StatusState.tsx";
import { useApp } from "../../context/AppContext.tsx";
import { useCategories } from "../../hooks/useCategories.ts";
import { formatZar } from "../../lib/format.ts";
import { workspaceSearch } from "../../lib/workspace-search.ts";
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
} from "../../shared/styles/pages.styled.tsx";

export function CategoriesPage() {
  const theme = useTheme();
  const { query } = useApp();
  const { data, error, loading, retry } = useCategories(query);
  const search = workspaceSearch(query);

  return (
    <Stack data-qa="page-categories">
      <PageHeading>
        <TextLink data-qa="button-back-overview" to={`/?${search}`}>
          Back to overview
        </TextLink>
        <h1 data-qa="heading-categories">Categories</h1>
      </PageHeading>
      {loading ? <LoadingState label="Loading categories" /> : null}
      {error || (!loading && !data) ? <ErrorState onRetry={retry} /> : null}
      {!loading && data && data.categories.length === 0 ? (
        <EmptyState message="No spending in this month." />
      ) : null}
      {!loading && data && data.categories.length > 0 ? (
        <>
          <Grid $cols={2}>
            <Panel>
              <PanelHeader>
                <h2>Category mix</h2>
              </PanelHeader>
              <CategoryChart
                categories={data.categories}
                periodQuery={search}
              />
            </Panel>
            <Panel>
              <PanelHeader>
                <h2>{data.basis === "statement" ? "Statement total" : "Posted total"}</h2>
              </PanelHeader>
              <p
                style={{
                  fontSize: 32,
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                }}
              >
                {formatZar(data.totalSpent)}
              </p>
              <p style={{ color: theme.colors.muted, marginTop: 8 }}>
                {data.categories.length} categories on the monthly statement. Posted
                category totals can differ.
              </p>
            </Panel>
          </Grid>

          <Panel>
            <PanelHeader>
              <h2>All categories</h2>
            </PanelHeader>
            {data.categories.map((row) => (
              <CategoryRow
                key={row.category}
                to={`/transactions?${workspaceSearch(query, { category: row.category })}`}
              >
                <div>
                  <strong>{row.label}</strong>
                  <span>
                    {row.count === 1
                      ? "1 transaction"
                      : `${row.count} transactions`}{" "}
                    · {row.percent.toFixed(0)}%
                    {row.averageSpent !== null
                      ? ` · usual ${formatZar(row.averageSpent)}`
                      : ""}
                    {row.keywords.length > 0
                      ? ` · ${row.keywords.join(", ")}`
                      : ""}
                  </span>
                  <BarTrack>
                    <BarFill
                      $color={theme.category[row.category]}
                      $width={row.percent}
                    />
                  </BarTrack>
                </div>
                <AmountCol>{formatZar(row.amount)}</AmountCol>
              </CategoryRow>
            ))}
          </Panel>
        </>
      ) : null}
    </Stack>
  );
}
