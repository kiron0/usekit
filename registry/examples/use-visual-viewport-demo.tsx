"use client"

import { useVisualViewport } from "registry/hooks/use-visual-viewport"

export default function VisualViewportDemo() {
  const { width, height, offsetLeft, offsetTop, scale, isSupported } =
    useVisualViewport()

  return (
    <section className="w-full max-w-sm min-w-0 space-y-3">
      <p className="text-sm text-muted-foreground">
        Resize this window or pinch to zoom on a supported device.
      </p>
      <dl className="grid grid-cols-1 gap-3 rounded-md border p-3 text-sm sm:grid-cols-2">
        <div>
          <dt>Visible area</dt>
          <dd className="font-mono">
            {Math.round(width)} × {Math.round(height)} px
          </dd>
        </div>
        <div>
          <dt>Zoom</dt>
          <dd className="font-mono">{scale.toFixed(2)}×</dd>
        </div>
        <div>
          <dt>Viewport offset</dt>
          <dd className="font-mono">
            {Math.round(offsetLeft)}, {Math.round(offsetTop)} px
          </dd>
        </div>
        <div>
          <dt>Source</dt>
          <dd>{isSupported ? "Visual viewport" : "Window fallback"}</dd>
        </div>
      </dl>
    </section>
  )
}
