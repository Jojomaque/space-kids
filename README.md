# Space Kids

An interactive storybook for children: watch Earth, the Moon and the Sun move, jump between the seasons, line up an
eclipse, zoom out to the solar system, and follow Santa's sleigh to the North Star. Each tab ends with a short picture
quiz.

The page is a single `index.html` with inline CSS and JavaScript.

## Tooling

| Concern         | Tool                                                    |
| --------------- | ------------------------------------------------------- |
| Tool versions   | [mise](https://mise.jdx.dev) (`mise.toml`, `mise.lock`) |
| Package manager | [Bun](https://bun.sh)                                   |
| Format          | Prettier                                                |
| Lint Markdown   | markdownlint-cli2, installed through mise               |
| Git hooks       | [hk](https://hk.jdx.dev) (`hk.pkl`)                     |
| CI              | GitHub Actions (`.github/workflows/ci.yml`)             |

## Getting started

```sh
mise install        # Bun, Node, hk and markdownlint at the pinned versions
mise run install    # bun install --frozen-lockfile
hk install          # run format and Markdown checks before each commit
```

## Tasks

| Command                 | What it does              |
| ----------------------- | ------------------------- |
| `mise run format`       | Prettier, writing changes |
| `mise run format:check` | Prettier, check only      |
| `mise run lint:md`      | markdownlint              |
| `mise run check`        | Everything CI runs        |

`index.html` is excluded from Prettier for now; it is a single large file that will be replaced.
