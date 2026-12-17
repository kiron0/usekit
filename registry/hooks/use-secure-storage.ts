import * as React from "react"

import { decryptValue, encryptValue } from "./use-encryption"

type SetStateAction<T> = T | ((prevState: T) => T)
type StorageType = "localStorage" | "sessionStorage"

export interface UseSecureStorageOptions {
  storageType?: StorageType
  ttl?: number
  rotateKeyFn?: () => Promise<string> | string
  serverKeyEndpoint?: string
  encryptionKey?: string
}

export interface UseSecureStorageReturn<T> {
  value: T
  setValue: (value: SetStateAction<T>) => Promise<void>
  remove: () => void
  isReady: boolean
}

interface EncryptedValue {
  data: string
  expiresAt?: number
}

const DEFAULT_STORAGE_TYPE: StorageType = "localStorage"
const LOCAL_KEY_SUFFIX = "__secure_key"
const ROTATED_KEY = "\u0000rotated"
const MAX_TIMEOUT = 2_147_483_647

function resolveInitial<T>(initialValue: T | (() => T)): T {
  return typeof initialValue === "function"
    ? (initialValue as () => T)()
    : initialValue
}

function getStorage(storageType: StorageType): Storage | null {
  if (typeof window === "undefined") return null
  try {
    return window[storageType]
  } catch {
    return null
  }
}

function readEnvelope(raw: string | null): EncryptedValue | null {
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed.data !== "string") return null
    return {
      data: parsed.data,
      expiresAt:
        typeof parsed.expiresAt === "number" ? parsed.expiresAt : undefined,
    }
  } catch {
    return null
  }
}

function isExpired(expiresAt?: number): boolean {
  return expiresAt !== undefined && Date.now() >= expiresAt
}

function getOrCreateLocalKey(storage: Storage, name: string): string {
  const keyName = name + LOCAL_KEY_SUFFIX
  const existing = storage.getItem(keyName)
  if (existing) return existing
  const bytes = globalThis.crypto.getRandomValues(new Uint8Array(32))
  const key = Array.from(bytes, (byte) =>
    byte.toString(16).padStart(2, "0")
  ).join("")
  storage.setItem(keyName, key)
  return key
}

async function fetchServerKey(endpoint: string): Promise<string | null> {
  try {
    const response = await fetch(endpoint, {
      credentials: "same-origin",
      cache: "no-store",
    })
    if (!response.ok) return null
    const data = await response.json()
    const key = data?.key ?? data?.encryptionKey
    return typeof key === "string" && key ? key : null
  } catch {
    return null
  }
}

export function useSecureStorage<T>(
  name: string,
  initialValue: T | (() => T),
  options: UseSecureStorageOptions = {}
): UseSecureStorageReturn<T> {
  const {
    storageType = DEFAULT_STORAGE_TYPE,
    encryptionKey,
    serverKeyEndpoint,
  } = options
  const [value, setValueState] = React.useState<T>(() =>
    resolveInitial(initialValue)
  )
  const [expiresAt, setExpiresAt] = React.useState<number | undefined>()
  const [isReady, setIsReady] = React.useState(false)

  const optionsRef = React.useRef(options)
  const initialValueRef = React.useRef(initialValue)
  const valueRef = React.useRef(value)
  const writeIdRef = React.useRef(0)
  const eventIdRef = React.useRef(0)
  const loadedSourceRef = React.useRef<string | null>(null)
  const keyCacheRef = React.useRef(new Map<string, Promise<string | null>>())

  React.useEffect(() => {
    optionsRef.current = options
    initialValueRef.current = initialValue
  })

  const resolveKey = React.useCallback(
    async (storage: Storage, storageKey: string): Promise<string> => {
      const { encryptionKey, serverKeyEndpoint, rotateKeyFn } =
        optionsRef.current
      if (encryptionKey) return encryptionKey

      const cache = keyCacheRef.current
      if (serverKeyEndpoint) {
        if (!cache.has(serverKeyEndpoint)) {
          cache.set(serverKeyEndpoint, fetchServerKey(serverKeyEndpoint))
        }
        const key = await cache.get(serverKeyEndpoint)
        if (key) return key
        cache.delete(serverKeyEndpoint)
        console.warn(
          "useSecureStorage: server key unavailable, using local key"
        )
      }

      if (rotateKeyFn) {
        if (!cache.has(ROTATED_KEY)) {
          cache.set(
            ROTATED_KEY,
            Promise.resolve()
              .then(rotateKeyFn)
              .then((key) => (typeof key === "string" && key ? key : null))
              .catch(() => null)
          )
        }
        const key = await cache.get(ROTATED_KEY)
        if (key) return key
        cache.delete(ROTATED_KEY)
        console.warn("useSecureStorage: rotateKeyFn failed, using local key")
      }

      return getOrCreateLocalKey(storage, storageKey)
    },
    []
  )

  const applyValue = React.useCallback(
    (next: T, nextExpiresAt: number | undefined) => {
      valueRef.current = next
      setValueState(next)
      setExpiresAt(nextExpiresAt)
    },
    []
  )

  const reset = React.useCallback(() => {
    applyValue(resolveInitial(initialValueRef.current), undefined)
  }, [applyValue])

  React.useEffect(() => {
    const storage = getStorage(storageType)
    const source = storageType + ":" + name
    const writeId = writeIdRef.current
    let cancelled = false

    const load = async () => {
      const envelope = storage ? readEnvelope(storage.getItem(name)) : null
      let result:
        | { kind: "value"; value: T; expiresAt?: number }
        | { kind: "empty" }
        | { kind: "failed" }
      if (!storage || !envelope) {
        result = { kind: "empty" }
      } else if (isExpired(envelope.expiresAt)) {
        storage.removeItem(name)
        result = { kind: "empty" }
      } else {
        try {
          const key = await resolveKey(storage, name)
          result = {
            kind: "value",
            value: await decryptValue<T>(envelope.data, key),
            expiresAt: envelope.expiresAt,
          }
        } catch {
          result = { kind: "failed" }
        }
      }

      await Promise.resolve()
      if (cancelled || writeId !== writeIdRef.current) return
      const sameSource = loadedSourceRef.current === source
      loadedSourceRef.current = source
      if (result.kind === "value") {
        applyValue(result.value, result.expiresAt)
      } else if (result.kind === "empty" || !sameSource) {
        reset()
      }
      setIsReady(true)
    }

    void load()
    return () => {
      cancelled = true
    }
  }, [
    name,
    storageType,
    encryptionKey,
    serverKeyEndpoint,
    resolveKey,
    applyValue,
    reset,
  ])

  const setValue = React.useCallback(
    async (next: SetStateAction<T>) => {
      const resolved = next instanceof Function ? next(valueRef.current) : next
      const { ttl } = optionsRef.current
      const nextExpiresAt = ttl ? Date.now() + ttl : undefined
      const writeId = ++writeIdRef.current
      applyValue(resolved, nextExpiresAt)

      const storage = getStorage(storageType)
      if (!storage) return
      try {
        const key = await resolveKey(storage, name)
        const data = await encryptValue(resolved, key)
        if (writeId !== writeIdRef.current) return
        const envelope: EncryptedValue = { data, expiresAt: nextExpiresAt }
        storage.setItem(name, JSON.stringify(envelope))
      } catch (error) {
        console.error(`useSecureStorage: failed to store "${name}"`, error)
      }
    },
    [name, storageType, resolveKey, applyValue]
  )

  const remove = React.useCallback(() => {
    writeIdRef.current++
    const storage = getStorage(storageType)
    if (storage) {
      storage.removeItem(name)
      storage.removeItem(name + LOCAL_KEY_SUFFIX)
    }
    reset()
  }, [name, storageType, reset])

  React.useEffect(() => {
    const storage = getStorage(storageType)
    if (!storage) return

    const handleStorage = (event: StorageEvent) => {
      if (event.storageArea !== storage) return
      if (event.key !== null && event.key !== name) return
      const eventId = ++eventIdRef.current
      const envelope = readEnvelope(event.newValue)

      void (async () => {
        if (!envelope || isExpired(envelope.expiresAt)) {
          await Promise.resolve()
          if (eventId === eventIdRef.current) reset()
          return
        }
        try {
          const key = await resolveKey(storage, name)
          const next = await decryptValue<T>(envelope.data, key)
          if (eventId === eventIdRef.current) {
            applyValue(next, envelope.expiresAt)
          }
        } catch {}
      })()
    }

    window.addEventListener("storage", handleStorage)
    return () => window.removeEventListener("storage", handleStorage)
  }, [name, storageType, resolveKey, applyValue, reset])

  React.useEffect(() => {
    if (expiresAt === undefined) return
    let timeoutId: ReturnType<typeof setTimeout>
    const check = () => {
      const remaining = expiresAt - Date.now()
      if (remaining <= 0) remove()
      else timeoutId = setTimeout(check, Math.min(remaining, MAX_TIMEOUT))
    }
    timeoutId = setTimeout(
      check,
      Math.min(Math.max(expiresAt - Date.now(), 0), MAX_TIMEOUT)
    )
    return () => clearTimeout(timeoutId)
  }, [expiresAt, remove])

  return { value, setValue, remove, isReady }
}
