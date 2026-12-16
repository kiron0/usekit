"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

interface CodeBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  expandButtonTitle?: string
}

export function CodeBlockWrapper({
  expandButtonTitle = "View Code",
  className,
  children,
  ...props
}: CodeBlockProps) {
  const [isOpened, setIsOpened] = React.useState(false)

  return (
    <Collapsible open={isOpened} onOpenChange={setIsOpened}>
      <div className={cn("relative overflow-hidden", className)} {...props}>
        <CollapsibleContent
          forceMount
          className={cn("overflow-hidden", !isOpened && "max-h-24")}
        >
          <div
            className={cn(
              "[&_figure]:m-0 [&_figure]:rounded-none [&_pre]:max-h-72",
              isOpened
                ? "[&_pre]:pb-16"
                : "[&_[data-slot=copy-button]]:hidden [&_pre]:overflow-hidden"
            )}
          >
            {children}
          </div>
        </CollapsibleContent>
        <div
          className={cn(
            "pointer-events-none absolute flex items-center justify-center bg-linear-to-t from-code via-code/60 to-transparent",
            isOpened ? "inset-x-0 bottom-0 h-14" : "inset-0 pb-4"
          )}
        >
          <CollapsibleTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="pointer-events-auto rounded-lg bg-background text-foreground shadow-none hover:bg-muted dark:bg-background dark:hover:bg-muted"
            >
              {isOpened ? "Collapse" : expandButtonTitle}
            </Button>
          </CollapsibleTrigger>
        </div>
      </div>
    </Collapsible>
  )
}
