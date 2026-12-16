import * as React from "react"

type UseFetchOptions = Omit<RequestInit, "cache"> & {
  cache?: boolean
}

interface UseFetchState<T> {
  data: T | undefined
  error: Error | undefined
  loading: boolean
}

export function useFetch<T = unknown>(
  url: string,
  options?: UseFetchOptions
): UseFetchState<T> {
  const [state, setState] = React.useState<UseFetchState<T> & { url: string }>({
    url,
    data: undefined,
    error: undefined,
    loading: true,
  })

  const cache = React.useRef<Map<string, T>>(new Map())

  React.useEffect(() => {
    const { cache: useCache, ...request } = options ?? {}
    const abortController = new AbortController()

    const fetchData = async () => {
      try {
        if (useCache && cache.current.has(url)) {
          const cachedData = cache.current.get(url)
          setState({ url, data: cachedData, error: undefined, loading: false })
          return
        }

        const response = await fetch(url, {
          ...request,
          signal: abortController.signal,
        })

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`)
        }

        const data = (await response.json()) as T

        if (useCache) {
          cache.current.set(url, data)
        }

        if (!abortController.signal.aborted) {
          setState({ url, data, error: undefined, loading: false })
        }
      } catch (error: any) {
        if (abortController.signal.aborted || error.name === "AbortError")
          return

        setState({
          url,
          data: undefined,
          error: error as Error,
          loading: false,
        })
      }
    }

    fetchData()

    return () => {
      abortController.abort()
    }
  }, [url, options])

  const { url: loadedUrl, ...result } = state
  return loadedUrl === url
    ? result
    : { data: undefined, loading: true, error: undefined }
}
