import { MockAccountsGateway } from './mock-accounts-gateway.js'
import { MockOwnerGateway } from './mock-owner-gateway.js'
import { MockTransactionsGateway } from './mock-transactions-gateway.js'
import type { AccountsGateway, OwnerGateway, TransactionsGateway } from '../types/gateway.js'

export type Gateways = {
  owner: OwnerGateway
  accounts: AccountsGateway
  transactions: TransactionsGateway
}

export function createGateways(): Gateways {
  return {
    owner: new MockOwnerGateway(),
    accounts: new MockAccountsGateway(),
    transactions: new MockTransactionsGateway(),
  }
}
