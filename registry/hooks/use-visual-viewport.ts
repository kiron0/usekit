import * as React from "react"

export interface VisualViewportSnapshot {
  readonly width: number
  readonly height: number
  readonly offsetLeft: number
  readonly offsetTop: number
  readonly pageLeft: number
  readonly pageTop: number
  readonly scale: number
  readonly isSupported: boolean
}

const serverSnapshot: VisualViewportSnapshot = {
  width: 0,
  height: 0,
  offsetLeft: 0,
  offsetTop: 0,
  pageLeft: 0,
  pageTop: 0,
  scale: 1,
  isSupported: false,
}

let snapshot = serverSnapshot

function getServerSnapshot() {
  return serverSnapshot
}

function getSnapshot(): VisualViewportSnapshot {
  if (typeof window === "undefined") return serverSnapshot

  const viewport = window.visualViewport
  const next = {
    width: viewport?.width ?? window.innerWidth,
    height: viewport?.height ?? window.innerHeight,
    offsetLeft: viewport?.offsetLeft ?? 0,
    offsetTop: viewport?.offsetTop ?? 0,
    pageLeft: viewport?.pageLeft ?? window.scrollX,
    pageTop: viewport?.pageTop ?? window.scrollY,
    scale: viewport?.scale ?? 1,
    isSupported: Boolean(viewport),
  }

  if (
    next.width !== snapshot.width ||
    next.height !== snapshot.height ||
    next.offsetLeft !== snapshot.offsetLeft ||
    next.offsetTop !== snapshot.offsetTop ||
    next.pageLeft !== snapshot.pageLeft ||
    next.pageTop !== snapshot.pageTop ||
    next.scale !== snapshot.scale ||
    next.isSupported !== snapshot.isSupported
  ) {
    snapshot = next
  }

  return snapshot
}

function subscribe(notify: () => void) {
  if (typeof window === "undefined") return () => {}

  const viewport = window.visualViewport
  viewport?.addEventListener("resize", notify)
  viewport?.addEventListener("scroll", notify)
  window.addEventListener("resize", notify)
  window.addEventListener("scroll", notify)

  return () => {
    viewport?.removeEventListener("resize", notify)
    viewport?.removeEventListener("scroll", notify)
    window.removeEventListener("resize", notify)
    window.removeEventListener("scroll", notify)
  }
}

export function useVisualViewport(): VisualViewportSnapshot {
  return React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
