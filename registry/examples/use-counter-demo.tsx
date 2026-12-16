import { Button } from "@/components/ui/button"
import { useCounter } from "registry/hooks/use-counter"

export default function UseCounterDemo() {
  const { count, setCount, increment, decrement, reset } = useCounter(0)

  const multiplyBy2 = () => {
    setCount((x: number) => x * 2)
  }

  return (
    <div className="flex flex-col items-center space-y-6">
      <h1 className="text-base font-semibold">Counter</h1>
      <p className="text-2xl font-bold tabular-nums">{count}</p>
      <div className="flex flex-wrap justify-center gap-2">
        <Button onClick={increment}>Increment</Button>
        <Button onClick={decrement}>Decrement</Button>
        <Button onClick={reset}>Reset</Button>
        <Button onClick={multiplyBy2}>Multiply by 2</Button>
      </div>
    </div>
  )
}
