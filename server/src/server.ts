import cors from 'cors'
import express from 'express'
import { config } from './config.js'
import { createGateways } from './gateways/index.js'
import { HttpError } from './lib/async-handler.js'
import { createApiRouter } from './routes/api.js'

const app = express()
const gateways = createGateways()

app.use(cors({ origin: true }))
app.use(express.json())
app.use('/api', createApiRouter(gateways))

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

app.use(errorHandler)

app.listen(config.port, '0.0.0.0', () => {
  console.log(`SpendScope BFF listening on http://0.0.0.0:${config.port}`)
})
