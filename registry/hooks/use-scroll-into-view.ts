import * as React from "react"

interface Options extends ScrollIntoViewOptions {
  behavior?: ScrollBehavior
  block?: ScrollLogicalPosition
  inline?: ScrollLogicalPosition
  autoScrollOnMount?: boolean
}

export function useScrollIntoView<T extends HTMLElement>(options?: Options) {
  const ref = React.useRef<T>(null)
  const latest = React.useRef(options)
  React.useLayoutEffect(() => {
    latest.current = options
  }, [options])
  const pending = React.useRef(
    new Map<ReturnType<typeof setTimeout>, () => void>()
  )
  React.useEffect(() => {
    const timers = pending.current
    return () => {
      for (const [timer, resolve] of timers) {
        clearTimeout(timer)
        resolve()
      }
      timers.clear()
    }
  }, [])

  const scroll = React.useCallback((customOptions?: Partial<Options>) => {
    ref.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
      ...latest.current,
      ...customOptions,
    })
  }, [])

  const scrollAsync = React.useCallback(
    async (customOptions?: Partial<Options>) => {
      return new Promise<void>((resolve) => {
        if (!ref.current) return resolve()

        scroll(customOptions)
        const timer = setTimeout(() => {
          pending.current.delete(timer)
          resolve()
        }, 500)
        pending.current.set(timer, resolve)
      })
    },
    [scroll]
  )

  React.useEffect(() => {
    if (options?.autoScrollOnMount) {
      scroll()
    }
  }, [scroll, options?.autoScrollOnMount])

  return {
    ref,
    scroll,
    scrollAsync,
  }
}
