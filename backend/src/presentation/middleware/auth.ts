import type { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { getEnv } from '@config/env'

export interface AuthenticatedRequest extends Request {
  userId?: string
  role?: string
}

export function authenticate(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization
  if (!authHeader?.startsWith('Bearer ')) {
    res.status(401).json({ error: { code: 'AUTH_ERROR', message: 'Token tidak ditemukan' } })
    return
  }

  try {
    const token = authHeader.split(' ')[1] as string
    const payload = jwt.verify(token, getEnv().JWT_ACCESS_SECRET) as {
      sub: string
      role: string
    }
    req.userId = payload.sub
    req.role = payload.role
    next()
  } catch {
    res.status(401).json({ error: { code: 'AUTH_ERROR', message: 'Token tidak valid atau kadaluarsa' } })
  }
}

export function requireRole(...roles: string[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.role || !roles.includes(req.role)) {
      res.status(403).json({ error: { code: 'FORBIDDEN', message: 'Anda tidak memiliki akses' } })
      return
    }
    next()
  }
}
