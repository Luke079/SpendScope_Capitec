import cors from 'cors'
import express from 'express'
import { HttpError } from './lib/async-handler.js'
import { createApiRouter } from './routes/api.js'

export function createApp(): express.Express {
  const app = express()

  app.use(cors({ origin: true }))
  app.use(express.json())
  app.use('/api', createApiRouter())
  app.use(errorHandler)

  return app
}

function errorHandler(
  error: unknown,
  _req: express.Request,
  res: express.Response,
  next: express.NextFunction,
): void {
  if (res.headersSent) {
    next(error)
    return
  }

  if (error instanceof HttpError) {
    res.status(error.status).json({ error: error.message })
    return
  }

  console.error(error)
  res.status(500).json({ error: 'Internal server error' })
}
