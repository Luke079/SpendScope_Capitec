import { useEffect, useState } from 'react'

export type AsyncState<T> = {
  data: T | null
  error: string | null
  loading: boolean
}

export function useAsync<T>(loader: () => Promise<T>, deps: unknown[]): AsyncState<T> {
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    error: null,
    loading: true,
  })

  useEffect(() => {
    let cancelled = false
    setState((current) => ({ ...current, loading: true, error: null }))

    loader()
      .then((data) => {
        if (!cancelled) setState({ data, error: null, loading: false })
      })
      .catch((caught: unknown) => {
        if (cancelled) return
        const message = caught instanceof Error ? caught.message : 'Something went wrong'
        setState({ data: null, error: message, loading: false })
      })

    return () => {
      cancelled = true
    }
    // loader is recreated by callers; deps are the real inputs
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return state
}
