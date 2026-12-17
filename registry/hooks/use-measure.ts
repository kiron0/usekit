import * as React from "react"

interface Dimensions {
  width: number | null
  height: number | null
}

export function useMeasure(): [(node: Element | null) => void, Dimensions] {
  const [dimensions, setDimensions] = React.useState<Dimensions>({
    width: null,
    height: null,
  })

  const previousObserver = React.useRef<ResizeObserver | null>(null)

  const customRef = React.useCallback((node: Element | null) => {
    if (previousObserver.current) {
      previousObserver.current.disconnect()
      previousObserver.current = null
    }

    if (node && typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(([entry]) => {
        if (!entry || previousObserver.current !== observer) return
        const box = entry.borderBoxSize?.[0]
        const width = box?.inlineSize ?? entry.contentRect.width
        const height = box?.blockSize ?? entry.contentRect.height
        setDimensions((prev) =>
          prev.width === width && prev.height === height
            ? prev
            : { width, height }
        )
      })

      observer.observe(node)
      previousObserver.current = observer
    }
  }, [])

  return [customRef, dimensions]
}
