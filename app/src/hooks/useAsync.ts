import { useCallback, useEffect, useRef, useState } from 'react'
import { readCached, type CacheRead } from '../lib/request-cache.ts'

export type AsyncState<T> = {
  data: T | null
  error: string | null
  loading: boolean
  retry: () => void
}

function viewFromCache<T>(cacheKey: string): Omit<AsyncState<T>, 'retry'> {
  const cached = readCached<T>(cacheKey)
  if (cached !== undefined) return { data: cached, error: null, loading: false }
  return { data: null, error: null, loading: true }
}

export function useAsync<T>(
  cacheKey: string | null,
  loader: (options?: CacheRead) => Promise<T>,
): AsyncState<T> {
  const [trackedKey, setTrackedKey] = useState(cacheKey)
  const [state, setState] = useState<Omit<AsyncState<T>, 'retry'>>(() =>
    cacheKey === null
      ? { data: null, error: null, loading: false }
      : viewFromCache(cacheKey),
  )

  if (trackedKey !== cacheKey) {
    setTrackedKey(cacheKey)
    if (cacheKey === null) {
      setState({ data: null, error: null, loading: false })
    } else {
      const cached = readCached<T>(cacheKey)
      if (cached !== undefined) {
        setState({ data: cached, error: null, loading: false })
      } else {
        setState((current) => ({ ...current, loading: true, error: null }))
      }
    }
  }

  const loaderRef = useRef(loader)
  loaderRef.current = loader
  const requestIdRef = useRef(0)
  const keyRef = useRef(cacheKey)
  keyRef.current = cacheKey

  const run = useCallback((options?: CacheRead) => {
    const key = keyRef.current
    if (key === null) {
      setState({ data: null, error: null, loading: false })
      return
    }
    const requestId = requestIdRef.current + 1
    requestIdRef.current = requestId

    if (!options?.fresh) {
      const cached = readCached<T>(key)
      if (cached !== undefined) {
        setState({ data: cached, error: null, loading: false })
        return
      }
    }

    setState((current) => ({ ...current, loading: true, error: null }))

    loaderRef
      .current(options)
      .then((data) => {
        if (requestId !== requestIdRef.current || keyRef.current !== key) return
        setState({ data, error: null, loading: false })
      })
      .catch((caught: unknown) => {
        if (requestId !== requestIdRef.current || keyRef.current !== key) return
        const message = caught instanceof Error ? caught.message : 'Something went wrong'
        setState({ data: null, error: message, loading: false })
      })
  }, [])

  useEffect(() => {
    if (cacheKey === null) return
    run()
  }, [cacheKey, run])

  const retry = useCallback(() => {
    run({ fresh: true })
  }, [run])

  return { ...state, retry }
}
