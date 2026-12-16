import * as React from "react"

interface NetworkStatus {
  online: boolean
  effectiveType?: string
  downlink?: number
}

interface NetworkInformation extends EventTarget {
  readonly effectiveType?: string
  readonly downlink?: number
  addEventListener(type: "change", listener: () => void): void
  removeEventListener(type: "change", listener: () => void): void
}

const serverStatus: NetworkStatus = { online: true }

function getConnection(): NetworkInformation | undefined {
  return (
    (navigator as any).connection ??
    (navigator as any).mozConnection ??
    (navigator as any).webkitConnection
  )
}

function subscribe(onChange: () => void) {
  const connection = getConnection()

  window.addEventListener("online", onChange)
  window.addEventListener("offline", onChange)
  connection?.addEventListener("change", onChange)

  return () => {
    window.removeEventListener("online", onChange)
    window.removeEventListener("offline", onChange)
    connection?.removeEventListener("change", onChange)
  }
}

export function useNetworkStatus(): NetworkStatus {
  const cache = React.useRef<NetworkStatus>(serverStatus)

  const getSnapshot = React.useCallback((): NetworkStatus => {
    const connection = getConnection()
    const next: NetworkStatus = {
      online: navigator.onLine,
      effectiveType: connection?.effectiveType,
      downlink: connection?.downlink,
    }
    const prev = cache.current
    if (
      prev !== serverStatus &&
      prev.online === next.online &&
      prev.effectiveType === next.effectiveType &&
      prev.downlink === next.downlink
    ) {
      return prev
    }
    cache.current = next
    return next
  }, [])

  return React.useSyncExternalStore(subscribe, getSnapshot, () => serverStatus)
}
