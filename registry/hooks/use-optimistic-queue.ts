import * as React from "react"

interface QueuedAction<T> {
  id: string
  action: T
  rollback?: () => void
}

export function useOptimisticQueue<T>() {
  const [queue, setQueue] = React.useState<QueuedAction<T>[]>([])
  const rollbacks = React.useRef(new Map<string, () => void>())
  const baseId = React.useId()
  const counterRef = React.useRef(0)

  const generateId = React.useCallback(() => {
    counterRef.current += 1
    return `${baseId}-${counterRef.current}`
  }, [baseId])

  const enqueue = React.useCallback(
    (action: T, rollback?: () => void) => {
      const id = generateId()
      if (rollback) rollbacks.current.set(id, rollback)
      setQueue((prev) => [...prev, { id, action, rollback }])
      return id
    },
    [generateId]
  )

  const confirm = React.useCallback((id: string) => {
    rollbacks.current.delete(id)
    setQueue((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const rollback = React.useCallback(
    (id: string) => {
      const undo = rollbacks.current.get(id)
      confirm(id)
      try {
        undo?.()
      } catch (error) {
        console.error("Error executing rollback:", error)
      }
    },
    [confirm]
  )

  const clear = React.useCallback(() => {
    rollbacks.current.clear()
    setQueue([])
  }, [])

  const actionsQueue = React.useMemo(
    () => queue.map((item) => item.action),
    [queue]
  )

  return {
    enqueue,
    confirm,
    rollback,
    clear,
    queue: actionsQueue,
    pending: queue,
    size: queue.length,
  }
}
