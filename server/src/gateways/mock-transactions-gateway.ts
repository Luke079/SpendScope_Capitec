import { isInPeriod } from '../lib/period.js'
import { loadJson } from '../lib/load-json.js'
import type {
  GatewayTransaction,
  TransactionListQuery,
  TransactionsGateway,
} from '../types/gateway.js'

const ACCOUNT_IDS: Record<string, string> = {
  '10504281428': 'acc_global_one',
  '10509876543': 'acc_live_better',
}

const transactions = loadJson<GatewayTransaction[]>(
  import.meta.url,
  '../fixtures/transactions.json',
)

export class MockTransactionsGateway implements TransactionsGateway {
  async list(query: TransactionListQuery): Promise<GatewayTransaction[]> {
    const accountId = ACCOUNT_IDS[query.accountNumber]
    if (!accountId) return []

    return transactions.filter(
      (txn) =>
        txn.accountId === accountId && isInPeriod(txn.postedAt, query.from, query.to),
    )
  }
}
