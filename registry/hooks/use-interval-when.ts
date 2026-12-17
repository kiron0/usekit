import * as React from "react"

interface Options {
  ms: number
  when: boolean
  startImmediately?: boolean
}

export function useIntervalWhen(
  cb: () => void,
  { ms, when, startImmediately = false }: Options
): () => void {
  const savedCb = React.useRef(cb)
  const intervalId = React.useRef<ReturnType<typeof setInterval> | null>(null)
  const started = React.useRef(false)

  React.useEffect(() => {
    savedCb.current = cb
  }, [cb])

  React.useEffect(() => {
    if (when) {
      if (startImmediately && !started.current) {
        savedCb.current()
      }

      started.current = startImmediately
      intervalId.current = setInterval(() => {
        savedCb.current()
      }, ms)
    } else {
      started.current = false
      if (intervalId.current) {
        clearInterval(intervalId.current)
        intervalId.current = null
      }
    }

    return () => {
      if (intervalId.current) {
        clearInterval(intervalId.current)
        intervalId.current = null
      }
    }
  }, [ms, when, startImmediately])

  return () => {
    if (intervalId.current) {
      clearInterval(intervalId.current)
      intervalId.current = null
    }
  }
}
