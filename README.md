# Space Kids

An interactive storybook for children: watch Earth, the Moon and the Sun move, jump between the seasons, line up an
eclipse, zoom out to the solar system, and follow Santa's sleigh to the North Star. Each tab ends with a short picture
quiz.

The app is a React single-page app built with Vite. It has two tabs. The space tab animates Earth, the Moon and the
planets, with buttons that change speed, view and season. The Santa tab follows the sleigh to the North Star in four
short stories. Each tab ends with a short picture quiz.

## Tooling

| Concern         | Tool                                                    |
| --------------- | ------------------------------------------------------- |
| Tool versions   | [mise](https://mise.jdx.dev) (`mise.toml`, `mise.lock`) |
| Package manager | [Bun](https://bun.sh)                                   |
| Language        | TypeScript (strict)                                     |
| UI              | React 19                                                |
| Styling         | Tailwind CSS v4                                         |
| Build           | Vite                                                    |
| Data shapes     | [Zod](https://zod.dev)                                  |
| Lint            | ESLint (typescript-eslint), markdownlint-cli2           |
| Extra linters   | agnix, ctxharness, bonsai-lint, aislop (through mise)   |
| Format          | Prettier                                                |
| Tests           | `bun test`, with a 90% coverage threshold               |
| Git hooks       | [hk](https://hk.jdx.dev) (`hk.pkl`)                     |
| CI              | GitHub Actions (`.github/workflows/ci.yml`)             |
| Deployment      | GitHub Pages (`.github/workflows/deploy.yml`)           |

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
├── model/       Pure TypeScript: orbit and season maths, planet data, quiz data. No DOM, no React.
├── viewmodel/   React hooks that hold state and expose actions (sound, space, santa, quiz).
└── view/        React components, Tailwind styling and the canvas renderers.
```

Dependencies point one way: `view` depends on `viewmodel`, and `viewmodel` depends on `model`.

For the full guide (layers, the animation loop, how to add things, design decisions), read
[`docs/architecture.md`](docs/architecture.md).

## Contributing

Read `CLAUDE.md` for the TypeScript standards the lint rules enforce. In short: arrow functions only, one function per
file, a barrel `index.ts` in every folder, extension-free imports, and tests written before the code.

## Deployment

Pull requests and pushes to `main` run lint, format, test and build (`ci.yml`). Only a push to `main` that changes the
site or its toolchain deploys `dist/` to GitHub Pages (`deploy.yml`); a manual run from another branch deploys nothing.

One-off setup in the repository on GitHub: **Settings, Pages, Source: GitHub Actions**.

The site is served from `/space-kids/`, which is set as `base` in `vite.config.ts`. If the repository is renamed, change
it there.
