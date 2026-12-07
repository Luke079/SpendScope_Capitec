import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useTheme } from "styled-components";
import {
  ErrorState,
  EmptyState,
  LoadingState,
} from "../../shared/StatusState.tsx";
import { TransactionTable } from "../../shared/TransactionTable.tsx";
import { useApp } from "../../context/AppContext.tsx";
import { useTransactions } from "../../hooks/useTransactions.ts";
import { formatMonthYear, formatZar } from "../../lib/format.ts";
import { workspaceSearch } from "../../lib/workspace-search.ts";
import type { CategoryId } from "../../types/api.ts";
import {
  PageHeading,
  Panel,
  PanelHeader,
  Stack,
  TextLink,
} from "../../shared/styles/pages.styled.tsx";
import {
  Control,
  Field,
  Filters,
  MonthLine,
  MonthList,
  SelectControl,
} from "./Transactions.styled.tsx";

const CATEGORY_OPTIONS: Array<{ value: "" | CategoryId; label: string }> = [
  { value: "", label: "All categories" },
  { value: "groceries", label: "Groceries" },
  { value: "transport", label: "Transport" },
  { value: "eatingOut", label: "Eating out" },
  { value: "subscriptions", label: "Subscriptions" },
  { value: "housing", label: "Housing" },
  { value: "health", label: "Health" },
  { value: "shopping", label: "Shopping" },
  { value: "income", label: "Income" },
  { value: "other", label: "Other" },
];

function isCategoryId(value: string): value is CategoryId {
  return CATEGORY_OPTIONS.some(
    (option) => option.value === value && option.value !== "",
  );
}

export function TransactionsPage() {
  const theme = useTheme();
  const { query } = useApp();
  const [params, setParams] = useSearchParams();
  const categoryParam = params.get("category") ?? "";
  const q = params.get("q") ?? "";
  const category = isCategoryId(categoryParam) ? categoryParam : undefined;
  const search = workspaceSearch(query);

  const transactionQuery = useMemo(
    () => ({ ...query, category, q: q || undefined }),
    [category, q, query],
  );
  const { data, error, loading, retry } = useTransactions(transactionQuery);

  const updateParam = (key: string, value: string) => {
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (value) next.set(key, value);
        else next.delete(key);
        next.set("account", query.accountNumber);
        next.set("from", query.from);
        next.set("to", query.to);
        return next;
      },
      { replace: true },
    );
  };

  return (
    <Stack data-qa="page-transactions">
      <PageHeading>
        <TextLink data-qa="button-back-overview" to={`/?${search}`}>
          Back to overview
        </TextLink>
        <h1 data-qa="heading-transactions">Transactions</h1>
      </PageHeading>
      <Panel>
        <PanelHeader>
          <h2>Filters</h2>
        </PanelHeader>
        <Filters
          onSubmit={(event) => {
            event.preventDefault();
          }}
        >
          <Field>
            Search
            <Control
              type="search"
              placeholder="Merchant or description"
              value={q}
              onChange={(event) => updateParam("q", event.target.value)}
              data-qa="input-search"
            />
          </Field>
          <Field>
            Category
            <SelectControl
              value={category ?? ""}
              onChange={(event) => updateParam("category", event.target.value)}
              data-qa="select-category"
            >
              {CATEGORY_OPTIONS.map((option) => (
                <option key={option.label} value={option.value}>
                  {option.label}
                </option>
              ))}
            </SelectControl>
          </Field>
        </Filters>
      </Panel>

      {loading ? <LoadingState label="Loading transactions" /> : null}
      {error ? <ErrorState onRetry={retry} /> : null}
      {!loading && !error && data?.transactions.length === 0 ? (
        <EmptyState message="No transactions match these filters." />
      ) : null}
      {!loading && data?.category && data.months ? (
        <Panel>
          <PanelHeader>
            <h2>{data.label}</h2>
          </PanelHeader>
          <p
            style={{
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: "-0.03em",
            }}
          >
            {data.averageSpent == null ? "—" : formatZar(data.averageSpent)}
          </p>
          <p style={{ color: theme.colors.muted, marginTop: 8, marginBottom: 12 }}>
            Usual month
            {data.keywords && data.keywords.length > 0
              ? ` · ${data.keywords.join(", ")}`
              : ""}
          </p>
          <MonthList>
            {data.months.map((month) => (
              <MonthLine key={month.month}>
                <span>{formatMonthYear(month.from)}</span>
                <strong>{formatZar(month.totalSpent)}</strong>
              </MonthLine>
            ))}
          </MonthList>
        </Panel>
      ) : null}
      {!loading && data && data.transactions.length > 0 ? (
        <Panel>
          <TransactionTable
            transactions={data.transactions}
            periodQuery={search}
          />
        </Panel>
      ) : null}
    </Stack>
  );
}
