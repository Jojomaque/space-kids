# Space Kids

An interactive storybook for children: watch Earth, the Moon and the Sun move, jump between the seasons, line up an
eclipse, zoom out to the solar system, and follow Santa's sleigh to the North Star. Each tab ends with a short picture
quiz.

Live site: <https://jojomaque.github.io/space-kids/>

## Stack

| Concern         | Tool                                                                               |
| --------------- | ---------------------------------------------------------------------------------- |
| Tool versions   | [mise](https://mise.jdx.dev) (`mise.toml`)                                         |
| Package manager | [Bun](https://bun.sh)                                                              |
| Language        | TypeScript (strict)                                                                |
| UI              | React 19                                                                           |
| Styling         | Tailwind CSS v4                                                                    |
| Build           | Vite                                                                               |
| Lint, format    | ESLint (typescript-eslint), Prettier                                               |
| Extra linters   | markdownlint-cli2, agnix, ctxharness, bonsai-lint, aislop (installed through mise) |
| Tests           | bun test with happy-dom, 90% coverage gate                                         |
| Git hooks       | [hk](https://hk.jdx.dev) (`hk.pkl`)                                                |
| Deployment      | GitHub Actions to GitHub Pages (`.github/workflows/pages.yml`)                     |

## Getting started

```sh
mise install        # Bun, Node and hk at the pinned versions
mise run install    # bun install --frozen-lockfile
hk install          # run lint, format and type checks before each commit
mise run dev        # start the dev server
```

## Tasks

| Command                 | What it does                                 |
| ----------------------- | -------------------------------------------- |
| `mise run dev`          | Vite dev server                              |
| `mise run lint`         | ESLint                                       |
| `mise run format`       | Prettier, writing changes                    |
| `mise run format:check` | Prettier, check only                         |
| `mise run typecheck`    | `tsc --noEmit`                               |
| `mise run test`         | bun test with coverage                       |
| `mise run build`        | Type-check, then build to `dist/`            |
| `mise run check`        | Lint, type-check, test and build, as CI does |

## Project layout

For the full guide (layers, the animation loop, how to add things, design decisions), read
[`docs/architecture.md`](docs/architecture.md).

The code follows MVVM. Each layer has one folder, and inside it files are grouped by domain (`space`, `santa`, `quiz`).

```text
src/
├── model/       Pure TypeScript: orbit and season maths, planet data, quiz data. No DOM, no React.
├── viewmodel/   React hooks that hold state and expose actions (sound, space, santa, quiz).
└── view/        React components, Tailwind styling and the canvas renderers.
```

Dependencies point one way: `view` depends on `viewmodel`, and `viewmodel` depends on `model`.

## Deployment

Pull requests and pushes to `main` run lint, format, test and build. Only a push to `main` deploys `dist/` to GitHub
Pages, after the checks pass.

One-off setup in the repository on GitHub: **Settings, Pages, Source: GitHub Actions**.

The site is served from `/space-kids/`, which is set as `base` in `vite.config.ts`. If the repository is renamed, change
it there.

## Contributing

Read `CLAUDE.md` for the TypeScript standards the lint rules enforce. In short: arrow functions only, one function per
file, a barrel `index.ts` in every folder, extension-free imports, and tests written before the code.
