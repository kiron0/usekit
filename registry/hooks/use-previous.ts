import * as React from "react"

export function usePrevious<T>(
  newValue: T,
  initialPreviousValue?: T | null
): T | null | undefined {
  const previousRef = React.useRef<T | null | undefined>(
    initialPreviousValue ?? null
  )

  React.useEffect(() => {
    previousRef.current = newValue
  }, [newValue])

  // eslint-disable-next-line react-hooks/refs -- Read the last committed value before the effect records this render.
  return previousRef.current
}
