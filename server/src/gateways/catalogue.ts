import { loadJson } from '../lib/load-json.js'
import type { CategoryId } from '../types/dto.js'

export type GatewayCatalogueEntry = {
  id: CategoryId
  label: string
  keywords: string[]
}

const catalogue = loadJson<GatewayCatalogueEntry[]>(import.meta.url, '../fixtures/catalogue.json')

export function getCatalogue(): GatewayCatalogueEntry[] {
  return catalogue
}
