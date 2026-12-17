import * as React from "react"

type SetStateAction<T> = T | ((prevState: T) => T)

export function useLocalStorage<T>(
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
        const raw = window.localStorage.getItem(key)
        if (raw !== null)
          return { key, value: JSON.parse(raw) as T, write: false }
        return { key, value: fallback(), write: true }
      } catch (error) {
        console.error("Error reading localStorage", key, error)
      }
    }
    return { key, value: fallback(), write: false }
  }
  const [state, setState] = React.useState(read)
  if (state.key !== key) setState(read())

  const setValue = React.useCallback(
    (next: SetStateAction<T>) => {
      setState((prev) => {
        if (prev.key !== key) return prev
        const value =
          typeof next === "function"
            ? (next as (value: T) => T)(prev.value)
            : next
        return { key, value, write: true }
      })
    },
    [key]
  )

  React.useEffect(() => {
    if (!state.write) return
    try {
      window.localStorage.setItem(state.key, JSON.stringify(state.value))
    } catch (error) {
      console.error("Error writing localStorage", state.key, error)
    }
  }, [state])

  React.useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== null && event.key !== key) return
      try {
        if (event.storageArea && event.storageArea !== window.localStorage)
          return
        const value =
          event.newValue === null
            ? fallback()
            : (JSON.parse(event.newValue) as T)
        setState({ key, value, write: false })
      } catch (error) {
        console.error("Error parsing localStorage", key, error)
      }
    }
    window.addEventListener("storage", onStorage)
    return () => window.removeEventListener("storage", onStorage)
  }, [key, fallback])

  return [state.value, setValue]
}
