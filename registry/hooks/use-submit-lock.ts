import * as React from "react"

export interface UseSubmitLockOptions {
  initialLocked?: boolean
  autoUnlockDelay?: number
}

export interface UseSubmitLockReturn {
  locked: boolean
  lock: () => void
  unlock: () => void
  toggle: () => void
}

export function useSubmitLock(
  options: UseSubmitLockOptions = {}
): UseSubmitLockReturn {
  const { initialLocked = false, autoUnlockDelay } = options

  const [locked, setLocked] = React.useState(initialLocked)
  const current = React.useRef(initialLocked)
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  )

  const unlock = React.useCallback(() => {
    clearTimeout(timer.current)
    current.current = false
    setLocked(false)
  }, [])

  const lock = React.useCallback(() => {
    clearTimeout(timer.current)
    current.current = true
    setLocked(true)
    if (autoUnlockDelay !== undefined && autoUnlockDelay > 0) {
      timer.current = setTimeout(unlock, autoUnlockDelay)
    }
  }, [autoUnlockDelay, unlock])

  const toggle = React.useCallback(() => {
    if (current.current) unlock()
    else lock()
  }, [lock, unlock])

  React.useEffect(() => () => clearTimeout(timer.current), [])

  return {
    locked,
    lock,
    unlock,
    toggle,
  }
}
