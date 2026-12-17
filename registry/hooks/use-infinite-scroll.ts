import * as React from "react"

interface Options {
  onLoadMore: () => void
  isLoading: boolean
  hasMore: boolean
  threshold?: number
}

export function useInfiniteScroll({
  onLoadMore,
  isLoading,
  hasMore,
  threshold = 0.1,
}: Options) {
  const load = React.useRef(onLoadMore)
  React.useEffect(() => {
    load.current = onLoadMore
  }, [onLoadMore])
  const triggerRef = React.useRef<HTMLDivElement | null>(null)

  const handleIntersection = React.useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const [entry] = entries
      if (
        entry?.isIntersecting &&
        (entry.intersectionRatio ?? 1) >= threshold &&
        !isLoading &&
        hasMore
      ) {
        load.current()
      }
    },
    [isLoading, hasMore, threshold]
  )

  React.useEffect(() => {
    if (!triggerRef.current || typeof IntersectionObserver === "undefined")
      return

    const observer = new IntersectionObserver(handleIntersection, {
      threshold,
    })
    observer.observe(triggerRef.current)

    return () => {
      observer.disconnect()
    }
  }, [handleIntersection, threshold])

  return triggerRef
}
