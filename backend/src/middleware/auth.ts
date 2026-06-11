import jwt from 'jsonwebtoken'
import { Request, Response, NextFunction } from 'express'
import config from '../config/index.js'
import { AppError } from './errorHandler.js'

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string
        email: string
        role: string
      }
    }
  }
}

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      throw new AppError(401, 'No token provided')
    }

    const decoded = jwt.verify(token, config.jwt.secret) as {
      id: string
      email: string
      role: string
    }

    req.user = decoded
    next()
  } catch (error) {
    next(new AppError(401, 'Invalid or expired token'))
  }
}

export const adminMiddleware = (req: Request, res: Response, next: NextFunction) => {
  if (!req.user) {
    return next(new AppError(401, 'Unauthorized'))
  }

  if (req.user.role !== 'admin') {
    return next(new AppError(403, 'Forbidden: Admin access required'))
  }

  next()
}

export default authMiddleware
