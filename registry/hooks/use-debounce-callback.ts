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
  func: T,
  delay: number,
  options?: DebounceOptions
) {
  let pending = false
  const debouncedFuncInstance = debounce(
    (...args: Parameters<T>) => {
      pending = false
      return func(...args)
    },
    delay,
    options
  )

  const wrappedFunc: DebouncedState<T> = (...args: Parameters<T>) => {
    pending = true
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

export function useDebounceCallback<T extends (...args: any) => ReturnType<T>>(
  func: T,
  delay = 500,
  options?: DebounceOptions
): DebouncedState<T> {
  const debounced = React.useMemo(
    () => createDebounced(func, delay, options),
    [func, delay, options]
  )
  React.useEffect(() => debounced.cancel, [debounced])
  return debounced
}
