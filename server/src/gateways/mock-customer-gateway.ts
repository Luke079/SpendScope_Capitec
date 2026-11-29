import { loadJson } from '../lib/load-json.js'
import type { CustomerGateway, GatewayCustomer } from '../types/gateway.js'

const customer = loadJson<GatewayCustomer>(import.meta.url, '../mocks/customer.json')

export class MockCustomerGateway implements CustomerGateway {
  async get(customerId: string): Promise<GatewayCustomer | null> {
    if (customerId !== customer.id) return null
    return customer
  }
}
