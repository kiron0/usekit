# <img src="./public/icon.svg" alt="" width="32" height="32" /> useKit

useKit is a collection of React hooks in TypeScript and JavaScript. Copy a hook into your project and edit it alongside the components that use it.

[Browse the hooks](https://usekit.kiron.dev/docs/hooks) · [CLI guide](https://usekit.kiron.dev/docs/cli)

## Debounce a search input

The search field updates on every keystroke. Type `count` and pause for 300 ms, and the results narrow to `useCountdown` and `useCounter`.

Run this command from your React project root to add the hook to `src/hooks`.

```sh
npx uselab@latest add use-debounced-value --path src/hooks
```

You can also [copy the source](./registry/hooks/use-debounced-value.ts) to `src/hooks/use-debounced-value.ts` by hand.

Save the component below as `src/HookSearch.tsx`. Bind the input to `text` so it stays responsive. Use the delayed `query` to filter the list.

```tsx
"use client"

import { useMemo, useState } from "react"

import { useDebouncedValue } from "./hooks/use-debounced-value"

const hooks = ["useCountdown", "useCounter", "useObjectURL", "usePolling"]

export function HookSearch() {
  const [text, setText] = useState("")
  const query = useDebouncedValue(text, 300).trim().toLowerCase()
  const matches = useMemo(
    () => hooks.filter((name) => name.toLowerCase().includes(query)),
    [query]
  )

  return (
    <>
      <label>
        Search hooks
        <input
          type="search"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
      </label>
      <p role="status">{matches.join(", ") || "No matching hooks"}</p>
    </>
  )
}
```

[Try the live demo](https://usekit.kiron.dev/docs/hooks/use-debounced-value). To cancel a scheduled search or run it immediately, use [useDebounceCallback](https://usekit.kiron.dev/docs/hooks/use-debounce-callback).

## Find a hook

| What you’re building                          | Hook                                                                         |
| --------------------------------------------- | ---------------------------------------------------------------------------- |
| An editor with undo and redo                  | [useHistoryState](https://usekit.kiron.dev/docs/hooks/use-history-state)     |
| A form that restores unfinished drafts        | [useFormAutosave](https://usekit.kiron.dev/docs/hooks/use-form-autosave)     |
| An image preview before upload                | [useObjectURL](https://usekit.kiron.dev/docs/hooks/use-object-url)           |
| A status page that checks on a background job | [usePolling](https://usekit.kiron.dev/docs/hooks/use-polling)                |
| A feed that loads more items as you scroll    | [useInfiniteScroll](https://usekit.kiron.dev/docs/hooks/use-infinite-scroll) |

Some hooks use other hooks or npm packages. Preview the source and dependencies before adding one.

```sh
npx uselab@latest view use-debounce-callback
```

## Documentation

[Installation](https://usekit.kiron.dev/docs/installation) · [Hook source](./registry/hooks) · [Examples](./registry/examples) · [Changelog](https://usekit.kiron.dev/docs/changelog)

## Contributing

[Open an issue](https://github.com/kiron0/usekit/issues/new) to report a bug or suggest a hook. For bugs, include a small reproduction and what you expected to happen.

See the [contributing guide](./CONTRIBUTING.md) for local setup and tests. The [new hook checklist](./NEW_HOOK_STEPS.md) covers the registry, demo, and docs.

## License

[MIT](./LICENSE) © [Toufiq Hasan Kiron](https://kiron.dev)
