import { ErrorState, LoadingState } from "../../../components/StatusState.tsx";
import { TransactionTable } from "../../../components/TransactionTable.tsx";
import { useWorkspace } from "../../../context/WorkspaceContext.tsx";
import { useTransactions } from "../../../hooks/useTransactions.ts";
import { workspaceSearch } from "../../../lib/workspace-search.ts";
import { Panel, PanelHeader, TextLink } from "../../../shared/pages.styled.tsx";

export function TransactionsSection() {
  const { query } = useWorkspace();
  const transactions = useTransactions({ ...query, limit: 8 });
  const search = workspaceSearch(query);
  const recentTransactions = transactions.data?.transactions ?? [];

  return (
    <Panel data-qa="section-transactions">
      <PanelHeader>
        <h2>Recent transactions</h2>
        <TextLink
          data-qa="button-view-all-transactions"
          to={`/transactions?${search}`}
        >
          View all
        </TextLink>
      </PanelHeader>
      {transactions.loading ? (
        <LoadingState label="Loading transactions" />
      ) : null}
      {transactions.error ? <ErrorState onRetry={transactions.retry} /> : null}
      {!transactions.loading &&
      !transactions.error &&
      recentTransactions.length === 0 ? (
        <p>No transactions in this period.</p>
      ) : null}
      {recentTransactions.length > 0 ? (
        <TransactionTable
          transactions={recentTransactions}
          periodQuery={search}
        />
      ) : null}
    </Panel>
  );
}
