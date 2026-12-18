import * as React from "react"

const side = 3
const tileCount = side * side

type Board = readonly boolean[]

function toggle(board: Board, index: number): Board {
  const row = Math.floor(index / side)
  const column = index % side

  return board.map((lit, cell) =>
    Math.abs(Math.floor(cell / side) - row) +
      Math.abs((cell % side) - column) <=
    1
      ? !lit
      : lit
  )
}

function makeBoard(presses: readonly number[]): Board {
  return presses.reduce<Board>(
    (board, index) => toggle(board, index),
    Array<boolean>(tileCount).fill(false)
  )
}

const starter = makeBoard([0, 4, 8])
const alternate = makeBoard([2, 4, 6])

function sameBoard(first: Board, second: Board) {
  return first.every((lit, index) => lit === second[index])
}

function scramble(): Board {
  const available = Array.from({ length: tileCount }, (_, index) => index)
  const count = 3 + Math.floor(Math.random() * 3)
  const presses = Array.from(
    { length: count },
    () => available.splice(Math.floor(Math.random() * available.length), 1)[0]
  )
  const board = makeBoard(presses)
  return board.some(Boolean) ? board : starter
}

export function useLightsOut() {
  const [state, setState] = React.useState({
    puzzle: starter,
    board: starter,
    moves: 0,
  })

  function makeMove(index: number) {
    if (!Number.isInteger(index) || index < 0 || index >= tileCount) return

    setState((current) =>
      current.board.some(Boolean)
        ? {
            ...current,
            board: toggle(current.board, index),
            moves: current.moves + 1,
          }
        : current
    )
  }

  function resetGame() {
    setState((current) => ({
      ...current,
      board: current.puzzle,
      moves: 0,
    }))
  }

  function newGame() {
    const candidate = scramble()

    setState((current) => {
      const puzzle = sameBoard(candidate, current.puzzle)
        ? sameBoard(current.puzzle, starter)
          ? alternate
          : starter
        : candidate

      return { puzzle, board: puzzle, moves: 0 }
    })
  }

  return {
    board: state.board,
    moves: state.moves,
    isSolved: !state.board.some(Boolean),
    makeMove,
    resetGame,
    newGame,
  }
}
