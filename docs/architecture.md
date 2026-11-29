# Architecture and development

`skills/buttonkite/` is the single source directory of the portable skill. `SKILL.md` points to the guide to read first for each task. For a CSS overflow it is CSS layout, for a single HTML file the relevant section of static delivery, for an audit the interface audit, and for React performance the React performance guide. A further guide is opened only when the current source does not settle a specific decision. The full set of workflows lives in `workflows.md` for broad tasks.

In 3.1.0 the number of references grew from 12 to 16 while the main file shrank from 4,750 bytes to 3,222 bytes. The measurement compares the UTF-8 size of the previous file in Git with the new `SKILL.md`. The total context an agent reads depends on the sections the task opens.

| Directory | Responsibility |
| --- | --- |
| `skills/buttonkite/` | Shared entry file, seventeen technical references, the contrast tool, and Codex skill interface data |
| `skills/buttonkite/data/` | Searchable data kept on disk: styles, rules, palettes, fonts, UX, stacks, React, charts, motion, and icons (`.psv`, separated by `\|`) |
| `skills/buttonkite/scripts/` | `search.mjs` (BM25 search), `lint-html.mjs` (static checks), `check-page.mjs` (browser evidence through Playwright), `contrast.mjs` |
| `.blocks/` | Source definitions of the design, build, refine, review, and performance workflows |
| `agents/` | UI/UX, state, and performance reviewers for Claude Code and Cursor |
| `.codex/agents/` | Codex TOML files generated from the shared agent profiles |
| `commands/` | Claude Code and Cursor commands generated from the workflow definitions |
| `.claude-plugin/`, `.codex-plugin/`, `.cursor-plugin/` | Per-platform plugin manifests |
| `.agents/plugins/` | Local plugin catalog for Codex |
| `engine/` | Command and profile generation, consistency check, and deterministic packaging |
| `bin/` | The CLI that installs and updates the portable skill in the chosen agent directory |
| `benchmarks/` | Streaming-state contract test, interface audit, React performance review, design scenarios, and `eval/`, which scores repeated runs |
| `deploy/`, `dist/` | Local packaging entry point and versioned portable, plugin, and Codex profile output |
| `.github/workflows/` | CI for build validation and package tests |

## Making changes

Node.js 20 or newer is enough to build and run benchmarks. Edit the workflows in `.blocks/workflows.json`, agent expertise in `agents/`, and frontend rules under `skills/buttonkite/`. Then verify that source and output match.

```sh
npm run generate
npm run check
npm test
npm run build
```

`npm run plan -- performance` shows the workflow and its starting references. `npm run build` produces a folder under `dist/` named with the version and a content digest. The same inputs give the same package path. `release.json` holds the SHA-256 digest of every file. When the version changes, update `package.json` and the versions in all three plugin manifests together.

`npm pack --pack-destination ./dist` bundles the CLI and the shared skill into a single `.tgz` file. The CLI records a file digest for every managed installation. An update first verifies the current copy and stages the package contents in a temporary directory. [Installation](install.md)

For architecture comparison see the [Caveman repository](https://github.com/JuliusBrussee/caveman) and the [Caveman product layers](https://docs.caveman.so/caveman/product-model).
