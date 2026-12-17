import * as React from "react"

export function useUpdateEffect(
  callback: React.EffectCallback,
  dependencies: any[]
): void {
  const isFirstRender = React.useRef(true)

  React.useEffect(
    () => () => {
      isFirstRender.current = true
    },
    []
  )

  React.useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    return callback()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies)
}
