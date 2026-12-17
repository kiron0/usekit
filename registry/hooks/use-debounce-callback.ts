import * as React from "react"
import debounce from "lodash.debounce"

interface DebounceOptions {
  leading?: boolean
  trailing?: boolean
  maxWait?: number
}

interface ControlFunctions<Result> {
  cancel: () => void
  flush: () => Result | undefined
  isPending: () => boolean
}

export type DebouncedState<T extends (...args: any) => ReturnType<T>> = ((
  ...args: Parameters<T>
) => ReturnType<T> | undefined) &
  ControlFunctions<ReturnType<T>>

function createDebounced<T extends (...args: any) => ReturnType<T>>(
  callback: T,
  delay: number,
  leading: boolean,
  trailing: boolean,
  maxWait?: number
) {
  let pending = false
  const debouncedFuncInstance = debounce(
    (...args: Parameters<T>) => {
      pending = false
      return callback(...args)
    },
    delay,
    maxWait === undefined
      ? { leading, trailing }
      : { leading, trailing, maxWait }
  )

  const wrappedFunc: DebouncedState<T> = (...args: Parameters<T>) => {
    pending = trailing
    return debouncedFuncInstance(...args)
  }

  wrappedFunc.cancel = () => {
    pending = false
    debouncedFuncInstance.cancel()
  }

  wrappedFunc.isPending = () => {
    return pending
  }

  wrappedFunc.flush = () => {
    pending = false
    return debouncedFuncInstance.flush()
  }

  return wrappedFunc
}

function useLatestCallback<T extends (...args: any) => ReturnType<T>>(func: T) {
  const latest = React.useRef(func)
  React.useEffect(() => {
    latest.current = func
  }, [func])
  return React.useCallback(
    (...args: Parameters<T>) => latest.current(...args),
    []
  ) as T
}

export function useDebounceCallback<T extends (...args: any) => ReturnType<T>>(
  func: T,
  delay = 500,
  options?: DebounceOptions
): DebouncedState<T> {
  const callback = useLatestCallback(func)
  const { leading = false, trailing = true, maxWait } = options ?? {}
  const debounced = React.useMemo(
    () => createDebounced(callback, delay, leading, trailing, maxWait),
    [callback, delay, leading, trailing, maxWait]
  )
  React.useEffect(() => debounced.cancel, [debounced])
  return debounced
}
