import type { GatewayAccountSummary } from '../types/gateway.js'
import { fixtureStore } from './fixture-store.js'

export async function getAccountSummaries(): Promise<GatewayAccountSummary[]> {
  return fixtureStore.accounts
}
