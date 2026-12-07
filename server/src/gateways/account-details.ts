import type { GatewayAccountDetail } from '../types/gateway.js'
import { fixtureStore } from './fixture-store.js'

export async function getAccountDetails(): Promise<GatewayAccountDetail[]> {
  return fixtureStore.accountDetails
}
