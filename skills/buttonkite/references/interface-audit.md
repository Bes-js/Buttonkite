# Interface audit

## Follow the task, then inspect the implementation

Start at the entry point and follow one representative task to an acknowledged outcome. Include an interruption that the task can reach, such as failed submission, a reload, a disconnected client, or an out-of-order response. Inspect the route using the available browser or code. Mark browser observations and source-derived conditions with the evidence used.

| Where the issue appears | What to examine |
| --- | --- |
| First view and narrow layout | Realistic content, wrap and overflow, zoom, scroll owners, sticky regions, and whether the main action is reachable |
| Tab, Enter, Space, and Escape | Focus order and indicator, label and role, current and expanded state, focus inside collapsed content, and return focus |
| Form or mutation | Submitted fields, ownership of the result, error association, pending UI, slow-first and fast-second completion, real persistence, and reload |
| Theme or feedback | Displayed foreground against its actual background, active status visible without relying on hue, notification discoverable by assistive technology |
| Redesign and motion | Whether the audience can finish the same task, inspect hierarchy and density, check interrupted and reduced-motion behavior |

## Prioritize and substantiate

- Lead with loss of data, misleading success, and tasks a supported user cannot complete. Rank a defect based on its impact, likelihood, and available workaround. Distinguish the defects a shared cause produces without inflating the issue count.
- Give each finding a short symptom, code location or browser evidence, reproduction or precondition, user consequence, and a targeted correction. Where relevant, state what regression check would prove the fix. Quantify a measurable issue when the inputs or tooling support it. Avoid asserting a whole-page pass from a single static measurement.
- Keep a review read-only. For a requested fix, update the smallest surface that restores correctness and then retest the main path and implicated edge. Report genuine uncertainty when an issue requires a runtime, viewport, or service condition that was unavailable.

Example for an async form: start save A for an older value, change the draft, then start B for the new value. Return B before A. Check the visible status and persisted result independently. If a backend write can be reordered, a client request guard alone protects only the UI. Choose serialization, a version check, or idempotent mutation semantics supported by the actual service.
