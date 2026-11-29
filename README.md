# Frontend Engineering

Frontend Engineering is an Agent Skills package for designing, implementing, reviewing, and profiling web frontends. Its four workflows draw on guidance for product design, responsive layouts, tokens, component APIs, state and streaming, motion, accessibility, React and TypeScript, and performance. The agent reads the guidance relevant to the task.

## Use the portable skill

Copy `skills/frontend-engineering/` from the source or `portable/frontend-engineering/` from a built release into the project’s skill directory. Keep `SKILL.md`, `references/`, and `agents/` together. The portable skill runs without installing any tooling from this project.

| Host | Project skill directory | Example invocation |
| --- | --- | --- |
| Codex | `.agents/skills/` | `$frontend-engineering Review the checkout state and keyboard flow.` |
| Claude Code | `.claude/skills/` | `/frontend-engineering Review the checkout state and keyboard flow.` |
| Cursor, OpenCode, Gemini CLI | `.agents/skills/` | Ask the agent to use `frontend-engineering` for the task. |
| GitHub Copilot in VS Code | `.github/skills/` | Ask Copilot to use `frontend-engineering` for the task. |

## Use a native plugin

In Claude Code, start a session in the project you want to work on with `claude --plugin-dir /absolute/path/to/plugin`. The plugin root can be this repository or the `plugin/` directory in a release. The plugin exposes `/frontend-engineering:frontend-design`, `/frontend-engineering:frontend-build`, `/frontend-engineering:frontend-review`, and `/frontend-engineering:frontend-performance`, plus design, state, and performance reviewers.

The same plugin directory includes a Cursor manifest with its skill, commands, and reviewers, and a Codex manifest with the common skill. For Codex project reviewer profiles, copy the release’s `codex-project/.codex/agents/` contents to the target project’s `.codex/agents/`. In the source repository, see `docs/install.md` for host-specific setup and `docs/architecture.md` for development and packaging.
