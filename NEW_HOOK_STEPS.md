# Steps for adding a new hook

This checklist captures every place a hook touches in the repo so any contributor (human or AI) can wire it up end‑to‑end without guesswork.

CHECK FOR DUPLICATES BEFORE YOU START. (by name, description, etc.), MAKE SURE THE HOOK IS NOT ALREADY IMPLEMENTED.

NO COMMENTS IN THE HOOK FILE.

## 1. Decide the hook metadata up front

- **Slug / file names:** lower-case with dashes (e.g. `use-masked-input`).
- **Route path:** every hook doc renders at `/docs/hooks/<slug>` via `src/app/(routes)/docs/[[...slug]]/page.tsx`.
- **Demo component name:** append `-demo` (e.g. `use-masked-input-demo`) so it can be referenced by `<ComponentPreview name="...">`.

Keep these three strings consistent—they are reused in the following steps.

## 2. Implement the hook

1. Create `registry/hooks/<slug>.ts`. Export the hook (named with camelCase, e.g. `export function useMaskedInput() { ... }`).
2. Prefer co-locating helper types/functions inside the same file unless they are reused elsewhere.

## 3. Add a direct hook test

1. Create `tests/hooks/<slug>.test.tsx`.
2. Test observable behavior only. Do not test internal implementation details.
3. Prefer deterministic assertions:
   - use fake timers for interval, timeout, debounce, throttle, countdown, or stopwatch behavior
   - mock browser APIs narrowly when the hook depends on `matchMedia`, `localStorage`, `navigator`, `IntersectionObserver`, `Worker`, or similar globals
4. Each new hook should ship with its own direct behavior test. Do not rely on smoke coverage for newly added hooks.

## 4. Register the hook with the registry CLI

Update `registry/hooks.ts` by adding a new object inside the `hooks` array:

| Field                              | Required | Description                                                               |
| ---------------------------------- | -------- | ------------------------------------------------------------------------- |
| `name`                             | ✅       | Slug (`"use-masked-input"`).                                              |
| `title`                            | ✅       | Human-friendly label (`"Use Masked Input"`).                              |
| `description`                      | ✅       | Short marketing copy (one sentence).                                      |
| `type`                             | ✅       | Always `"registry:hook"`.                                                 |
| `files`                            | ✅       | Array with `{ path: "registry/hooks/<slug>.ts", type: "registry:hook" }`. |
| `registryDependencies`             | optional | Array of other registry packages if the hook re-exports them.             |
| `dependencies` / `devDependencies` | optional | npm packages the hook needs.                                              |

This entry powers the public registry endpoint and ensures `npx uselab@latest add <slug>` works.

## 5. Build an interactive demo

1. Create `registry/examples/<slug>-demo.tsx`. It must be a client component that imports the hook from `registry/hooks/<slug>` and showcases typical usage.
2. Add a matching entry to `registry/examples.ts`:
   ```ts
   {
     name: "<slug>-demo",
     type: "registry:example",
     files: [{ path: "registry/examples/<slug>-demo.tsx", type: "registry:example" }],
   }
   ```
3. Keep demos minimal but self-explanatory—prefer small local state over external dependencies.

## 6. Document the hook (MDX page)

1. Add `content/docs/hooks/<slug>.mdx` with frontmatter:
   ```md
   ---
   title: Use Masked Input
   description: Declarative input masking supporting complex patterns.
   ---
   ```
2. At minimum, include:
   - `<ComponentPreview name="<slug>-demo" />` to render the demo.
   - Installation instructions (`<CodeTabs>` block).
   - API tables under `## API Reference` with `### Parameters`, optional `### Options`, and `### Return Values`. Inputs use Name, Type, Description, Default Value and Optional. Outputs use Name, Type and Description.
   - Usage snippet that imports the hook from `@/hooks/<slug>` (mirrors how consumers will import it).
3. If the hook exposes extra helpers, document them under their own headings.

The docs renderer automatically maps `content/docs/hooks/<slug>.mdx` to `/docs/hooks/<slug>`.

## 7. Surface the doc in the sidebar

In `src/config/docs.ts`, find the `"Hooks"` section inside `sidebarNav`. Append a new item object:

```ts
{
  title: "useMaskedInput",
  href: "/docs/hooks/use-masked-input",
  items: [],
  label: "New", // optional badge
}
```

Add the slug without the `use-` prefix to exactly one group in `src/config/hook-categories.ts` so the hook appears in the catalog filters.

The `DocsNav` component automatically sorts entries that begin with “use”, so you only need to ensure `href` matches the MDX route.

## 8. (Optional) Highlight the hook elsewhere

- If the hook needs to appear on marketing pages or hero sections, update the relevant component (e.g. `src/app/page.tsx`) manually.
- Remove the `"New"` badge from `docsConfig` once the hook is no longer new.

## 9. Verify everything locally

1. Run `bun run build:registry` to sync downloads before testing. Run `bun run test` and `USEKIT_STRICT_MODE=1 bun run test` to check normal and Strict Mode behavior.
2. `npm run lint` – run ESLint across the repo.
3. `npm run typecheck` – validate source-level TypeScript types.
4. `bun run build:registry` – runs `scripts/build-registry.mts` (via `tsx` per `package.json`) and generates the checksum manifest. Commit `public/k` and `public/registry/v1/checksums.json` with the hook for GitHub fallback. After deployment, the next online CLI command picks up the hook automatically. No changes to uselab or npm release are needed. The website build automatically regenerates `/registry/v1/manifest.json` for the deployed commit.
5. `npm run build` – confirm the docs app still builds cleanly.
6. `npm run dev` – open `http://localhost:3000/docs/hooks/<slug>` and verify:
   - Demo renders via `<ComponentPreview>`.
   - Sidebar link navigates correctly.
   - Code snippets reference the right import paths.

## Quick reference table

| Concern                    | Path to edit                                 | Key fields                                          |
| -------------------------- | -------------------------------------------- | --------------------------------------------------- |
| Hook implementation        | `registry/hooks/<slug>.ts`                   | Exported hook code.                                 |
| Hook behavior test         | `tests/hooks/<slug>.test.tsx`                | Deterministic behavior coverage.                    |
| Registry metadata          | `registry/hooks.ts`                          | `name`, `title`, `description`, `files`, deps.      |
| Demo component             | `registry/examples/<slug>-demo.tsx`          | Default export React component.                     |
| Demo registration          | `registry/examples.ts`                       | `name: "<slug>-demo"`, `files[].path`.              |
| Documentation page         | `content/docs/hooks/<slug>.mdx`              | Frontmatter + MDX body + `<ComponentPreview>`.      |
| Sidebar link               | `src/config/docs.ts`                         | `{ title, href: "/docs/hooks/<slug>", items: [] }`. |
| Route renderer (reference) | `src/app/(routes)/docs/[[...slug]]/page.tsx` | No changes needed; consumes MDX.                    |

Follow these steps sequentially and every new hook will ship with code, tests, docs, demo, and navigation wired up correctly.
