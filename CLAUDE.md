# Space Kids

An interactive storybook for children (canvas animation, tabs, quizzes), deployed to GitHub Pages. See `README.md` for
setup.

## Commands

Run through mise so tool versions match CI.

| Command              | Purpose                                     |
| -------------------- | ------------------------------------------- |
| `mise run check`     | Everything CI runs                          |
| `mise run test`      | `bun test` with the coverage gate           |
| `mise run lint`      | ESLint, including the standards rules below |
| `mise run lint:md`   | markdownlint                                |
| `mise run format`    | Prettier                                    |
| `mise run typecheck` | `tsc --noEmit`                              |

Before reporting work done, run `mise run check` and confirm zero failures.

## Architecture: MVVM

- `src/model/`: pure TypeScript. No React, no DOM, no `Date`. Mutating functions take the state object and return
  `void`; quiz state is immutable. Every function has a collocated test.
- `src/viewmodel/`: React hooks. They own UI state, call the model, play sounds, and return plain objects and actions.
  Side effects (audio) are injected through a `Deps` parameter with a production default.
- `src/view/`: components, Tailwind classes and canvas renderers. Components never import from `model` to change state;
  they call a ViewModel action. Renderers only draw what they are given.

Inside each layer, files are grouped by domain: `space`, `santa`, `quiz`, `sound`, `shared`.

See `docs/architecture.md` for the full picture: the animation loop, how to add things, testing and design decisions.

## TypeScript standards

Adapted from <https://github.com/thoroc/all-lights-green/blob/main/.claude/rules/typescript-standards.md>. Where a rule
is enforced by lint, the rule name is given.

| #   | Rule                                                            | Enforced by                                                |
| --- | --------------------------------------------------------------- | ---------------------------------------------------------- |
| 1   | Arrow functions only, no classes, no default exports            | `func-style`, `no-restricted-syntax`                       |
| 2   | One function per module; shared constants go in `constants.ts`  | `local/one-function-per-module`                            |
| 3   | Every folder has an `index.ts` barrel re-exporting its siblings | By hand                                                    |
| 4   | Tests beside the source (`foo.test.ts`); coverage at least 90%  | `bun test` with `coverageThreshold = 0.9` in `bunfig.toml` |
| 5   | Group files by domain subfolder, not flat                       | By hand                                                    |
| 6   | Inject I/O through parameters with production defaults          | By hand (the `random` parameters)                          |
| 8   | TDD: write the failing test before the implementation           | By hand                                                    |
| 9   | No file extensions and no `/index` in import paths              | `no-restricted-imports`                                    |
| 11  | Zod schemas for shared types; derive the type with `z.infer`    | By hand (`types.ts` in each `model/` folder)               |

Not applicable here: Rule 7 (Luxon; no calendar dates or durations, and animation timestamps are not wall-clock time)
and Rule 10 (dotenvx; no environment variables).

Notes on how the rules are applied:

- **Zod covers data shapes** (stars, planets, simulation state, quiz). Static data is parsed with its schema when the
  module loads. Props and hook return types hold functions and refs, so they stay plain TypeScript types.
- **Bun's coverage threshold must be a single number.** The object form (`{ line = ..., function = ... }`) was tested
  and is silently not enforced by Bun 1.4.5.
- **Bun only reports files a test imports.** A source file no test loads is missing from the coverage table rather than
  shown at 0%, so check that every new file has a test.
- **`typescript` is pinned to 5.9** because typescript-eslint does not yet support 6.1 or later.

## Tools

Standalone tools (markdownlint-cli2, aislop, ctxharness, agnix, bonsai-lint) are installed through mise, not
`package.json`. `package.json` holds only what the build and the configs import (Vite, React, Tailwind, TypeScript,
ESLint and its plugins, Prettier, Zod, happy-dom and Testing Library). `mise.lock` records checksums for every tool. Do
not run Prettier over `.mise/`: it holds lock files whose digests must match `mise.lock`.

agnix and bonsai-lint come from their GitHub releases because their npm packages run install scripts (mise also refuses
bonsai-lint on npm for low downloads).

| Task           | Tool              | Checks                                    |
| -------------- | ----------------- | ----------------------------------------- |
| `lint:md`      | markdownlint-cli2 | Markdown style                            |
| `lint:agents`  | agnix             | `CLAUDE.md` structure and rules           |
| `lint:context` | ctxharness        | files named in `CLAUDE.md` exist          |
| `complexity`   | bonsai-lint       | cognitive complexity, max 15 per function |
| `slop`         | aislop            | patterns AI tools leave behind            |

## Styling

Tailwind CSS v4, utility classes in the JSX. The only global CSS is `src/index.css` (Tailwind import, the font theme,
the body background and `line-height: normal`, which matches the original page). Class names must be written in full so
Tailwind can see them; do not build them from fragments.

## Gotchas

- `vite.config.ts` sets `base: '/space-kids/'` for GitHub Pages. Assets break if it does not match the repository name.
- The canvas size follows the wrapper element; the animation loop lives in `view/canvas/CanvasStage.tsx` and calls the
  latest `onFrame`. Per-frame state changes happen in the model through `tick`, not in React state.
- Speed and view exist twice on purpose: in the simulation (drawn every frame) and in React state (button rings). An
  action must update both.

## Git

- Work on a feature branch; never commit to `main`. Use conventional commits.
- Pre-commit runs `hk` (Prettier, ESLint, markdownlint, `tsc`). Do not skip it. After a fresh clone, run `hk install`.
- Pull requests and `main` run all checks in `ci.yml`. Only a push to `main` deploys to GitHub Pages (`deploy.yml`).
