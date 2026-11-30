import { HttpError } from './async-handler.js'
import { isIsoDate } from './period.js'

export const ALL_ACCOUNTS = 'all'

function readString(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined
  const trimmed = value.trim()
  return trimmed === '' ? undefined : trimmed
}

export function parseOptionalDate(value: unknown, name: string): string | undefined {
  const raw = readString(value)
  if (raw === undefined) return undefined
  if (!isIsoDate(raw)) {
    throw new HttpError(400, `${name} must be a valid YYYY-MM-DD date`)
  }
  return raw
}

export function parseRequiredDate(value: unknown, name: string): string {
  const parsed = parseOptionalDate(value, name)
  if (!parsed) {
    throw new HttpError(400, `${name} is required`)
  }
  return parsed
}

export function parseOptionalString(value: unknown): string | undefined {
  return readString(value)
}

export function parseAccountNumber(value: unknown): string {
  const raw = readString(value)
  if (!raw) {
    throw new HttpError(400, 'accountNumber is required')
  }
  return raw
}

export function assertPeriodOrder(from: string, to: string): void {
  if (from > to) {
    throw new HttpError(400, 'from must be on or before to')
  }
}
