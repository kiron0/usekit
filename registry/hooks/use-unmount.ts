import * as React from "react"

export function useUnmount(func: () => void) {
  const funcRef = React.useRef(func)

  React.useLayoutEffect(() => {
    funcRef.current = func
  }, [func])

  React.useEffect(
    () => () => {
      funcRef.current()
    },
    []
  )
}
