import type { Request, Response } from 'express'
import { HttpError } from '../lib/async-handler.js'
import { loadSession } from '../lib/mock-data.js'
import { cachedResponse, refreshRequested } from '../lib/response-cache.js'

export async function getSession(req: Request, res: Response): Promise<void> {
  try {
    const body = await cachedResponse('session', () => loadSession(), {
      refresh: refreshRequested(req.get('cache-control')),
    })
    res.json(body)
  } catch (error) {
    if (error instanceof HttpError) throw error
    throw new HttpError(500, 'Failed to load session')
  }
}
