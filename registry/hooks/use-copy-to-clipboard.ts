import * as React from "react"

type CopyFn = (text: string) => Promise<void>

export function useCopyToClipboard(delay = 2000): [CopyFn, boolean] {
  const [copies, setCopies] = React.useState(0)

  React.useEffect(() => {
    if (!copies) return

    const timer = setTimeout(() => {
      setCopies(0)
    }, delay)

    return () => clearTimeout(timer)
  }, [copies, delay])

  const copy: CopyFn = React.useCallback(async (text) => {
    if (!navigator?.clipboard) {
      throw new Error("Clipboard not supported")
    }

    if (!text) {
      throw new Error("The 'text' argument is required.")
    }

    try {
      if (navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text)
      } else {
        const item = new ClipboardItem({
          "text/plain": new Blob([text], { type: "text/plain" }),
        })
        await navigator.clipboard.write([item])
      }
      setCopies((count) => count + 1)
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : "Copy failed")
    }
  }, [])

  return [copy, copies > 0]
}
