import * as React from "react"

export function useMediaQuery(query: string): boolean {
  const getServerSnapshot = React.useCallback(() => false, [])

  const mediaQueryList = React.useMemo(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return null
    }
    return window.matchMedia(query)
  }, [query])

  const subscribe = React.useCallback(
    (onStoreChange: () => void) => {
      if (!mediaQueryList) {
        return () => {}
      }
      const listener = () => onStoreChange()
      mediaQueryList.addEventListener("change", listener)
      return () => mediaQueryList.removeEventListener("change", listener)
    },
    [mediaQueryList]
  )

  const getSnapshot = React.useCallback(() => {
    if (!mediaQueryList) {
      return false
    }
    return mediaQueryList.matches
  }, [mediaQueryList])

  return React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
