import type { GatewayCatalogueEntry } from '../types/gateway.js'
import { fixtureStore } from './fixture-store.js'

export async function getCatalogue(): Promise<GatewayCatalogueEntry[]> {
  return fixtureStore.catalogue
}
