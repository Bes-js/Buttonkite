# Buttonkite

Buttonkite is an Agent Skills package for designing, implementing, refining, reviewing, and profiling web frontends. It brings together product-specific visual direction, component and state architecture, interaction and accessibility checks, and browser performance. The agent reads the guidance relevant to the task.

Maintained by [Bes-js](https://github.com/Bes-js).

## Work with the web platform or an existing stack

Use Buttonkite for standalone HTML and CSS, vanilla JavaScript, or a project with an existing framework. Tell it how the result should run, such as opening a single HTML file, serving static files over HTTP, or using the project's build. It picks the matching web platform or framework references. Try `$buttonkite Build a responsive single-file HTML and CSS landing page with no runtime dependencies.`

## Use the portable skill

Copy `skills/buttonkite/` from the source or `portable/buttonkite/` from a built release into the project’s skill directory. Keep the folder intact. The written workflows work in the agent on their own. The optional color contrast tool uses Node.js.

| Host | Project skill directory | Example invocation |
| --- | --- | --- |
| Codex | `.agents/skills/` | `$buttonkite Review the checkout state and keyboard flow.` |
| Claude Code | `.claude/skills/` | `/buttonkite Review the checkout state and keyboard flow.` |
| Cursor, OpenCode, Gemini CLI | `.agents/skills/` | Ask the agent to use `buttonkite` for the task. |
| GitHub Copilot in VS Code | `.github/skills/` | Ask Copilot to use `buttonkite` for the task. |

## Use a native plugin

In Claude Code, start a session in the project you want to work on with `claude --plugin-dir /absolute/path/to/plugin`. The plugin root can be this repository or the `plugin/` directory in a release. The plugin exposes `/buttonkite:frontend-design`, `/buttonkite:frontend-build`, `/buttonkite:frontend-refine`, `/buttonkite:frontend-review`, and `/buttonkite:frontend-performance`, plus design, state, and performance reviewers.

The same plugin directory includes a Cursor manifest with its skill, commands, and reviewers, and a Codex manifest with the common skill. For Codex project reviewer profiles, copy the release’s `codex-project/.codex/agents/` contents to the target project’s `.codex/agents/`. In the source repository, see `docs/install.md` for host-specific setup and `docs/architecture.md` for development and packaging.
