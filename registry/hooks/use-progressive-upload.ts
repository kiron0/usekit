import * as React from "react"

export interface UseProgressiveUploadOptions {
  endpoint: string
  onProgress?: (progress: number) => void
  chunkSize?: number
  minChunkSize?: number
  maxChunkSize?: number
  maxRetries?: number
  retryDelay?: number
  storageKey?: string
  persistState?: boolean
}

export interface UseProgressiveUploadReturn {
  start: () => Promise<void>
  pause: () => void
  resume: () => void
  progress: number
  isUploading: boolean
  isPaused: boolean
  error: Error | null
}

interface UploadState {
  endpoint?: string
  fileId: string
  totalChunks: number
  uploadedChunks: number[]
  chunkSize: number
  lastChunkIndex: number
}

const DEFAULT_CHUNK_SIZE = 256 * 1024
const MIN_CHUNK_SIZE = 64 * 1024
const MAX_CHUNK_SIZE = 2 * 1024 * 1024
const DEFAULT_MAX_RETRIES = 3
const DEFAULT_RETRY_DELAY = 1000
const DEFAULT_STORAGE_KEY = "usekit:upload-state"

function generateFileId(file: File): string {
  return `${file.name}-${file.size}-${file.lastModified}`
}

function getStoredState(
  fileId: string,
  storageKey: string,
  endpoint: string,
  size: number
): UploadState | null {
  if (typeof window === "undefined") return null

  try {
    const stored = window.localStorage.getItem(storageKey)
    if (!stored) return null

    const state = JSON.parse(stored) as UploadState
    if (
      state.fileId === fileId &&
      (!state.endpoint || state.endpoint === endpoint) &&
      Number.isSafeInteger(state.chunkSize) &&
      state.chunkSize > 0 &&
      state.totalChunks === Math.ceil(size / state.chunkSize) &&
      Array.isArray(state.uploadedChunks) &&
      state.uploadedChunks.every(
        (i) => Number.isInteger(i) && i >= 0 && i < state.totalChunks
      )
    ) {
      return state
    }
  } catch {}

  return null
}

function saveState(
  state: UploadState,
  storageKey: string,
  persist: boolean
): void {
  if (!persist || typeof window === "undefined") return

  try {
    window.localStorage.setItem(storageKey, JSON.stringify(state))
  } catch {}
}

function clearState(storageKey: string): void {
  if (typeof window === "undefined") return

  try {
    window.localStorage.removeItem(storageKey)
  } catch {}
}

export function useProgressiveUpload(
  file: File | null,
  options: UseProgressiveUploadOptions
): UseProgressiveUploadReturn {
  const {
    endpoint,
    onProgress,
    chunkSize: initialChunkSize = DEFAULT_CHUNK_SIZE,
    minChunkSize = MIN_CHUNK_SIZE,
    maxChunkSize = MAX_CHUNK_SIZE,
    maxRetries = DEFAULT_MAX_RETRIES,
    retryDelay = DEFAULT_RETRY_DELAY,
    storageKey = DEFAULT_STORAGE_KEY,
    persistState = true,
  } = options

  const [progress, setProgress] = React.useState(0)
  const [isUploading, setIsUploading] = React.useState(false)
  const [isPaused, setIsPaused] = React.useState(false)
  const [error, setError] = React.useState<Error | null>(null)

  const active = React.useRef<AbortController | null>(null)
  const checkpoint = React.useRef<UploadState | null>(null)
  const suggestedSize = React.useRef<number | null>(null)
  const [source, setSource] = React.useState({ file, endpoint, storageKey })
  if (
    source.file !== file ||
    source.endpoint !== endpoint ||
    source.storageKey !== storageKey
  ) {
    setSource({ file, endpoint, storageKey })
    setProgress(0)
    setIsUploading(false)
    setIsPaused(false)
    setError(null)
  }

  React.useEffect(
    () => () => {
      active.current?.abort()
      active.current = null
      checkpoint.current = null
    },
    [file, endpoint, storageKey]
  )

  const start = React.useCallback(async () => {
    if (active.current) return
    if (!file) {
      setError(new Error("No file provided"))
      return
    }
    if (!Number.isSafeInteger(initialChunkSize) || initialChunkSize <= 0) {
      setError(new Error("Chunk size must be a positive integer"))
      return
    }
    const controller = new AbortController()
    active.current = controller
    const { signal } = controller
    setError(null)
    setIsUploading(true)
    setIsPaused(false)
    const fileId = generateFileId(file)
    const chunkSize =
      options.chunkSize ?? suggestedSize.current ?? initialChunkSize
    const state: UploadState = checkpoint.current ??
      (persistState
        ? getStoredState(fileId, storageKey, endpoint, file.size)
        : null) ?? {
        fileId,
        endpoint,
        chunkSize,
        totalChunks: Math.ceil(file.size / chunkSize),
        uploadedChunks: [],
        lastChunkIndex: 0,
      }
    checkpoint.current = state
    const uploaded = new Set(state.uploadedChunks)
    const bytes = (i: number) =>
      Math.min(state.chunkSize, file.size - i * state.chunkSize)
    let completed = Array.from(uploaded).reduce((sum, i) => sum + bytes(i), 0)
    const initialBytes = completed
    const startTime = performance.now()
    let failures = 0
    const retries = Number.isFinite(maxRetries)
      ? Math.max(0, Math.floor(maxRetries))
      : 0
    setProgress(file.size ? (completed / file.size) * 100 : 0)

    try {
      for (let index = 0; index < state.totalChunks; index++) {
        if (signal.aborted) return
        if (uploaded.has(index)) continue
        const offset = index * state.chunkSize
        const data = new FormData()
        data.append("chunk", file.slice(offset, offset + state.chunkSize))
        data.append("chunkIndex", String(index))
        data.append("totalChunks", String(state.totalChunks))
        data.append("fileId", fileId)
        data.append("fileName", file.name)
        data.append("fileSize", String(file.size))

        for (let attempt = 0; ; attempt++) {
          if (signal.aborted) return
          try {
            const response = await fetch(endpoint, {
              method: "POST",
              body: data,
              signal,
            })
            if (!response.ok)
              throw new Error(`HTTP error! Status: ${response.status}`)
            break
          } catch (error) {
            if (signal.aborted) return
            if (attempt >= retries) throw error
            failures++
            await waitForRetry(retryDelay * (attempt + 1), signal)
          }
        }
        if (signal.aborted) return
        completed += bytes(index)
        if (completed < file.size) {
          uploaded.add(index)
          const next = {
            ...state,
            endpoint,
            uploadedChunks: Array.from(uploaded),
            lastChunkIndex: index + 1,
          }
          checkpoint.current = next
          saveState(next, storageKey, persistState)
          const percent = (completed / file.size) * 100
          setProgress(percent)
          onProgress?.(percent)
        }
      }
      if (signal.aborted) return
      if (persistState) clearState(storageKey)
      checkpoint.current = null
      const speed =
        ((completed - initialBytes) * 1000) /
        Math.max(performance.now() - startTime, 1)
      const failureRate = failures / Math.max(failures + state.totalChunks, 1)
      const factor =
        failureRate > 0.3 || speed < 50 * 1024
          ? 0.75
          : failureRate < 0.1 && speed > 200 * 1024
            ? 1.25
            : 1
      const nextSize = Math.floor(
        Math.max(minChunkSize, Math.min(maxChunkSize, state.chunkSize * factor))
      )
      if (Number.isSafeInteger(nextSize) && nextSize > 0)
        suggestedSize.current = nextSize
      setProgress(100)
      onProgress?.(100)
    } catch (error) {
      if (!signal.aborted)
        setError(error instanceof Error ? error : new Error(String(error)))
    } finally {
      if (active.current === controller) {
        active.current = null
        setIsUploading(false)
      }
    }
  }, [
    file,
    endpoint,
    initialChunkSize,
    options.chunkSize,
    minChunkSize,
    maxChunkSize,
    maxRetries,
    retryDelay,
    persistState,
    storageKey,
    onProgress,
  ])

  const pause = React.useCallback(() => {
    if (!active.current) return
    active.current.abort()
    active.current = null
    setIsPaused(true)
    setIsUploading(false)
  }, [])

  const resume = React.useCallback(() => {
    void start()
  }, [start])

  return { start, pause, resume, progress, isUploading, isPaused, error }
}

function waitForRetry(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve) => {
    const finish = () => {
      clearTimeout(timer)
      signal.removeEventListener("abort", finish)
      resolve()
    }
    const timer = setTimeout(finish, ms)
    signal.addEventListener("abort", finish, { once: true })
  })
}
