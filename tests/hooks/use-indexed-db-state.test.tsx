import { act, renderHook, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { useIndexedDBState } from "../../registry/hooks/use-indexed-db-state"

type RecordValue = { value: unknown }

function installIndexedDB(initial: Record<string, RecordValue> = {}) {
  const records = new Map(Object.entries(initial))
  const put = vi.fn()
  const close = vi.fn()
  const writes: (() => void)[] = []
  const pausedReads = new Set<string>()
  const reads: (() => void)[] = []
  let holdWrites = false
  let abortWrite = false

  const database = {
    objectStoreNames: { contains: () => true },
    close,
    onversionchange: null,
    transaction: (_name: string, mode: IDBTransactionMode) => {
      let next: { key: string; record: RecordValue } | undefined
      let aborted = false
      const transaction = {
        oncomplete: undefined as (() => void) | undefined,
        onabort: undefined as (() => void) | undefined,
        error: null as DOMException | null,
        abort() {
          aborted = true
          queueMicrotask(() => transaction.onabort?.())
        },
        objectStore: () => ({
          get(key: string) {
            const request = {
              result: undefined as RecordValue | undefined,
              onsuccess: undefined as (() => void) | undefined,
            }
            const read = () => {
              if (aborted) return
              request.result = records.get(key)
              request.onsuccess?.()
              const finish = () => {
                if (aborted) return
                if (mode === "readwrite" && abortWrite) {
                  abortWrite = false
                  transaction.error = new DOMException(
                    "Write failed",
                    "AbortError"
                  )
                  transaction.abort()
                  return
                }
                if (next) records.set(next.key, next.record)
                transaction.oncomplete?.()
              }
              if (mode === "readwrite" && holdWrites) writes.push(finish)
              else queueMicrotask(finish)
            }
            if (pausedReads.has(key)) reads.push(read)
            else queueMicrotask(read)
            return request
          },
          put(record: RecordValue, key: string) {
            put(record, key)
            next = { key, record }
          },
        }),
      }
      return transaction
    },
  }
  vi.stubGlobal("indexedDB", {
    open: () => {
      const request = {
        result: database,
        onsuccess: undefined as (() => void) | undefined,
      }
      queueMicrotask(() => request.onsuccess?.())
      return request
    },
  })

  return {
    records,
    put,
    close,
    reads,
    pausedReads,
    writes,
    holdWrites: () => {
      holdWrites = true
    },
    failWrite: () => {
      abortWrite = true
    },
  }
}

describe("useIndexedDBState", () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it("loads structured saved data without writing the fallback on mount", async () => {
    const saved = { text: "draft", createdAt: new Date(0) }
    const fixture = installIndexedDB({ draft: { value: saved } })
    const { result, unmount } = renderHook(() =>
      useIndexedDBState("draft", { text: "fallback", createdAt: new Date(1) })
    )

    expect(result.current.isLoading).toBe(true)
    await waitFor(() => expect(result.current.isLoading).toBe(false))
    expect(result.current.value).toEqual(saved)
    expect(fixture.put).not.toHaveBeenCalled()
    unmount()
    expect(fixture.close).toHaveBeenCalled()
  })

  it("publishes a functional write only after the transaction commits", async () => {
    const fixture = installIndexedDB({ count: { value: 3 } })
    fixture.holdWrites()
    const { result } = renderHook(() => useIndexedDBState("count", 0))
    await waitFor(() => expect(result.current.value).toBe(3))
    fixture.records.set("count", { value: 7 })

    let pending: Promise<void> | undefined
    act(() => {
      pending = result.current.setValue((previous) => previous + 1)
    })
    await waitFor(() => expect(fixture.writes).toHaveLength(1))

    expect(result.current.value).toBe(3)
    expect(result.current.isSaving).toBe(true)
    await act(async () => {
      fixture.writes.shift()?.()
      await pending
    })
    expect(fixture.records.get("count")).toEqual({ value: 8 })
    expect(result.current.value).toBe(8)
    expect(result.current.isSaving).toBe(false)
  })

  it("keeps the last saved value when the transaction aborts", async () => {
    const fixture = installIndexedDB({ count: { value: 3 } })
    const { result } = renderHook(() => useIndexedDBState("count", 0))
    await waitFor(() => expect(result.current.value).toBe(3))
    fixture.failWrite()

    await act(async () => {
      await expect(result.current.setValue(9)).rejects.toThrow("Write failed")
    })

    expect(result.current.value).toBe(3)
    expect(result.current.error?.message).toBe("Write failed")
    expect(result.current.isSaving).toBe(false)
    expect(fixture.records.get("count")).toEqual({ value: 3 })
  })

  it("ignores reads from the previous key and invalidates its setter", async () => {
    const fixture = installIndexedDB({
      old: { value: 1 },
      current: { value: 2 },
    })
    fixture.pausedReads.add("old")
    const { result, rerender } = renderHook(
      ({ key }) => useIndexedDBState(key, 0),
      { initialProps: { key: "old" } }
    )
    await waitFor(() => expect(fixture.reads.length).toBeGreaterThan(0))
    const staleSetter = result.current.setValue
    rerender({ key: "current" })
    await waitFor(() => expect(result.current.value).toBe(2))
    await expect(staleSetter(99)).rejects.toThrow("not ready")
    await act(async () => {
      fixture.reads.splice(0).forEach((read) => read())
    })
    expect(result.current.value).toBe(2)
    expect(fixture.put).not.toHaveBeenCalled()
  })

  it("reports unavailable IndexedDB and does not fall back to localStorage", async () => {
    vi.stubGlobal("indexedDB", undefined)
    const localWrite = vi.spyOn(Storage.prototype, "setItem")
    try {
      const { result } = renderHook(() =>
        useIndexedDBState("draft", "fallback")
      )
      await waitFor(() => expect(result.current.isLoading).toBe(false))
      expect(result.current.value).toBe("fallback")
      expect(result.current.error?.message).toBe("IndexedDB is unavailable")
      await act(async () => {
        await expect(result.current.setValue("edit")).rejects.toThrow(
          "unavailable"
        )
      })
      expect(localWrite).not.toHaveBeenCalled()
    } finally {
      localWrite.mockRestore()
    }
  })

  it("does not overwrite a saved undefined value with the fallback", async () => {
    const fixture = installIndexedDB({ draft: { value: undefined } })
    const { result } = renderHook(() =>
      useIndexedDBState<string | undefined>("draft", "fallback")
    )
    await waitFor(() => expect(result.current.isLoading).toBe(false))
    expect(result.current.value).toBeUndefined()
    expect(fixture.put).not.toHaveBeenCalled()
  })
})
