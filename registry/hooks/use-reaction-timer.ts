import * as React from "react"

export interface UseReactionTimerOptions {
  minDelay?: number
  maxDelay?: number
}

export type ReactionTimerStatus =
  "idle" | "waiting" | "ready" | "too-early" | "finished"

interface ReactionTimerState {
  status: ReactionTimerStatus
  reactionMs: number | null
}

function delayInRange(value: number | undefined, fallback: number) {
  return typeof value === "number" && Number.isFinite(value)
    ? Math.min(10_000, Math.max(0, Math.round(value)))
    : fallback
}

export function useReactionTimer({
  minDelay,
  maxDelay,
}: UseReactionTimerOptions = {}) {
  const low = delayInRange(minDelay, 1000)
  const high = delayInRange(maxDelay, 3000)
  const min = Math.min(low, high)
  const max = Math.max(low, high)
  const [state, setState] = React.useState<ReactionTimerState>({
    status: "idle",
    reactionMs: null,
  })
  const status = React.useRef<ReactionTimerStatus>("idle")
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const readyAt = React.useRef(0)

  const clearTimer = React.useCallback(() => {
    if (timer.current !== null) clearTimeout(timer.current)
    timer.current = null
  }, [])

  React.useEffect(() => clearTimer, [clearTimer])

  const transition = React.useCallback(
    (next: ReactionTimerStatus, reactionMs: number | null = null) => {
      status.current = next
      setState({ status: next, reactionMs })
    },
    []
  )

  const start = React.useCallback(() => {
    if (status.current === "waiting" || status.current === "ready") return

    transition("waiting")
    const delay = min + Math.floor(Math.random() * (max - min + 1))
    const handle = setTimeout(() => {
      if (timer.current !== handle) return
      timer.current = null
      readyAt.current = performance.now()
      transition("ready")
    }, delay)
    timer.current = handle
  }, [max, min, transition])

  const press = React.useCallback(() => {
    if (status.current === "waiting") {
      clearTimer()
      transition("too-early")
    } else if (status.current === "ready") {
      transition("finished", Math.max(0, performance.now() - readyAt.current))
    }
  }, [clearTimer, transition])

  const reset = React.useCallback(() => {
    clearTimer()
    transition("idle")
  }, [clearTimer, transition])

  return { ...state, start, press, reset }
}
