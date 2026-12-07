import type { GatewayOwner } from '../types/gateway.js'
import { fixtureStore } from './fixture-store.js'

export async function getOwner(): Promise<GatewayOwner> {
  return fixtureStore.owner
}
