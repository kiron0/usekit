import { act, renderHook } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { useLightsOut } from "../../registry/hooks/use-lights-out"

function litTiles(board: readonly boolean[]) {
  return board.flatMap((lit, index) => (lit ? [index] : []))
}

function changedTiles(before: readonly boolean[], after: readonly boolean[]) {
  return before.flatMap((lit, index) => (lit !== after[index] ? [index] : []))
}

afterEach(() => vi.restoreAllMocks())

describe("useLightsOut", () => {
  it("starts from the same three-by-three puzzle without drawing randomness", () => {
    const random = vi.spyOn(Math, "random").mockReturnValue(0)
    const first = renderHook(useLightsOut)
    const second = renderHook(useLightsOut)

    expect(first.result.current.board).toEqual(second.result.current.board)
    expect(first.result.current.board).toHaveLength(9)
    expect(litTiles(first.result.current.board)).toEqual([0, 4, 8])
    expect(first.result.current.moves).toBe(0)
    expect(first.result.current.isSolved).toBe(false)
    expect(random).not.toHaveBeenCalled()
  })

  it("toggles the pressed tile and only its orthogonal neighbors", () => {
    const { result } = renderHook(useLightsOut)
    const initial = result.current.board

    act(() => result.current.makeMove(2))
    expect(changedTiles(initial, result.current.board)).toEqual([1, 2, 5])
    expect(result.current.moves).toBe(1)

    const afterCorner = result.current.board
    act(() => result.current.makeMove(4))
    expect(changedTiles(afterCorner, result.current.board)).toEqual([
      1, 3, 4, 5, 7,
    ])
    expect(result.current.moves).toBe(2)
  })

  it("ignores out-of-bounds and non-integer moves", () => {
    const { result } = renderHook(useLightsOut)
    const initial = result.current.board

    act(() => {
      for (const index of [-1, 9, 1.5, NaN, Infinity]) {
        result.current.makeMove(index)
      }
    })
    expect(result.current.board).toBe(initial)
    expect(result.current.moves).toBe(0)
  })

  it("detects a solved puzzle, then ignores further moves until reset", () => {
    const { result } = renderHook(useLightsOut)
    const initial = result.current.board

    act(() => {
      result.current.makeMove(0)
      result.current.makeMove(4)
      result.current.makeMove(8)
    })
    expect(result.current.isSolved).toBe(true)
    expect(litTiles(result.current.board)).toEqual([])
    expect(result.current.moves).toBe(3)

    act(() => result.current.makeMove(1))
    expect(result.current.isSolved).toBe(true)
    expect(result.current.moves).toBe(3)

    act(() => result.current.resetGame())
    expect(result.current.board).toEqual(initial)
    expect(result.current.moves).toBe(0)
    expect(result.current.isSolved).toBe(false)
  })

  it("creates a solvable puzzle and resets to that puzzle instead of the starter", () => {
    const { result } = renderHook(useLightsOut)
    const initial = result.current.board
    vi.spyOn(Math, "random").mockReturnValue(0)

    act(() => result.current.newGame())
    const puzzle = result.current.board
    expect(puzzle).not.toEqual(initial)
    expect(result.current.moves).toBe(0)
    expect(result.current.isSolved).toBe(false)

    act(() => result.current.makeMove(0))
    act(() => result.current.resetGame())
    expect(result.current.board).toEqual(puzzle)
    expect(result.current.moves).toBe(0)

    act(() => {
      result.current.makeMove(0)
      result.current.makeMove(1)
      result.current.makeMove(2)
    })
    expect(result.current.isSolved).toBe(true)
    expect(result.current.moves).toBe(3)

    act(() => result.current.newGame())
    expect(result.current.board).not.toEqual(puzzle)
    expect(result.current.moves).toBe(0)
    expect(result.current.isSolved).toBe(false)
  })
})
