import * as React from "react"

export interface RovingFocusItem {
  id: string
  disabled?: boolean
}

export interface UseRovingFocusOptions {
  defaultActiveId?: string
  orientation?: "horizontal" | "vertical" | "both"
  direction?: "ltr" | "rtl"
  loop?: boolean
}

export function useRovingFocus(
  items: readonly RovingFocusItem[],
  {
    defaultActiveId,
    orientation = "horizontal",
    direction = "ltr",
    loop = true,
  }: UseRovingFocusOptions = {}
) {
  const elements = React.useRef(new Map<string, HTMLElement>())
  const [lastId, setLastId] = React.useState(defaultActiveId)
  const enabled = items.filter((item) => !item.disabled).map((item) => item.id)
  const activeId =
    enabled.find((id) => id === lastId) ??
    (enabled.length ? enabled[0] : undefined)

  function getItemProps<Element extends HTMLElement>(id: string) {
    return {
      ref: (element: Element | null) => {
        if (element) elements.current.set(id, element)
        else elements.current.delete(id)
      },
      tabIndex: id === activeId ? 0 : -1,
      onFocus: (event: React.FocusEvent<Element>) => {
        if (event.target === event.currentTarget && enabled.includes(id)) {
          setLastId(id)
        }
      },
      onKeyDown: (event: React.KeyboardEvent<Element>) => {
        if (
          event.defaultPrevented ||
          event.target !== event.currentTarget ||
          event.altKey ||
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey ||
          event.nativeEvent.isComposing
        ) {
          return
        }

        const index = enabled.indexOf(id)
        if (index < 0) return

        const right = direction === "rtl" ? -1 : 1
        let next: number

        if (event.key === "Home") next = 0
        else if (event.key === "End") next = enabled.length - 1
        else if (event.key === "ArrowRight" && orientation !== "vertical")
          next = index + right
        else if (event.key === "ArrowLeft" && orientation !== "vertical")
          next = index - right
        else if (event.key === "ArrowDown" && orientation !== "horizontal")
          next = index + 1
        else if (event.key === "ArrowUp" && orientation !== "horizontal")
          next = index - 1
        else return

        event.preventDefault()
        if (loop) next = (next + enabled.length) % enabled.length
        const nextId = enabled[next]
        if (next !== index && nextId !== undefined) {
          elements.current.get(nextId)?.focus()
        }
      },
    }
  }

  return { activeId, getItemProps }
}
