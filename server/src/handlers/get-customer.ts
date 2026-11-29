import type { Request, Response } from 'express'
import { config } from '../config.js'
import type { Gateways } from '../gateways/index.js'
import { HttpError } from '../lib/async-handler.js'
import { toCustomerDto } from '../mappers/customer-mapper.js'

export function createGetCustomer(gateways: Gateways) {
  return async function getCustomer(_req: Request, res: Response): Promise<void> {
    const customer = await gateways.customer.get(config.customerId)
    if (!customer) {
      throw new HttpError(404, 'Customer not found')
    }

    res.json(toCustomerDto(customer))
  }
}
