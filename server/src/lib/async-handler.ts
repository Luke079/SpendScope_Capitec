import type { NextFunction, Request, RequestHandler, Response } from 'express'
import { UpstreamError } from './upstream-error.js'

export class HttpError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

export function asHttpError(error: unknown, fallback: string): HttpError {
  if (error instanceof HttpError) return error
  if (error instanceof UpstreamError) return new HttpError(error.status, error.message)
  return new HttpError(500, fallback)
}

export function asyncHandler(
  handler: (req: Request, res: Response, next: NextFunction) => Promise<void>,
): RequestHandler {
  return (req, res, next) => {
    void handler(req, res, next).catch(next)
  }
}
