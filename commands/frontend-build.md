---
name: frontend-build
description: Implement or refactor a frontend feature through its actual entry point.
---

Use the [buttonkite skill](../skills/buttonkite/SKILL.md) bundled with this plugin. Apply the build workflow to the request accompanying this command.

1. Trace the real entry point and current conventions. Preserve the requested stack and delivery mode, including native HTML, CSS, and JavaScript when specified. Identify the smallest complete journey affected by the request.
2. Choose component boundaries and owners for user input, persisted data, and pending operations. Implement the journey and handle its relevant interruptions and failures.
3. Run repository checks and exercise the implementation in the browser when available. Fix observed defects before handoff.
