"use client"

import { Button } from "@/components/ui/button"
import { useReactionTimer } from "registry/hooks/use-reaction-timer"

const actions = {
  idle: "Start round",
  waiting: "Wait for the cue",
  ready: "Press now",
  "too-early": "Try again",
  finished: "Play again",
}

export default function UseReactionTimerDemo() {
  const { status, reactionMs, start, press, reset } = useReactionTimer()
  const playing = status === "waiting" || status === "ready"
  const message = {
    idle: "Start a round, then wait for “Press now.”",
    waiting: "Not yet. Wait for the text to change.",
    ready: "Now! Press the button.",
    "too-early": "Too early. Start a new round whenever you’re ready.",
    finished:
      reactionMs === null
        ? "Round complete."
        : `Your reaction time: ${Math.round(reactionMs)} ms.`,
  }[status]

  return (
    <div className="flex w-full max-w-sm min-w-0 flex-col gap-4 rounded-xl border p-4">
      <div className="flex min-w-0 flex-col gap-1">
        <p className="font-medium">Reaction timer</p>
        <p
          className="text-sm wrap-anywhere text-muted-foreground"
          role="status"
        >
          {message}
        </p>
      </div>
      <div className="flex min-w-0 flex-wrap gap-2">
        <Button
          className="min-h-12 min-w-0 flex-1 whitespace-normal"
          onClick={playing ? press : start}
          onKeyDown={(event) => {
            if (event.key === "Enter" && event.repeat) event.preventDefault()
          }}
          type="button"
          variant={status === "waiting" ? "secondary" : "default"}
        >
          {actions[status]}
        </Button>
        <Button
          className="min-h-12"
          onClick={reset}
          type="button"
          variant="outline"
        >
          Reset
        </Button>
      </div>
    </div>
  )
}
