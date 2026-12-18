"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useIndexedDBState } from "registry/hooks/use-indexed-db-state"

type Draft = { text: string; savedAt: Date | null }

export default function IndexedDBStateDemo() {
  const textId = React.useId()
  const [text, setText] = React.useState("")
  const { value, setValue, isLoading, isSaving, error } =
    useIndexedDBState<Draft>(
      "structured-draft-v1",
      { text: "", savedAt: null },
      { databaseName: "usekit-example-indexed-db-state" }
    )

  return (
    <div className="w-full max-w-sm min-w-0 space-y-3">
      <div className="space-y-2">
        <Label htmlFor={textId}>Sample draft</Label>
        <Textarea
          id={textId}
          value={text}
          maxLength={500}
          onChange={(event) => setText(event.target.value)}
        />
      </div>
      <p className="text-xs text-muted-foreground">
        Only use sample text. Saving keeps the draft in this browser.
      </p>
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          size="sm"
          disabled={isLoading || isSaving}
          onClick={() => {
            void setValue({ text, savedAt: new Date() }).catch(() => undefined)
          }}
        >
          {isSaving ? "Saving…" : "Save draft"}
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={isLoading || isSaving || !value.savedAt}
          onClick={() => setText(value.text)}
        >
          Load draft
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={isLoading || isSaving || !value.savedAt}
          onClick={() => {
            void setValue({ text: "", savedAt: null }).catch(() => undefined)
          }}
        >
          Clear saved draft
        </Button>
      </div>
      <p role="status" className="text-sm wrap-anywhere text-muted-foreground">
        {isLoading
          ? "Reading saved draft…"
          : (error?.message ??
            (value.savedAt
              ? `Saved at ${value.savedAt.toLocaleTimeString()}`
              : "No saved draft"))}
      </p>
    </div>
  )
}
