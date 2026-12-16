import * as React from "react"

import { useIsomorphicLayoutEffect } from "./use-isomorphic-layout-effect"

function useEventListener<K extends keyof MediaQueryListEventMap>(
  eventName: K,
  handler: (event: MediaQueryListEventMap[K]) => void,
  element: React.RefObject<MediaQueryList>,
  options?: boolean | AddEventListenerOptions
): void

function useEventListener<K extends keyof WindowEventMap>(
  eventName: K,
  handler: (event: WindowEventMap[K]) => void,
  element?: undefined,
  options?: boolean | AddEventListenerOptions
): void

function useEventListener<
  K extends keyof HTMLElementEventMap & keyof SVGElementEventMap,
  T extends Element = K extends keyof HTMLElementEventMap
    ? HTMLDivElement
    : SVGElement,
>(
  eventName: K,
  handler:
    | ((event: HTMLElementEventMap[K]) => void)
    | ((event: SVGElementEventMap[K]) => void),
  element: React.RefObject<T | null>,
  options?: boolean | AddEventListenerOptions
): void

function useEventListener<K extends keyof DocumentEventMap>(
  eventName: K,
  handler: (event: DocumentEventMap[K]) => void,
  element: React.RefObject<Document>,
  options?: boolean | AddEventListenerOptions
): void

function useEventListener<
  KW extends keyof WindowEventMap,
  KH extends keyof HTMLElementEventMap & keyof SVGElementEventMap,
  KM extends keyof MediaQueryListEventMap,
  T extends HTMLElement | SVGAElement | MediaQueryList = HTMLElement,
>(
  eventName: KW | KH | KM,
  handler: (
    event:
      | WindowEventMap[KW]
      | HTMLElementEventMap[KH]
      | SVGElementEventMap[KH]
      | MediaQueryListEventMap[KM]
      | Event
  ) => void,
  element?: React.RefObject<T>,
  options?: boolean | AddEventListenerOptions
) {
  const savedHandler = React.useRef(handler)

  useIsomorphicLayoutEffect(() => {
    savedHandler.current = handler
  }, [handler])

  const capture = typeof options === "boolean" ? options : options?.capture
  const passive = typeof options === "boolean" ? undefined : options?.passive
  const once = typeof options === "boolean" ? undefined : options?.once
  const signal = typeof options === "boolean" ? undefined : options?.signal

  React.useEffect(() => {
    const targetElement: T | Window = element?.current ?? window

    if (!targetElement?.addEventListener) {
      return
    }

    const listener: typeof handler = (event) => {
      savedHandler.current(event)
    }

    const listenerOptions = { capture, passive, once, signal }
    targetElement.addEventListener(eventName, listener, listenerOptions)

    return () => {
      targetElement.removeEventListener(eventName, listener, listenerOptions)
    }
  }, [eventName, element, capture, passive, once, signal])
}

export { useEventListener }
