"use client"

import { cn } from "@/lib/utils"
import { useDraggable } from "registry/hooks/use-draggable"

export default function UseDraggableDemo() {
  const { ref, isDragging } = useDraggable<HTMLDivElement>()

  return (
    <div className="flex h-96 w-full items-center justify-center">
      {isDragging && (
        <div className="absolute top-0 right-0 bottom-0 left-0 flex flex-col items-center justify-center rounded-md p-4 text-center shadow-md backdrop-blur-sm">
          <h1 className="mb-2 text-base font-semibold">
            Drag me around the screen
          </h1>
          <p className="text-sm text-muted-foreground">
            This is a simple draggable component built using the useDraggable
            hook.
          </p>
        </div>
      )}
      <div
        ref={ref}
        className={cn(
          "z-[49] flex h-24 w-48 cursor-move items-center justify-center rounded-md border border-dashed border-gray-300 border-primary bg-primary/10 text-muted-foreground shadow-md backdrop-blur-sm select-none md:z-[999]"
        )}
      >
        {isDragging ? "Dragging..." : "Drag me"}
      </div>
    </div>
  )
}
