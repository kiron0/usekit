"use client"

import * as React from "react"

import { useTextSelection } from "registry/hooks/use-text-selection"

export default function TextSelectionDemo() {
  const scope = React.useRef<HTMLParagraphElement>(null)
  const { text, rect } = useTextSelection(scope)

  return (
    <div className="mx-auto flex w-full max-w-sm min-w-0 flex-col gap-3">
      <p className="text-sm text-muted-foreground">
        Highlight some text in the box below.
      </p>
      <p ref={scope} className="rounded-md border p-3 text-sm select-text">
        A scoped selection can power an annotation or a formatting toolbar. Text
        outside this box is ignored.
      </p>
      <div className="min-h-12 text-sm wrap-anywhere">
        <span className="font-medium">Selected text:</span> {text || "None"}
        {rect && (
          <p className="text-muted-foreground">
            Viewport bounds: {Math.round(rect.width)} ×{" "}
            {Math.round(rect.height)} px
          </p>
        )}
      </div>
    </div>
  )
}
