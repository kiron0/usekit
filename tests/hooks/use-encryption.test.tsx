import { renderHook } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { useEncryption } from "../../registry/hooks/use-encryption"

describe("useEncryption", () => {
  it("encrypts and decrypts values with the same secret", async () => {
    const { result } = renderHook(() => useEncryption())

    const encrypted = await result.current.encrypt({ token: "abc" }, "secret")

    expect(typeof encrypted).toBe("string")
    expect(encrypted).toMatch(/^v1\./)
    expect(encrypted).not.toContain("abc")
    await expect(
      result.current.decrypt<{ token: string }>(encrypted as string, "secret")
    ).resolves.toEqual({ token: "abc" })
  })

  it("uses a fresh salt and iv for every encryption", async () => {
    const { result } = renderHook(() => useEncryption())

    const first = await result.current.encrypt("same", "secret")
    const second = await result.current.encrypt("same", "secret")

    expect(first).not.toBe(second)
  })

  it("returns false for a wrong secret or tampered cipher text", async () => {
    const { result } = renderHook(() => useEncryption())
    const encrypted = (await result.current.encrypt(
      "value",
      "secret"
    )) as string
    const tampered =
      encrypted.slice(0, -2) + (encrypted.at(-2) === "A" ? "B" : "A") + "="

    await expect(result.current.decrypt(encrypted, "wrong")).resolves.toBe(
      false
    )
    await expect(result.current.decrypt(tampered, "secret")).resolves.toBe(
      false
    )
    await expect(result.current.decrypt("not-valid", "secret")).resolves.toBe(
      false
    )
  })

  it("returns false when the secret is empty", async () => {
    const { result } = renderHook(() => useEncryption())

    await expect(result.current.encrypt("value", "")).resolves.toBe(false)
  })
})
