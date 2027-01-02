---
name: bun-docs
description: "Trigger: Bun, bun.lock, bunfig.toml, bunx, Bun.serve, bun:sqlite, bun:test, bun install/build/lint/fmt/check/compile, migrate to Bun, usar Bun. Answers and writes Bun code from a local copy of the official docs."
license: MIT
metadata:
  author: andrest04
  version: "1.0.0"
---

## Activation Contract

Load to write, review, debug or explain anything that runs on Bun: runtime, APIs, packages, tests, bundling, executables, linting, formatting, type checking, or a migration from Node.js tools.

## Hard Rules

- Read the matching page before stating a flag, option, default or API. Do not answer from memory: Bun changes fast.
- `references/SOURCE.md` names the latest release on the day the docs were copied. Run `bun --version`; if the project is older, warn that a feature may be missing.
- Follow the project first. Use Bun where it has `bun.lock`, `bunfig.toml` or `@types/bun`, or the user asks. Never swap a working dependency for a Bun API unasked.
- Put Bun flags right after `bun`: `bun --watch run dev`. Flags at the end go to the script.
- `bun run <script>` runs a `package.json` script even when a built-in command has the same name.
- Bun runs TypeScript without checking types. Use `bun check`.
- Dependency lifecycle scripts run only for trusted packages. Bun trusts a built-in list of popular npm packages; setting `trustedDependencies` replaces that list, so include any of them the project still needs. Ask before changing it.
- In CI use `bun ci`; `bun install` does not freeze the lockfile by itself.
- Say when a page marks a feature experimental.

## Decision Gates

Open the index, pick the page, read it. Indexes are in `references/index/`.

| Need | Index |
|---|---|
| Recipe for a concrete task, framework, database or deployment | `guides.md` |
| Running files, `bun init`, `bun create`, `Bun.*` APIs, HTTP, SQL, files, shell, `bunfig.toml`, Node.js compatibility, `bun check` | `runtime.md` |
| Installing, `bunx`, workspaces, lockfile, registries, publishing | `pm.md` |
| Migrating from npm, Yarn or pnpm | `pm.md`, then `pm/cli/install.md` and `pm/lockfile.md` |
| `bun test`, mocks, snapshots, coverage | `test.md` |
| `bun build`, HTML imports, dev server, plugins | `bundler.md` |
| Single-file executables, cross-compiling (`--target`), `bun compile` | `compiler.md` |
| `bun lint` setup and ESLint plugins | `lint.md` |
| One lint rule | Search its name in `lint-rules.md`; the folder can differ from the prefix (`@typescript-eslint/` is in `typescript/`) |
| A lint error message | Search its fixed words in `references/lint-messages/` |
| A screenshot or benchmark in a page | `images.md` (large GIFs are only linked) |
| Install Bun, TypeScript setup, `bun fmt` | `general.md` |
| Working on Bun itself | `project.md` |

## Execution Steps

1. Check `bun --version`, `package.json`, the lockfile and `bunfig.toml`.
2. Find the page through the index. If unsure, search `references/docs/` for the API or flag name, excluding `lint/rules/`.
3. Read the whole page. If the file is over 40 KB, list its headings and read the sections you need. Never load `index/lint-rules.md` or `docs/lint/rules.md` whole; search them.
4. Follow links inside pages: `/runtime/http/server` is `references/docs/runtime/http/server.md`, `/test/index` is `test.md`, and `/images/x.png` is `references/images/x.png`. Open the images when a step depends on a dashboard.
5. Write the code, then run it with Bun, plus `bun test` and `bun check` when the project uses them.
6. If a page is missing or contradicts the installed version, check `bun <command> --help` and `https://bun.com/docs`, and say so.

## Output Contract

Return the code or answer, the local pages used, the commands run with their results, and any version or experimental warning.

## References

- `references/index/*.md`: every page, by section, with its summary when it has one.
- `references/docs/**`: official pages, unmodified.
- `references/images/`, `references/lint-messages/`: content the site shows but its Markdown leaves out.
- `references/SOURCE.md`: download date, Bun version, license, what is not included.
- `scripts/sync-docs.mjs`: refreshes `references/`. Run `node scripts/sync-docs.mjs` from the skill folder when the user asks to update the docs.
