import * as React from "react"

const subscribeNoop = () => () => {}

export interface MemoryInfo {
  readonly jsHeapSizeLimit: number
  readonly totalJSHeapSize: number
  readonly usedJSHeapSize: number
  [Symbol.toStringTag]: "MemoryInfo"
}

interface Options {
  interval?: number
  immediate?: boolean
}

type PerformanceMemory = Performance & { memory: MemoryInfo }

export function useMemory({
  interval = 1000,
  immediate = false,
}: Options = {}): {
  isSupported: boolean
  memory: MemoryInfo | undefined
} {
  const [memory, setMemory] = React.useState<MemoryInfo>()
  const isSupported = React.useSyncExternalStore(
    subscribeNoop,
    () => "memory" in performance,
    () => false
  )

  const updateMemory = React.useCallback(() => {
    if (isSupported) {
      setMemory((performance as PerformanceMemory).memory)
    }
  }, [isSupported])

  React.useEffect(() => {
    if (!isSupported) return

    const immediateId = immediate ? setTimeout(updateMemory, 0) : undefined
    const intervalId = setInterval(updateMemory, interval)

    return () => {
      clearTimeout(immediateId)
      clearInterval(intervalId)
    }
  }, [isSupported, interval, immediate, updateMemory])

  return { isSupported, memory }
}
