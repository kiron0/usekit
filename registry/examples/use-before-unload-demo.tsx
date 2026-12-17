"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { useBeforeUnload } from "registry/hooks/use-before-unload"

export default function UseBeforeUnloadDemo() {
  const [saved, setSaved] = React.useState("Review the launch checklist.")
  const [draft, setDraft] = React.useState(saved)
  const dirty = draft !== saved
  useBeforeUnload(dirty)
  return (
    <div className="w-full max-w-sm space-y-3">
      <label htmlFor="unload-note" className="text-sm font-medium">
        Project note
      </label>
      <Textarea
        id="unload-note"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
      />
      <p role="status" className="text-sm text-muted-foreground">
        {dirty
          ? "Unsaved changes. Reloading may show a warning."
          : "No pending changes. This demo keeps edits in memory."}
      </p>
      <div className="flex gap-2">
        <Button disabled={!dirty} onClick={() => setSaved(draft)}>
          Mark as saved
        </Button>
        <Button
          disabled={!dirty}
          variant="outline"
          onClick={() => setDraft(saved)}
        >
          Discard changes
        </Button>
      </div>
    </div>
  )
}
