import { MockCustomerGateway } from './mock-customer-gateway.js'
import { MockTransactionsGateway } from './mock-transactions-gateway.js'
import type { CustomerGateway, TransactionsGateway } from '../types/gateway.js'

export type Gateways = {
  customer: CustomerGateway
  transactions: TransactionsGateway
}

export function createGateways(): Gateways {
  return {
    customer: new MockCustomerGateway(),
    transactions: new MockTransactionsGateway(),
  }
}
