import type { Request, Response } from 'express'
import { getAccountDetails } from '../gateways/account-details.js'
import { getAccountSummaries } from '../gateways/accounts.js'
import { getOwner } from '../gateways/customer.js'
import { asHttpError } from '../lib/async-handler.js'
import { cachedResponse, refreshRequested } from '../lib/response-cache.js'
import { toSessionDto } from '../mappers/customer-mapper.js'
import type { SessionDto } from '../types/dto.js'

export async function getSession(req: Request, res: Response): Promise<void> {
  try {
    const body = await cachedResponse('session', () => sessionFor(), {
      refresh: refreshRequested(req.get('cache-control')),
    })
    res.json(body)
  } catch (error) {
    throw asHttpError(error, 'Failed to load session')
  }
}

export async function sessionFor(): Promise<SessionDto> {
  const owner = await getOwner()
  const summaries = await getAccountSummaries()
  const details = await getAccountDetails()

  return toSessionDto(
    owner,
    summaries.map((summary) => {
      const detail = details.find((row) => row.accountNumber === summary.accountNumber)
      if (!detail) {
        throw new Error(`Missing account detail for ${summary.accountNumber}`)
      }
      return { summary, detail }
    }),
  )
}
