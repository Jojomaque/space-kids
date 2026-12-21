# Space Kids

An interactive storybook for children: watch Earth, the Moon and the Sun move, jump between the seasons, line up an
eclipse, zoom out to the solar system, and follow Santa's sleigh to the North Star. Each tab ends with a short picture
quiz.

The page is a single `index.html` with inline CSS and JavaScript. The logic is being moved into typed, tested modules
under `src/` (see "Project layout").

## Tooling

| Concern         | Tool                                                    |
| --------------- | ------------------------------------------------------- |
| Tool versions   | [mise](https://mise.jdx.dev) (`mise.toml`, `mise.lock`) |
| Package manager | [Bun](https://bun.sh)                                   |
| Language        | TypeScript (strict)                                     |
| Data shapes     | [Zod](https://zod.dev)                                  |
| Lint            | ESLint (typescript-eslint), markdownlint-cli2           |
| Extra linters   | agnix, ctxharness, bonsai-lint, aislop (through mise)   |
| Format          | Prettier                                                |
| Tests           | `bun test`, with a 90% coverage threshold               |
| Git hooks       | [hk](https://hk.jdx.dev) (`hk.pkl`)                     |
| CI              | GitHub Actions (`.github/workflows/ci.yml`)             |

## Getting started

```sh
mise install        # Bun, Node, hk and markdownlint at the pinned versions
mise run install    # bun install --frozen-lockfile
hk install          # run lint, format and type checks before each commit
```

## Tasks

| Command                 | What it does                           |
| ----------------------- | -------------------------------------- |
| `mise run lint`         | ESLint                                 |
| `mise run lint:md`      | markdownlint                           |
| `mise run format`       | Prettier, writing changes              |
| `mise run format:check` | Prettier, check only                   |
| `mise run typecheck`    | `tsc --noEmit`                         |
| `mise run test`         | `bun test` with the coverage threshold |
| `mise run check`        | Everything CI runs                     |

## Project layout

```text
src/
└── model/   Pure TypeScript: orbit and season maths, planet data, quiz data. No DOM, no React.
```

`index.html` is excluded from Prettier for now; it is a single large file that will be replaced.

## Contributing

Read `CLAUDE.md` for the TypeScript standards the lint rules enforce. In short: arrow functions only, one function per
file, a barrel `index.ts` in every folder, extension-free imports, and tests written before the code.
