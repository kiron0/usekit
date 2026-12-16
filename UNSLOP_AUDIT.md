# useKit design audit

16 December 2026 · Next.js 16.5.2 production build

**Overall finding — heavy on the homepage, moderate in the directory, light in hook details.** Developers can search for a hook, read the source and choose an install method. The homepage makes them read several claims about that workflow before showing the command. The directory spends more space on repeating labels than on explaining what each hook does.

I reviewed the homepage, hook directory and useBoolean screenshots in Chrome in dark mode at about 855 CSS pixels wide. I filtered for useBoolean, opened its Manual tab and switched the useCopyToClipboard preview to Code. I also inspected the components below. Mobile, light mode and the remaining demos still need visual review.

## Findings in priority order

Paths in the table are relative to `src/`. Each recommendation preserves the current sections, navigation and features.

| Priority | Where                                                                            | Finding and recommendation                                                                                                                                                                |
| -------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| High     | `components/hooks-list.tsx` · HookCard                                           | A 60-character slice leaves useBoolean ending in “providing m...” and adds dots to complete sentences. Render the full description and let the existing line clamp handle overflow.       |
| High     | `components/hooks-list.tsx` · HooksList                                          | The filter placeholder clips at the inspected width and disappears while typing. Label the field “Filter hooks”, give Clear enough space and announce the result count.                   |
| High     | `components/scramble-text.tsx`, `components/docs-details.tsx`                    | The server sends an empty heading and hovering scrambles the hook name. Render the name in the HTML and keep it readable throughout selection and copying.                                |
| High     | `app/(routes)/page.tsx` · hero                                                   | “Production-ready” and “less package churn” take up the first screen. Lead with “Copy a React hook into your project” and show one real install command beside the main action.           |
| High     | `app/(routes)/page.tsx` · registry install                                       | The homepage command lacks the copy control already available in the docs. Reuse that control with a keyboard focus indicator and success feedback.                                       |
| Medium   | `app/(routes)/page.tsx` · stats, `config/docs.ts`                                | “155+” counts the general hooks. The directory also counts five game hooks. Use the same catalog total on both pages and render uselab as code without visible backticks.                 |
| Medium   | `components/changing-scramble-text.tsx`                                          | The “Live registry” pill contains another pill and changes names every three seconds. It adds a second H1. Use an ordinary link to a featured hook and respect reduced motion.            |
| Medium   | `components/hooks-list.tsx` · results                                            | “2 hook”, an arrow, a divider and “READ DOCS” recur on every card. The number changes when filtering. Lead each entry with the hook name and give its description the space.              |
| Medium   | `app/(routes)/page.tsx` · hero actions                                           | Three actions compete and GitHub already has a header link. Make “Browse hooks” primary, keep the CLI guide nearby and retain GitHub in the header.                                       |
| Medium   | `app/(routes)/page.tsx` · stats and features                                     | Three stats leave TS alone on a second row. Equal cards and nested boxes repeat below. Use a wrapping line of facts and reserve a distinct panel for the example.                         |
| Medium   | `components/doc-grid-pattern.tsx`, `app/(routes)/page.tsx`                       | A slanted grid sits behind both prose and code. The install panel adds two blurred colors. Use a plain reading surface and keep color for syntax, focus and changing values.              |
| Low      | `app/(routes)/page.tsx` · section headings                                       | Repeated widely spaced uppercase labels and decorative sparkle and block icons make the sections harder to distinguish. Keep short sentence-case headings and icons that explain actions. |
| Low      | `components/docs-nav.tsx`, `components/hooks-list.tsx`                           | Repeated New badges compete with the active hook. Limit badges to time-bound releases and mark the current page independently of hover.                                                   |
| Low      | `components/ui/button.tsx`, `components/hooks-list.tsx`, `app/(routes)/page.tsx` | Buttons transition every property and linked cards lift on hover. Limit transitions to color and border changes and match hover with a visible keyboard focus state.                      |

## Proposed direction

- **Product** — React developers browse, try and copy individual TypeScript hooks.
- **Character** — Precise, practical, curious.
- **World** — A source editor beside a terminal. Keep Geist, the graphite palette, the compact sidebar and the ⌘ K search shortcut.
- **Moments** — Let syntax highlighting and a working example show what changes when a hook runs.
- **Signature** — Pair the hook name with a consistently placed copy control wherever its install command appears.

Keep the CLI and Manual tabs, package manager choices, numbered code and Preview and Code tabs. For a first revision, use a 4 px spacing scale, 32–36 px navigation rows, 16 px action icons and 8–10 px control radii. Check the filter, long hook names and keyboard focus at 375, 855 and 1440 px in both themes.

This report proposes design changes only. The upgrade separately corrected installation step numbering and dependency instructions.

Method adapted from [Unslop by Damir Sokolovsky (@heydamir)](https://heydamir.design/unslop), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
