import * as React from "react"

export function useRenderCount(): number {
  const count = React.useRef(0)
  // eslint-disable-next-line react-hooks/refs -- This diagnostic intentionally counts render attempts, including Strict Mode replays.
  return ++count.current
}
