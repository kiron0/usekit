import * as React from "react"

interface WindowSize {
  innerHeight: number
  innerWidth: number
  outerHeight: number
  outerWidth: number
}

const serverSize: WindowSize = {
  innerHeight: 0,
  innerWidth: 0,
  outerHeight: 0,
  outerWidth: 0,
}

function getSize(): WindowSize {
  if (typeof window !== "undefined") {
    return {
      innerHeight: window.innerHeight,
      innerWidth: window.innerWidth,
      outerHeight: window.outerHeight,
      outerWidth: window.outerWidth,
    }
  }
  return serverSize
}

export function useWindowSize(): WindowSize {
  const [windowSize, setWindowSize] = React.useState<WindowSize>(serverSize)

  React.useEffect(() => {
    if (typeof window === "undefined") {
      return
    }

    const handleResize = () => {
      const newSize = getSize()
      setWindowSize((current) =>
        newSize.innerHeight === current.innerHeight &&
        newSize.innerWidth === current.innerWidth &&
        newSize.outerHeight === current.outerHeight &&
        newSize.outerWidth === current.outerWidth
          ? current
          : newSize
      )
    }

    handleResize()
    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  return windowSize
}
