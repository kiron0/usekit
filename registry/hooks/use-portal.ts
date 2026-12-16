import * as React from "react"
import * as ReactDOM from "react-dom"

export function usePortal() {
  const [container] = React.useState(() =>
    typeof document === "undefined" ? null : document.createElement("div")
  )

  React.useEffect(() => {
    if (!container) return
    document.body.appendChild(container)
    return () => container.remove()
  }, [container])

  const Portal = React.useCallback(
    ({ children }: { children: React.ReactNode }) =>
      container ? ReactDOM.createPortal(children, container) : null,
    [container]
  )

  return { Portal, container }
}
