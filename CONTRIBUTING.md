# Contributing

Thanks for helping. Buttonkite is small on purpose, so the best contributions make the guidance more accurate, not longer.

## Setup

Node.js 20 or newer. There are no runtime dependencies.

```sh
git clone https://github.com/Bes-js/buttonkite
cd buttonkite
npm test
```

## Where things live

| You want to change | Edit | Then run |
| --- | --- | --- |
| Frontend rules and workflows text | `skills/buttonkite/references/*.md`, `.blocks/workflows.json` | `npm run generate` |
| Reviewer agents | `agents/*.md` | `npm run generate` |
| Design data (styles, palettes, fonts, rules, UX, stacks, React, charts, motion, icons) | `skills/buttonkite/data/*.psv` | `npm test` |
| Search, lint, or browser scripts | `skills/buttonkite/scripts/` | `npm test` |
| Installer | `bin/buttonkite.mjs` | `npm test` |
| Benchmarks and eval | `benchmarks/` | `npm run eval -- <results-dir>` |

Before opening a pull request run:

```sh
npm run generate
npm run check
npm test
```

When the version changes, update `package.json` and all three plugin manifests together.

## Adding data rows

Data files are pipe-delimited (`|`), one row per line, with a header row. A value must not contain `|`. Keep values short: every row is read by an agent.

- Write rows in your own words. Do not copy text or data from other skills or datasets.
- Ids are unique kebab-case. A reasoning rule must point at existing style, palette, and font ids, and every style must be used by at least one rule.
- Palettes need uppercase `#RRGGBB` values and must pass WCAG AA (4.5:1 for text and buttons) in light and dark mode. `npm test` checks this.
- Stack and React rows must name only APIs that exist in the current stable version. Say the version when it matters, and link or name the official source in your pull request.
- Add a search test in `tests/data.test.mjs` if you add a new domain.

## Changing skill guidance

- Keep `SKILL.md` a small router. New knowledge goes into a reference file or a data file, not into `SKILL.md`.
- Every claim about behavior should be testable. Prefer "check X at 320 px" over "make it responsive".
- If you change guidance to improve a benchmark, say how you measured it and with how many runs. See `benchmarks/eval/`.

## Pull requests

- Keep each pull request to one topic.
- Describe what changed and why, and how you checked it.
- Tests and `npm run check` must pass.

By contributing you agree your work is released under the [MIT license](LICENSE), and that you follow the [Code of Conduct](CODE_OF_CONDUCT.md).
