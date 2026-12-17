"use client"

import * as React from "react"
import { ImagePlus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useObjectURL } from "registry/hooks/use-object-url"

export default function UseObjectURLDemo() {
  const [file, setFile] = React.useState<File | null>(null)
  const url = useObjectURL(file)
  return (
    <div className="w-full max-w-sm space-y-3">
      <label htmlFor="preview-image" className="text-sm font-medium">
        Cover image
      </label>
      <div className="flex h-40 items-center justify-center rounded-lg border border-dashed bg-muted/40">
        {url ? (
          <div
            role="img"
            aria-label={file?.name}
            className="size-full rounded-lg bg-contain bg-center bg-no-repeat"
            style={{ backgroundImage: 'url("' + url + '")' }}
          />
        ) : (
          <ImagePlus className="size-7 text-muted-foreground" aria-hidden />
        )}
      </div>
      <Input
        id="preview-image"
        type="file"
        accept="image/*"
        onChange={(event) => {
          setFile(event.target.files?.[0] ?? null)
          event.target.value = ""
        }}
      />
      {file ? (
        <div className="flex items-center gap-2">
          <span className="min-w-0 flex-1 truncate text-sm">{file.name}</span>
          <Button variant="outline" size="sm" onClick={() => setFile(null)}>
            Remove
          </Button>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">
          Preview an image without uploading it.
        </p>
      )}
    </div>
  )
}
