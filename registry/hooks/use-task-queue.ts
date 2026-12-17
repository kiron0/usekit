import * as React from "react"

export interface UseTaskQueueOptions {
  concurrency: number
}

export interface EnqueueOptions {
  priority?: number
}

type Task<T> = () => Promise<T>

interface QueuedTask<T> {
  task: Task<T>
  priority: number
  resolve: (value: T) => void
  reject: (error: unknown) => void
}

export function useTaskQueue(options: UseTaskQueueOptions) {
  const concurrency = Number.isFinite(options.concurrency)
    ? Math.max(1, Math.floor(options.concurrency))
    : 1
  const limit = React.useRef(concurrency)
  const queueRef = React.useRef<QueuedTask<unknown>[]>([])
  const running = React.useRef(0)

  const processQueue = React.useCallback(function processQueue() {
    while (running.current < limit.current && queueRef.current.length) {
      const { task, resolve, reject } = queueRef.current.shift()!
      running.current++
      Promise.resolve()
        .then(task)
        .then(resolve, reject)
        .finally(() => {
          running.current--
          processQueue()
        })
    }
  }, [])

  React.useEffect(() => {
    limit.current = concurrency
    processQueue()
  }, [concurrency, processQueue])

  const enqueue = React.useCallback(
    <T>(task: Task<T>, options: EnqueueOptions = {}): Promise<T> => {
      return new Promise<T>((resolve, reject) => {
        const priority = options.priority ?? 0

        const queue = queueRef.current
        const index =
          queue.length && queue[queue.length - 1].priority < priority
            ? queue.findIndex((item) => item.priority < priority)
            : queue.length
        queue.splice(index, 0, {
          task: task as Task<unknown>,
          priority,
          resolve: resolve as (value: unknown) => void,
          reject,
        })

        processQueue()
      })
    },
    [processQueue]
  )

  const cancelAll = React.useCallback(() => {
    queueRef.current.forEach((queuedTask) => {
      queuedTask.reject(new Error("Task queue cancelled"))
    })
    queueRef.current = []
  }, [])

  return {
    enqueue,
    cancelAll,
  }
}
