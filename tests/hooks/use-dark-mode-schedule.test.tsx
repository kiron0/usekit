import { act, renderHook } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { useDarkModeSchedule } from "../../registry/hooks/use-dark-mode-schedule"

describe("useDarkModeSchedule", () => {
  const originalMatchMedia = window.matchMedia

  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 2, 21, 19, 30))
    window.matchMedia = vi.fn().mockReturnValue({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }) as typeof window.matchMedia
    document.documentElement.className = ""
    document.documentElement.style.transition = ""
  })

  afterEach(() => {
    vi.useRealTimers()
    window.matchMedia = originalMatchMedia
    document.documentElement.className = ""
    document.documentElement.style.transition = ""
  })

  it("applies scheduled dark mode and supports manual override plus reset", () => {
    const setTheme = vi.fn()
    const { result } = renderHook(() =>
      useDarkModeSchedule({
        darkStartTime: "18:00",
        darkEndTime: "06:00",
        setTheme,
      })
    )

    expect(result.current.isScheduleActive).toBe(true)
    expect(result.current.currentTheme).toBe("dark")
    expect(result.current.isDarkMode).toBe(true)

    act(() => {
      result.current.setTheme("light")
    })

    expect(result.current.currentTheme).toBe("light")
    expect(setTheme).toHaveBeenCalledWith("light")

    act(() => {
      result.current.reset()
    })

    expect(result.current.currentTheme).toBe("dark")
  })
})
