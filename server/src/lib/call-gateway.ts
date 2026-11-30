import { HttpError } from './async-handler.js'

export async function callGateway<T>(name: string, fn: () => Promise<T>): Promise<T> {
  try {
    return await fn()
  } catch (error) {
    if (error instanceof HttpError) throw error
    throw new HttpError(502, `Upstream ${name} failed`)
  }
}
