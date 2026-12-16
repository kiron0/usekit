import * as React from "react"

class ReactiveSet<T> extends Set<T> {
  constructor(
    private readonly notify: () => void,
    values?: T[]
  ) {
    super()
    values?.forEach((value) => super.add(value))
  }

  add(value: T): this {
    if (!this.has(value)) {
      super.add(value)
      this.notify()
    }
    return this
  }

  clear(): void {
    if (this.size === 0) return
    super.clear()
    this.notify()
  }

  delete(value: T): boolean {
    const removed = super.delete(value)
    if (removed) this.notify()
    return removed
  }
}

export function useSet<T>(values?: T[]): Set<T> {
  const [, notify] = React.useReducer((x) => x + 1, 0)
  const [set] = React.useState(() => new ReactiveSet(notify, values))
  return set
}
