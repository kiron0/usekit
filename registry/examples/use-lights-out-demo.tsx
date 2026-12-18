"use client"

import { Button } from "@/components/ui/button"
import { useLightsOut } from "registry/hooks/use-lights-out"

export default function LightsOutDemo() {
  const { board, moves, isSolved, makeMove, newGame, resetGame } =
    useLightsOut()

  return (
    <section className="w-full max-w-xs min-w-0 space-y-4 p-2">
      <div className="space-y-1">
        <h3 className="font-semibold">Lights Out</h3>
        <p className="text-sm text-muted-foreground">
          Turn every light off. Each press flips its tile and its neighbors
          above, below, and to either side.
        </p>
      </div>
      <div
        role="group"
        aria-label="Lights Out board"
        className="grid grid-cols-3 gap-2"
      >
        {board.map((lit, index) => (
          <Button
            key={index}
            type="button"
            variant={lit ? "default" : "outline"}
            className="aspect-square h-auto w-full min-w-0 px-1"
            aria-label={`Row ${1 + Math.floor(index / 3)}, column ${1 + (index % 3)}`}
            aria-pressed={lit}
            aria-disabled={isSolved}
            onClick={() => makeMove(index)}
          >
            {lit ? "On" : "Off"}
          </Button>
        ))}
      </div>
      <p role="status" className="text-sm">
        {isSolved ? "Puzzle solved! " : ""}Moves: {moves}
      </p>
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" onClick={resetGame}>
          Reset
        </Button>
        <Button type="button" onClick={newGame}>
          New puzzle
        </Button>
      </div>
    </section>
  )
}
