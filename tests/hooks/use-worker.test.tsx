import { act, renderHook } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { useWorker } from "../../registry/hooks/use-worker"

class MockWorker {
  onmessage: ((event: { data: unknown }) => void) | null = null
  onerror: ((event: { message: string }) => void) | null = null
  postMessage = vi.fn()
  terminate = vi.fn()

  constructor(public script: string) {}
}

describe("useWorker", () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it("runs worker jobs and surfaces responses and errors", () => {
    class TestWorker extends MockWorker {
      static instance: MockWorker | null = null

      constructor(script: string) {
        super(script)
        TestWorker.instance = this
      }
    }

    vi.stubGlobal("Worker", TestWorker)

    const { result } = renderHook(() => useWorker<number>("worker.js"))

    act(() => {
      result.current.run({ value: 2 })
    })

    expect(result.current.isRunning).toBe(true)
    expect(TestWorker.instance?.postMessage).toHaveBeenCalledWith({ value: 2 })

    act(() => {
      TestWorker.instance?.onmessage?.({ data: 4 })
    })

    expect(result.current.result).toBe(4)
    expect(result.current.isRunning).toBe(false)

    act(() => {
      result.current.run({ value: 3 })
      TestWorker.instance?.onerror?.({ message: "boom" })
    })

    expect(result.current.error?.message).toBe("boom")
    expect(result.current.isRunning).toBe(false)
  })

  it("resets pending status on script changes and handles postMessage errors", () => {
    class WorkerWithError extends MockWorker {
      static latest: MockWorker
      constructor(script: string) {
        super(script)
        WorkerWithError.latest = this
      }
    }
    vi.stubGlobal("Worker", WorkerWithError)
    const { result, rerender } = renderHook(
      (script: string) => useWorker(script),
      { initialProps: "a.js" }
    )
    act(() => result.current.run(1))
    rerender("b.js")
    expect(result.current.isRunning).toBe(false)
    WorkerWithError.latest.postMessage.mockImplementationOnce(() => {
      throw new Error("Cannot clone")
    })
    act(() => result.current.run(2))
    expect(result.current.isRunning).toBe(false)
    expect(result.current.error?.message).toBe("Cannot clone")
    act(() => result.current.run(3))
    expect(result.current.error).toBeNull()
  })
})
