import * as React from "react"

type Keyed<T> = T extends object
  ? T & { _key: string }
  : { value: T; _key: string }

interface Options<T> {
  getKey?: (item: T, index: number) => string
}

export function useKeyedArray<T>(items: T[], options?: Options<T>): Keyed<T>[] {
  const { getKey } = options || {}
  const [getObjectKey] = React.useState(() => {
    const keys = new WeakMap<object, string>()
    let next = 0
    return (item: object) => {
      if (!keys.has(item)) keys.set(item, `object-${next++}`)
      return keys.get(item)!
    }
  })

  return items.map((item, index) => {
    const key = getKey?.(item, index)
    if (typeof item === "object" && item !== null) {
      return { ...item, _key: key ?? getObjectKey(item) } as Keyed<T>
    }
    return { value: item, _key: key ?? `key-${index}` } as Keyed<T>
  })
}
