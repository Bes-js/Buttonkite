---
name: frontend-build
description: Implement or refactor a frontend feature through its actual entry point.
---

Use the [buttonkite skill](../skills/buttonkite/SKILL.md) bundled with this plugin. Apply the build workflow to the request accompanying this command.

1. Trace the entry point and keep the requested stack. For a plain HTML page start with Static delivery. For a focused CSS change start with CSS layout. For component work start with Component architecture.
2. Choose component boundaries and owners for user input, persisted data, and pending operations. Implement the journey and handle its relevant interruptions and failures.
3. Run repository checks and exercise the implementation in the browser when available. Fix observed defects before handoff.
