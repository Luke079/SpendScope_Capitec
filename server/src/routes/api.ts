import { Router } from 'express'
import { getCategories } from '../handlers/get-categories.js'
import { getHealth } from '../handlers/get-health.js'
import { getOverview } from '../handlers/get-overview.js'
import { getSession } from '../handlers/get-session.js'
import { getTransactions } from '../handlers/get-transactions.js'
import { asyncHandler } from '../lib/async-handler.js'

export function createApiRouter(): Router {
  const router = Router()

  router.get('/health', asyncHandler(getHealth))
  router.get('/session', asyncHandler(getSession))
  router.get('/overview', asyncHandler(getOverview))
  router.get('/transactions', asyncHandler(getTransactions))
  router.get('/categories', asyncHandler(getCategories))

  return router
}
