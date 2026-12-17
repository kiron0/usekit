import * as React from "react"

function createPreview(blob: Blob | null | undefined) {
  let url: string | null = null
  return {
    getSnapshot: () => url,
    subscribe: (notify: () => void) => {
      if (!blob || typeof URL.createObjectURL !== "function") return () => {}
      const created = URL.createObjectURL(blob)
      url = created
      notify()
      return () => {
        URL.revokeObjectURL(created)
        url = null
      }
    },
  }
}

export function useObjectURL(blob: Blob | null | undefined): string | null {
  const preview = React.useMemo(() => createPreview(blob), [blob])
  return React.useSyncExternalStore(
    preview.subscribe,
    preview.getSnapshot,
    () => null
  )
}
