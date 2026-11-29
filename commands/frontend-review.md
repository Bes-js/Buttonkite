---
name: frontend-review
description: Review a frontend change for correctness, UX, accessibility, and regressions.
---

Use the [frontend-engineering skill](../skills/frontend-engineering/SKILL.md) bundled with this plugin. Apply the review workflow to the request accompanying this command.

1. Trace how the change is reached and how its states move through the UI. Inspect related consumers, error paths, and the supported input methods affected by the change.
2. Report observed issues in priority order with affected users or conditions, code or browser evidence, and a concrete correction.
3. Keep the review read-only unless implementation was requested. State the scope of verification and which paths remain unverified.
