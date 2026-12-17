import { act, renderHook } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { useProgressiveUpload } from "../../registry/hooks/use-progressive-upload"

describe("useProgressiveUpload", () => {
  afterEach(() => {
    localStorage.clear()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
    vi.useRealTimers()
  })

  it("uploads file chunks and completes progress", async () => {
    vi.useFakeTimers()

    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal("fetch", fetchMock)

    const file = new File(["abcdef"], "demo.txt", { type: "text/plain" })

    const { result } = renderHook(() =>
      useProgressiveUpload(file, {
        endpoint: "/upload",
        chunkSize: 2,
        storageKey: "upload-test",
      })
    )

    await act(async () => {
      const promise = result.current.start()
      await vi.advanceTimersByTimeAsync(500)
      await promise
    })

    expect(fetchMock).toHaveBeenCalledTimes(3)
    expect(result.current.progress).toBe(100)
    expect(result.current.error).toBeNull()
    expect(localStorage.getItem("upload-test")).toBeNull()
  })

  it("keeps chunk boundaries stable when adaptive sizing changes mid-upload", async () => {
    vi.useFakeTimers()

    const performanceSamples = [0, 200, 200, 400, 400, 600]
    const lastSample = performanceSamples[performanceSamples.length - 1] ?? 0

    vi.spyOn(performance, "now").mockImplementation(() => {
      return performanceSamples.shift() ?? lastSample
    })

    const uploadedChunks: string[] = []
    const uploadedSizes: number[] = []

    const fetchMock = vi.fn().mockImplementation(async (_input, init) => {
      const chunk = (init?.body as FormData).get("chunk") as Blob
      uploadedChunks.push(await chunk.text())
      uploadedSizes.push(chunk.size)
      return { ok: true }
    })

    vi.stubGlobal("fetch", fetchMock)

    const file = new File(["abcdefghij"], "demo.txt", { type: "text/plain" })

    const { result } = renderHook(() =>
      useProgressiveUpload(file, {
        endpoint: "/upload",
        chunkSize: 4,
        minChunkSize: 2,
        maxChunkSize: 8,
        storageKey: "upload-adaptive-test",
      })
    )

    await act(async () => {
      const promise = result.current.start()
      await vi.advanceTimersByTimeAsync(500)
      await promise
    })

    expect(uploadedChunks).toEqual(["abcd", "efgh", "ij"])
    expect(uploadedSizes).toEqual([4, 4, 2])
    expect(result.current.progress).toBe(100)
  })

  it("resumes from persisted upload state using the saved chunk map", async () => {
    vi.useFakeTimers()

    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal("fetch", fetchMock)

    const file = new File(["abcdefghij"], "demo.txt", { type: "text/plain" })
    const fileId = `${file.name}-${file.size}-${file.lastModified}`

    localStorage.setItem(
      "upload-resume-test",
      JSON.stringify({
        fileId,
        totalChunks: 3,
        uploadedChunks: [0],
        chunkSize: 4,
        lastChunkIndex: 1,
      })
    )

    const { result } = renderHook(() =>
      useProgressiveUpload(file, {
        endpoint: "/upload",
        chunkSize: 4,
        storageKey: "upload-resume-test",
      })
    )

    await act(async () => {
      const promise = result.current.start()
      await vi.advanceTimersByTimeAsync(500)
      await promise
    })

    const uploadedIndices = fetchMock.mock.calls.map(([, init]) =>
      Number((init?.body as FormData).get("chunkIndex"))
    )

    expect(uploadedIndices).toEqual([1, 2])
    expect(result.current.progress).toBe(100)
    expect(localStorage.getItem("upload-resume-test")).toBeNull()
  })

  it("resumes in memory without touching persisted state and reports completion once", async () => {
    const file = new File(["abcd"], "demo.txt")
    const mock = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal("fetch", mock)
    localStorage.setItem("other", "unrelated")
    const onProgress = vi.fn((value: number) => {
      if (value === 50) result.current.pause()
    })
    const { result } = renderHook(() =>
      useProgressiveUpload(file, {
        endpoint: "/upload",
        chunkSize: 2,
        persistState: false,
        storageKey: "other",
        onProgress,
      })
    )
    await act(async () => result.current.start())
    expect(result.current.isPaused).toBe(true)
    expect(result.current.error).toBeNull()
    await act(async () => result.current.start())
    expect(
      mock.mock.calls.map(([, args]) => args.body.get("chunkIndex"))
    ).toEqual(["0", "1"])
    expect(onProgress.mock.calls).toEqual([[50], [100]])
    expect(localStorage.getItem("other")).toBe("unrelated")
  })
  it("aborts the retry delay on pause without reporting an upload error", async () => {
    vi.useFakeTimers()
    const file = new File(["a"], "demo.txt")
    const mock = vi.fn().mockRejectedValue(new Error("offline"))
    vi.stubGlobal("fetch", mock)
    const { result } = renderHook(() =>
      useProgressiveUpload(file, { endpoint: "/upload" })
    )
    await act(async () => {
      const pending = result.current.start()
      await vi.advanceTimersByTimeAsync(10)
      result.current.pause()
      await pending
    })
    expect(mock).toHaveBeenCalledTimes(1)
    expect(result.current.error).toBeNull()
    expect(result.current.isUploading).toBe(false)
  })
})
