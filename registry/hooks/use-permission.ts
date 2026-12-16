import * as React from "react"

const subscribeNoop = () => () => {}

type PermissionStateValue = "granted" | "denied" | "prompt"

interface PermissionStatusLike {
  state: PermissionStateValue
  onchange: (() => void) | null
  addEventListener?: (type: "change", listener: () => void) => void
  removeEventListener?: (type: "change", listener: () => void) => void
}

interface PermissionsLike {
  query: (descriptor: { name: string }) => Promise<PermissionStatusLike>
}

export interface UsePermissionResult {
  isSupported: boolean
  state: PermissionStateValue | null
  error: Error | null
  refresh: () => Promise<PermissionStateValue | null>
}

function getPermissionsApi() {
  if (typeof navigator === "undefined") return null

  const permissions = (
    navigator as Navigator & { permissions?: PermissionsLike }
  ).permissions

  if (!permissions || typeof permissions.query !== "function") {
    return null
  }

  return permissions
}

function toError(error: unknown, fallback: string) {
  return error instanceof Error ? error : new Error(fallback)
}

export function usePermission(name: string): UsePermissionResult {
  const [state, setState] = React.useState<PermissionStateValue | null>(null)
  const [error, setError] = React.useState<Error | null>(null)
  const requestId = React.useRef(0)
  const statusRef = React.useRef<PermissionStatusLike | null>(null)
  const isSupported = React.useSyncExternalStore(
    subscribeNoop,
    () => getPermissionsApi() !== null,
    () => false
  )

  const detachStatus = React.useCallback(() => {
    requestId.current++
    const status = statusRef.current

    if (!status) return

    status.onchange = null
    statusRef.current = null
  }, [])

  const refresh = React.useCallback(async () => {
    const permissions = getPermissionsApi()

    if (!permissions) {
      setError(new Error("Permissions API is not supported in this browser."))
      setState(null)
      return null
    }

    detachStatus()
    const id = requestId.current

    try {
      const status = await permissions.query({ name })
      if (requestId.current !== id) return null
      setError(null)

      const handleChange = () => {
        setState(status.state)
      }

      statusRef.current = status
      setState(status.state)

      status.onchange = handleChange

      return status.state
    } catch (error) {
      if (requestId.current !== id) return null
      const nextError = toError(error, "Failed to query permission status.")
      setError(nextError)
      setState(null)
      return null
    }
  }, [detachStatus, name])

  React.useEffect(() => {
    if (!isSupported) return

    // eslint-disable-next-line react-hooks/set-state-in-effect -- Query the browser and subscribe to this permission after mount.
    void refresh()

    return () => {
      detachStatus()
    }
  }, [detachStatus, isSupported, refresh])

  return {
    isSupported,
    state,
    error,
    refresh,
  }
}
