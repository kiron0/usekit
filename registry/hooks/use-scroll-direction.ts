import * as React from "react"

type Direction = "up" | "down"

interface Options {
  initialDirection?: Direction
  threshold?: number
  target?: HTMLElement | Window | null
}

export function useScrollDirection({
  initialDirection = "up",
  threshold = 0,
  target = typeof window !== "undefined" ? window : null,
}: Options = {}) {
  const [direction, setDirection] = React.useState<Direction>(initialDirection)

  React.useEffect(() => {
    const element = target === window ? window : target
    if (!element) return

    const readY = () =>
      "scrollY" in element ? element.scrollY : element.scrollTop
    let lastScrollY = readY()
    const handleScroll = () => {
      const currentY = readY()

      const diff = currentY - lastScrollY

      if (Math.abs(diff) > threshold) {
        setDirection(diff > 0 ? "down" : "up")
        lastScrollY = currentY
      }
    }

    element.addEventListener("scroll", handleScroll)
    return () => element.removeEventListener("scroll", handleScroll)
  }, [target, threshold])

  return direction
}
