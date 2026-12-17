import * as React from "react"

interface Return<T> {
  result: T | null
  error: Error | null
  isRunning: boolean
  run: (data: any) => void
}

export function useWorker<T>(workerScript: string): Return<T> {
  const [result, setResult] = React.useState<T | null>(null)
  const [error, setError] = React.useState<Error | null>(null)
  const [isRunning, setIsRunning] = React.useState(false)
  const workerRef = React.useRef<Worker | null>(null)

  const [previousScript, setPreviousScript] = React.useState(workerScript)
  if (previousScript !== workerScript) {
    setPreviousScript(workerScript)
    setIsRunning(false)
    setResult(null)
    setError(null)
  }

  React.useEffect(() => {
    const worker = new Worker(workerScript)
    workerRef.current = worker
    worker.onmessage = (e: MessageEvent) => {
      setResult(e.data)
      setIsRunning(false)
    }
    worker.onerror = (e: ErrorEvent) => {
      setError(new Error(e.message))
      setIsRunning(false)
    }
    return () => {
      worker.onmessage = null
      worker.onerror = null
      worker.terminate()
      workerRef.current = null
    }
  }, [workerScript])

  const run = React.useCallback((data: any) => {
    if (workerRef.current) {
      try {
        setError(null)
        setIsRunning(true)
        workerRef.current.postMessage(data)
      } catch (error) {
        setIsRunning(false)
        setError(error instanceof Error ? error : new Error(String(error)))
      }
    }
  }, [])

  return { result, error, isRunning, run }
}
