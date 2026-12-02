const TTL_MS = 60_000

type Entry = {
  data: unknown
  expiresAt: number
}

const store = new Map<string, Entry>()
const inflight = new Map<string, Promise<unknown>>()
const generation = new Map<string, number>()

export type CacheRead = {
  fresh?: boolean
  now?: number
  ttlMs?: number
}

export function readCached<T>(key: string, now = Date.now()): T | undefined {
  const entry = store.get(key)
  if (!entry) return undefined
  if (entry.expiresAt <= now) {
    store.delete(key)
    return undefined
  }
  return entry.data as T
}

export function clearRequestCache(): void {
  store.clear()
  inflight.clear()
  generation.clear()
}

export function loadCached<T>(key: string, fetcher: () => Promise<T>, options?: CacheRead): Promise<T> {
  const now = options?.now ?? Date.now()
  const ttlMs = options?.ttlMs ?? TTL_MS

  if (!options?.fresh) {
    const hit = readCached<T>(key, now)
    if (hit !== undefined) return Promise.resolve(hit)
    const pending = inflight.get(key)
    if (pending) return pending as Promise<T>
  } else {
    generation.set(key, (generation.get(key) ?? 0) + 1)
    store.delete(key)
  }

  const captured = generation.get(key) ?? 0
  const request = fetcher()
    .then((data) => {
      if ((generation.get(key) ?? 0) === captured) {
        store.set(key, { data, expiresAt: now + ttlMs })
      }
      if (inflight.get(key) === request) inflight.delete(key)
      return data
    })
    .catch((error: unknown) => {
      if (inflight.get(key) === request) inflight.delete(key)
      throw error
    })

  inflight.set(key, request)
  return request
}
