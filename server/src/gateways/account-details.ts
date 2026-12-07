import { loadJson } from '../lib/load-json.js'
import type { GatewayAccountDetail } from '../types/gateway.js'

const details = loadJson<GatewayAccountDetail[]>(import.meta.url, '../fixtures/account-details.json')

export function getAccountDetails(): GatewayAccountDetail[] {
  return details
}
