import * as React from "react"

const subscribeNoop = () => () => {}

type Pattern = number | number[]

interface Options {
  loop?: boolean
}

interface Return {
  vibrate: (pattern?: Pattern) => void
  stop: () => void
  isSupported: boolean
  isVibrating: boolean
}

export function useVibration(
  defaultPattern: Pattern = 100,
  options: Options = {}
): Return {
  const isSupported = React.useSyncExternalStore(
    subscribeNoop,
    () => "vibrate" in navigator,
    () => false
  )

  const [isVibrating, setIsVibrating] = React.useState(false)

  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  )
  const active = React.useRef(false)
  React.useEffect(
    () => () => {
      clearTimeout(timer.current)
      if (active.current) navigator.vibrate(0)
    },
    []
  )

  const vibrate = React.useCallback(
    (pattern: Pattern = defaultPattern) => {
      if (!isSupported) return

      try {
        const normalizedPattern = Array.isArray(pattern)
          ? pattern.filter((n) => Number.isFinite(n) && n >= 0)
          : Number.isFinite(pattern) && pattern >= 0
            ? pattern
            : defaultPattern

        const accepted = navigator.vibrate(
          options.loop
            ? Array(100).fill(normalizedPattern).flat()
            : normalizedPattern
        )

        if (accepted === false) return
        clearTimeout(timer.current)
        active.current = true
        if (!options.loop) {
          timer.current = setTimeout(
            () => {
              active.current = false
              setIsVibrating(false)
            },
            Array.isArray(normalizedPattern)
              ? normalizedPattern.reduce((a, b) => a + b, 0)
              : normalizedPattern
          )
        }

        setIsVibrating(true)
      } catch (error) {
        console.error("Vibration failed:", error)
      }
    },
    [isSupported, defaultPattern, options.loop]
  )

  const stop = React.useCallback(() => {
    if (!isSupported) return

    clearTimeout(timer.current)
    active.current = false
    navigator.vibrate(0)
    setIsVibrating(false)
  }, [isSupported])

  return { vibrate, stop, isSupported, isVibrating }
}
