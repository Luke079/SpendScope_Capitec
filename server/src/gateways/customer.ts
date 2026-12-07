import { loadJson } from '../lib/load-json.js'
import type { GatewayOwner } from '../types/gateway.js'

const owner = loadJson<GatewayOwner>(import.meta.url, '../fixtures/customer.json')

export function getOwner(): GatewayOwner {
  return owner
}
