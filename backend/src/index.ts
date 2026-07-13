import 'module-alias/register'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import pino from 'pino'
import { loadEnv } from '@config/env'
import { healthRouter } from '@presentation/routes/health.routes'
import { errorHandler } from '@presentation/middleware/error-handler'

loadEnv()

const logger =
  process.env.NODE_ENV === 'development'
    ? pino({ transport: { target: 'pino-pretty', options: { colorize: true } } })
    : pino()

const app = express()
const PORT = process.env.PORT ?? 4000

app.use(helmet())
app.use(cors({ origin: process.env.CORS_ORIGIN ?? 'http://localhost:3000', credentials: true }))
app.use(express.json({ limit: '1mb' }))

app.use('/api/v1/health', healthRouter)

app.use(errorHandler)

app.listen(PORT, () => {
  logger.info(`Historia API running on port ${PORT}`)
})

export default app
