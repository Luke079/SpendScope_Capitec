import { Link } from "react-router-dom";
import styled, { css } from "styled-components";
import { formatDay, formatZar, formatZarAbs } from "../lib/format.ts";
import type { TransactionDto } from "../types/api.ts";
import { CategoryPill } from "./CategoryPill.tsx";

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;

  th {
    text-align: left;
    color: ${({ theme }) => theme.colors.muted};
    font-size: 12px;
    font-weight: 600;
    padding: 0 12px 12px;
  }

  td {
    padding: 14px 12px;
    border-top: 1px solid ${({ theme }) => theme.colors.line};
    vertical-align: middle;
  }

  tr:hover td {
    background: ${({ theme }) => theme.colors.paper};
  }
`;

const Merchant = styled.div`
  font-weight: 600;

  span {
    display: block;
    font-weight: 400;
    color: ${({ theme }) => theme.colors.muted};
    font-size: 12px;
  }
`;

const Amount = styled.span<{ $income: boolean }>`
  font-weight: 700;
  color: ${({ theme, $income }) =>
    $income ? theme.colors.liveHover : theme.colors.ink};
  white-space: nowrap;
`;

const Wrap = styled.div<{ $isScrollable: boolean; $maxHeight: string }>`
  overflow-x: auto;
  ${({ $isScrollable, $maxHeight }) =>
    $isScrollable &&
    css`
      max-height: ${$maxHeight};
      overflow-y: auto;
    `}
`;

export function TransactionTable({
  transactions,
  periodQuery,
  showAccount = false,
  isScrollable = false,
  maxHeight = "480px",
}: {
  transactions: TransactionDto[];
  periodQuery: string;
  showAccount?: boolean;
  isScrollable?: boolean;
  maxHeight?: string;
}) {
  return (
    <Wrap $isScrollable={isScrollable} $maxHeight={maxHeight}>
      <Table>
        <thead>
          <tr>
            <th>Date</th>
            {showAccount ? <th>Account</th> : null}
            <th>Merchant</th>
            <th>Category</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((txn) => (
            <tr key={txn.id}>
              <td>{formatDay(txn.date)}</td>
              {showAccount ? <td>{txn.accountName}</td> : null}
              <td>
                <Merchant>
                  {txn.merchant}
                  <span>{txn.description}</span>
                </Merchant>
              </td>
              <td>
                <Link
                  to={`/transactions?${periodQuery}&category=${txn.category}`}
                  style={{ textDecoration: "none" }}
                >
                  <CategoryPill
                    category={txn.category}
                    label={txn.categoryLabel}
                  />
                </Link>
              </td>
              <td>
                <Amount $income={txn.amount > 0}>
                  {txn.amount > 0
                    ? `+${formatZar(txn.amount)}`
                    : `-${formatZarAbs(txn.amount)}`}
                </Amount>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Wrap>
  );
}
