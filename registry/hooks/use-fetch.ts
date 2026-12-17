import * as React from "react"

type UseFetchOptions = Omit<RequestInit, "cache"> & {
  cache?: boolean
}

interface UseFetchState<T> {
  data: T | undefined
  error: Error | undefined
  loading: boolean
}

function requestKey(url: string, options?: UseFetchOptions) {
  const { signal, body, ...init } = options ?? {}
  const content =
    typeof body === "string" ||
    (typeof URLSearchParams !== "undefined" &&
      body instanceof URLSearchParams) ||
    (typeof FormData !== "undefined" && body instanceof FormData)
      ? body
      : null
  return JSON.stringify([url, init, content], (_, value) => {
    if (typeof Headers !== "undefined" && value instanceof Headers)
      return Object.fromEntries(value)
    if (
      typeof URLSearchParams !== "undefined" &&
      value instanceof URLSearchParams
    )
      return value.toString()
    if (typeof FormData !== "undefined" && value instanceof FormData)
      return Array.from(value)
    if (typeof File !== "undefined" && value instanceof File)
      return [value.name, value.lastModified, value.size, value.type]
    return value
  })
}

export function useFetch<T = unknown>(
  url: string,
  options?: UseFetchOptions
): UseFetchState<T> {
  const key = requestKey(url, options)
  const body = options?.body
  const binary =
    body &&
    typeof body === "object" &&
    !(
      typeof URLSearchParams !== "undefined" && body instanceof URLSearchParams
    ) &&
    !(typeof FormData !== "undefined" && body instanceof FormData)
      ? body
      : null
  const [state, setState] = React.useState<
    UseFetchState<T> & {
      key: string
      binary: typeof binary
    }
  >()
  const [cache] = React.useState(() => new Map<string, T>())
  const optionsRef = React.useRef(options)
  React.useEffect(() => {
    optionsRef.current = options
  })

  React.useEffect(() => {
    const { cache: useCache, ...request } = optionsRef.current ?? {}
    const signal = request.signal
    const canCache =
      useCache && (request.method ?? "GET").toUpperCase() === "GET"
    const controller = new AbortController()
    const identity = { key, binary, loading: false }
    const cancel = () => {
      controller.abort()
      setState({
        ...identity,
        data: undefined,
        error:
          signal?.reason instanceof Error
            ? signal.reason
            : new DOMException("Request aborted", "AbortError"),
      })
    }

    const fetchData = async () => {
      if (controller.signal.aborted) return
      if (signal?.aborted) return cancel()
      if (canCache && cache.has(key)) {
        setState({ ...identity, data: cache.get(key), error: undefined })
        return
      }
      signal?.addEventListener("abort", cancel, { once: true })
      try {
        const response = await fetch(url, {
          ...request,
          signal: controller.signal,
        })
        if (controller.signal.aborted) return
        if (!response.ok)
          throw new Error(`HTTP error! Status: ${response.status}`)
        const data =
          response.status === 204 || response.status === 205
            ? undefined
            : ((await response.json()) as T)
        if (controller.signal.aborted) return
        if (canCache && data !== undefined) cache.set(key, data)
        setState({ ...identity, data, error: undefined })
      } catch (error) {
        if (controller.signal.aborted) return
        setState({
          ...identity,
          data: undefined,
          error: error instanceof Error ? error : new Error(String(error)),
        })
      } finally {
        signal?.removeEventListener("abort", cancel)
      }
    }

    void Promise.resolve().then(fetchData)
    return () => {
      signal?.removeEventListener("abort", cancel)
      controller.abort()
    }
  }, [url, key, binary, cache])

  if (!state || state.key !== key || state.binary !== binary)
    return { data: undefined, loading: true, error: undefined }
  return { data: state.data, loading: false, error: state.error }
}
