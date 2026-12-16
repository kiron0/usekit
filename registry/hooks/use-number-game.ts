import * as React from "react"

interface Return {
  targetNumber: number
  guess: number | null
  message: string
  attempts: number
  gameOver: boolean
  hasWon: boolean
  hasLost: boolean
}

interface Options {
  maxAttempts?: number
  revealTarget?: boolean
  min?: number
  max?: number
}

const generateRandomNumber = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min

type History = { guess: number; label: string }

export function useNumberGame(options?: Options) {
  const initializeGame = React.useCallback(
    (): Return => ({
      targetNumber: generateRandomNumber(
        options?.min || 1,
        options?.max || 100
      ),
      guess: null,
      message: `Guess a number between ${options?.min || 1} and ${options?.max || 100}!`,
      attempts: 0,
      gameOver: false,
      hasWon: false,
      hasLost: false,
    }),
    [options?.min, options?.max]
  )

  const [gameState, setGameState] = React.useState(() => ({
    ...initializeGame(),
    history: [] as History[],
    min: options?.min,
    max: options?.max,
  }))

  if (gameState.min !== options?.min || gameState.max !== options?.max) {
    setGameState({
      ...initializeGame(),
      history: [],
      min: options?.min,
      max: options?.max,
    })
  }

  const makeGuess = React.useCallback(
    (guess: number) => {
      setGameState((prev) => {
        if (prev.gameOver) return prev

        const attempts = prev.attempts + 1
        const isCorrect = guess === prev.targetNumber
        const hasExceededAttempts = attempts >= (options?.maxAttempts || 10)
        let message = ""
        let gameOver = false
        let hasWon = false
        let hasLost = false
        let label = ""

        if (isCorrect) {
          message = `🎉 Correct! You guessed it in ${attempts} attempt${attempts > 1 ? "s" : ""}.`
          gameOver = true
          hasWon = true
          label = "🎯 Correct"
        } else if (hasExceededAttempts) {
          message = `❌ Game Over! You've used all ${options?.maxAttempts || 10} attempts. The number was ${prev.targetNumber}.`
          gameOver = true
          hasLost = true
          label = guess < prev.targetNumber ? "🔽 Too Low" : "🔼 Too High"
        } else {
          message =
            guess < prev.targetNumber
              ? "🔽 Too low! Try a higher number."
              : "🔼 Too high! Try a lower number."
          label = guess < prev.targetNumber ? "🔽 Too Low" : "🔼 Too High"
        }

        return {
          ...prev,
          history: [...prev.history, { guess, label }],
          guess,
          attempts,
          message,
          gameOver,
          hasWon,
          hasLost,
        }
      })
    },
    [options?.maxAttempts]
  )

  const resetGame = React.useCallback(() => {
    setGameState((prev) => ({ ...prev, ...initializeGame(), history: [] }))
  }, [initializeGame])

  const { targetNumber: _, min, max, ...gameStateWithoutTarget } = gameState

  return {
    ...gameStateWithoutTarget,
    ...(options?.revealTarget && { targetNumber: gameState.targetNumber }),
    makeGuess,
    resetGame,
    maxAttempts: options?.maxAttempts || 10,
  }
}
