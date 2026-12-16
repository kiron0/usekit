"use client"

import * as React from "react"
import { Check, Copy } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button, type ButtonProps } from "@/components/ui/button"
import { notifyError } from "@/components/toast"

interface CopyButtonProps extends ButtonProps {
  value: string
  copyText?: (value: string) => Promise<void>
}

export function CopyButton({
  value,
  copyText = (text) => navigator.clipboard.writeText(text),
  className,
  variant = "ghost",
  ...props
}: CopyButtonProps) {
  const [hasCopied, setHasCopied] = React.useState(false)

  React.useEffect(() => {
    if (!hasCopied) return
    const timer = setTimeout(() => setHasCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [hasCopied])

  async function handleCopy() {
    try {
      await copyText(value)
      setHasCopied(true)
    } catch {
      setHasCopied(false)
      notifyError({ description: "Select the text and copy it manually." })
    }
  }

  return (
    <Button
      type="button"
      size="icon"
      data-slot="copy-button"
      variant={variant}
      className={cn("relative z-10 size-7", className)}
      onClick={handleCopy}
      {...props}
    >
      <span aria-live="polite" className="sr-only">
        {hasCopied ? "Copied" : "Copy"}
      </span>
      {hasCopied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
    </Button>
  )
}
