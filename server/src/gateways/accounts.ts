import { loadJson } from '../lib/load-json.js'
import type { GatewayAccountSummary } from '../types/gateway.js'

const accounts = loadJson<GatewayAccountSummary[]>(import.meta.url, '../fixtures/accounts.json')

export function getAccountSummaries(): GatewayAccountSummary[] {
  return accounts
}
