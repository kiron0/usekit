import * as React from "react"

export function useQueue<T>(initialValue: T[] = []) {
  const [queue, setQueue] = React.useState<T[]>(initialValue)

  const items = React.useRef(queue)
  const add = React.useCallback((element: T) => {
    items.current = [...items.current, element]
    setQueue(items.current)
  }, [])
  const remove = React.useCallback(() => {
    if (!items.current.length) return
    const [first, ...rest] = items.current
    items.current = rest
    setQueue(rest)
    return first
  }, [])
  const clear = React.useCallback(() => {
    items.current = []
    setQueue(items.current)
  }, [])

  return {
    add,
    remove,
    clear,
    first: queue[0],
    last: queue[queue.length - 1],
    size: queue.length,
    queue,
  }
}

export interface Queue<T> {
  add: (element: T) => void
  remove: () => T | undefined
  clear: () => void
  first: T | undefined
  last: T | undefined
  size: number
  queue: T[]
}
