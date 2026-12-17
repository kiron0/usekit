import * as React from "react"

export interface UseNetworkQualityOptions {
  sampleInterval?: number
  testEndpoint?: string
  enabled?: boolean
}

export type NetworkQualityCategory =
  "excellent" | "good" | "fair" | "poor" | "unknown"

export interface UseNetworkQualityReturn {
  rtt: number | null
  downKbps: number | null
  upKbps: number | null
  category: NetworkQualityCategory
  isMeasuring: boolean
  error: Error | null
}

const DEFAULT_SAMPLE_INTERVAL = 5000
const DEFAULT_TEST_ENDPOINT = "https://www.google.com/favicon.ico"
const TEST_PAYLOAD_SIZE = 10 * 1024

async function measureRTT(url: string, signal: AbortSignal) {
  let start = performance.now()
  try {
    await fetch(url, {
      method: "HEAD",
      cache: "no-cache",
      mode: "no-cors",
      signal,
    })
  } catch (error) {
    if (signal.aborted) throw error
    start = performance.now()
    await fetch(url, { cache: "no-cache", signal })
  }
  return performance.now() - start
}

async function measureSpeed(url: string, signal: AbortSignal, upload: boolean) {
  const body = upload ? new ArrayBuffer(TEST_PAYLOAD_SIZE) : undefined
  const start = performance.now()
  const response = await fetch(url, {
    method: upload ? "POST" : "GET",
    body,
    cache: "no-cache",
    signal,
  })
  if (response.ok === false)
    throw new Error(`HTTP error! Status: ${response.status}`)
  const size = upload ? TEST_PAYLOAD_SIZE : (await response.blob()).size
  return (size * 8) / Math.max(performance.now() - start, 0.01)
}

function categorizeQuality(
  rtt: number | null,
  downKbps: number | null,
  upKbps: number | null
): NetworkQualityCategory {
  if (rtt === null && downKbps === null && upKbps === null) {
    return "unknown"
  }

  const hasRtt = rtt !== null
  const hasDown = downKbps !== null
  const hasUp = upKbps !== null

  let score = 0
  let maxScore = 0

  if (hasRtt) {
    maxScore += 1
    if (rtt < 50) score += 1
    else if (rtt < 100) score += 0.75
    else if (rtt < 200) score += 0.5
    else score += 0.25
  }

  if (hasDown) {
    maxScore += 1
    if (downKbps > 5000) score += 1
    else if (downKbps > 2000) score += 0.75
    else if (downKbps > 500) score += 0.5
    else score += 0.25
  }

  if (hasUp) {
    maxScore += 1
    if (upKbps > 2000) score += 1
    else if (upKbps > 1000) score += 0.75
    else if (upKbps > 200) score += 0.5
    else score += 0.25
  }

  if (maxScore === 0) return "unknown"

  const normalizedScore = score / maxScore

  if (normalizedScore >= 0.85) return "excellent"
  if (normalizedScore >= 0.65) return "good"
  if (normalizedScore >= 0.4) return "fair"
  return "poor"
}

export function useNetworkQuality(
  options: UseNetworkQualityOptions = {}
): UseNetworkQualityReturn {
  const {
    sampleInterval = DEFAULT_SAMPLE_INTERVAL,
    testEndpoint = DEFAULT_TEST_ENDPOINT,
    enabled = true,
  } = options

  const [sample, setSample] = React.useState<
    Omit<UseNetworkQualityReturn, "category" | "isMeasuring">
  >({
    rtt: null,
    downKbps: null,
    upKbps: null,
    error: null,
  })
  const [measuring, setMeasuring] = React.useState(enabled)

  React.useEffect(() => {
    if (!enabled) return
    const controller = new AbortController()
    const { signal } = controller
    let busy = false
    const measure = async () => {
      if (busy || signal.aborted) return
      busy = true
      setMeasuring(true)
      let failure: Error | null = null
      const failed = (error: unknown) => {
        failure = error instanceof Error ? error : new Error(String(error))
        return null
      }
      const rtt = await measureRTT(testEndpoint, signal).catch(failed)
      if (signal.aborted) return
      const downKbps = await measureSpeed(testEndpoint, signal, false).catch(
        failed
      )
      if (signal.aborted) return
      const upKbps = await measureSpeed(testEndpoint, signal, true).catch(
        failed
      )
      if (signal.aborted) return
      setSample({ rtt, downKbps, upKbps, error: failure })
      setMeasuring(false)
      busy = false
    }
    void Promise.resolve().then(measure)
    const timer =
      sampleInterval > 0 ? setInterval(measure, sampleInterval) : undefined
    window.addEventListener("online", measure)
    return () => {
      controller.abort()
      clearInterval(timer)
      window.removeEventListener("online", measure)
    }
  }, [enabled, sampleInterval, testEndpoint])

  return {
    ...sample,
    category: categorizeQuality(sample.rtt, sample.downKbps, sample.upKbps),
    isMeasuring: enabled && measuring,
  }
}
