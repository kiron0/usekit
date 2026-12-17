import { cleanup, configure } from "@testing-library/react"
import { afterEach } from "vitest"

configure({ reactStrictMode: process.env.USEKIT_STRICT_MODE === "1" })

afterEach(() => {
  cleanup()
})
