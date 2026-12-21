# Space Kids

A React + TypeScript storybook (canvas animation, tabs, quizzes) deployed to GitHub Pages. See `README.md` for setup.

## Commands

Run through mise so tool versions match CI.

| Command           | Purpose                                          |
| ----------------- | ------------------------------------------------ |
| `mise run check`  | Everything CI runs: lint, typecheck, test, build |
| `mise run test`   | Vitest with the coverage gate                    |
| `mise run lint`   | ESLint, including the standards rules below      |
| `mise run format` | Prettier                                         |
| `mise run dev`    | Dev server                                       |

Before reporting work done, run `mise run check` and confirm zero failures.

## Architecture: MVVM

- `src/model/`: pure TypeScript. No React, no DOM, no `Date`. Mutating functions take the state object and return
  `void`; quiz state is immutable. Every function has a collocated test.
- `src/viewmodel/`: React hooks. They own UI state, call the model, play sounds, and return plain objects and actions.
  Side effects (audio) are injected through a `Deps` parameter with a production default.
- `src/view/`: components, Tailwind classes and canvas renderers. Components never import from `model` to change state;
  they call a ViewModel action. Renderers only draw what they are given.

Inside each layer, files are grouped by domain: `space`, `santa`, `quiz`, `sound`, `shared`.

## TypeScript standards

Adapted from <https://github.com/thoroc/all-lights-green/blob/main/.claude/rules/typescript-standards.md>. Where a rule
is enforced by lint, the rule name is given.

| #   | Rule                                                            | Enforced by                           |
| --- | --------------------------------------------------------------- | ------------------------------------- |
| 1   | Arrow functions only, no classes, no default exports            | `func-style`, `no-restricted-syntax`  |
| 2   | One function per module; shared constants go in `constants.ts`  | `local/one-function-per-module`       |
| 3   | Every folder has an `index.ts` barrel re-exporting its siblings | By hand                               |
| 4   | Tests beside the source (`foo.test.ts`); coverage at least 90%  | Vitest thresholds in `vite.config.ts` |
| 5   | Group files by domain subfolder, not flat                       | By hand                               |
| 6   | Inject I/O through parameters with production defaults          | By hand                               |
| 8   | TDD: write the failing test before the implementation           | By hand                               |
| 9   | No file extensions and no `/index` in import paths              | `no-restricted-imports`               |

Not applicable here: Rule 7 (Luxon; no calendar dates or durations, and animation timestamps are not wall-clock time),
Rule 10 (dotenvx; no environment variables), Rule 11 (Zod; no config files or API payloads cross a boundary).

Deviations from the source file, on purpose:

- **Vitest instead of `bun test`.** Coverage thresholds are in `vite.config.ts`, not `bunfig.toml`.
- **Coverage covers `src/model/` only.** The ViewModel hooks and the View are exercised in the browser. Adding component
  tests would widen the gate.
- **Components and hooks count as functions** for Rule 2, so each lives in its own file.

## Tools

Standalone tools (markdownlint-cli2, aislop, ctxharness, agnix, bonsai-lint) are installed through mise, not
`package.json`. `package.json` holds only what the build and the configs import (Vite, React, Tailwind, TypeScript,
ESLint and its plugins, Prettier, Vitest). `mise.lock` records checksums for every tool; agnix and bonsai-lint come from
their GitHub releases because their npm packages run install scripts.

| Task           | Tool              | Checks                                                      |
| -------------- | ----------------- | ----------------------------------------------------------- |
| `lint:md`      | markdownlint-cli2 | Markdown style                                              |
| `lint:agents`  | agnix             | `CLAUDE.md` structure and rules                             |
| `lint:context` | ctxharness        | files named in `CLAUDE.md` exist                            |
| `complexity`   | bonsai-lint       | cognitive complexity, max 15 per function                   |
| `slop`         | aislop            | patterns AI tools leave behind; known false positives below |

aislop reports two warnings that are left as they are: `role="img"` on the canvas (a canvas has no native `<img>`
equivalent) and similar-looking quiz data blocks in `src/model/quiz/constants.ts`.

## Styling

Tailwind CSS v4, utility classes in the JSX. The only global CSS is `src/index.css` (Tailwind import, the font theme and
the body background). Class names must be written in full so Tailwind can see them; do not build them from fragments.

## Git

- Work on a feature branch; never commit to `main`. Use conventional commits.
- Pre-commit runs `hk` (Prettier, ESLint, `tsc`). Do not skip it. After a fresh clone, run `hk install`.
- Pull requests and `main` run all checks. Only a push to `main` deploys to GitHub Pages.

## Gotchas

- `vite.config.ts` sets `base: '/space-kids/'` for GitHub Pages. Assets break if it does not match the repository name.
- The canvas size follows the wrapper element; the animation loop lives in `view/canvas/CanvasStage.tsx` and calls the
  latest `onFrame`. Per-frame state changes happen in the model through `tick`, not in React state.
- `typescript` is pinned to 5.9 because typescript-eslint does not yet support 6.1 or later.
