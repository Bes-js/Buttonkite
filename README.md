<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark.svg">
    <img src="assets/logo.svg" width="360" alt="Buttonkite">
  </picture>
</p>

<p align="center">
  <em>Design, build, review, and profile production frontends with your coding agent.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/RELEASE-V1.0.1-3d52f5?style=for-the-badge" alt="Release v1.0.1">
  <img src="https://img.shields.io/badge/REFERENCES-17-7bb13c?style=for-the-badge" alt="17 references">
  <img src="https://img.shields.io/badge/UI%20STYLES-80%20SEARCHABLE-7a1f8a?style=for-the-badge" alt="80 searchable UI styles">
  <img src="https://img.shields.io/badge/REASONING%20RULES-200-3d52f5?style=for-the-badge" alt="200 reasoning rules">
  <img src="https://img.shields.io/badge/WORKFLOWS-5-d4b43a?style=for-the-badge" alt="5 workflows">
  <img src="https://img.shields.io/badge/REVIEWERS-3-7bb13c?style=for-the-badge" alt="3 reviewer agents">
  <img src="https://img.shields.io/badge/NODE-%E2%89%A5%2020-3d52f5?style=for-the-badge" alt="Node 20 or newer">
  <img src="https://img.shields.io/badge/LICENSE-MIT-7bb13c?style=for-the-badge" alt="MIT license">
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/buttonkite"><img src="https://img.shields.io/npm/v/buttonkite?label=CLI&logo=npm&color=3d52f5" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/buttonkite"><img src="https://img.shields.io/npm/dm/buttonkite?label=downloads&color=7bb13c" alt="npm downloads per month"></a>
  <a href="https://github.com/Bes-js/buttonkite"><img src="https://img.shields.io/github/stars/Bes-js/buttonkite?logo=github&label=stars&color=3d52f5" alt="GitHub stars"></a>
</p>

<p align="center">
  <sub>Works with Claude Code &middot; Codex &middot; Cursor &middot; OpenCode &middot; Gemini CLI &middot; GitHub Copilot &middot; any Agent Skills tool</sub>
</p>

---

Buttonkite is an agent skill for frontend work. It covers visual direction, responsive layout, component and state architecture, accessibility, motion, and browser performance, in plain HTML, CSS, and JavaScript as well as React and existing frameworks.

It is built around one idea: **the agent should read less and verify more.** `SKILL.md` is a small router. For a scoped task the agent opens one reference, finishes that pass, and opens another only to settle a specific decision. Every finding has to cite evidence, and the agent has to say whether that evidence came from source, a simulation, or a real browser.

Maintained by [Bes-js](https://github.com/Bes-js). Formerly named ~~Bobbin~~ Buttonkite: earlier releases and benchmark runs used the name Bobbin.

## How it works

Every request goes through the same loop. The router picks a single starting reference, the agent works through the real entry point, and the result is checked before it is reported.

```mermaid
flowchart TD
    A([Your request]) --> B[Read the task and the affected files]
    B --> C{SKILL.md router}
    C -->|plain HTML/CSS| D1[static-delivery]
    C -->|audit| D2[interface-audit]
    C -->|React perf| D3[react-performance]
    C -->|visual design| D4[design search, then visual-direction]
    C -->|state and data| D5[state-and-data]
    C -->|other task| D6[one of 12 more references]
    D1 & D2 & D3 & D4 & D5 & D6 --> E[Finish that pass]
    E --> F{Specific decision left open?}
    F -->|yes| G[Open one more reference]
    G --> E
    F -->|no| H[Implement or review through the real entry point]
    H --> I[Verify: source, simulated DOM, or real browser]
    I --> J([Report with evidence for each finding])
```

The five workflows (design, build, refine, review, performance) are thin entry points into the same loop. Broad tasks use the `workflows` reference to plan their phases first.

```mermaid
flowchart LR
    subgraph Source
        W[.blocks/workflows.json]
        AG[agents/]
        SK[skills/buttonkite/]
    end
    W -->|npm run generate| CM[commands/]
    AG -->|npm run generate| CX[.codex/agents/]
    SK --> PK
    CM --> PK[npm run build]
    CX --> PK
    PK --> DIST[dist/ release + .tgz]
    DIST -->|npm publish| NPM[(npm: buttonkite)]
    NPM -->|buttonkite init --ai ...| PROJ[Your project's skills folder]
    DIST -->|plugin manifests| PLG[Claude Code / Codex / Cursor plugin]
```

## Install

Pick **one** path per project, the native plugin or the portable skill. Using both lists the skill twice. Open the section for your agent.

<details>
<summary><b>Claude Code</b></summary>

<br>

As two separate prompts:

```text
/plugin marketplace add Bes-js/buttonkite
```

```text
/plugin install buttonkite@buttonkite-local
```

Start a new session and run `/buttonkite:frontend-build`.

From a terminal instead:

```sh
claude plugin marketplace add Bes-js/buttonkite
claude plugin install buttonkite@buttonkite-local
```

Prefer a plain skill without the plugin commands? Use the npm CLI below with `--ai claude`. It installs to `.claude/skills/buttonkite/` and you call it with `/buttonkite`.

</details>

<details>
<summary><b>Codex</b></summary>

<br>

```sh
codex plugin marketplace add Bes-js/buttonkite
codex plugin add buttonkite@buttonkite-local
```

Open a new thread and call `$buttonkite`. For the specialist agent profiles, copy `.codex/agents/` from the repo into your project.

Portable alternative: `npx buttonkite init --ai codex` installs to `.agents/skills/buttonkite/`.

</details>

<details>
<summary><b>Cursor</b></summary>

<br>

```sh
git clone https://github.com/Bes-js/buttonkite ~/.cursor/plugins/local/buttonkite
```

Restart Cursor. The skill, commands, and reviewer agents load from `.cursor-plugin/plugin.json`.

Portable alternative: `npx buttonkite init --ai cursor` installs to `.agents/skills/buttonkite/`.

</details>

<details open>
<summary><b>Any agent: npm CLI</b> (Claude Code, Cursor, Codex, OpenCode, Gemini CLI, GitHub Copilot, and other Agent Skills tools)</summary>

<br>

Node.js 20 or newer. Run from the project you want to work on:

```sh
npx buttonkite init --ai codex
```

Or install the command once:

```sh
npm install -g buttonkite
buttonkite init --ai codex
```

Swap `codex` for your agent:

| Agent | `--ai` value | Project directory | Global directory (`--global`) |
| --- | --- | --- | --- |
| Claude Code | `claude` | `.claude/skills/` | `~/.claude/skills/` |
| Cursor | `cursor` | `.agents/skills/` | `~/.agents/skills/` |
| Codex | `codex` | `.agents/skills/` | `~/.agents/skills/` |
| OpenCode | `opencode` | `.agents/skills/` | `~/.agents/skills/` |
| Gemini CLI | `gemini` | `.agents/skills/` | `~/.agents/skills/` |
| GitHub Copilot (VS Code) | `copilot` | `.github/skills/` | `~/.copilot/skills/` |
| Any Agent Skills tool (Windsurf, Antigravity, Kiro, Roo Code, Continue, Trae, ...) | `universal` | `.agents/skills/` | `~/.agents/skills/` |
| All of the above | `all` | one copy per distinct directory | |

`universal` is the default. For a tool with its own skill folder, run `universal` and copy `buttonkite/` into the folder that tool documents. Keep the folder intact.

Another route is the skills CLI: `npx skills add Bes-js/buttonkite --skill buttonkite`.

</details>

<details>
<summary><b>CLI commands: update, global, dry run</b></summary>

<br>

```sh
buttonkite init --ai claude --global                       # install for every project
buttonkite init --ai all --project /path/to/app --dry-run  # preview, write nothing
buttonkite update --ai codex                               # refresh from the installed CLI version
buttonkite --help
```

- `update` applies the skill bundled with the CLI you run, so run `npm install -g buttonkite@latest` first.
- The CLI records a file digest for every managed install. Before updating it verifies the current copy and stages the new files in a temporary directory.
- Local edits and unmanaged copies are detected. You can keep them or move them aside before installing.
- `--dry-run` prints the target and the action without writing anything.

</details>

<details>
<summary><b>From source or a Git checkout</b></summary>

<br>

```sh
git clone https://github.com/Bes-js/buttonkite
node buttonkite/bin/buttonkite.mjs init --ai codex --project /path/to/your/project
```

Run the Claude Code plugin straight from the checkout for one session:

```sh
claude --plugin-dir /absolute/path/to/buttonkite
```

You can also copy `skills/buttonkite/` into any agent's skill directory by hand.

More per-tool notes: [docs/install.md](docs/install.md).

</details>

## Use

Start a new agent session after installing, then call the skill:

| Agent | Call |
| --- | --- |
| Codex | `$buttonkite` |
| Claude Code (standalone skill) | `/buttonkite` |
| Claude Code (plugin) | `/buttonkite:frontend-design`, `-build`, `-refine`, `-review`, `-performance` |
| Cursor, OpenCode, Gemini CLI, Copilot, others | ask for `buttonkite` by name |

```text
Use Buttonkite to build a responsive single-file HTML and CSS landing page.
Use Buttonkite to audit this checkout flow for keyboard and form failures.
Use Buttonkite to profile slow typing in this React dashboard.
Use Buttonkite to review this PR for state bugs and accessibility regressions.
```

## What you get

### Five workflows

Available as slash commands in the native Claude Code and Cursor plugin.

| Command | What it does |
| --- | --- |
| `/buttonkite:frontend-design` | Designs an interface or flow with a product-specific visual direction: concrete colors, type roles, layout measures, and a separate narrow-screen flow. |
| `/buttonkite:frontend-build` | Implements or refactors a feature through its real entry point, and checks the path the user actually takes, failures included. |
| `/buttonkite:frontend-refine` | Improves hierarchy, responsiveness, and interaction finish of an existing UI, comparing before and after under the same conditions. |
| `/buttonkite:frontend-review` | Reviews a change for correctness, UX, accessibility, and regressions. Findings come with location, impact, fix, and how to verify. |
| `/buttonkite:frontend-performance` | Profiles a bottleneck, applies the smallest fix that addresses it, and measures the effect. |

### Three specialist reviewers

Claude Code and Cursor get these as sub-agents. Codex gets the same profiles as TOML files in `.codex/agents/`.

| Agent | Looks at |
| --- | --- |
| `frontend-design-reviewer` | Visual hierarchy, responsive UX, design tokens, accessibility. |
| `frontend-state-reviewer` | State ownership, async transitions, drafts, component contracts, stale callbacks. |
| `frontend-performance-reviewer` | Loading, interaction latency, render cost, memory growth. |

### Seventeen references, opened one at a time

`SKILL.md` maps a task to a first reference so the agent does not load everything.

| Task | First read |
| --- | --- |
| Plain HTML/CSS page, offline handoff, static hosting | `static-delivery` |
| Audit an interface or inspect reported issues | `interface-audit` |
| React/Next.js load or input performance | `react-performance` |
| Focused CSS or responsive fix | `css-layout-and-styling` |
| Document structure, native forms, navigation | `semantic-html` |
| DOM events, fetch, vanilla JS behavior | `vanilla-javascript` |
| Visual design or refinement | `visual-direction` |
| Tokens, themes, visual-system consistency | `ui-and-design-systems` |
| Component APIs | `component-architecture` |
| React implementation or typing | `react-and-typescript` |
| State ownership, requests, synchronization | `state-and-data` |
| Streaming, offline, transactions | `product-flows` |
| Motion | `motion` |
| Accessibility implementation | `accessibility` |
| Browser performance beyond React | `performance` |
| Test planning or blocked verification | `verification` |
| Broad work that needs phases | `workflows` |

### Design search and lookup data

For a new look or a restyle, the agent queries a local database instead of improvising or reading long guides. The data stays on disk. Only the best match comes back, about 350 tokens for a full design system and under 400 for any single lookup.

```sh
node skills/buttonkite/scripts/search.mjs "fintech dashboard" --design-system
node skills/buttonkite/scripts/search.mjs "calm meditation app" --design-system --css
node skills/buttonkite/scripts/search.mjs "tailwind dark mode" --domain stack
node skills/buttonkite/scripts/search.mjs "form error message" --domain ux -n 3
```

| Domain (`--domain`) | Rows | What a row holds |
| --- | --- | --- |
| `style` | 80 | family, look, type, surface measures, motion, best and worst fit, accessibility risks |
| `reasoning` | 200 | a product type mapped to a style, runner-up style, palette, font pair, layout, must-haves, anti-patterns, and an `IF ... THEN ...` adaptation rule |
| `palette` | 150 | light and dark tokens (`bg`, `fg`, `muted`, `primary`, `on-primary`, `accent`, `border`), all WCAG AA checked |
| `font` | 71 | heading, body, and mono families, including Arabic, Hebrew, Japanese, Korean, Chinese, Hindi, Thai, and Cyrillic coverage |
| `ux` | 120 | guideline, do, don't, how to check it, severity, across forms, errors, touch, keyboard, i18n, dark mode, offline, and more |
| `stack` | 150 | notes for Tailwind, Next.js, React, Vue, Svelte, Astro, Angular, shadcn/ui, plain HTML and CSS, and Nuxt |
| `react` | 60 | React and Next.js performance rules: symptom, mechanism, how to detect, fix |
| `chart` | 25 | chart type, the question it answers, when it misleads, accessible encoding |
| `motion` | 20 | pattern, duration, easing, when to use, reduced-motion behavior |
| `icon` | 40 | UI concept, library-agnostic metaphor, labeling and sizing guidance |

A design-system query ranks the 200 rules with BM25 and joins the winning rule to its style, palette, and fonts. `--css` adds ready `:root` variables with a `prefers-color-scheme: dark` block. Muted text and borders in dark mode are derived from the dark foreground so they stay readable.

Quality is enforced by `npm test`: every rule must point at existing styles, palettes, and fonts; every style must be used by a rule; every palette must pass WCAG AA for text and primary buttons in light and dark mode; stack coverage, scripts coverage, and sample searches are checked; and answers must stay small. The agent never loads the data files, so adding rows costs no tokens.

**Known limits.** The rows were drafted with AI agents and then audited in a second pass (rule coherence, and stack and React claims against official documentation). Framework guidance changes quickly, so treat `stack` and `react` rows as starting points and confirm version-specific details in the project's own docs.

### Verification scripts

| Script | Needs | Checks |
| --- | --- | --- |
| `scripts/lint-html.mjs <file>` | Node only | `lang`, viewport and zoom, title, landmarks, heading order, image alt, form labels, button names and types, click handlers on divs, positive `tabindex`, removed focus outlines, missing `prefers-reduced-motion`, tiny text, fixed widths, and hard-coded color pairs below 4.5:1. Scores 0-100 and exits non-zero on high-severity findings. |
| `scripts/check-page.mjs <url or file>` | Playwright (not installed by the skill) | Horizontal overflow at 320, 768, and 1280 px, small tap targets, unnamed controls, tab order, first-focus visibility, console errors, optional screenshots with `--shots <dir>`. |
| `scripts/contrast.mjs` | Node only | WCAG ratio for two hex colors. |

`lint-html.mjs` is static: it finds missing markup and obvious CSS problems, and cannot prove a page is accessible. `check-page.mjs` adds browser evidence when Playwright is available; without it the agent reports the page as checked from source only.

### A contrast checker

`skills/buttonkite/scripts/contrast.mjs` computes the WCAG contrast ratio of two opaque hex colors, so the agent measures instead of guessing:

```sh
node skills/buttonkite/scripts/contrast.mjs "#767676" "#ffffff" 4.5
```

## How it behaves

- **Data on disk, answers in context.** About 400 KB of design, UX, stack, and performance data is searched by a script and only the matching 1-2 KB reaches the model.
- **Router, not encyclopedia.** `SKILL.md` is about 4 KB, and the 400 KB of lookup data behind it costs no tokens until a query returns a few rows. In 3.1.0 the reference count grew from 12 to 16 while the entry file shrank from 4,750 to 3,222 bytes.
- **Preserves what you have.** It keeps the requested stack, entry point, existing contracts, and keyboard flow. Native controls (`details`, labeled inputs, real buttons) are preferred where they fit.
- **Completes the real path.** Loading, empty, failure, interruption, retry, and the keyboard path are part of the task, not extras.
- **Labels its evidence.** Each finding says whether it comes from source, a simulation, or a browser, so a source-only claim is never presented as a measured one.

## Benchmarks

Version numbers in this section (up to 3.4.0) come from pre-release development; the first public release is 1.0.0. Every number below comes from [docs/benchmarks.md](docs/benchmarks.md), with the task briefs and fixtures in [benchmarks/](benchmarks/). Read the limits at the end of this section before quoting any of it.

<details>
<summary><b>Streaming state contract</b>: 2/9 starter, 9/9 fixed</summary>

<br>

`benchmarks/chat-session/` holds a task, a buggy starter file, and a Node contract test. Two agent sessions, one with the previous skill and one with 2.0.0, solved the same task. An external test runner scored both with the same nine checks: drafts per conversation, stale callbacks, restart after Stop, and synchronous callback ordering.

| Output | Checks passed |
| --- | --- |
| Buggy starter | 2/9 |
| Solution with the previous skill | 9/9 |
| Solution with 2.0.0 | 9/9 |

```sh
npm run benchmark -- /absolute/path/to/chat-session.mjs
```

</details>

<details>
<summary><b>Interface audit</b>: 11 of 11 defects found</summary>

<br>

A settings screen in `benchmarks/interface-audit/` was audited with ~~Bobbin~~ Buttonkite 2.0.0 (the project's former name), Vercel Web Design Guidelines, and Buttonkite 3.0.0, each in its own session. All three found the same 11 defects, including narrow-screen overflow, a zoom restriction, keyboard focus, an unreachable theme choice, a hidden focus stop, missing real saving, and racing save responses.

Buttonkite also measured low contrast for two text roles at 2.539:1 and 3.678:1, confirmed with the bundled contrast tool, and described response-order corruption reproducibly through delays, covering both the server write order and the on-screen notification.

</details>

<details>
<summary><b>3.2.0 head-to-head</b>: Buttonkite vs. the related Vercel skills</summary>

<br>

Criteria were fixed before running. Each condition ran in a separate session with the same task and file. Only the selected skill changed. Outputs were scored on source location, impact, fix, and verification advice.

| Scenario | Buttonkite 3.1.0 | Related Vercel skill | Buttonkite 3.2.0 |
| --- | --- | --- | --- |
| Shift-handover interface audit | 11/11 | Web Design Guidelines 11/11 | **11/11** |
| Next.js dashboard performance review | 10/10 | React Best Practices 10/10 | **10/10** |

All three tied on the scores. The difference was in what Buttonkite 3.2.0 added beyond the checklist:

- **Audit:** setup can stop when storage is blocked, a failed save loses the draft, search responses can arrive out of order, and focus should move to a live control instead of returning to a deleted trigger.
- **React review:** move the time-zone data needed only by the chart off the dashboard shell's critical path, and measure a long synchronous search separately from re-render cost.

Task briefs: [advanced audit](benchmarks/interface-audit/advanced-brief.md), [React performance](benchmarks/react-performance/brief.md).

</details>

<details>
<summary><b>3.3.0 context and regression check</b></summary>

<br>

In a 3.2.0 CLI run with GPT-6 Luna at `medium` effort, Buttonkite scored 7/11 on the interface audit and 9/10 on the React review. The Vercel tools scored 6/11 and 6/10 in the same run. Buttonkite opened eight extra guides on the audit and on HTML generation. On those two tasks its CLI input-token counters were 55% and 101.5% above the competitor's, and 31.9% below on the React review. These counters include cached input.

3.3.0 changed that: it picks **one starting guide per task**, and adds targeted evidence checks (form button type, resubmission during a pending save, focus after a modal, auto-motion, long synchronous search). An independent 3.3.0 check scored **11/11** on the audit and **10/10** on the React review, each opening one extra guide.

The new single-file HTML output also shipped the `.session[hidden]` rule that overrides `display: grid` on filtered rows, which both HTML outputs in the earlier Luna run lacked. In a simulated DOM, the Everything → Friday → Saturday → Everything counts came out 3 → 1 → 2 → 3.

</details>

<details>
<summary><b>Design briefs</b>: workshop dashboard, cinema booking, single-file HTML</summary>

<br>

- **Repair workshop** (`benchmarks/design/workspace-brief.md`): 18 records, desktop and 320 px layout. ~~Bobbin~~ Buttonkite 2.0.0 (the project's former name), Anthropic Frontend Design, and the current Buttonkite got the same brief. All three drew a visual direction from the workshop's physical materials and defined a separate narrow-screen flow. Buttonkite separated an offline local draft from the server-saved state and proposed review when the record changed elsewhere. Anthropic's output was more concrete on color, type, and desktop measures, so a rule was added: **deliver concrete values**. On retry Buttonkite gave four color values, two type roles, a desktop column measure, a 320 px layout, focus handoff, and save-conflict behavior.
- **Mobile cinema booking** (`benchmarks/design/brief.md`): both compared versions produced a venue-specific direction and a recovery flow for sold-out showings. 2.0.0 handled server-confirmed hold time and uncertain payment outcomes more clearly. The earlier version was more detailed on the midnight date boundary and high zoom.
- **Single-file offline HTML** (`benchmarks/design/plain-web-brief.md`): three sessions written straight into the HTML, no external resource paths, a working local link, labeled radio choices, and a native `details` section. In a simulated DOM the filter cycle updated cards and status text correctly.

</details>

<details>
<summary><b>Repeatable eval harness</b>: compare skills over many runs</summary>

<br>

`benchmarks/eval/` scores generated pages the same way for every skill, so comparisons do not rest on one run. It holds three task briefs (invoicing landing page, operations dashboard, checkout form) with deterministic criteria in `tasks.json`, and `score.mjs`.

1. Run each skill on each brief at least 5 times with the same model and settings. Save each output as `<dir>/<skill>/<task-id>/run-<n>/index.html`, plus an optional `usage.json` with `input_tokens`, `output_tokens`, and `seconds`.
2. Score everything:

```sh
npm run eval -- /path/to/results
npm run eval -- /path/to/results --json
```

The table shows, per skill and task, the mean and the min-max range of the static lint score, the share of task criteria met, tokens, and time. With fewer than 3 runs it warns that the range says nothing about variance. The checks are static (markup, CSS, and required elements), so they measure accessibility and structure basics, not visual quality; judge visual quality separately.

</details>

<details>
<summary><b>Before and after example</b></summary>

<br>

`examples/fintech-before.html` is a typical unguided page and `examples/fintech-after.html` is the same page built from the design-system query `search.mjs "banking software for institutions" --css`. The lint score goes from 0/100 (17 findings) to 100/100. This is a hand-built illustration of what the data and the lint catch, not an agent benchmark.

```sh
node skills/buttonkite/scripts/lint-html.mjs examples/fintech-before.html examples/fintech-after.html
```

</details>

<details open>
<summary><b>What these results do and do not show</b></summary>

<br>

- Scores come from **one source review per scenario per condition**, not repeated runs. Treat them as evidence the checks work, not as a statistical ranking.
- Fixture times and sizes are task inputs, not measurements.
- HTML checks ran on **source and a simulated DOM**. Browser-computed styles, real keyboard interaction, rendering, and browser performance were not measured.
- The Luna token comparison and the 3.3.0 check came from different execution conditions. A fair token and time comparison needs a new run on the same Codex CLI model settings.
- Design outputs were design recipes. Visual results, token use, and browser performance need separate measurement.

To run your own comparison, keep the model, task, and starting state identical, change only the skill, and record runtime and token cost separately from task accuracy. See [OpenAI's skill evaluation method](https://developers.openai.com/blog/eval-skills).

</details>

## How it compares

Chosen from the Skills.sh install ranking and each project's own description on 29 November 2026. The ranking decided what to study. Quality was judged on task output.

| Skill | Known for | Buttonkite's counterpart |
| --- | --- | --- |
| Anthropic `frontend-design` | Product-specific composition and type | Turn the brief into visible decisions: color roles, type, layout values |
| Uizze `ui-taste`, `impeccable` | Refining and critiquing an existing UI | `refine` compares before and after under equal conditions. `review` stays review-only |
| `ui-ux-pro-max` | Style and design-system selection by product type | Decision table by screen purpose, then token roles tested on real content |
| Vercel `web-design-guidelines` | Accessibility and interaction checks | Audit ranked by impact and repro steps, local contrast tool, state and save flows |
| Vercel `react-best-practices`, `composition-patterns` | Performance priorities and component composition | Data waterfalls and first bundle checked against a trace, then variant, slot, or shared-state boundary choice |
| Emil `emil-design-eng`, `design-taste-frontend` | Interaction feel and in-browser visual checks | Interruptible motion, equal-condition visual checks at narrow and wide sizes, keyboard and reduced-motion checks |

Details: [docs/skill-comparison.md](docs/skill-comparison.md).

## Repository layout

<details>
<summary><b>What lives where</b></summary>

<br>

| Path | Responsibility |
| --- | --- |
| `skills/buttonkite/` | Shared entry file, seventeen references, the contrast tool, and Codex skill interface data |
| `.blocks/` | Source definitions of the design, build, refine, review, and performance workflows |
| `agents/` | UI/UX, state, and performance reviewers for Claude Code and Cursor |
| `.codex/agents/` | Codex TOML profiles generated from the shared agent profiles |
| `commands/` | Claude Code and Cursor commands generated from the workflow definitions |
| `.claude-plugin/`, `.codex-plugin/`, `.cursor-plugin/` | Per-platform plugin manifests |
| `.agents/plugins/` | Local plugin catalog for Codex |
| `engine/` | Command and profile generation, consistency check, deterministic packaging |
| `bin/` | The CLI that installs and updates the portable skill into the chosen agent directory |
| `benchmarks/` | Streaming-state contract, interface audit, React performance, design scenarios |
| `deploy/`, `dist/` | Packaging entry point and versioned portable, plugin, and Codex profile output |
| `.github/workflows/` | CI for build validation and package tests |

Architecture notes: [docs/architecture.md](docs/architecture.md).

</details>

<details>
<summary><b>Contribute and build</b></summary>

<br>

Node.js 20 or newer is all you need. Edit workflows in `.blocks/workflows.json`, agent expertise in `agents/`, and frontend rules in `skills/buttonkite/`, then confirm source and output match:

```sh
npm run generate
npm run check
npm test
npm run build
```

- `npm run plan -- performance` shows a workflow and its starting references.
- `npm run build` writes a folder under `dist/` named by version and content digest. Identical inputs give the same path, and `release.json` holds a SHA-256 digest of every file.
- `npm pack --pack-destination ./dist` bundles the CLI and shared skill into one `.tgz`.
- When the version changes, update `package.json` and all three plugin manifests together.

</details>

## Star History

<a href="https://star-history.com/#Bes-js/buttonkite&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=Bes-js/buttonkite&type=Date&theme=dark">
    <img src="https://api.star-history.com/svg?repos=Bes-js/buttonkite&type=Date" alt="Star History Chart" width="100%">
  </picture>
</a>

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md), the [Code of Conduct](CODE_OF_CONDUCT.md), the [security policy](SECURITY.md), and the [changelog](CHANGELOG.md).

## License

[MIT](LICENSE) &copy; 2026 Bes-js
