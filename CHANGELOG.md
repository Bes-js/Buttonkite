# Changelog

## 1.0.1

Documentation and data fixes.

- Corrected benchmark text: Bobbin was this project's former name, not a separate skill.
- Translated all documentation (`docs/`) to English.
- Fixed Next.js, React, Vue, Nuxt, and CSS claims in the stack and React data after checking them against the official documentation. For example, `priority` on `next/image` is replaced by `preload` for Next.js 16 and later.
- Reassigned 21 reasoning rules whose palette or style did not fit the product.
- Added `LICENSE` (MIT), `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, `SECURITY.md`, and issue and pull request templates.

## 1.0.0

First public release.

- Frontend skill with a small `SKILL.md` router, 17 references, 5 workflows, and 3 specialist reviewer agents for Claude Code, Codex, and Cursor.
- Local design database searched by `scripts/search.mjs`: 80 UI styles, 200 product reasoning rules, 150 palettes (WCAG AA checked in light and dark), 71 font pairs including non-Latin scripts, 120 UX guidelines, 150 stack notes for ten stacks, 60 React performance rules, 25 charts, 20 motion patterns, 40 icon metaphors.
- `scripts/lint-html.mjs` static checks, `scripts/check-page.mjs` browser checks (needs Playwright), `scripts/contrast.mjs`.
- `buttonkite` CLI to install and update the skill for Claude Code, Cursor, Codex, OpenCode, Gemini CLI, GitHub Copilot, and other Agent Skills tools.
- Repeatable eval harness in `benchmarks/eval/`.
