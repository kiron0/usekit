import * as React from "react"

const STORE_NAME = "values"

export interface UseIndexedDBStateOptions {
  databaseName?: string
}

type Update<T> = T | ((previous: T) => T)

interface StorageScope {
  databaseName: string
  key: string
}

interface Snapshot<T> {
  scope: StorageScope
  value: T
  isLoading: boolean
  isSaving: boolean
  error: Error | null
}

interface StorageSession<T> {
  scope: StorageScope
  pending: number
  database: IDBDatabase | null
  ready: Promise<{ database: IDBDatabase; fallback: T }>
}

function toError(error: unknown) {
  if (error instanceof Error) return error
  if (typeof DOMException !== "undefined" && error instanceof DOMException) {
    const failure = new Error(error.message)
    failure.name = error.name
    return failure
  }
  return new Error(String(error))
}

function openDatabase(name: string): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB is unavailable"))
      return
    }

    let blocked = false
    const request = indexedDB.open(name, 1)
    request.onupgradeneeded = () => {
      const database = request.result
      if (blocked) request.transaction?.abort()
      else if (!database.objectStoreNames.contains(STORE_NAME)) {
        database.createObjectStore(STORE_NAME)
      }
    }
    request.onblocked = () => {
      blocked = true
      reject(new Error("IndexedDB is blocked by another connection"))
    }
    request.onerror = () => {
      reject(request.error ?? new Error("Could not open IndexedDB"))
    }
    request.onsuccess = () => {
      if (blocked) request.result.close()
      else resolve(request.result)
    }
  })
}

function transact<T>(
  database: IDBDatabase,
  key: string,
  fallback: T,
  update?: { value: Update<T> }
): Promise<T> {
  return new Promise((resolve, reject) => {
    const tx = database.transaction(
      STORE_NAME,
      update ? "readwrite" : "readonly"
    )
    let value: T
    let failure: unknown
    tx.oncomplete = () => resolve(value)
    tx.onabort = () => {
      reject(failure ?? tx.error ?? new Error("IndexedDB transaction aborted"))
    }

    function abort(error: unknown) {
      failure = error
      try {
        tx.abort()
      } catch {
        reject(error)
      }
    }

    try {
      const store = tx.objectStore(STORE_NAME)
      const request = store.get(key)
      request.onsuccess = () => {
        try {
          const record = request.result as { value: T } | undefined
          value = record === undefined ? fallback : record.value
          if (update) {
            const next = update.value
            value =
              typeof next === "function"
                ? (next as (prev: T) => T)(value)
                : next
            store.put({ value }, key)
          }
        } catch (error) {
          abort(error)
        }
      }
    } catch (error) {
      abort(error)
    }
  })
}

export function useIndexedDBState<T>(
  key: string,
  initialValue: T,
  { databaseName = "usekit-indexed-db-state" }: UseIndexedDBStateOptions = {}
) {
  const scope = React.useMemo(
    () => ({ databaseName, key }),
    [databaseName, key]
  )
  const sessionRef = React.useRef<StorageSession<T> | null>(null)
  const fallbackRef = React.useRef(initialValue)
  const [snapshot, setSnapshot] = React.useState<Snapshot<T> | null>(null)

  React.useEffect(() => {
    fallbackRef.current = initialValue
  }, [initialValue])

  React.useEffect(() => {
    const fallback = fallbackRef.current
    const session: StorageSession<T> = {
      scope,
      database: null,
      pending: 0,
      ready: openDatabase(scope.databaseName).then(async (database) => {
        if (sessionRef.current !== session) {
          database.close()
          throw new Error("IndexedDB state scope changed")
        }
        session.database = database
        database.onversionchange = () => database.close()

        const value = await transact(database, scope.key, fallback)
        if (sessionRef.current === session) {
          setSnapshot({
            scope,
            value,
            isLoading: false,
            isSaving: session.pending > 0,
            error: null,
          })
        }
        return { database, fallback }
      }),
    }
    sessionRef.current = session
    void session.ready.catch((error: unknown) => {
      if (sessionRef.current === session) {
        setSnapshot({
          scope,
          value: fallback,
          isLoading: false,
          isSaving: session.pending > 0,
          error: toError(error),
        })
      }
    })

    return () => {
      sessionRef.current = null
      session.database?.close()
    }
  }, [scope])

  const setValue = React.useCallback(
    async (update: Update<T>): Promise<void> => {
      const session = sessionRef.current
      if (!session || session.scope !== scope) {
        throw new Error("IndexedDB state is not ready for this key")
      }

      session.pending++
      const fallbackValue = fallbackRef.current
      setSnapshot((current) =>
        current?.scope === scope
          ? { ...current, isSaving: true, error: null }
          : {
              scope,
              value: fallbackValue,
              isLoading: true,
              isSaving: true,
              error: null,
            }
      )
      try {
        const { database, fallback } = await session.ready
        if (sessionRef.current !== session) {
          throw new Error("IndexedDB state scope changed")
        }
        const value = await transact(database, scope.key, fallback, {
          value: update,
        })
        if (sessionRef.current === session) {
          setSnapshot({
            scope,
            value,
            isLoading: false,
            isSaving: session.pending > 1,
            error: null,
          })
        }
      } catch (error) {
        const failure = toError(error)
        if (sessionRef.current === session) {
          setSnapshot((current) =>
            current?.scope === scope ? { ...current, error: failure } : current
          )
        }
        throw failure
      } finally {
        session.pending--
        if (sessionRef.current === session) {
          const isSaving = session.pending > 0
          setSnapshot((current) =>
            current?.scope === scope && current.isSaving !== isSaving
              ? { ...current, isSaving }
              : current
          )
        }
      }
    },
    [scope]
  )

  const current = snapshot?.scope === scope ? snapshot : null
  return {
    value: current ? current.value : initialValue,
    isLoading: current?.isLoading ?? true,
    isSaving: current?.isSaving ?? false,
    error: current?.error ?? null,
    setValue,
  }
}
