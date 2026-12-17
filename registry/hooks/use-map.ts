import * as React from "react"

class ReactiveMap<K, V> extends Map<K, V> {
  private reRender: () => void

  constructor(reRender: () => void, entries?: Iterable<[K, V]>) {
    super()
    this.reRender = reRender

    if (entries) {
      for (const [key, value] of entries) {
        super.set(key, value)
      }
    }
  }

  set(key: K, value: V): this {
    if (this.has(key) && Object.is(this.get(key), value)) return this
    super.set(key, value)
    this.reRender()
    return this
  }

  delete(key: K): boolean {
    const result = super.delete(key)
    if (result) this.reRender()
    return result
  }

  clear(): void {
    if (this.size === 0) return
    super.clear()
    this.reRender()
  }
}

export function useMap<K, V>(initialState?: Iterable<[K, V]>): Map<K, V> {
  const [, reRender] = React.useReducer((x) => x + 1, 0)

  const [map] = React.useState(() => new ReactiveMap(reRender, initialState))
  return map
}
