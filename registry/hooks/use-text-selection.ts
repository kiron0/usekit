import * as React from "react"

export interface TextSelectionRect {
  readonly top: number
  readonly right: number
  readonly bottom: number
  readonly left: number
  readonly width: number
  readonly height: number
}

export interface TextSelection {
  readonly text: string
  readonly rect: TextSelectionRect | null
}

const emptySelection: TextSelection = { text: "", rect: null }

function isTextControl(node: Node) {
  const element = node.nodeType === 1 ? (node as Element) : node.parentElement
  return Boolean(element?.closest("input, textarea"))
}

function readSelection(
  scope?: React.RefObject<HTMLElement | null>
): TextSelection {
  const element = scope?.current
  if (scope && !element) return emptySelection

  const selection = document.getSelection()
  if (!selection || selection.isCollapsed || !selection.rangeCount)
    return emptySelection

  const ranges = Array.from({ length: selection.rangeCount }, (_, index) =>
    selection.getRangeAt(index)
  )
  if (
    ranges.some(
      ({ startContainer, endContainer }) =>
        (element &&
          (!element.contains(startContainer) ||
            !element.contains(endContainer))) ||
        isTextControl(startContainer) ||
        isTextControl(endContainer)
    )
  ) {
    return emptySelection
  }

  const text = ranges.map((range) => range.toString()).join("")
  if (!text) return emptySelection

  let rect: TextSelectionRect | null = null
  for (const range of ranges) {
    if (typeof range.getBoundingClientRect !== "function") continue
    const bounds = range.getBoundingClientRect()
    const top: number = rect ? Math.min(rect.top, bounds.top) : bounds.top
    const right: number = rect
      ? Math.max(rect.right, bounds.right)
      : bounds.right
    const bottom: number = rect
      ? Math.max(rect.bottom, bounds.bottom)
      : bounds.bottom
    const left: number = rect ? Math.min(rect.left, bounds.left) : bounds.left
    rect = {
      top,
      right,
      bottom,
      left,
      width: right - left,
      height: bottom - top,
    }
  }
  return { text, rect }
}

function sameRect(a: TextSelectionRect | null, b: TextSelectionRect | null) {
  return (
    a === b ||
    (a !== null &&
      b !== null &&
      a.top === b.top &&
      a.right === b.right &&
      a.bottom === b.bottom &&
      a.left === b.left)
  )
}

export function useTextSelection(
  scope?: React.RefObject<HTMLElement | null>
): TextSelection {
  const [selection, setSelection] =
    React.useState<TextSelection>(emptySelection)

  React.useEffect(() => {
    let frame: number | undefined
    function update() {
      const next = readSelection(scope)
      setSelection((previous) =>
        previous.text === next.text && sameRect(previous.rect, next.rect)
          ? previous
          : next
      )
    }
    function schedule() {
      if (frame !== undefined) return
      frame = window.requestAnimationFrame(() => {
        frame = undefined
        update()
      })
    }

    document.addEventListener("selectionchange", update)
    window.addEventListener("scroll", schedule, true)
    window.addEventListener("resize", schedule)
    schedule()
    return () => {
      document.removeEventListener("selectionchange", update)
      window.removeEventListener("scroll", schedule, true)
      window.removeEventListener("resize", schedule)
      if (frame !== undefined) window.cancelAnimationFrame(frame)
    }
  }, [scope])

  return selection
}
