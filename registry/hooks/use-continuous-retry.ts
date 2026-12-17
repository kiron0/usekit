import * as React from "react"

interface Options {
  maxRetries?: number
}

export function useContinuousRetry(
  callback: () => boolean | Promise<boolean>,
  interval: number = 100,
  options?: Options
): boolean {
  const maxRetries = options?.maxRetries
  const [success, setSuccess] = React.useState(false)
  const [previous, setPrevious] = React.useState({ interval, maxRetries })
  if (
    !Object.is(previous.interval, interval) ||
    !Object.is(previous.maxRetries, maxRetries)
  ) {
    setPrevious({ interval, maxRetries })
    setSuccess(false)
  }

  const callbackRef = React.useRef(callback)
  React.useEffect(() => {
    callbackRef.current = callback
  }, [callback])

  React.useEffect(() => {
    let cancelled = false
    let retries = 0
    const execute = async () => {
      try {
        if (await callbackRef.current()) {
          if (!cancelled) setSuccess(true)
          return
        }
      } catch (error) {
        if (!cancelled) console.error("Retry callback failed:", error)
      }
      if (cancelled || (maxRetries !== undefined && retries >= maxRetries))
        return
      retries++
      timer = setTimeout(execute, interval)
    }
    let timer = setTimeout(execute, interval)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [interval, maxRetries])

  return success
}
