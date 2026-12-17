import * as React from "react"

interface PollResult<T> {
  data: T | undefined
  error: Error | null
  isFetching: boolean
}

export function usePolling<T>(
  poll: (signal: AbortSignal) => Promise<T>,
  interval: number | null,
  key?: string
): PollResult<T> {
  const latest = React.useRef(poll)
  React.useEffect(() => {
    latest.current = poll
  }, [poll])

  const enabled = interval !== null && Number.isFinite(interval) && interval > 0
  const [state, setState] = React.useState<PollResult<T> & { key?: string }>({
    key,
    data: undefined,
    error: null,
    isFetching: enabled,
  })
  if (state.key !== key)
    setState({ key, data: undefined, error: null, isFetching: enabled })

  React.useEffect(() => {
    if (!enabled) return
    const controller = new AbortController()
    const { signal } = controller
    let timer: ReturnType<typeof setTimeout> | undefined
    const run = async () => {
      if (signal.aborted) return
      setState((prev) =>
        prev.isFetching ? prev : { ...prev, isFetching: true }
      )
      try {
        const data = await latest.current(signal)
        if (signal.aborted) return
        setState({ key, data, error: null, isFetching: false })
      } catch (cause) {
        if (signal.aborted) return
        const error = cause instanceof Error ? cause : new Error(String(cause))
        setState((prev) => ({ ...prev, error, isFetching: false }))
      }
      timer = setTimeout(run, interval)
    }
    void Promise.resolve().then(run)
    return () => {
      controller.abort()
      clearTimeout(timer)
    }
  }, [enabled, interval, key])

  return {
    data: state.data,
    error: state.error,
    isFetching: enabled && state.isFetching,
  }
}
