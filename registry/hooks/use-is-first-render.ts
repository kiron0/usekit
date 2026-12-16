import * as React from "react"

export function useIsFirstRender() {
  const renderRef = React.useRef(true)

  React.useEffect(() => {
    renderRef.current = false
  }, [])

  // eslint-disable-next-line react-hooks/refs -- Report whether a render has committed without scheduling an extra render.
  return renderRef.current
}
