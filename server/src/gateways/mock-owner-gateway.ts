import { loadJson } from '../lib/load-json.js'
import type { GatewayOwner, OwnerGateway } from '../types/gateway.js'

const owner = loadJson<GatewayOwner>(import.meta.url, '../fixtures/customer.json')

export class MockOwnerGateway implements OwnerGateway {
  async get(customerId: string): Promise<GatewayOwner | null> {
    if (customerId !== owner.id) return null
    return owner
  }
}
