import { Router } from 'express'
import type { Gateways } from '../gateways/index.js'
import { asyncHandler } from '../lib/async-handler.js'
import { createGetCategories } from '../handlers/get-categories.js'
import { getHealth } from '../handlers/get-health.js'
import { createGetOverview } from '../handlers/get-overview.js'
import { createGetSession } from '../handlers/get-session.js'
import { createGetTransactions } from '../handlers/get-transactions.js'

export function createApiRouter(gateways: Gateways): Router {
  const router = Router()

  router.get('/health', asyncHandler(getHealth))
  router.get('/session', asyncHandler(createGetSession(gateways)))
  router.get('/overview', asyncHandler(createGetOverview(gateways)))
  router.get('/transactions', asyncHandler(createGetTransactions(gateways)))
  router.get('/categories', asyncHandler(createGetCategories(gateways)))

  return router
}
