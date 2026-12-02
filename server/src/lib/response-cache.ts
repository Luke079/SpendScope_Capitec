const DEFAULT_TTL_MS = 60_000

type Entry = {
  value: unknown
  expiresAt: number
}

const store = new Map<string, Entry>()
const inflight = new Map<string, Promise<unknown>>()
const generation = new Map<string, number>()

export type ResponseCacheQuery = {
  accountNumber: string
  from: string
  to: string
  category?: string
  q?: string
  limit?: number
}

export function responseCacheKey(route: string, query: ResponseCacheQuery): string {
  return [
    route,
    query.accountNumber,
    query.from,
    query.to,
    query.category ?? '',
    query.q ?? '',
    query.limit ?? '',
  ].join('\0')
}

export function refreshRequested(cacheControl: string | undefined): boolean {
  return (cacheControl ?? '').toLowerCase().includes('no-cache')
}

type CacheOptions = {
  refresh?: boolean
  ttlMs?: number
  now?: number
}

export async function cachedResponse<T>(
  key: string,
  load: () => T | Promise<T>,
  options?: CacheOptions,
): Promise<T> {
  const now = options?.now ?? Date.now()
  const ttlMs = options?.ttlMs ?? DEFAULT_TTL_MS

  if (!options?.refresh) {
    const hit = readLive(key, now)
    if (hit !== undefined) return hit as T
    const pending = inflight.get(key)
    if (pending) return pending as Promise<T>
  } else {
    generation.set(key, (generation.get(key) ?? 0) + 1)
    store.delete(key)
  }

  const captured = generation.get(key) ?? 0
  let pending: Promise<T>
  try {
    pending = Promise.resolve(load())
  } catch (error) {
    pending = Promise.reject(error)
  }

  const request = pending
    .then((value) => {
      if ((generation.get(key) ?? 0) === captured) {
        store.set(key, { value, expiresAt: now + ttlMs })
      }
      if (inflight.get(key) === request) inflight.delete(key)
      return value
    })
    .catch((error: unknown) => {
      if (inflight.get(key) === request) inflight.delete(key)
      throw error
    })

  inflight.set(key, request)
  return request
}

function readLive(key: string, now: number): unknown {
  const entry = store.get(key)
  if (!entry) return undefined
  if (entry.expiresAt <= now) {
    store.delete(key)
    return undefined
  }
  return entry.value
}

export function clearResponseCache(): void {
  store.clear()
  inflight.clear()
  generation.clear()
}
