import * as React from "react"

type OrientationType =
  | "portrait-primary"
  | "landscape-primary"
  | "portrait-secondary"
  | "landscape-secondary"
  | "UNKNOWN"

interface OrientationState {
  angle: number
  type: OrientationType
}

const getLegacyOrientation = (): OrientationState => {
  if (typeof window === "undefined") {
    return { angle: 0, type: "UNKNOWN" }
  }
  const angle = window.orientation ?? 0
  let type: OrientationType = "UNKNOWN"

  switch (Math.abs(angle)) {
    case 0:
      type = "portrait-primary"
      break
    case 90:
      type = "landscape-primary"
      break
    case 180:
      type = "portrait-secondary"
      break
    case 270:
      type = "landscape-secondary"
      break
  }
  return { angle, type }
}

function readOrientation(): OrientationState {
  if (
    typeof screen !== "undefined" &&
    screen.orientation &&
    typeof screen.orientation.angle === "number"
  ) {
    const { angle, type } = screen.orientation
    if (
      typeof window !== "undefined" &&
      window.orientation !== undefined &&
      Math.abs(window.orientation) !== Math.abs(angle)
    ) {
      return getLegacyOrientation()
    } else {
      return { angle, type }
    }
  } else {
    return getLegacyOrientation()
  }
}

export function useOrientation(): OrientationState {
  const [orientation, setOrientation] = React.useState<OrientationState>({
    angle: 0,
    type: "UNKNOWN",
  })
  React.useEffect(() => {
    const handleOrientationChange = () => setOrientation(readOrientation())
    handleOrientationChange()

    if (screen.orientation && screen.orientation.addEventListener) {
      screen.orientation.addEventListener("change", handleOrientationChange)
    }
    window.addEventListener("orientationchange", handleOrientationChange)

    return () => {
      if (screen.orientation && screen.orientation.removeEventListener) {
        screen.orientation.removeEventListener(
          "change",
          handleOrientationChange
        )
      }
      window.removeEventListener("orientationchange", handleOrientationChange)
    }
  }, [])

  return orientation
}
