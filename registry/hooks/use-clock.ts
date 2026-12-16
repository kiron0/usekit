import * as React from "react"

interface Options {
  locale?: string | string[]
  formatOptions?: Intl.DateTimeFormatOptions
  interval?: number
  enabled?: boolean
}

export function useClock(options?: Options): string {
  const {
    locale = "en-US",
    formatOptions = {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    },
    interval = 1000,
    enabled = true,
  } = options || {}

  const getFormattedTime = React.useCallback(() => {
    return new Intl.DateTimeFormat(locale, formatOptions).format(new Date())
  }, [locale, formatOptions])

  const subscribe = React.useCallback(
    (onTick: () => void) => {
      if (!enabled) return () => {}
      const timer = setInterval(onTick, interval)
      return () => clearInterval(timer)
    },
    [interval, enabled]
  )

  return React.useSyncExternalStore(subscribe, getFormattedTime, () => "")
}
