import * as React from "react"

export function useDebouncedValue<T>(value: T, delay = 300): T {
  const [settled, setSettled] = React.useState(() => value)

  React.useEffect(() => {
    if (Object.is(value, settled)) return
    const timer = setTimeout(() => setSettled(() => value), Math.max(0, delay))
    return () => clearTimeout(timer)
  }, [value, delay, settled])

  return settled
}
