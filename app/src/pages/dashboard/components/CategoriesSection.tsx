import { useTheme } from "styled-components";
import { CategoryChart } from "../../../shared/CategoryChart.tsx";
import { ErrorState, LoadingState } from "../../../shared/StatusState.tsx";
import { useApp } from "../../../context/AppContext.tsx";
import { useCategories } from "../../../hooks/useCategories.ts";
import { formatZar } from "../../../lib/format.ts";
import { workspaceSearch } from "../../../lib/workspace-search.ts";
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
} from "../../../shared/styles/pages.styled.tsx";

export function CategoriesSection() {
  const theme = useTheme();
  const { query } = useApp();
  const categories = useCategories({ ...query, limit: 5 });
  const search = workspaceSearch(query);
  const topCategories = categories.data?.categories ?? [];

  return (
    <Stack data-qa="section-categories">
      {categories.error ? <ErrorState onRetry={categories.retry} /> : null}
      {!categories.error ? (
        <Grid $cols={2}>
          <Panel $fill>
            <PanelHeader>
              <h2>Spend by category</h2>
              <TextLink
                data-qa="button-see-all-categories"
                to={`/categories?${search}`}
              >
                See all
              </TextLink>
            </PanelHeader>
            {categories.loading ? (
              <LoadingState label="Loading categories" />
            ) : null}
            {!categories.loading && topCategories.length === 0 ? (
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
            {categories.loading ? (
              <LoadingState label="Loading categories" />
            ) : null}
            {topCategories.map((row) => (
              <CategoryRow
                key={row.category}
                to={`/transactions?${workspaceSearch(query, { category: row.category })}`}
              >
                <div>
                  <strong>{row.label}</strong>
                  <span>
                    {row.percent.toFixed(0)}% of spend
                    {row.averageSpent !== null
                      ? ` · usual ${formatZar(row.averageSpent)}`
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
        </Grid>
      ) : null}
    </Stack>
  );
}
