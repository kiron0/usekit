import * as React from "react"

const defaultOptions: MutationObserverInit = {
  attributes: true,
  characterData: true,
  childList: true,
  subtree: true,
}

export function useMutationObserver(
  ref: React.RefObject<HTMLElement | null>,
  callback: MutationCallback,
  options: MutationObserverInit = defaultOptions
) {
  const callbackRef = React.useRef(callback)
  const optionsRef = React.useRef(options)
  const optionsKey = JSON.stringify(options)

  React.useEffect(() => {
    callbackRef.current = callback
    optionsRef.current = options
  })

  React.useEffect(() => {
    if (ref.current) {
      const observer = new MutationObserver((mutations, instance) =>
        callbackRef.current(mutations, instance)
      )
      observer.observe(ref.current, optionsRef.current)
      return () => observer.disconnect()
    }
  }, [ref, optionsKey])
}
