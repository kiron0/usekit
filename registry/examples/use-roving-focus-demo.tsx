"use client"

import * as React from "react"

import { useRovingFocus } from "registry/hooks/use-roving-focus"

const options = [
  { id: "Left", disabled: false },
  { id: "Center", disabled: true },
  { id: "Right", disabled: false },
] as const

export default function RovingFocusDemo() {
  const [alignment, setAlignment] = React.useState("Left")
  const { getItemProps } = useRovingFocus(options)

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-sm text-muted-foreground">
        Tab into the toolbar, then use the left and right arrows.
      </p>
      <div role="toolbar" aria-label="Text alignment" className="flex gap-2">
        {options.map(({ id, disabled }) => (
          <button
            {...getItemProps<HTMLButtonElement>(id)}
            aria-pressed={alignment === id}
            className="rounded-md border px-3 py-1.5 focus-visible:outline-2 disabled:opacity-40"
            disabled={disabled}
            key={id}
            onClick={() => setAlignment(id)}
            type="button"
          >
            {id}
          </button>
        ))}
      </div>
      <p role="status">Selected: {alignment}</p>
    </div>
  )
}
