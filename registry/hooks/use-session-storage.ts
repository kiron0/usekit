import * as React from "react"

type SetStateAction<T> = T | ((prevState: T) => T)

export function useSessionStorage<T>(
  key: string,
  initialValue: T | (() => T)
): [T, (value: SetStateAction<T>) => void] {
  const fallback = React.useCallback(
    () =>
      typeof initialValue === "function"
        ? (initialValue as () => T)()
        : initialValue,
    [initialValue]
  )
  const read = () => {
    if (typeof window !== "undefined") {
      try {
        const raw = window.sessionStorage.getItem(key)
        if (raw !== null) return { key, value: JSON.parse(raw) as T }
      } catch (error) {
        console.error("Error reading sessionStorage", key, error)
      }
    }
    return { key, value: fallback() }
  }
  const [state, setState] = React.useState(read)
  if (state.key !== key) setState(read())

  const latest = React.useRef(state)
  React.useLayoutEffect(() => {
    latest.current = state
  }, [state])

  const setValue = React.useCallback(
    (next: SetStateAction<T>) => {
      if (latest.current.key !== key) return
      const value =
        typeof next === "function"
          ? (next as (value: T) => T)(latest.current.value)
          : next
      latest.current = { key, value }
      setState(latest.current)
      try {
        window.sessionStorage.setItem(key, JSON.stringify(value))
      } catch (error) {
        console.error("Error writing sessionStorage", key, error)
      }
    },
    [key]
  )

  React.useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== null && event.key !== key) return
      try {
        if (event.storageArea && event.storageArea !== window.sessionStorage)
          return
        const value =
          event.newValue === null
            ? fallback()
            : (JSON.parse(event.newValue) as T)
        latest.current = { key, value }
        setState(latest.current)
      } catch (error) {
        console.error("Error parsing sessionStorage", key, error)
      }
    }
    window.addEventListener("storage", onStorage)
    return () => window.removeEventListener("storage", onStorage)
  }, [key, fallback])

  return [state.value, setValue]
}
