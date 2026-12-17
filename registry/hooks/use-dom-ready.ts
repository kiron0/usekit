import * as React from "react"

export function useDomReady(callback: () => void): void {
  const called = React.useRef(false)
  React.useEffect(() => {
    if (called.current) return
    const handleReady = () => {
      called.current = true
      callback()
    }
    if (document.readyState !== "loading") {
      handleReady()
      return
    }
    document.addEventListener("DOMContentLoaded", handleReady, { once: true })
    return () => document.removeEventListener("DOMContentLoaded", handleReady)
  }, [callback])
}
