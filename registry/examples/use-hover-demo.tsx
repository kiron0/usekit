"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { useHover } from "registry/hooks/use-hover"

export default function UseHoverDemo() {
  const [ref, hovering] = useHover()
  const [backgroundColor, setBackgroundColor] = React.useState("")

  return (
    <div
      ref={ref}
      onMouseEnter={() =>
        setBackgroundColor(`hsl(${Math.floor(Math.random() * 360)} 65% 80%)`)
      }
      className={cn(
        "flex size-48 items-center justify-center rounded-xl border transition-all",
        hovering ? "cursor-crosshair border-transparent" : "border-primary"
      )}
      style={{
        backgroundColor: hovering ? backgroundColor : undefined,
      }}
    >
      Hovering? {hovering ? "Yes" : "No"}
    </div>
  )
}
