import * as React from "react"

type ScriptStatus = "loading" | "ready" | "error" | "unknown"

interface Options {
  removeOnUnmount?: boolean
  customAttributes?: Record<string, string>
}

const managed = new WeakMap<
  HTMLScriptElement,
  { users: number; remove: boolean }
>()

function readStatus(src: string): ScriptStatus {
  if (typeof document === "undefined") return "loading"
  const script = Array.from(document.scripts).find(
    (item) => item.getAttribute("src") === src
  )
  const status = script?.getAttribute("data-status")
  if (status === "ready" || status === "error" || status === "loading")
    return status
  return script ? "unknown" : "loading"
}

export function useScript(src: string, options?: Options): ScriptStatus {
  const [status, setStatus] = React.useState<ScriptStatus>(() =>
    readStatus(src)
  )
  const [previousSrc, setPreviousSrc] = React.useState(src)
  if (src !== previousSrc) {
    setPreviousSrc(src)
    setStatus(readStatus(src))
  }

  const optionsRef = React.useRef(options)
  React.useEffect(() => {
    optionsRef.current = options
  }, [options])

  React.useEffect(() => {
    const existing = Array.from(document.scripts).find(
      (item) => item.getAttribute("src") === src
    )
    const script = existing ?? document.createElement("script")
    if (!existing) {
      managed.set(script, {
        users: 0,
        remove: optionsRef.current?.removeOnUnmount ?? false,
      })
      const record = (event: Event) => {
        script.dataset.status = event.type === "load" ? "ready" : "error"
        script.removeEventListener("load", record)
        script.removeEventListener("error", record)
      }
      script.addEventListener("load", record)
      script.addEventListener("error", record)
    }
    const entry = managed.get(script)
    if (entry) entry.users++
    const handleLoad = () => {
      script.dataset.status = "ready"
      setStatus("ready")
    }
    const handleError = () => {
      script.dataset.status = "error"
      setStatus("error")
    }
    script.addEventListener("load", handleLoad)
    script.addEventListener("error", handleError)

    if (!existing) {
      script.src = src
      script.async = true
      script.dataset.status = "loading"
      for (const [key, value] of Object.entries(
        optionsRef.current?.customAttributes ?? {}
      )) {
        script.setAttribute(key, value)
      }
      document.body.appendChild(script)
    }

    return () => {
      script.removeEventListener("load", handleLoad)
      script.removeEventListener("error", handleError)
      if (entry) {
        entry.users--
        if (!existing)
          entry.remove = optionsRef.current?.removeOnUnmount ?? false
        if (entry.users === 0 && entry.remove) script.remove()
      }
    }
  }, [src])

  return status
}
