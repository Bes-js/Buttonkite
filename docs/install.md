# Installation notes

For each project, choose either the portable skill or the native plugin. Adding both can make the same skill appear twice.

## Portable skill CLI

Requires Node.js 20 or newer. `npx buttonkite init --ai codex` installs the skill into the current project's `.agents/skills/buttonkite/` directory. `--project /path/to/project` selects another project, `--global` selects the user scope, and `--dry-run` shows the target without writing anything. `--ai all` deduplicates shared directories. `buttonkite update --ai codex` applies the skill files bundled with the newer CLI package to the same installation. If it finds a manual or modified installation, the CLI leaves it alone. The package and source commands are in [README.md](../README.md).

## Claude Code

As two separate prompts:

```text
/plugin marketplace add Bes-js/buttonkite
```

```text
/plugin install buttonkite@buttonkite-local
```

To try a local checkout for one session instead:

```sh
claude --plugin-dir /absolute/path/to/buttonkite
```

Pass the repository root or the `plugin/` directory from a build. Start with `/buttonkite:frontend-build`. Validate the plugin structure with `claude plugin validate /absolute/path/to/buttonkite`. For project-based portable use, copy `skills/buttonkite/` under `.claude/skills/`. [Claude Code plugin manifest](https://code.claude.com/docs/en/plugins/manifest-reference)

## Codex

For a portable install, run `buttonkite init --ai codex` or copy the skill folder into the target project's `.agents/skills/` directory. Call it with `$buttonkite`. For the specialist profiles, add the files from `.codex/agents/` in the repository, or from `codex-project/.codex/agents/` in a release, to the same place.

For the native plugin, add the repository (or the `plugin/` directory of a release) as a catalog:

```sh
codex plugin marketplace add Bes-js/buttonkite
codex plugin add buttonkite@buttonkite-local
```

If you move a local catalog to another project, set `source.path` relative to the root of the catalog project. [Codex plugin packaging and local catalogs](https://developers.openai.com/plugins/build/plugins) · [Codex specialist agent profiles](https://learn.chatgpt.com/docs/agent-configuration/subagents)

## Cursor

For the portable skill, use `.agents/skills/`. To try the native plugin in Cursor's format locally, clone the repository (or copy the `plugin/` folder of a release) to `~/.cursor/plugins/local/buttonkite/`. The skill, commands, and reviewer profiles load through `.cursor-plugin/plugin.json`. [Cursor plugin reference](https://cursor.com/docs/reference/plugins)

## Other tools

OpenCode and Gemini CLI can use `.agents/skills/`, and GitHub Copilot in VS Code can use `.github/skills/`. For other tools that support the Agent Skills format, copy the `buttonkite` folder into the skills directory that tool documents. [OpenCode skills](https://opencode.ai/docs/skills/) · [Gemini CLI skills](https://geminicli.com/docs/cli/using-agent-skills/) · [VS Code skills](https://code.visualstudio.com/docs/agent-customization/agent-skills)
