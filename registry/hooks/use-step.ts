import * as React from "react"

interface Actions {
  goToNextStep: () => void
  goToPrevStep: () => void
  reset: () => void
  canGoToNextStep: boolean
  canGoToPrevStep: boolean
  setStep: React.Dispatch<React.SetStateAction<number>>
}

type SetStepCallbackType = (step: number | ((step: number) => number)) => void

export function useStep(maxStep: number): [number, Actions] {
  const [currentStep, setCurrentStep] = React.useState(1)

  const limit = Number.isFinite(maxStep) ? Math.max(1, Math.floor(maxStep)) : 1
  if (currentStep > limit) setCurrentStep(limit)
  const canGoToNextStep = currentStep < limit
  const canGoToPrevStep = currentStep > 1

  const setStep = React.useCallback<SetStepCallbackType>(
    (step) => {
      setCurrentStep((prev) => {
        const next = typeof step === "function" ? step(prev) : step
        if (!Number.isInteger(next) || next < 1 || next > limit)
          throw new Error("Step not valid")
        return next
      })
    },
    [limit]
  )

  const goToNextStep = React.useCallback(() => {
    setCurrentStep((step) => Math.min(limit, step + 1))
  }, [limit])

  const goToPrevStep = React.useCallback(() => {
    setCurrentStep((step) => Math.max(1, step - 1))
  }, [])

  const reset = React.useCallback(() => {
    setCurrentStep(1)
  }, [])

  return [
    currentStep,
    {
      goToNextStep,
      goToPrevStep,
      canGoToNextStep,
      canGoToPrevStep,
      setStep,
      reset,
    },
  ]
}
