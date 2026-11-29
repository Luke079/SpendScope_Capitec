import { loadJson } from '../lib/load-json.js'
import type { GatewayTransaction, TransactionsGateway } from '../types/gateway.js'

const transactions = loadJson<GatewayTransaction[]>(
  import.meta.url,
  '../mocks/transactions.json',
)

export class MockTransactionsGateway implements TransactionsGateway {
  async list(customerId: string): Promise<GatewayTransaction[]> {
    return transactions.filter((txn) => txn.customerId === customerId)
  }
}
