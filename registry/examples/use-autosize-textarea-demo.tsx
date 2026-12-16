"use client"

import * as React from "react"

import { Textarea } from "@/components/ui/textarea"
import { useAutosizeTextArea } from "registry/hooks/use-autosize-textarea"

export default function UseAutosizeTextareaDemo() {
  const textAreaRef = React.useRef<HTMLTextAreaElement>(null)
  const [value, setValue] = React.useState("")

  useAutosizeTextArea({
    ref: textAreaRef,
    maxHeight: 200,
    borderWidth: 1,
    dependencies: [value],
  })

  return (
    <div className="w-full">
      <Textarea
        ref={textAreaRef}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Type something..."
        className="max-h-[200px] w-full resize-none"
      />
    </div>
  )
}
