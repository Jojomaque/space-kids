# Space Kids

An interactive storybook for children (canvas animation, tabs, quizzes), deployed to GitHub Pages. See `README.md` for
setup.

## Commands

Run through mise so tool versions match CI.

| Command            | Purpose            |
| ------------------ | ------------------ |
| `mise run check`   | Everything CI runs |
| `mise run format`  | Prettier           |
| `mise run lint:md` | markdownlint       |

Before reporting work done, run `mise run check` and confirm zero failures.

## Tools

Standalone tools (markdownlint-cli2) are installed through mise, not `package.json`. `package.json` holds only what the
configs import. `mise.lock` records checksums for every tool. Do not run Prettier over `.mise/`: it holds lock files
whose digests must match `mise.lock`.

## Git

- Work on a feature branch; never commit to `main`. Use conventional commits.
- Pre-commit runs `hk` (Prettier, markdownlint). Do not skip it. After a fresh clone, run `hk install`.
- Pull requests and `main` run all checks in `ci.yml`.
