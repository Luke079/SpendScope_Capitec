import type { Request, Response } from 'express'
import { HttpError } from '../lib/async-handler.js'
import { loadSession } from '../lib/mock-data.js'

export async function getSession(_req: Request, res: Response): Promise<void> {
  try {
    res.json(loadSession())
  } catch (error) {
    if (error instanceof HttpError) throw error
    throw new HttpError(500, 'Failed to load session')
  }
}
