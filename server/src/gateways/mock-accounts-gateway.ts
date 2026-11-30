import { loadJson } from '../lib/load-json.js'
import type {
  AccountsGateway,
  GatewayAccountDetail,
  GatewayAccountSummary,
} from '../types/gateway.js'

const accounts = loadJson<GatewayAccountSummary[]>(import.meta.url, '../mocks/accounts.json')
const details = loadJson<GatewayAccountDetail[]>(
  import.meta.url,
  '../mocks/account-details.json',
)

export class MockAccountsGateway implements AccountsGateway {
  async list(customerId: string): Promise<GatewayAccountSummary[]> {
    return accounts.filter((account) => account.customerId === customerId)
  }

  async getDetail(accountNumber: string): Promise<GatewayAccountDetail | null> {
    return details.find((detail) => detail.accountNumber === accountNumber) ?? null
  }
}
