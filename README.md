<p align="center">
  <a href="https://usekit.kiron.dev">
    <img src="./public/icon.svg" width="80" height="80" alt="useKit home" />
  </a>
</p>

<h1 align="center">useKit</h1>

<p align="center">
  <strong>160+ React hooks you can copy, customize, and ship.</strong><br />
  Choose TypeScript or JavaScript and keep the source in your project.
</p>

<p align="center">
  <a href="https://usekit.kiron.dev/docs/hooks"><strong>Browse hooks →</strong></a>
  &nbsp;·&nbsp;
  <a href="https://usekit.kiron.dev/docs/installation">Installation</a>
  &nbsp;·&nbsp;
  <a href="https://usekit.kiron.dev/docs/cli">CLI guide</a>
  &nbsp;·&nbsp;
  <a href="https://usekit.kiron.dev/docs/changelog">Changelog</a>
</p>

## Quick start

Add `useDebouncedValue` to your React project to filter search results after the user pauses typing.

```sh
npx uselab@latest add use-debounced-value --path src/hooks
```

Or [copy the source](./registry/hooks/use-debounced-value.ts) into `src/hooks/use-debounced-value.ts`.

```tsx
const [text, setText] = useState("")
const query = useDebouncedValue(text, 300)
```

[Try the live demo](https://usekit.kiron.dev/docs/hooks/use-debounced-value) or expand the example below.

<details>
<summary><strong>Build a debounced search field</strong></summary>

Save this component as `src/HookSearch.tsx`. Type `count` and pause for 300 ms. The input updates immediately, then the results narrow to `useCountdown` and `useCounter`.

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

To cancel a scheduled search or run it immediately, use [useDebounceCallback](https://usekit.kiron.dev/docs/hooks/use-debounce-callback).

</details>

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

[Explore the hook source](./registry/hooks) · [Browse examples](./registry/examples)

## Contributing

[Open an issue](https://github.com/kiron0/usekit/issues/new) to report a bug or suggest a hook. For bugs, include a small reproduction and what you expected to happen.

See the [contributing guide](./CONTRIBUTING.md) for local setup and tests. The [new hook checklist](./NEW_HOOK_STEPS.md) covers the registry, demo, and docs.

## License

[MIT](./LICENSE) © [Toufiq Hasan Kiron](https://kiron.dev)
