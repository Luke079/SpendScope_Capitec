import type { Request, Response } from 'express'
import { config } from '../config.js'
import type { Gateways } from '../gateways/index.js'
import { HttpError } from '../lib/async-handler.js'
import { callGateway } from '../lib/call-gateway.js'
import { toSessionDto } from '../mappers/customer-mapper.js'

export function createGetSession(gateways: Gateways) {
  return async function getSession(_req: Request, res: Response): Promise<void> {
    try {
      const [owner, summaries] = await Promise.all([
        callGateway('owner', () => gateways.owner.get(config.customerId)),
        callGateway('accounts', () => gateways.accounts.list(config.customerId)),
      ])

      if (!owner) {
        throw new HttpError(404, 'Customer not found')
      }

      const details = await Promise.all(
        summaries.map((summary) =>
          callGateway('account-detail', () =>
            gateways.accounts.getDetail(summary.accountNumber),
          ),
        ),
      )

      const accounts = summaries.map((summary, index) => {
        const detail = details[index]
        if (!detail) {
          throw new HttpError(502, `Upstream account-detail failed`)
        }
        return { summary, detail }
      })

      res.json(toSessionDto(owner, accounts))
    } catch (error) {
      if (error instanceof HttpError) throw error
      throw new HttpError(500, 'Failed to load session')
    }
  }
}
