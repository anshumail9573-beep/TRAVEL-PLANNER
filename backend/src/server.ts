import express, { Express, Request, Response, NextFunction } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import 'express-async-errors'
import config from './config/index.js'
import errorHandler from './middleware/errorHandler.js'
import logger from './utils/logger.js'

const app: Express = express()

// Security Middleware
app.use(helmet())
app.use(cors({
  origin: config.urls.clientUrl,
  credentials: true,
  optionsSuccessStatus: 200,
}))

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
})
app.use(limiter)

// Body Parser
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ limit: '10mb', extended: true }))

// Request Logging
app.use((req: Request, res: Response, next: NextFunction) => {
  logger.info(`${req.method} ${req.path}`)
  next()
})

// Health Check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() })
})

// API Routes (will be added later)
app.get('/api', (req: Request, res: Response) => {
  res.json({
    message: 'Travel Planner API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      users: '/api/users',
      trips: '/api/trips',
      itineraries: '/api/itineraries',
      destinations: '/api/destinations',
      budget: '/api/budget',
      ai: '/api/ai',
    },
  })
})

// 404 Handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Route not found' })
})

// Error Handler
app.use(errorHandler)

// Start Server
const PORT = config.port
app.listen(PORT, () => {
  logger.info(`Server running on http://localhost:${PORT}`)
  logger.info(`Environment: ${config.env}`)
})

export default app
