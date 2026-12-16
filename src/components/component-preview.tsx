"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { CodeBlockWrapper } from "@/components/code-block-wrapper"
import { CopyButton } from "@/components/copy-button"
import { Icons } from "@/components/icons"

import { Index } from "../../__registry__"
import { ComponentPreviewFull } from "./component-preview-full"
import { RerenderComponent } from "./rerender-component"

interface ComponentPreviewProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string
  codeString: string
  extractClassname?: boolean
  extractedClassNames?: string
  align?: "center" | "start" | "end"
  hideCode?: boolean
  showFullScreen?: boolean
}

export function ComponentPreview({
  name,
  codeString,
  children,
  className,
  align = "center",
  hideCode = false,
  showFullScreen = false,
  ...props
}: ComponentPreviewProps) {
  const [key, setKey] = React.useState(0)
  const [open, setOpen] = React.useState(false)

  const Preview = React.useMemo(() => {
    const Component = Index[name]?.component

    if (!Component) {
      return (
        <p className="text-sm text-muted-foreground">
          Component{" "}
          <code className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm">
            {name}
          </code>{" "}
          not found in registry.
        </p>
      )
    }

    return <Component />
  }, [name])

  return (
    <div
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border",
        className
      )}
      {...props}
    >
      <div className="absolute top-4 right-4 flex gap-1">
        {hideCode && <CopyButton value={codeString} />}
        <RerenderComponent onClick={() => setKey((prev) => prev + 1)} />
        {showFullScreen && (
          <ComponentPreviewFull name={name} open={open} setOpen={setOpen}>
            <PreviewComponent Preview={Preview} />
          </ComponentPreviewFull>
        )}
      </div>
      <div
        key={key}
        className={cn(
          "preview flex min-h-72 w-full justify-center overflow-x-auto px-6 pt-14 pb-6 sm:p-10",
          {
            "items-center": align === "center",
            "items-start": align === "start",
            "items-end": align === "end",
          }
        )}
      >
        <PreviewComponent Preview={Preview} />
      </div>
      {!hideCode && (
        <CodeBlockWrapper className="border-t bg-surface [&_pre]:rounded-none">
          {children}
        </CodeBlockWrapper>
      )}
    </div>
  )
}

function PreviewComponent({ Preview }: { Preview: React.ReactNode }) {
  return (
    <React.Suspense
      fallback={
        <div className="flex w-full items-center justify-center text-sm text-muted-foreground">
          <Icons.spinner className="mr-2 size-4 animate-spin" />
          Loading...
        </div>
      }
    >
      {Preview}
    </React.Suspense>
  )
}
